import { frame, el, field, select, fmtBytes, baseName, downloadLink, zipAndDownload, loadScript, tick } from './core.js';
import { runFFmpeg } from './ffmpeg-loader.js';

async function decodeAudio(file) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx({ sampleRate: 44100 });
  try {
    return await ctx.decodeAudioData(await file.arrayBuffer());
  } finally { ctx.close && ctx.close(); }
}

function floatTo16(f32) {
  const out = new Int16Array(f32.length);
  for (let i = 0; i < f32.length; i++) {
    const s = Math.max(-1, Math.min(1, f32[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

// Averages every channel into one (for mono MP3s).
export function downmix(chans) {
  if (chans.length === 1) return chans[0];
  const out = new Float32Array(chans[0].length);
  for (const c of chans) for (let i = 0; i < out.length; i++) out[i] += c[i] / chans.length;
  return out;
}

async function toMp3(buf, kbps, onProgress, mono = false) {
  await loadScript('/vendor/lamejs.iife.js');
  return encodeMp3(window.lamejs, buf, kbps, onProgress, mono);
}

// buf: anything with numberOfChannels, sampleRate and getChannelData(i) (an AudioBuffer in the browser).
export async function encodeMp3(lame, buf, kbps, onProgress = () => {}, mono = false) {
  const chans = [...Array(buf.numberOfChannels)].map((_, i) => buf.getChannelData(i));
  const ch = mono ? 1 : Math.min(2, chans.length);
  const enc = new lame.Mp3Encoder(ch, buf.sampleRate, kbps);
  const L = floatTo16(mono ? downmix(chans) : chans[0]);
  const R = ch > 1 ? floatTo16(chans[1]) : null;
  const parts = [];
  const step = 1152 * 40;
  for (let i = 0; i < L.length; i += step) {
    const l = L.subarray(i, i + step);
    const d = R ? enc.encodeBuffer(l, R.subarray(i, i + step)) : enc.encodeBuffer(l);
    if (d.length) parts.push(new Uint8Array(d));
    onProgress(i / L.length);
    await tick();
  }
  const end = enc.flush();
  if (end.length) parts.push(new Uint8Array(end));
  return new Blob(parts, { type: 'audio/mpeg' });
}

function toWav(buf) {
  const ch = Math.min(2, buf.numberOfChannels), len = buf.length, rate = buf.sampleRate;
  const data = new DataView(new ArrayBuffer(44 + len * ch * 2));
  const w = (o, s) => [...s].forEach((c, i) => data.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); data.setUint32(4, 36 + len * ch * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  data.setUint32(16, 16, true); data.setUint16(20, 1, true); data.setUint16(22, ch, true);
  data.setUint32(24, rate, true); data.setUint32(28, rate * ch * 2, true);
  data.setUint16(32, ch * 2, true); data.setUint16(34, 16, true); w(36, 'data');
  data.setUint32(40, len * ch * 2, true);
  const chans = [...Array(ch)].map((_, i) => buf.getChannelData(i));
  let o = 44;
  for (let i = 0; i < len; i++) for (let c = 0; c < ch; c++) {
    const s = Math.max(-1, Math.min(1, chans[c][i]));
    data.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); o += 2;
  }
  return new Blob([data], { type: 'audio/wav' });
}

// MP3 compressor: re-encode at a lower bitrate, optionally as mono.
function initCompress(root) {
  const ui = frame(root, {
    accept: root.dataset.accept || 'audio/mpeg,.mp3,audio/*',
    label: 'Choose MP3 files or drop them here',
    hint: 'MP3, M4A, WAV and more. Batch is fine. Nothing is uploaded.',
  });
  const rate = select('bitrate', [['192', '192 kbps'], ['160', '160 kbps'], ['128', '128 kbps'], ['96', '96 kbps'], ['64', '64 kbps'], ['48', '48 kbps']], '128');
  const chans = select('channels', [['stereo', 'Stereo'], ['mono', 'Mono (smaller file)']], 'stereo');
  ui.opts.append(field('Bitrate', rate), field('Channels', chans));

  const results = [];
  const zipBtn = el('button', { class: 'btn ghost', type: 'button', disabled: true }, 'Download all (ZIP)');
  zipBtn.addEventListener('click', () => zipAndDownload(results, 'mp3.zip'));
  ui.actions.append(zipBtn);

  ui.onFiles(async (files) => {
    for (const file of files) {
      const meta = el('span', { class: 'meta' }, 'Reading…');
      const row = el('li', {}, el('span', { class: 'name' }, file.name), meta);
      ui.list.prepend(row);
      try {
        const kbps = parseInt(rate.value, 10), mono = chans.value === 'mono';
        const name = `${baseName(file.name)}-${kbps}k${mono ? '-mono' : ''}.mp3`;
        let blob;
        try {
          const buf = await decodeAudio(file);
          if (!buf.length) throw new Error('No audio track found');
          meta.textContent = 'Converting…';
          blob = await toMp3(buf, kbps, (p) => ui.setProgress(p), mono);
        } catch (e) {
          if (e.message === 'No audio track found') throw e;
          // Browser can't decode it: fall back to ffmpeg.wasm
          meta.textContent = 'Loading converter (first time only)…';
          blob = await runFFmpeg(file, ['-vn', '-c:a', 'libmp3lame', '-b:a', kbps + 'k', ...(mono ? ['-ac', '1'] : [])], 'out.mp3', 'audio/mpeg', (p) => { ui.setProgress(p); meta.textContent = 'Converting…'; });
        }
        const small = /\.mp3$/i.test(file.name) && blob.size >= file.size;
        const out = small ? { blob: file, name: file.name } : { blob, name };
        const diff = 1 - out.blob.size / file.size;
        meta.textContent = `${fmtBytes(file.size)} → ${fmtBytes(out.blob.size)}`;
        meta.append(' ', el('span', { class: diff > 0.005 ? 'saved' : '' }, diff > 0.005 ? `−${Math.round(diff * 100)}%` : 'already small'));
        row.append(downloadLink(out.blob, out.name));
        results.push(out); zipBtn.disabled = results.length < 2;
      } catch (e) {
        meta.replaceWith(el('span', { class: 'meta bad' }, e.message || 'Failed'));
      }
      ui.setProgress(null);
    }
    ui.setStatus('Done.');
  });
}

export function init(root) {
  if (root.dataset.mode === 'compress') return initCompress(root);
  const ui = frame(root, {
    accept: root.dataset.accept || 'video/*,audio/*,.mkv,.mov,.m4a',
    label: 'Choose files or drop them here',
    hint: 'MP4, MOV, WebM, M4A, WAV and more. Nothing is uploaded.',
  });
  const fmt = select('format', [['mp3', 'MP3'], ['wav', 'WAV']], root.dataset.to || 'mp3');
  const rate = select('bitrate', [['128', '128 kbps'], ['192', '192 kbps'], ['256', '256 kbps'], ['320', '320 kbps']], '192');
  const rateF = field('MP3 quality', rate);
  fmt.addEventListener('change', () => (rateF.style.display = fmt.value === 'mp3' ? '' : 'none'));
  ui.opts.append(field('Output', fmt), rateF);

  const results = [];
  const zipBtn = el('button', { class: 'btn ghost', type: 'button', disabled: true }, 'Download all (ZIP)');
  zipBtn.addEventListener('click', () => zipAndDownload(results, 'audio.zip'));
  ui.actions.append(zipBtn);

  ui.onFiles(async (files) => {
    for (const file of files) {
      const meta = el('span', { class: 'meta' }, 'Reading…');
      const row = el('li', {}, el('span', { class: 'name' }, file.name), meta);
      ui.list.prepend(row);
      try {
        const out = await convert(file, (p, label) => { ui.setProgress(p); if (label) meta.textContent = label; });
        meta.textContent = `${fmtBytes(file.size)} → ${fmtBytes(out.blob.size)}`;
        row.append(downloadLink(out.blob, out.name));
        results.push(out); zipBtn.disabled = results.length < 2;
      } catch (e) {
        meta.replaceWith(el('span', { class: 'meta bad' }, e.message || 'Failed'));
      }
      ui.setProgress(null);
    }
    ui.setStatus('Done.');
  });

  async function convert(file, prog) {
    const ext = fmt.value;
    const name = baseName(file.name) + '.' + ext;
    let buf;
    try {
      buf = await decodeAudio(file);
    } catch {
      // Browser can't decode this container/codec: fall back to ffmpeg.wasm
      prog(0, 'Loading converter (first time only)…');
      const args = ext === 'mp3' ? ['-vn', '-c:a', 'libmp3lame', '-b:a', rate.value + 'k'] : ['-vn', '-c:a', 'pcm_s16le'];
      const blob = await runFFmpeg(file, args, 'out.' + ext, ext === 'mp3' ? 'audio/mpeg' : 'audio/wav', (p) => prog(p, 'Converting…'));
      return { blob, name };
    }
    if (!buf.length) throw new Error('No audio track found');
    prog(0, 'Converting…');
    const blob = ext === 'mp3' ? await toMp3(buf, parseInt(rate.value, 10), (p) => prog(p)) : toWav(buf);
    return { blob, name };
  }
}
