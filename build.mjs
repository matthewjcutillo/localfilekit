// Static site generator: node build.mjs  ->  writes ./public (deploy that folder as-is).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tools, categories } from './src/tools.mjs';
import * as es from './src/i18n/es.mjs';
import * as pt from './src/i18n/pt.mjs';
import * as de from './src/i18n/de.mjs';
import * as ru from './src/i18n/ru.mjs';
import * as el from './src/i18n/el.mjs';
import * as hu from './src/i18n/hu.mjs';
import * as ka from './src/i18n/ka.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'public');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const SITE = cfg.url.replace(/\/$/, '');
const NAME = cfg.name;
const YEAR = new Date().getFullYear();
const TODAY = new Date().toISOString().slice(0, 10);
const bySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
// Language editions. English lives at /, Spanish at /es/.
const EN = { lang: 'en', locale: 'en_US', prefix: '', langName: 'English', home: 'Home',
  nav: { image: 'Image', av: 'Audio &amp; Video', pdf: 'PDF', size: 'Exact sizes' },
  footNav: { about: 'About', privacy: 'Privacy Policy', terms: 'Terms', contact: 'Contact' },
  footer: 'Free file tools that run in your browser. Files are never uploaded.' };
const MODS = [es, pt, de, ru, el, hu, ka];
// "Find us on" footer row. Links live in site.config.json (findUs) so new listings are one line to add.
const FIND_US_LABEL = { en: 'Find us on', es: 'Encuéntranos en', pt: 'Encontre-nos em', de: 'Finde uns auf', ru: 'Мы на', el: 'Βρείτε μας στο', hu: 'Megtalálsz minket itt', ka: 'გვიპოვეთ' };
const findUs = (L) => (cfg.findUs || []).length ? `<p class="findus">${FIND_US_LABEL[L.lang] || FIND_US_LABEL.en}: ${cfg.findUs.map((f) => `<a href="${esc(f.url)}" rel="noopener" target="_blank">${esc(f.name)}</a>`).join(' · ')}</p>` : '';
// "Support" footer line: the tools stay free; a tip link for anyone a tool helped. One sentence per language.
const SUPPORT = { en: ['These tools are free. If one saved you time, you can', 'tip the Guitar String Fund', 'or', 'join the live streams on Patreon'],
  es: ['Estas herramientas son gratis. Si alguna te ahorró tiempo, puedes', 'dejar una propina en el Guitar String Fund', 'o', 'apoyar los directos en Patreon'],
  pt: ['Estas ferramentas são gratuitas. Se alguma poupou o seu tempo, pode', 'deixar uma gorjeta no Guitar String Fund', 'ou', 'apoiar as transmissões no Patreon'],
  de: ['Diese Tools sind kostenlos. Wenn dir eines Zeit gespart hat, kannst du', 'dem Guitar String Fund ein Trinkgeld geben', 'oder', 'die Livestreams auf Patreon unterstützen'],
  ru: ['Эти инструменты бесплатны. Если один из них сэкономил вам время, можно', 'оставить чаевые в Guitar String Fund', 'или', 'поддержать стримы на Patreon'],
  el: ['Αυτά τα εργαλεία είναι δωρεάν. Αν κάποιο σας γλίτωσε χρόνο, μπορείτε να', 'αφήσετε φιλοδώρημα στο Guitar String Fund', 'ή να', 'στηρίξετε τα live στο Patreon'],
  hu: ['Ezek az eszközök ingyenesek. Ha valamelyik időt spórolt neked,', 'adhatsz borravalót a Guitar String Fund javára', 'vagy', 'támogathatod az élő adásokat a Patreonon'],
  ka: ['ეს ხელსაწყოები უფასოა. თუ რომელიმემ დრო დაგიზოგათ, შეგიძლიათ', 'მხარი დაუჭიროთ Guitar String Fund-ს', 'ან', 'შეუერთდეთ პირდაპირ ეთერებს Patreon-ზე'] };
