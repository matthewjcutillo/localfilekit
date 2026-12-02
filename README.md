# LocalFileKit (working name)

Free file tools that run 100% in the browser: image compress/convert/resize, MP4/video to MP3,
video convert/compress/GIF, PDF merge/split/rotate, JPG to PDF, PDF to JPG. No server, no uploads.

## Build
    node build.mjs        # writes ./public (static site, deploy as-is)

## Settings: site.config.json
- name, url: site name and final domain (rebuild after changing; canonical URLs and sitemap use it)
- contactEmail: shown on /contact/ (set before applying to AdSense)
- adsenseClient: e.g. ca-pub-123... Adds the AdSense script and ads.txt. Auto ads work with only this.
- adSlots.top / adSlots.bottom: optional manual ad unit IDs
- googleSiteVerification: Search Console meta tag value

## Deploy (Vercel)
vercel.json points at ./public, no build step needed. After going live: add the domain,
submit /sitemap.xml in Google Search Console, then apply to AdSense and turn on Google's
consent message (Privacy & messaging) for EU/UK visitors.

## Files
- src/tools.mjs: page content (titles, descriptions, steps, FAQ) for every tool
- src/i18n/*.mjs: the 7 other languages; each exports ui (labels), translateTool (tool pages) and guides(name) (translated guides and the musicians page, keyed by the English page key; English links inside are pointed at the same language by build.mjs)
- src/assets/js: tool code (image.js, audio.js, video.js, pdf.js)
- vendor/: pdf-lib, pdf.js, ffmpeg.wasm, lamejs, JSZip (see vendor/VERSIONS.txt)

## Live site and maker
- Live: https://www.getlocalfilekit.com (free, private file tools in 8 languages)
- Made by Matthew Cutillo, a Long Island musician and author: https://www.mattcutillo.com
- Also by Matthew: the Double Platinum Blueprint for performers who want paid gigs, https://blueprint.mattcutillo.com, and his YouTube channel, https://www.youtube.com/@matthewcutillo
- More links: music on Bandcamp, https://mattcutillo.bandcamp.com · Etsy shop, https://www.etsy.com/shop/MattCeeWorld · Payhip shop, https://payhip.com/MattCeeWorld · language channels One Word Atlas, https://www.youtube.com/@OneWordAtlas, Bark5, https://www.youtube.com/@EmBark5, and Yalla Sababa, https://www.youtube.com/@YallaSababaTV