const support = (L) => { const t = SUPPORT[L.lang] || SUPPORT.en; return `<p class="support">${t[0]} <a href="https://www.paypal.com/ncp/payment/VS86QLPU6ABM2" rel="noopener" target="_blank">${t[1]}</a> ${t[2]} <a href="https://www.patreon.com/c/SaltwaternSunshineLIVE" rel="noopener" target="_blank">${t[3]}</a>.</p>`; };
const badges = () => (cfg.badges || []).length ? `<p class="badges">${cfg.badges.map((b) => `<a href="${esc(b.href)}" target="_blank" rel="noopener noreferrer"><img src="${esc(b.img)}" alt="${esc(b.alt)}" height="44" style="height:44px;width:auto" loading="lazy"></a>`).join(' ')}</p>` : '';
const OTHER = MODS.map((m) => m.ui);
const LANGS = [EN, ...OTHER];
const BY = new Map([[EN, bySlug], ...MODS.map((m) => [m.ui, Object.fromEntries(tools.map((t) => [t.slug, { ...t, ...m.translateTool(t), en: t.slug }]))])]);
const toolIn = (L, slug) => BY.get(L)[slug];
const toolsIn = (L) => tools.map((t) => toolIn(L, t.slug));
const catName = (L, c) => (L === EN ? c.name : L.cats[c.id]);
const altsFor = (f) => Object.fromEntries(LANGS.map((x) => [x.lang, f(x)]));
const toolPath = (L, slug) => `${L.prefix}/${toolIn(L, slug).slug}/`;
// Translated guides and pages: each language module's guides(name) returns them keyed by the English page key.
const GUIDES_IN = new Map(MODS.map((m) => [m.ui, m.guides ? m.guides(NAME) : {}]));
const pagePath = (L, key) => {
  if (L === EN) return `/${key}/`;
  const g = GUIDES_IN.get(L)[key];
  return g ? `${L.prefix}/${g.slug}/` : `/${key}/`;
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const MAKER = { '@type': 'Person', name: 'Matthew Cutillo', url: 'https://www.mattcutillo.com/', sameAs: ['https://www.mattcutillo.com/links.html', 'https://www.youtube.com/@matthewcutillo', 'https://blueprint.mattcutillo.com/', 'https://www.etsy.com/shop/MattCeeWorld', 'https://mattcutillo.bandcamp.com', 'https://x.com/cutillomatt', 'https://www.linkedin.com/in/matthewcutillo/', 'https://github.com/matthewjcutillo', 'https://dev.to/mattcutillo', 'https://hashnode.com/@mattcutillo', 'https://payhip.com/MattCeeWorld', 'https://www.discogs.com/artist/18510476-Matt-Cutillo', 'https://matthewcutillo.substack.com', 'https://www.youtube.com/@OneWordAtlas', 'https://www.youtube.com/@EmBark5', 'https://www.youtube.com/@YallaSababaTV', 'https://www.patreon.com/c/SaltwaternSunshineLIVE', 'https://www.twitch.tv/matthewcutillo', 'https://kick.com/matthewcutillo', 'https://rumble.com/user/mattcut', 'https://mattcutillo.locals.com'] };

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1f6feb"/><path d="M9 7h9l5 5v13H9z" fill="#fff"/><path d="M18 7v5h5" fill="#cfe0ff"/><path d="M12 19l4 4 4-4M16 23v-8" stroke="#1f6feb" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Accepts "pub-123...", "ca-pub-123..." or just the digits
if (cfg.adsenseClient) cfg.adsenseClient = 'ca-pub-' + String(cfg.adsenseClient).replace(/^(ca-)?pub-/, '').trim();
const adsOn = Boolean(cfg.adsenseClient);
function adSlot(key) {
  if (!adsOn) return '';
  const slot = cfg.adSlots?.[key];
  if (!slot) return ''; // Auto ads still run when only the client id is set
  return `<div class="ad"><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(cfg.adsenseClient)}" data-ad-slot="${esc(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`;
}

function layout({ title, desc, pathname, body, schema = [], noindex = false, L = EN, alts = null, hreflangOn = true }) {
  const url = SITE + pathname;
  const hreflang = alts && hreflangOn ? LANGS.map((x) => `<link rel="alternate" hreflang="${x.lang}" href="${SITE}${alts[x.lang]}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${alts.en}">` : '';
  const switcher = alts ? `<details class="langs"><summary>🌐 ${L.langName}</summary><div>${LANGS.filter((x) => x !== L).map((x) => `<a href="${alts[x.lang]}" hreflang="${x.lang}" lang="${x.lang}">${x.langName}</a>`).join('')}</div></details>` : '';
  const t9n = L !== EN ? `<script>window.LFK_T=${JSON.stringify({ s: L.strings, p: L.patterns }).replace(/</g, '\\u003c')}</script>` : '';
  return `<!doctype html>
<html lang="${L.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${hreflang}
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="${L.locale}">
<meta property="og:site_name" content="${esc(NAME)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1f6feb">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" sizes="192x192">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/style.css">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ''}
${adsOn ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(cfg.adsenseClient)}" crossorigin="anonymous"></script>` : ''}
${schema.map(ld).join('\n')}
</head>
<body>
<header class="site"><div class="wrap">
<a class="logo" href="${L.prefix}/">${LOGO}<span>${esc(NAME)}</span></a>
<nav class="top" aria-label="Tool categories"><a href="${L.prefix}/#image">${L.nav.image}</a><a href="${L.prefix}/#av">${L.nav.av}</a><a href="${L.prefix}/#pdf">${L.nav.pdf}</a><a href="${L.prefix}/#size">${L.nav.size}</a>${switcher}</nav>
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap">
<nav aria-label="Site"><a href="${L.prefix}/guides/">${L.footNav.guides || 'Guides'}</a><a href="/about/">${L.footNav.about}</a><a href="/privacy/">${L.footNav.privacy}</a><a href="/terms/">${L.footNav.terms}</a><a href="/contact/">${L.footNav.contact}</a><a href="/changelog/">${L === EN ? 'What’s new' : 'Changelog'}</a></nav>
${findUs(L)}
${badges()}
${support(L)}
<div>© ${YEAR} ${esc(NAME)}. ${L.footer}</div>
<div class="madeby">Made by <a href="https://www.mattcutillo.com/" rel="noopener">Matthew Cutillo</a>, live musician · <a href="https://matthewcutillo.substack.com/subscribe" rel="noopener">Sharing with People, his free email list</a> · <a href="https://www.youtube.com/@matthewcutillo/streams" rel="noopener">Watch the live streams</a> · <a href="https://blueprint.mattcutillo.com/" rel="noopener">Double Platinum Blueprint for performers</a> · <a href="https://microsoftedge.microsoft.com/addons/detail/rightful-image-and-font-/iabfmhgioondgbbfombpnfjedldlmeid" rel="noopener">Rightful for web designers</a> · <a href="https://www.etsy.com/shop/MattCeeWorld" rel="noopener">Printables, travel phrase cards and merch on Etsy</a> · <a href="https://payhip.com/MattCeeWorld" rel="noopener">MattCeeWorld shop</a> · <a href="https://payhip.com/b/lsgIQ" rel="noopener">2027 Dream Big Planner</a> · <a href="https://mattcutillo.bandcamp.com" rel="noopener">Music on Bandcamp</a> · <a href="https://open.spotify.com/show/3CjM8yiKlmHtG1wXFAefgu" rel="noopener">The Number One Minute podcast</a> · <a href="https://www.patreon.com/c/SaltwaternSunshineLIVE" rel="noopener">Patreon</a> · <a href="https://www.twitch.tv/matthewcutillo" rel="noopener">Twitch</a> · <a href="https://kick.com/matthewcutillo" rel="noopener">Kick</a> · <a href="https://www.mattcutillo.com/links.html" rel="noopener">All links</a> · Language channels: <a href="https://www.youtube.com/@OneWordAtlas" rel="noopener">One Word Atlas</a>, <a href="https://www.youtube.com/@EmBark5" rel="noopener">Bark5</a>, <a href="https://www.youtube.com/@YallaSababaTV" rel="noopener">Yalla Sababa</a> · <a href="https://blueprint.mattcutillo.com/matt-vs-matt/" rel="noopener">Matt vs Matt arcade game</a> · <a href="https://www.mattcutillo.com/free-music-for-your-video.html" rel="noopener">Free music for your video</a></div>
</div></footer>
${t9n}<script type="module" src="/assets/js/main.js"></script>
</body>
</html>
`;
}

const tile = (t, L = EN) => `<a class="tile" href="${L.prefix}/${t.slug}/" data-k="${esc((t.name + ' ' + t.blurb + ' ' + t.slug.replace(/-/g, ' ') + ' ' + (t.en || '').replace(/-/g, ' ')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))}"><b>${esc(t.name)}</b><span>${esc(t.blurb)}</span></a>`;
const faqHtml = (faq) => faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n');
const faqSchema = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) });

// "How to" heading: lower-case the first letter only for a normal word (not AAC, not German nouns).
// Tools named with a noun (e.g. "Image compressor") carry an English howTo verb phrase; other languages show the label alone for them.
const lcFirst = (s) => (s.length > 1 && s[1] !== s[1].toUpperCase() ? s[0].toLowerCase() + s.slice(1) : s);
function howToHeading(t, L, en) {
  const base = tools.find((x) => x.slug === en) || t;
  if (L === EN) return 'How to ' + esc(base.howTo || lcFirst(t.h1));
  if (base.howTo) return L.howTo;
  return L.howTo + ': ' + esc(L.lang === 'de' ? t.h1 : lcFirst(t.h1));
}


// Exact-size and preset-resize pages are near-variants of one tool. They stay usable in every
// language, but only the English versions are indexed and listed in the sitemap.
const isVariant = (t) => t.cat === 'size';

// Rough guide to what fits in a file size: a typical photo saved as a good-quality JPEG
// needs about 1 bit per pixel; busy detail needs more, plain backgrounds less.
const SIZE_STEPS = [10, 15, 20, 30, 40, 50, 100, 150, 200, 300, 500, 1000, 2000, 5000];
function sizeGuide(t) {
  const kb = t.target;
  const px = (k) => Math.sqrt((k * 1024 * 8) / 1.0 / 1.5);
  const dims = (k) => { const h = px(k); return `about ${Math.round(h * 1.5 / 10) * 10} × ${Math.round(h / 10) * 10}`; };
  const label = (k) => (k >= 1000 ? `${k / 1000} MB` : `${k} KB`);
  const near = SIZE_STEPS.filter((k) => k !== kb).sort((a, b) => Math.abs(Math.log(a / kb)) - Math.abs(Math.log(b / kb))).slice(0, 4).sort((a, b) => a - b);
  const rows = [kb, ...near].sort((a, b) => a - b).map((k) => `<tr${k === kb ? ' class="here"' : ''}><td>${label(k)}</td><td>${dims(k)} px</td><td>${(Math.round(k * 1024 * 8 / 1e5) / 10).toLocaleString('en-US')} MP</td></tr>`).join('');
  const tip = kb <= 30
    ? `At ${label(kb)} there is room for a small picture only, about the size of an ID photo or a signature on screen. Crop tightly around the face or the signature first: every pixel you cut away leaves more of the ${label(kb)} for the part that matters, so it stays sharp.`
    : kb <= 200
      ? `${label(kb)} is plenty for a clear photo on a phone screen or in a web form. If the result looks soft, crop away empty background before compressing, or resize it to the width the site will actually show.`
      : `At ${label(kb)} a photo can keep most of its detail. If your file is already under ${label(kb)}, the tool leaves it as close to the original as it can.`;
  return `<h2>What fits in ${label(kb)}?</h2>
<p>A typical photo saved as a good-quality JPEG takes about 1 bit per pixel. Busy scenes such as leaves or crowds need more, and plain backgrounds need less, so treat these numbers as a starting point, not a rule.</p>
<table class="sizes"><thead><tr><th>File size</th><th>Photo size (3:2)</th><th>Megapixels</th></tr></thead><tbody>${rows}</tbody></table>
<p>${tip}</p>`;
}

// English tool pages link to the guide that walks through them.
const GUIDE_LINKS = {
  'compress-photo-for-email': ['/guides/compress-press-kit-photo-for-email/', 'How to compress a press-kit photo for email'],
  'm4a-to-mp3': ['/guides/voice-memo-to-mp3/', 'How to turn a voice memo into an MP3'],
  'video-to-mp3': ['/guides/live-stream-video-to-mp3/', 'How to pull the audio from a live-stream video'],
  'mp4-to-mp3': ['/guides/live-stream-video-to-mp3/', 'How to pull the audio from a live-stream video'],
  'compress-mp3': ['/guides/voice-memo-to-mp3/', 'How to turn a voice memo into an MP3'],
  'compress-video': ['/guides/shrink-video-for-email-or-whatsapp/', 'How to shrink a video for email or WhatsApp'],
  'video-to-gif': ['/guides/make-a-gif-from-a-video/', 'How to make a GIF from a video clip'],
  'mp4-to-gif': ['/guides/make-a-gif-from-a-video/', 'How to make a GIF from a video clip'],
  'resize-image-for-etsy-banner': ['/guides/etsy-product-photo-size/', 'Etsy product photo and banner sizes'],
  'resize-image-for-shopify-product-image': ['/guides/etsy-product-photo-size/', 'Etsy product photo and banner sizes'],
  'resize-image-for-podcast-cover': ['/guides/podcast-and-audiobook-cover-size/', 'Podcast and audiobook cover size'],
  'resize-image-for-album-cover': ['/guides/podcast-and-audiobook-cover-size/', 'Podcast and audiobook cover size'],
  'compress-image-to-100kb': ['/guides/compress-photo-under-100kb-for-online-form/', 'How to compress a photo under 100 KB for an online form'],
  'mov-to-mp4': ['/guides/convert-iphone-video-to-mp4-or-mp3/', 'How to convert an iPhone video to MP4 or MP3'],
  'jpg-to-pdf': ['/guides/turn-phone-photos-into-one-pdf/', 'How to turn phone photos into one PDF'],
  'resize-image-for-youtube-thumbnail': ['/guides/youtube-image-sizes/', 'YouTube image sizes'],
  'resize-image-for-instagram': ['/guides/social-media-image-sizes/', 'Social media image sizes cheat sheet'],
  'webp-to-jpg': ['/guides/open-webp-image-as-jpg/', 'How to Open a WebP Image as a JPG'],
  'merge-pdf': ['/guides/merge-pdf-files-without-uploading/', 'How to Merge PDF Files Without Uploading Them'],
  'compress-jpeg': ['/guides/compress-jpeg-without-losing-quality/', 'How to Compress a JPEG Without Losing Quality'],
  'wav-to-mp3': ['/guides/convert-wav-recording-to-mp3/', 'How to Convert a WAV Recording to MP3'],
  'split-pdf': ['/guides/take-one-page-out-of-a-pdf/', 'How to Take One Page Out of a PDF'],
};
const GUIDE_LABEL = { en: 'Guide', es: 'Guía', pt: 'Guia', de: 'Anleitung', ru: 'Руководство', el: 'Οδηγός', hu: 'Útmutató', ka: 'გზამკვლევი' };
function guideLink(en, L) {
  const g = GUIDE_LINKS[en];
  if (!g) return '';
  if (L === EN) return `<p class="guide-link">Guide: <a href="${g[0]}">${esc(g[1])}</a></p>`;
  const key = g[0].slice(1, -1), tr = GUIDES_IN.get(L)?.[key];
  return tr ? `<p class="guide-link">${GUIDE_LABEL[L.lang]}: <a href="${pagePath(L, key)}">${esc(tr.name)}</a></p>` : '';
}
// HowTo schema for guides: steps are read from the guide's first <ol>.
function howToSchema(slug, title, body, L = EN) {
  const ol = body.match(/<ol>([\s\S]*?)<\/ol>/);
  if (!slug.startsWith('guides/') || !ol) return [];
  const steps = [...ol[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  return [{ '@context': 'https://schema.org', '@type': 'HowTo', name: title.replace(/ – .*$/, ''), inLanguage: L.lang, step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })) }];
}
// One plain line on English tool pages about something else by the same maker, matched to the kind of tool.
const EDGE = 'https://microsoftedge.microsoft.com/addons/detail/rightful-image-and-font-/iabfmhgioondgbbfombpnfjedldlmeid';
const MAKER_LINE = {
  image: `Building a website for a client? <a href="${EDGE}" rel="noopener">Rightful</a> is a free extension for Microsoft Edge that shows which pictures and fonts on a page may need a license.`,
  av: 'Play, sing or DJ? <a href="https://blueprint.mattcutillo.com/" rel="noopener">Double Platinum Blueprint</a> is an app that builds you a plan for getting more paid gigs. $199, one payment.',
  pdf: 'Planning next year? The <a href="https://payhip.com/b/lsgIQ" rel="noopener">2027 Dream Big Planner</a> is a 25-page printable PDF for goals, budget and travel savings. $13.',
};
MAKER_LINE.size = MAKER_LINE.image;
const makerLine = (cat, L) => (L === EN && MAKER_LINE[cat] ? `<p class="maker"><b>From the maker of ${esc(NAME)}:</b> ${MAKER_LINE[cat]}</p>` : '');
// Holiday row on the English home page: jobs people have at Christmas and New Year's, using tools already on the site.
const HOLIDAY = [
  ['compress-video', 'Make a Christmas video small enough to send'],
  ['compress-photo-for-email', 'Shrink holiday photos for email'],
  ['jpg-to-pdf', 'Put photos or gift receipts into one PDF'],
  ['mov-to-mp4', 'Turn an iPhone video into one that plays on any device'],
  ['video-to-mp3', 'Save the singing from a video as an MP3'],
  ['video-to-gif', 'Make a GIF to text at midnight on New Year’s Eve'],
];
const holidayRow = () => `<section class="cat"><h2 id="holidays">Christmas and New Year’s photos and videos</h2>
<div class="grid">${HOLIDAY.map(([slug, line]) => { const t = bySlug[slug]; return `<a class="tile" href="/${slug}/" data-k=""><b>${esc(line)}</b><span>${esc(t.name)}</span></a>`; }).join('')}</div></section>`;
function toolPage(t, L = EN) {
  const en = t.en || t.slug;
  const cat = categories.find((c) => c.id === t.cat);
  const related = t.related.map((s) => toolIn(L, s)).filter(Boolean);
  const more = tools.filter((x) => x.cat === t.cat && x.slug !== en && !t.related.includes(x.slug)).slice(0, 6).map((x) => toolIn(L, x.slug));
  const S = L === EN ? null : L;
  const data = [`data-family="${t.family}"`, t.mode && `data-mode="${t.mode}"`, t.to && `data-to="${t.to}"`, t.accept && `data-accept="${esc(t.accept)}"`, t.target && `data-target="${t.target}"`, t.maxw && `data-maxw="${t.maxw}"`, t.w && `data-w="${t.w}"`, t.h && `data-h="${t.h}"`].filter(Boolean).join(' ');
  const body = `
<p class="crumbs"><a href="${L.prefix}/">${L.home}</a> › <a href="${L.prefix}/#${cat.id}">${esc(catName(L, cat))}</a> › ${esc(t.name)}</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
<div class="badge">${S ? S.badge : '🔒 Private: files stay on your device'}</div>
<section class="tool" id="tool" ${data}><noscript>${S ? S.noscript : 'This tool needs JavaScript turned on.'}</noscript></section>
${adSlot('top')}
<div class="prose">
<h2>${howToHeading(t, L, en)}</h2>
<ol class="steps">${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<p>${esc(t.intro)}</p>${L === EN && t.mode === 'compress' && t.target ? sizeGuide(t) : ''}${guideLink(en, L)}
<h2>${S ? S.freeH : 'Free, private and no sign-up'}</h2>
<p>${S ? esc(S.freeP(NAME)) : `${esc(NAME)} runs entirely in your web browser. Your files are processed on your own device and are never sent to a server, so they stay private and there are no upload waits, no account and no watermark.`}</p>
<h2>${S ? S.questions : 'Questions'}</h2>
${faqHtml(t.faq)}
</div>
${makerLine(cat.id, L)}
${adSlot('bottom')}
<h2>${S ? S.related : 'Related tools'}</h2>
<div class="grid">${[...related, ...more].slice(0, 6).map((x) => tile(x, L)).join('')}</div>
`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: `${t.name} – ${NAME}`, url: `${SITE}${L.prefix}/${t.slug}/`, inLanguage: L.lang, description: t.desc, applicationCategory: t.cat === 'image' ? 'MultimediaApplication' : t.cat === 'av' ? 'MultimediaApplication' : 'UtilitiesApplication', operatingSystem: 'Any (web browser)', browserRequirements: 'Requires JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    faqSchema(t.faq),
    crumbs([[L.home, `${L.prefix}/`], [catName(L, cat), `${L.prefix}/#${cat.id}`], [t.name, `${L.prefix}/${t.slug}/`]]),
  ];
  const alts = altsFor((x) => toolPath(x, en));
  const variant = isVariant(bySlug[en]);
  return layout({ title: t.title, desc: t.desc, pathname: `${L.prefix}/${t.slug}/`, body, schema, L, alts, hreflangOn: !variant, noindex: variant && L !== EN });
}

function homePage(L = EN) {
  const S = L === EN ? null : L;
  const list = toolsIn(L);
  const homeFaq = S ? S.homeFaq(NAME) : [
    ['Are these tools really free?', `Yes. Every tool on ${NAME} is free with no sign-up, no watermark and no daily limit. The site is supported by ads.`],
    ['Are my files uploaded?', 'No. Every tool runs inside your browser on your own device. Your files are never sent to a server.'],
    ['Do the tools work on phones?', 'Yes. They work in modern browsers on iPhone, Android, Windows, Mac and Chromebook.'],
    ['Can I download YouTube videos here?', 'No. These tools work with files you already have on your device.'],
  ];
  const why = S ? S.why : [
    ['Private:', 'files are processed on your device and never uploaded.'],
    ['Fast:', 'no upload or download wait, even for big batches of photos.'],
    ['Free:', 'no account, no watermark and no limits on how often you use it.'],
    ['Works anywhere:', 'phone, tablet or computer, in any modern browser.'],
  ];
  const body = `
<div class="hero">
<h1>${S ? S.homeH1 : 'Free file tools that run in your browser'}</h1>
<p class="lead">${S ? S.homeLead : 'Compress and convert images, pull audio from video, and merge or split PDFs. No upload, no sign-up, no watermark.'}</p>
<div class="promise"><span class="lock">🔒</span><div><b>${S ? S.promiseB : 'Your files never leave your device.'}</b><span>${S ? S.promiseP : 'Every tool works right here in your browser. Nothing is uploaded, so your photos, videos and documents stay private, and big files are done in seconds.'}</span></div></div>
<div class="search"><input id="q" type="search" placeholder="${esc(S ? S.searchPh(list.length) : `Search ${list.length} tools: try “mp4 to mp3” or “100 kb”`)}" aria-label="Search" autocomplete="off"><p id="qnone" hidden>${S ? S.searchNone : 'No tool matches that yet. Try another word, like “compress” or “pdf”.'}</p></div>
</div>
${L === EN ? holidayRow() + '\n' : ''}${categories.map((c) => `<section class="cat"><h2 id="${c.id}">${esc(catName(L, c))}</h2>\n<div class="grid">${list.filter((t) => t.cat === c.id).map((t) => tile(t, L)).join('')}</div></section>`).join('\n')}
${adSlot('top')}
<div class="prose">
<h2>${S ? S.whyH(NAME) : `Why use ${esc(NAME)}?`}</h2>
<ul>
${why.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('\n')}
</ul>
<h2>${S ? S.questions : 'Questions'}</h2>
${faqHtml(homeFaq)}
</div>
`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, url: `${SITE}${L.prefix}/`, inLanguage: L.lang, description: S ? S.homeDesc : cfg.tagline, creator: MAKER },
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${SITE}${L.prefix}/${t.slug}/` })) },
    faqSchema(homeFaq),
  ];
  return layout({ title: S ? S.homeTitle(NAME) : `${NAME} – Free File Converter & Compressor, No Upload`, desc: S ? S.homeDesc : 'Free online tools to compress JPEG, convert images, convert MP4 to MP3, compress video and merge or split PDF. Private: files never leave your device.', pathname: `${L.prefix}/`, body, schema, L, alts: altsFor((x) => `${x.prefix}/`) });
}

const contactLine = cfg.contactEmail
  ? `<p>Email: <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a></p>`
  : '<p>Contact email coming soon.</p>';

const pages = {
  'guides/social-media-image-sizes': ['Social media image sizes', `Social Media Image Sizes Cheat Sheet (Instagram, Facebook, X, LinkedIn, Pinterest) – ${NAME}`, `The right pixel sizes for posts, covers, banners and profile pictures on Instagram, Facebook, X, LinkedIn, Pinterest, Twitch, Etsy and Zoom, with a free resizer for each.`, `
<h1>Social media image sizes cheat sheet</h1>
<p class="lead">Every size below links to a resizer with the width and height already filled in. Your photo stays on your device.</p>
<table><thead><tr><th>Image</th><th>Size in pixels</th><th>Tool</th></tr></thead><tbody><tr><td>Instagram post</td><td>1080 px wide (1080 × 1080 square, 1080 × 1350 portrait)</td><td><a href="/resize-image-for-instagram/">Resize</a></td></tr><tr><td>Instagram Story or Reels cover</td><td>1080 × 1920</td><td><a href="/resize-image-for-instagram-story/">Resize</a></td></tr><tr><td>Instagram profile picture</td><td>320 × 320</td><td><a href="/resize-image-for-instagram-profile-picture/">Resize</a></td></tr><tr><td>Facebook cover photo</td><td>851 × 315</td><td><a href="/resize-image-for-facebook-cover/">Resize</a></td></tr><tr><td>Facebook post or link image</td><td>1200 × 630</td><td><a href="/resize-image-for-facebook-post/">Resize</a></td></tr><tr><td>Facebook profile picture</td><td>at least 320 × 320</td><td><a href="/resize-image-for-facebook-profile-picture/">Resize</a></td></tr><tr><td>X (Twitter) header</td><td>1500 × 500</td><td><a href="/resize-image-for-twitter-header/">Resize</a></td></tr><tr><td>LinkedIn banner</td><td>1584 × 396</td><td><a href="/resize-image-for-linkedin-banner/">Resize</a></td></tr><tr><td>LinkedIn post image</td><td>1200 × 627</td><td><a href="/resize-image-for-linkedin-post/">Resize</a></td></tr><tr><td>Pinterest pin</td><td>1000 × 1500</td><td><a href="/resize-image-for-pinterest/">Resize</a></td></tr><tr><td>Twitch banner</td><td>1200 × 480</td><td><a href="/resize-image-for-twitch-banner/">Resize</a></td></tr><tr><td>Etsy shop banner</td><td>3360 × 840</td><td><a href="/resize-image-for-etsy-banner/">Resize</a></td></tr><tr><td>Zoom virtual background</td><td>1920 × 1080</td><td><a href="/resize-image-for-zoom-background/">Resize</a></td></tr></tbody></table>
<h2>Tips that save a re-upload</h2>
<ul><li>Start from a photo with roughly the same shape as the target, so nothing is stretched or cut.</li><li>Keep faces and text away from the edges. Profile pictures are shown as circles.</li><li>After resizing, check the file size. If a site rejects it, run it through <a href="/compress-image/">Compress Image</a>.</li></ul>
<p>For YouTube sizes, see the <a href="/guides/youtube-image-sizes/">YouTube image sizes guide</a>.</p>`],
  'guides/youtube-image-sizes': ['YouTube image sizes', `YouTube Image Sizes: Thumbnail, Banner, Profile Picture and Watermark – ${NAME}`, `The image sizes YouTube recommends for thumbnails, channel banners, profile pictures and video watermarks, with a free resizer for each.`, `
<h1>YouTube image sizes</h1>
<p class="lead">Use these sizes for a channel that looks sharp on phones and TVs. Each one links to a resizer that is already set up.</p>
<table><thead><tr><th>Image</th><th>Size in pixels</th><th>Tool</th></tr></thead><tbody><tr><td>Thumbnail</td><td>1280 × 720, under 2 MB</td><td><a href="/resize-image-for-youtube-thumbnail/">Resize</a></td></tr><tr><td>Channel banner</td><td>2560 × 1440 (keep text in the middle 1546 × 423)</td><td><a href="/resize-image-for-youtube-banner/">Resize</a></td></tr><tr><td>Profile picture</td><td>800 × 800</td><td><a href="/resize-image-for-youtube-profile-picture/">Resize</a></td></tr><tr><td>Video watermark</td><td>150 × 150</td><td><a href="/resize-image-for-youtube-watermark/">Resize</a></td></tr></tbody></table>
<h2>Thumbnails that get clicked</h2>
<ul><li>Use a 16:9 image so YouTube does not add bars.</li><li>Keep it under 2 MB. If it is bigger, use <a href="/compress-image-to-2mb/">Compress Image to 2 MB</a>.</li><li>Big, simple subjects read better at the small size most people see.</li></ul>
<h2>Banners on every screen</h2>
<p>A 2560 × 1440 banner is cropped differently on TVs, computers and phones. Only the middle 1546 × 423 area shows everywhere, so put your name and any text there.</p>`],
  guides: ['Guides', `Guides – ${NAME}`, `Practical how-to guides for compressing, converting and combining files for free with ${NAME}.`, `
<h1>Guides</h1>
<p class="lead">Short, practical answers to everyday file jobs, each with a free tool that runs in your browser.</p>
<ul><li><a href="/guides/compress-photo-under-100kb-for-online-form/">How to Compress a Photo Under 100 KB for an Online Form</a></li><li><a href="/guides/convert-iphone-video-to-mp4-or-mp3/">How to Convert an iPhone Video (MOV) to MP4 or MP3</a></li><li><a href="/guides/turn-phone-photos-into-one-pdf/">How to Turn Phone Photos Into One PDF</a></li><li><a href="/guides/social-media-image-sizes/">Social Media Image Sizes Cheat Sheet (Instagram, Facebook, X, LinkedIn, Pinterest)</a></li><li><a href="/guides/youtube-image-sizes/">YouTube Image Sizes: Thumbnail, Banner, Profile Picture and Watermark</a></li><li><a href="/guides/compress-press-kit-photo-for-email/">How to Compress a Press-Kit Photo for Email</a></li><li><a href="/guides/voice-memo-to-mp3/">How to Turn a Voice Memo Into an MP3</a></li><li><a href="/guides/live-stream-video-to-mp3/">How to Pull the Audio From a Live-Stream Video as MP3</a></li><li><a href="/guides/shrink-video-for-email-or-whatsapp/">How to Shrink a Video to Send by Email or WhatsApp</a></li><li><a href="/guides/make-a-gif-from-a-video/">How to Make a GIF From a Video Clip</a></li><li><a href="/guides/etsy-product-photo-size/">Etsy Product Photo and Banner Sizes</a></li><li><a href="/guides/podcast-and-audiobook-cover-size/">Podcast and Audiobook Cover Size</a></li><li><a href="/guides/open-webp-image-as-jpg/">How to Open a WebP Image as a JPG</a></li><li><a href="/guides/merge-pdf-files-without-uploading/">How to Merge PDF Files Without Uploading Them</a></li><li><a href="/guides/compress-jpeg-without-losing-quality/">How to Compress a JPEG Without Losing Quality</a></li><li><a href="/guides/convert-wav-recording-to-mp3/">How to Convert a WAV Recording to MP3</a></li><li><a href="/guides/take-one-page-out-of-a-pdf/">How to Take One Page Out of a PDF</a></li></ul>
<p>Gigging, streaming or releasing music? See <a href="/tools-for-musicians/">free file tools for musicians</a>.</p>`],
  'guides/compress-photo-under-100kb-for-online-form': ['Compress a photo under 100 KB', `How to Compress a Photo Under 100 KB for an Online Form – ${NAME}`, `Shrink a phone photo or scan below 100 KB (or 50 KB, 20 KB) for job, exam and ID forms, free and without uploading it anywhere.`, `
<h1>How to compress a photo under 100 KB for an online form</h1>
<p class="lead">Open <a href="/compress-image-to-100kb/">Compress Image to 100 KB</a>, drop in your photo, and download the copy. It comes out at 100 KB or a little under, with the best quality that fits.</p>
<h2>Why forms reject your photo</h2>
<p>A phone photo is usually 2 to 5 MB, and a scan can be bigger. Job portals, exam registrations, visa and ID applications often cap uploads at 100 KB, 50 KB or even 20 KB, so the file has to shrink by 95% or more.</p>
<h2>Step by step</h2>
<ol><li>Check the limit the form states, for example "max 50 KB".</li><li>Open the matching tool: <a href="/compress-image-to-100kb/">100 KB</a>, <a href="/compress-image-to-50kb/">50 KB</a>, <a href="/compress-image-to-40kb/">40 KB</a>, <a href="/compress-image-to-30kb/">30 KB</a>, <a href="/compress-image-to-20kb/">20 KB</a> or <a href="/compress-image-to-10kb/">10 KB</a>.</li><li>Add your photo. The tool tries quality settings for you and keeps the sharpest version under the limit.</li><li>Download it and upload it to the form.</li></ol>
<h2>If the form also wants exact pixels</h2>
<p>Some forms ask for a size such as 600 × 600 pixels as well as a file limit. Use <a href="/resize-image/">Resize Image</a> first, then compress the resized copy.</p>
<h2>Is it private?</h2>
<p>Yes. The photo is processed in your browser on your own device. It is never uploaded to a server.</p>`],
  'guides/convert-iphone-video-to-mp4-or-mp3': ['Convert iPhone video to MP4 or MP3', `How to Convert an iPhone Video (MOV) to MP4 or MP3 – ${NAME}`, `Turn iPhone MOV videos into MP4 files that play anywhere, or pull the audio out as MP3, free in your browser with no upload.`, `
<h1>How to convert an iPhone video to MP4 or MP3</h1>
<p class="lead">For a video that plays everywhere, use <a href="/mov-to-mp4/">MOV to MP4</a>. For just the sound, use <a href="/mov-to-mp3/">MOV to MP3</a>. Both run in your browser, so nothing is uploaded.</p>
<h2>Why iPhone videos cause trouble</h2>
<p>iPhones save video as MOV, often with HEVC (H.265). Some Windows PCs, older TVs, video editors and websites won't open it. MP4 with H.264 plays on nearly every device and site.</p>
<h2>Make an MP4</h2>
<ol><li>Copy the video to your computer, or open this page on the phone.</li><li>Open <a href="/mov-to-mp4/">MOV to MP4</a> and add the file.</li><li>Keep the tab open while it converts. It takes about as long as the video plays.</li><li>Download the MP4.</li></ol>
<h2>Keep only the audio</h2>
<p>For a recorded song, a speech or a lesson, <a href="/mov-to-mp3/">MOV to MP3</a> saves the sound as an MP3. Choose 192 kbps for most uses, or 320 kbps for music.</p>
<h2>File too big to send?</h2>
<p><a href="/compress-video/">Compress Video</a> makes the MP4 smaller for email or messaging.</p>`],
  'guides/turn-phone-photos-into-one-pdf': ['Turn phone photos into one PDF', `How to Turn Phone Photos Into One PDF – ${NAME}`, `Combine photos of receipts, forms or pages into a single PDF in the right order, free and private, with no app and no upload.`, `
<h1>How to turn phone photos into one PDF</h1>
<p class="lead">Open <a href="/jpg-to-pdf/">JPG to PDF</a>, add your photos in order, and download one PDF. It works on a phone or a computer, with nothing uploaded.</p>
<h2>When this helps</h2>
<p>Receipts for an expense report, a signed form you photographed page by page, homework, or ID documents a landlord or bank asks for as one file.</p>
<h2>Step by step</h2>
<ol><li>Take the photos straight on, in good light, with the page filling the frame.</li><li>Open <a href="/jpg-to-pdf/">JPG to PDF</a> (PNG works too with <a href="/png-to-pdf/">PNG to PDF</a>).</li><li>Add the photos and put them in page order.</li><li>Download the PDF.</li></ol>
<h2>Add pages to a PDF you already have</h2>
<p>Make a PDF of the new pages, then join both with <a href="/merge-pdf/">Merge PDF</a>. To fix a sideways page, use <a href="/rotate-pdf/">Rotate PDF</a>.</p>
<h2>PDF too large to email?</h2>
<p>Shrink the photos first with <a href="/compress-photo-for-email/">Compress Photos for Email</a>, then make the PDF.</p>`],
  'guides/compress-press-kit-photo-for-email': ['Compress a press-kit photo for email', `How to Compress a Press-Kit Photo for Email (Musicians, Bands, Speakers) – ${NAME}`, `Shrink a high-resolution promo photo so it attaches to a booking email without bouncing, and still looks sharp on screen. Free, no upload.`, `
<h1>How to compress a press-kit photo for email</h1>
<p class="lead">Open <a href="/compress-photo-for-email/">Compress Photos for Email</a>, add the photo, and download the copy. It comes out around 1600 px wide and a few hundred KB, sharp on any screen and light enough for any inbox.</p>
<h2>Why big promo photos cause trouble</h2>
<p>A photographer's file is often 8 to 20 MB. Many mail servers cap attachments near 10 to 25 MB in total, and a heavy email loads slowly on a phone, which is where most event planners and venue managers read it first.</p>
<h2>Step by step</h2>
<ol><li>Pick one strong photo. One is better than five in a first email.</li><li>Open <a href="/compress-photo-for-email/">Compress Photos for Email</a> and add it.</li><li>Download the smaller copy and attach it, or place it in the body of the email.</li><li>Keep the full-size original for print and for anyone who asks for it.</li></ol>
<h2>Need an exact file size?</h2>
<p>Some booking forms and directories set a limit. Use <a href="/compress-image-to-500kb/">500 KB</a>, <a href="/compress-image-to-200kb/">200 KB</a> or <a href="/compress-image-to-100kb/">100 KB</a>.</p>
<h2>Photo for an email signature?</h2>
<p>Use <a href="/resize-image-for-email-signature/">Resize for an email signature</a>, which sets the width to 300 px.</p>`],
  'guides/voice-memo-to-mp3': ['Turn a voice memo into an MP3', `How to Turn a Voice Memo (M4A) Into an MP3 – ${NAME}`, `Convert iPhone Voice Memos and Android recordings from M4A to MP3 so they play and upload anywhere. Free, in your browser, no upload.`, `
<h1>How to turn a voice memo into an MP3</h1>
<p class="lead">Open <a href="/m4a-to-mp3/">M4A to MP3</a>, add the recording, and download the MP3. It runs in your browser, so a song idea or a private note never leaves your device.</p>
<h2>Why convert</h2>
<p>iPhone Voice Memos are saved as M4A. Some websites, older players, car stereos and editing apps only take MP3. MP3 also makes a smaller file to email or share.</p>
<h2>Step by step</h2>
<ol><li>Share the memo from the Voice Memos app to Files, or AirDrop it to your computer.</li><li>Open <a href="/m4a-to-mp3/">M4A to MP3</a> and add the file.</li><li>Choose 192 kbps for speech or 320 kbps for music.</li><li>Download the MP3.</li></ol>
<h2>Recorded a WAV instead?</h2>
<p>Use <a href="/wav-to-mp3/">WAV to MP3</a>. To pull the sound from a video, use <a href="/video-to-mp3/">Video to MP3</a>.</p>
<h2>MP3 still too big to send?</h2>
<p>Use <a href="/compress-mp3/">Compress MP3</a> and pick 64 kbps mono. Speech still sounds clear at a fraction of the size.</p>`],
  'guides/live-stream-video-to-mp3': ['Pull the audio from a live-stream video', `How to Pull the Audio From a Live-Stream Video as MP3 – ${NAME}`, `Save the sound from your own live stream, gig video or rehearsal recording as an MP3 to listen back, share or post. Free, private, no upload.`, `
<h1>How to pull the audio from a live-stream video as MP3</h1>
<p class="lead">Download your own stream recording, open <a href="/video-to-mp3/">Video to MP3</a> (or <a href="/mp4-to-mp3/">MP4 to MP3</a>), add the file, and download the MP3.</p>
<h2>What it's good for</h2>
<ul><li>Listening back to a set in the car or on a walk.</li><li>Sending a rough mix of a song to a bandmate.</li><li>Posting a short audio clip or podcast segment from a talk stream.</li></ul>
<h2>Step by step</h2>
<ol><li>Download the recording of your own stream from your streaming dashboard.</li><li>Open <a href="/video-to-mp3/">Video to MP3</a> and add the file. Long streams take a while, so keep the tab open.</li><li>Pick 320 kbps for music or 128 kbps for talk.</li><li>Download the MP3.</li></ol>
<h2>Only need a short part?</h2>
<p>Trim the video on your phone first, then convert just that clip. It's much faster than converting a three-hour stream.</p>
<h2>MP3 too large to share?</h2>
<p>A long set at 320 kbps adds up fast. <a href="/compress-mp3/">Compress MP3</a> brings it down to 128 kbps for music or 64 kbps mono for talk.</p>
<p>Only convert recordings you own or have permission to use.</p>`],
  'guides/shrink-video-for-email-or-whatsapp': ['Shrink a video for email or WhatsApp', `How to Shrink a Video to Send by Email or WhatsApp – ${NAME}`, `Make a phone video small enough to email or send in a chat app, free in your browser with no upload and no watermark.`, `
<h1>How to shrink a video to send by email or WhatsApp</h1>
<p class="lead">Open <a href="/compress-video/">Compress Video</a>, add the video, and download the smaller MP4.</p>
<h2>The limits you run into</h2>
<p>Gmail attachments stop at 25 MB, and Outlook at 20 MB. Chat apps also shrink or refuse big files. A one-minute phone video in 4K can be several hundred MB.</p>
<h2>Step by step</h2>
<ol><li>Open <a href="/compress-video/">Compress Video</a> and add the file.</li><li>Keep the tab open while it works. It takes about as long as the video plays.</li><li>Download the MP4 and check its size.</li><li>Still too big? Run it again, or trim the video shorter on your phone first.</li></ol>
<h2>iPhone video that won't play on a PC?</h2>
<p>Convert it with <a href="/mov-to-mp4/">MOV to MP4</a> first. See the <a href="/guides/convert-iphone-video-to-mp4-or-mp3/">iPhone video guide</a>.</p>`],
  'guides/make-a-gif-from-a-video': ['Make a GIF from a video', `How to Make a GIF From a Video Clip – ${NAME}`, `Turn a short video clip into an animated GIF for a website, email or chat, free in your browser with no upload and no watermark.`, `
<h1>How to make a GIF from a video clip</h1>
<p class="lead">Open <a href="/video-to-gif/">Video to GIF</a>, add a short clip, and download the GIF.</p>
<h2>Keep it short</h2>
<p>GIFs get large fast. Two to six seconds is the sweet spot for a reaction, a product spin or a guitar lick.</p>
<h2>Step by step</h2>
<ol><li>Trim the moment you want on your phone, or pick a short clip.</li><li>Open <a href="/video-to-gif/">Video to GIF</a> (<a href="/mp4-to-gif/">MP4 to GIF</a> for MP4 files) and add it.</li><li>Download the GIF.</li></ol>
<h2>GIF too big?</h2>
<p>Use a shorter clip, or a smaller video. For social posts, a short MP4 often looks better than a GIF and is smaller; <a href="/compress-video/">Compress Video</a> helps there.</p>`],
  'guides/etsy-product-photo-size': ['Etsy product photo size', `Etsy Product Photo and Banner Sizes – ${NAME}`, `The photo sizes that look sharp on Etsy listings, thumbnails and shop banners, with a free resizer and compressor for each.`, `
<h1>Etsy product photo and banner sizes</h1>
<p class="lead">Use photos at least 2000 px on the shortest side for listings, and a 3360 × 840 banner for the shop. The tools below run in your browser.</p>
<table><thead><tr><th>Image</th><th>Size</th><th>Tool</th></tr></thead><tbody><tr><td>Listing photo</td><td>2000 px or more on the shortest side (4:3 shows best)</td><td><a href="/resize-image/">Resize Image</a></td></tr><tr><td>Square product photo</td><td>2048 × 2048</td><td><a href="/resize-image-for-shopify-product-image/">Resize</a></td></tr><tr><td>Large shop banner</td><td>3360 × 840</td><td><a href="/resize-image-for-etsy-banner/">Resize</a></td></tr><tr><td>Listing photo file size</td><td>keep it light, under about 1 MB</td><td><a href="/compress-image-to-1mb/">Compress to 1 MB</a></td></tr></tbody></table>
<h2>Tips that sell</h2>
<ul><li>Keep the product in the middle. Etsy crops thumbnails to a square in search.</li><li>Use daylight and a plain background for the first photo, then show the item in use.</li><li>For apparel mockups, show one flat lay and one worn shot.</li></ul>
<p>More sizes: <a href="/guides/social-media-image-sizes/">social media image sizes</a>.</p>`],
  'guides/podcast-and-audiobook-cover-size': ['Podcast and audiobook cover size', `Podcast and Audiobook Cover Size (3000 × 3000) – ${NAME}`, `The square cover sizes Spotify, Apple Podcasts and audiobook stores expect, with a free resizer and compressor that run in your browser.`, `
<h1>Podcast and audiobook cover size</h1>
<p class="lead">Make your cover a 3000 × 3000 pixel square. Open <a href="/resize-image-for-podcast-cover/">Resize for a podcast cover</a>, add your art, and download it.</p>
<table><thead><tr><th>Where</th><th>Size</th></tr></thead><tbody><tr><td>Apple Podcasts</td><td>1400 × 1400 to 3000 × 3000, square, JPG or PNG</td></tr><tr><td>Spotify podcasts</td><td>square, high resolution (3000 × 3000 is safe)</td></tr><tr><td>Audiobook stores</td><td>square; 3000 × 3000 covers most stores</td></tr><tr><td>Album art for music distributors</td><td>3000 × 3000 (<a href="/resize-image-for-album-cover/">Resize</a>)</td></tr></tbody></table>
<h2>Design for a tiny tile</h2>
<ul><li>Most people see your cover at thumbnail size, so use big words and one clear image.</li><li>Keep text away from the edges.</li><li>If a store rejects the file size, use <a href="/compress-image-to-2mb/">Compress Image to 2 MB</a>.</li></ul>`],
  'guides/open-webp-image-as-jpg': ['Open a WebP image as a JPG', `How to Open a WebP Image as a JPG – ${NAME}`, `Saved a picture from a website and it won't open or upload? Turn the WebP file into a JPG that works everywhere, free in your browser with no upload.`, `
<h1>How to open a WebP image as a JPG</h1>
<p class="lead">Open <a href="/webp-to-jpg/">WebP to JPG</a>, add the file, and download a JPG that opens in any app and uploads to any site.</p>
<h2>Why WebP files cause trouble</h2>
<p>Many websites now serve their images as WebP because the files are small. When you save one, older photo viewers, some editing apps and plenty of upload forms refuse it. JPG works on every phone, computer and website.</p>
<h2>Step by step</h2>
<ol><li>Save the image to your phone or computer.</li><li>Open <a href="/webp-to-jpg/">WebP to JPG</a> and add the file. You can add several at once.</li><li>Download the JPG, or a ZIP if you converted more than one.</li></ol>
<h2>Need a transparent background?</h2>
<p>JPG has no transparency, so logos and cut-out images get a white background. Use <a href="/webp-to-png/">WebP to PNG</a> to keep it.</p>
<h2>Is it private?</h2>
<p>Yes. The conversion happens in your browser on your own device. The image is never uploaded.</p>
<p>Related: <a href="/jpg-to-webp/">JPG to WebP</a> · <a href="/compress-jpeg/">Compress JPEG</a></p>`],
  'guides/merge-pdf-files-without-uploading': ['Merge PDF files without uploading them', `How to Merge PDF Files Without Uploading Them – ${NAME}`, `Combine several PDFs into one file in the order you want, free and private: the files are joined in your browser and never leave your device.`, `
<h1>How to merge PDF files without uploading them</h1>
<p class="lead">Open <a href="/merge-pdf/">Merge PDF</a>, add your PDFs, put them in order, and download one combined file.</p>
<h2>Why it matters where the joining happens</h2>
<p>Contracts, tax papers, medical forms and bank statements are the PDFs people combine most, and they are the last files anyone should hand to an unknown server. Here the joining runs in your browser, so the documents stay on your device.</p>
<h2>Step by step</h2>
<ol><li>Open <a href="/merge-pdf/">Merge PDF</a>.</li><li>Add the PDFs you want to combine.</li><li>Drag them into the order the pages should appear.</li><li>Download the merged PDF.</li></ol>
<h2>Have photos instead of PDFs?</h2>
<p>Turn them into a PDF first with <a href="/jpg-to-pdf/">JPG to PDF</a>, then merge. See <a href="/guides/turn-phone-photos-into-one-pdf/">how to turn phone photos into one PDF</a>.</p>
<h2>A page is sideways or not needed?</h2>
<p>Fix it with <a href="/rotate-pdf/">Rotate PDF</a>, or pull out only the pages you want with <a href="/split-pdf/">Split PDF</a>.</p>`],
  'guides/compress-jpeg-without-losing-quality': ['Compress a JPEG without losing quality', `How to Compress a JPEG Without Losing Quality – ${NAME}`, `Make a JPEG photo much smaller while it still looks the same on screen, free in your browser with no upload and no watermark.`, `
<h1>How to compress a JPEG without losing quality</h1>
<p class="lead">Open <a href="/compress-jpeg/">Compress JPEG</a>, add your photos, and download smaller copies that look the same on a phone or computer screen.</p>
<h2>How a JPEG gets smaller and still looks good</h2>
<p>Phone cameras save photos with far more detail than a screen shows. Compression drops the detail your eye can't see, so a 4 MB photo can often become 500 KB with no visible change. Shrinking the pixel size helps even more when the photo is only for the web or email.</p>
<h2>Step by step</h2>
<ol><li>Open <a href="/compress-jpeg/">Compress JPEG</a>.</li><li>Add one photo or a whole batch.</li><li>Compare the before and after sizes.</li><li>Download the smaller copies, and keep your originals for printing.</li></ol>
<h2>Need a set file size?</h2>
<p>Forms and websites often cap uploads. Use <a href="/compress-jpeg-to-500kb/">500 KB</a>, <a href="/compress-jpeg-to-200kb/">200 KB</a>, <a href="/compress-jpeg-to-100kb/">100 KB</a> or <a href="/compress-jpeg-to-50kb/">50 KB</a>.</p>
<h2>Is it private?</h2>
<p>Yes. Your photos are compressed in your browser and never uploaded.</p>
<p>Related: <a href="/resize-image/">Resize Image</a> · <a href="/guides/compress-photo-under-100kb-for-online-form/">Compress a photo under 100 KB</a></p>`],
  'guides/convert-wav-recording-to-mp3': ['Convert a WAV recording to MP3', `How to Convert a WAV Recording to MP3 – ${NAME}`, `Turn a large WAV recording or mix into an MP3 that is about a tenth of the size and plays anywhere, free in your browser with no upload.`, `
<h1>How to convert a WAV recording to MP3</h1>
<p class="lead">Open <a href="/wav-to-mp3/">WAV to MP3</a>, add the recording, pick a quality, and download the MP3.</p>
<h2>Why convert</h2>
<p>WAV is uncompressed, so one minute of stereo takes about 10 MB. That is great for recording and mixing, and heavy for email, chat apps and phones. An MP3 at 320 kbps sounds close to the original at around a quarter of the size, and 192 kbps is smaller still.</p>
<h2>Step by step</h2>
<ol><li>Export or copy the WAV file to your device.</li><li>Open <a href="/wav-to-mp3/">WAV to MP3</a> and add it.</li><li>Choose 320 kbps for music or 128 kbps for speech.</li><li>Download the MP3.</li></ol>
<h2>Keep the WAV</h2>
<p>Hold on to the original WAV for mastering, distribution or any later edits. Share the MP3.</p>
<h2>Still too big to send?</h2>
<p><a href="/compress-mp3/">Compress MP3</a> brings a long file down further. For phone recordings, see <a href="/guides/voice-memo-to-mp3/">how to turn a voice memo into an MP3</a>.</p>
<p>Everything runs in your browser; the audio is never uploaded.</p>`],
  'guides/take-one-page-out-of-a-pdf': ['Take one page out of a PDF', `How to Take One Page Out of a PDF – ${NAME}`, `Save one page, or a few pages, from a PDF as a new file, free and private in your browser with no upload.`, `
<h1>How to take one page out of a PDF</h1>
<p class="lead">Open <a href="/split-pdf/">Split PDF</a>, add the file, choose the page you need, and download it as its own PDF.</p>
<h2>When this helps</h2>
<p>Sending only the signature page of a contract, one month from a long statement, a single form from a packet, or one chapter of a manual, without passing on the whole document.</p>
<h2>Step by step</h2>
<ol><li>Open <a href="/split-pdf/">Split PDF</a>.</li><li>Add your PDF.</li><li>Enter the page number, or a range such as 3-5.</li><li>Download the new PDF with only those pages.</li></ol>
<h2>Want it as a picture instead?</h2>
<p><a href="/pdf-to-jpg/">PDF to JPG</a> saves each page as an image you can post or text.</p>
<h2>Is it private?</h2>
<p>Yes. The PDF is split in your browser on your own device and never uploaded.</p>
<p>Related: <a href="/merge-pdf/">Merge PDF</a> · <a href="/rotate-pdf/">Rotate PDF</a></p>`],
  'tools-for-musicians': ['Free tools for musicians', `Free File Tools for Musicians and Performers – ${NAME}`, `Free, private browser tools for the files a working musician handles: promo photos, album art, voice memos, stream audio, video clips and PDF set lists.`, `
<h1>Free file tools for musicians</h1>
<p class="lead">${esc(NAME)} was built by a working musician. These are the tools that cover the everyday file jobs of gigging, streaming and releasing music. Nothing is uploaded.</p>
<h2>Photos and artwork</h2>
<ul><li><a href="/compress-photo-for-email/">Compress a promo photo for a booking email</a> (<a href="/guides/compress-press-kit-photo-for-email/">guide</a>)</li><li><a href="/resize-image-for-album-cover/">Album cover, 3000 × 3000</a></li><li><a href="/resize-image-for-bandcamp-album-art/">Bandcamp album art</a></li><li><a href="/resize-image-for-podcast-cover/">Podcast or audiobook cover</a> (<a href="/guides/podcast-and-audiobook-cover-size/">guide</a>)</li><li><a href="/resize-image-for-youtube-thumbnail/">YouTube thumbnail</a> and <a href="/resize-image-for-youtube-banner/">channel banner</a></li><li><a href="/resize-image-for-twitch-banner/">Twitch banner</a></li><li><a href="/resize-image-for-tiktok-cover/">TikTok video cover</a></li><li><a href="/resize-image-for-etsy-banner/">Etsy merch shop banner</a> (<a href="/guides/etsy-product-photo-size/">guide</a>)</li><li><a href="/resize-image-for-email-signature/">Email signature photo</a></li></ul>
<h2>Audio</h2>
<ul><li><a href="/m4a-to-mp3/">Voice memo (M4A) to MP3</a> (<a href="/guides/voice-memo-to-mp3/">guide</a>)</li><li><a href="/wav-to-mp3/">WAV mix to MP3</a></li><li><a href="/video-to-mp3/">Live-stream or gig video to MP3</a> (<a href="/guides/live-stream-video-to-mp3/">guide</a>)</li><li><a href="/compress-mp3/">Shrink an MP3 to send or post</a></li></ul>
<h2>Video</h2>
<ul><li><a href="/compress-video/">Shrink a clip to send</a> (<a href="/guides/shrink-video-for-email-or-whatsapp/">guide</a>)</li><li><a href="/mov-to-mp4/">iPhone MOV to MP4</a></li><li><a href="/video-to-gif/">Clip to GIF</a> (<a href="/guides/make-a-gif-from-a-video/">guide</a>)</li></ul>
<h2>Paperwork</h2>
<ul><li><a href="/jpg-to-pdf/">Set list or contract photos to one PDF</a></li><li><a href="/merge-pdf/">Merge a rider, stage plot and invoice</a></li></ul>
<h2>Made by</h2>
<p><a href="https://www.mattcutillo.com/">Matthew Cutillo</a>, a Long Island musician. <a href="https://www.youtube.com/@matthewcutillo/streams">Live streams on YouTube</a> · <a href="https://mattcutillo.bandcamp.com">Bandcamp</a> · <a href="https://blueprint.mattcutillo.com/">Double Platinum Blueprint for performers</a> · <a href="https://microsoftedge.microsoft.com/addons/detail/rightful-image-and-font-/iabfmhgioondgbbfombpnfjedldlmeid" rel="noopener">Rightful for web designers</a> · <a href="https://www.etsy.com/shop/MattCeeWorld">MattCeeWorld on Etsy</a></p>`],
  about: ['About', `About ${NAME}`, `${NAME} offers free, private file tools that run in your browser.`, `
<h1>About ${esc(NAME)}</h1>
<p>${esc(NAME)} is a set of free tools for everyday file jobs: making photos smaller, converting image formats, pulling the audio out of a video, and merging or splitting PDFs.</p>
<p>Every tool runs inside your web browser using modern web technology. Your files are processed on your own device and are never uploaded, which keeps them private and makes the tools fast.</p>
<p>${esc(NAME)} is made by <a href="https://www.mattcutillo.com/">Matthew Cutillo</a>, a Long Island musician and author who needed quick, private tools for the photos, audio and PDFs that come with running a small business. More of his work: <a href="https://www.youtube.com/@matthewcutillo">YouTube</a>, the <a href="https://blueprint.mattcutillo.com/">Double Platinum Blueprint</a> for performers, <a href="https://www.etsy.com/shop/MattCeeWorld">printables, travel phrase cards and merch on Etsy</a>, <a href="https://payhip.com/MattCeeWorld">guides on Payhip</a>, <a href="https://mattcutillo.bandcamp.com">music on Bandcamp</a>, and the language channels <a href="https://www.youtube.com/@OneWordAtlas">One Word Atlas</a>, <a href="https://www.youtube.com/@EmBark5">Bark5</a> and <a href="https://www.youtube.com/@YallaSababaTV">Yalla Sababa</a>.</p>
<p>The site is free to use and is supported by advertising. If something does not work the way you expect, or you would like a new tool, please <a href="/contact/">get in touch</a>.</p>
<h2>Open-source credits</h2>
<p>Built with <a href="https://pdf-lib.js.org" rel="nofollow">pdf-lib</a> (MIT), <a href="https://mozilla.github.io/pdf.js/" rel="nofollow">PDF.js</a> (Apache 2.0), <a href="https://ffmpegwasm.netlify.app" rel="nofollow">ffmpeg.wasm</a> (MIT / GPL), <a href="https://github.com/breezystack/lamejs" rel="nofollow">lamejs</a> (LGPL) and <a href="https://stuk.github.io/jszip/" rel="nofollow">JSZip</a> (MIT). Thanks to their authors.</p>`],
  privacy: ['Privacy Policy', `Privacy Policy – ${NAME}`, `How ${NAME} handles your data, cookies and advertising.`, `
<h1>Privacy Policy</h1>
<p>Last updated: ${TODAY}</p>
<h2>Your files</h2>
<p>All tools on ${esc(NAME)} process files locally in your browser. Files you choose are not uploaded to our servers or to anyone else, and we cannot see them. When you close the page, they are gone from the page’s memory.</p>
<h2>Information collected automatically</h2>
<p>Like most websites, our hosting provider may log basic technical information such as IP address, browser type and pages visited, for security and to keep the site running. We do not use this to identify you.</p>
<h2>Advertising and cookies</h2>
<p>We use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this and/or other sites on the Internet.</p>
<p>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" rel="nofollow">Google Ads Settings</a>, or opt out of some third-party vendors’ use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" rel="nofollow">www.aboutads.info</a>. Learn more about <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">how Google uses information from sites that use its services</a>.</p>
<p>Visitors in the European Economic Area, the UK and Switzerland are asked for consent before personalized ads are shown.</p>
<h2>Children</h2>
<p>This site is not directed at children under 13, and we do not knowingly collect information from them.</p>
<h2>Changes</h2>
<p>We may update this policy. The date at the top shows when it last changed.</p>
<h2>Contact</h2>
<p>Questions about this policy can be sent through our <a href="/contact/">contact page</a>.</p>`],
  terms: ['Terms of Use', `Terms of Use – ${NAME}`, `Terms for using ${NAME}.`, `
<h1>Terms of Use</h1>
<p>Last updated: ${TODAY}</p>
<p>By using ${esc(NAME)} you agree to these terms.</p>
<h2>Use of the tools</h2>
<p>The tools are free for personal and commercial use. You are responsible for the files you process and must have the right to use and convert them. Do not use the tools for anything unlawful or to infringe anyone’s copyright.</p>
<h2>No warranty</h2>
<p>The tools are provided “as is”, without warranty of any kind. Always keep a copy of your original files. We are not liable for any loss or damage arising from use of the site.</p>
<h2>Third-party content</h2>
<p>The site shows ads from third parties and may link to other websites. We are not responsible for their content or practices.</p>
<h2>Changes</h2>
<p>We may update these terms at any time. Continued use of the site means you accept the current terms.</p>
<h2>Contact</h2>
<p>See our <a href="/contact/">contact page</a>.</p>`],
  changelog: ['What’s new', `What’s new – ${NAME}`, `Recent changes and new tools on ${NAME}.`, `
<h1>What’s new</h1>
<p>${esc(NAME)} is looked after by hand. New tools and fixes are listed here, newest first. Have an idea or found a bug? <a href="/contact/">Tell us</a>.</p>
<h2>December 2026</h2>
<ul>
<li><b>Dec 22:</b> A <a href="/#holidays">Christmas and New Year’s row</a> on the home page gathers the tools for sending holiday photos and videos. Old listing links were taken out of the footer.</li>
<li><b>Dec 14:</b> The tools stay free. A tip link (the Guitar String Fund) and Patreon were added to the footer for anyone who wants to support the site.</li>
<li><b>Dec 5:</b> Each “compress to an exact size” page now shows what fits in that size (photo dimensions and megapixels), with tips for keeping tiny files sharp. Translated copies of the exact-size pages are no longer listed for search, so each language keeps its main tools.</li>
<li><b>Dec 2:</b> New <a href="/compress-mp3/">MP3 compressor</a>. New guides for <a href="/guides/voice-memo-to-mp3/">voice memos</a>, <a href="/guides/shrink-video-for-email-or-whatsapp/">shrinking video for email or WhatsApp</a>, <a href="/guides/make-a-gif-from-a-video/">making a GIF from a video</a> and more, plus a <a href="/tools-for-musicians/">page of tools for musicians</a>. Pages load more steadily on phones and links are easier to read.</li>
<li><b>Dec 1:</b> About page and footer updated.</li>
</ul>
<h2>November 2026</h2>
<ul>
<li><b>Nov 28:</b> <a href="/guides/">Guides</a> section, starting with <a href="/guides/compress-photo-under-100kb-for-online-form/">photos under 100 KB for online forms</a>, <a href="/guides/convert-iphone-video-to-mp4-or-mp3/">iPhone video to MP4 or MP3</a> and <a href="/guides/social-media-image-sizes/">social media image sizes</a>. New exact sizes from 10 KB to 5 MB and resize presets for Instagram, YouTube, LinkedIn, Pinterest, Twitch, Etsy, Shopify and Zoom.</li>
<li><b>Nov 25:</b> The site in Spanish, Portuguese, German, Russian, Greek, Hungarian and Georgian. Search box on the home page, paste images straight from the clipboard, and install the site as an app that works offline.</li>
<li><b>Nov 24:</b> ${esc(NAME)} launched with image, audio, video and PDF tools that run in your browser.</li>
</ul>`],
  contact: ['Contact', `Contact – ${NAME}`, `Get in touch with ${NAME}.`, `
<h1>Contact</h1>
<p>Questions, bug reports and tool ideas are welcome.</p>
${contactLine}
<p>Please do not send files you have processed. Our tools never upload them, so we cannot see or recover them.</p>`],
};

// Pages that exist in every language (the guides index always does).
const TKEYS = Object.keys(pages).filter((k) => MODS.every((m) => GUIDES_IN.get(m.ui)[k]));
// Point links to tools and translated pages at the same language's version.
const localizeLinks = (html, L) => html.replace(/href="\/([a-z0-9\/-]+)\/"/g, (m, p) => (bySlug[p] ? `href="${toolPath(L, p)}"` : TKEYS.includes(p) ? `href="${pagePath(L, p)}"` : m));
function guidesIndexBody(L, g) {
  const list = TKEYS.filter((k) => k.startsWith('guides/')).map((k) => GUIDES_IN.get(L)[k]);
  return `
<h1>${esc(g.h1)}</h1>
<p class="lead">${esc(g.lead)}</p>
<ul>${list.map((x) => `<li><a href="${L.prefix}/${x.slug}/">${esc(x.title.replace(/ – .*$/, ''))}</a></li>`).join('')}</ul>
<p>${localizeLinks(g.musicians, L)}</p>
<p>${g.more}</p>`;
}

function write(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
function copy(from, to) {
  const src = path.join(ROOT, from);
  const dst = path.join(OUT, to);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
}

// ---- build ----
fs.rmSync(OUT, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
copy('src/assets', 'assets');
copy('vendor', 'vendor');
copy('src/static', '.');
write('index.html', homePage());
for (const t of tools) write(`${t.slug}/index.html`, toolPage(t));
for (const L of OTHER) {
  write(`${L.prefix.slice(1)}/index.html`, homePage(L));
  for (const t of toolsIn(L)) write(`${L.prefix.slice(1)}/${t.slug}/index.html`, toolPage(t, L));
}
for (const [slug, [name, title, desc, body]] of Object.entries(pages)) {
  const alts = TKEYS.includes(slug) ? altsFor((x) => pagePath(x, slug)) : null;
  write(`${slug}/index.html`, layout({ title, desc, pathname: `/${slug}/`, alts, schema: howToSchema(slug, title, body), body: `<p class="crumbs"><a href="/">Home</a> › ${esc(name)}</p><div class="prose">${body}</div>` }));
}
for (const L of OTHER) {
  for (const key of TKEYS) {
    const g = GUIDES_IN.get(L)[key];
    const body = key === 'guides' ? guidesIndexBody(L, g) : localizeLinks(g.body, L);
    const p = pagePath(L, key);
    write(`${p.slice(1)}index.html`, layout({ title: g.title, desc: g.desc, pathname: p, L, alts: altsFor((x) => pagePath(x, key)), schema: howToSchema(key, g.title, body, L), body: `<p class="crumbs"><a href="${L.prefix}/">${L.home}</a> › ${esc(g.name)}</p><div class="prose">${body}</div>` }));
  }
}
write('404.html', layout({ title: `Page not found – ${NAME}`, desc: 'Page not found.', pathname: '/404/', noindex: true, body: `<h1>Page not found</h1><p class="lead">That page doesn’t exist. Pick a tool below.</p><div class="grid">${tools.slice(0, 12).map(tile).join('')}</div>` }));

const urls = ['/', ...tools.map((t) => `/${t.slug}/`), ...Object.keys(pages).map((p) => `/${p}/`)];
const pairs = [LANGS.map((x) => `${x.prefix}/`), ...tools.filter((t) => !isVariant(t)).map((t) => LANGS.map((x) => toolPath(x, t.slug))), ...TKEYS.map((k) => LANGS.map((x) => pagePath(x, k)))];
const alt = (g) => LANGS.map((x, i) => `<xhtml:link rel="alternate" hreflang="${x.lang}" href="${SITE}${g[i]}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g[0]}"/>`;
const altFor = Object.fromEntries(pairs.flatMap((g) => g.map((u) => [u, alt(g)])));
const allUrls = [...urls, ...pairs.flatMap((g) => g.slice(1))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${allUrls.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod>${altFor[u] || ''}</url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
if (adsOn) write('ads.txt', `google.com, ${cfg.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
write('manifest.webmanifest', JSON.stringify({ name: `${NAME}: free file tools`, short_name: NAME, description: cfg.tagline, start_url: '/?source=app', scope: '/', display: 'standalone', background_color: '#f7f8fa', theme_color: '#1f6feb', icons: [{ src: '/favicon.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }], shortcuts: ['compress-jpeg', 'mp4-to-mp3', 'merge-pdf', 'compress-image-to-100kb'].map((s) => ({ name: bySlug[s].name, url: `/${s}/` })) }, null, 1));
write('favicon.svg', LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
console.log(`Built ${allUrls.length} pages into public/ for ${SITE}`);
