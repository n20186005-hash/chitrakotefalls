# चित्रकोट जलप्रपात यात्रा मार्गदर्शिका

बस्तर, छत्तीसगढ़ के चित्रकोट जलप्रपात के लिए स्वतंत्र और गैर-लाभकारी हिंदी पर्यटन सूचना वेबसाइट।

## तकनीक

- Astro + Tailwind CSS + TypeScript
- pnpm (पूरा संस्करण `packageManager` में पिन)
- Cloudflare Workers Static Assets / Wrangler
- कोई डेटाबेस, लॉगिन या CMS नहीं
- GA4 `G-HXM22WWPKP` केवल विश्लेषण सहमति के बाद लोड होता है
- लाइव मौसम: Open-Meteo (निःशुल्क, बिना कुंजी)—build समय server-side स्नैपशॉट + पृष्ठ-खुलते ही client refresh (`src/components/Weather.astro`)
- PWA: `manifest.webmanifest` + `sw.js` + `icons/` (192/512/maskable)

## डोमेन

सार्वजनिक डोमेन `https://chitrakotefalls.com` केवल `astro.config.ts` में `site` मान से तय होता है; canonical / og / sitemap / robots सभी इसी पर निर्भर हैं। `@astrojs/sitemap` सक्रिय है और हर build में `sitemap-index.xml` उत्पन्न होती है (`robots.txt` उसी ओर इंगित करता है)।

## स्थानीय विकास / जाँच

```bash
corepack enable
rm -rf node_modules dist .astro
CI=1 corepack pnpm install --frozen-lockfile
pnpm check
pnpm build
```

## Cloudflare Workers

```bash
pnpm deploy
```

`wrangler.jsonc` `./dist` को Workers Static Assets के रूप में प्रकाशित करता है।

## PWA

- `public/manifest.webmanifest` — नाम/थीम `#0c3934`, `start_url: "/"`, `display: standalone`
- `public/sw.js` — नेविगेशन network-first, स्टैटिक cache-first, ऑफ़लाइन में होम-कैश
- `public/icons/` — `icon-192.png`, `icon-512.png`, `maskable-512.png`, `icon.svg`; फ़ेविकॉन से `pnpm pwa:icons` (Sharp) द्वारा पुनः बनाए जा सकते हैं
- Registration सभी 4 पृष्ठों के layout में; केवल secure context (`https`) पर सक्रिय होती है

## कानूनी पृष्ठ

- `/privacy-policy/`
- `/terms/`
- `/cookie-settings/`

राउटिंग के अतिरिक्त: `/404/` कस्टम नोट-फाउंड पृष्ठ (`robots: noindex,follow`) — प्लेटफ़ॉर्म की डिफ़ॉल्ट सॉफ़्ट-404 से बचाव हेतु; sitemap में शामिल नहीं।

## पृष्ठ-अनुभाग (एकल-पृष्ठ क्रम)

hero → तथ्य-पट्टी → परिचय (`#यात्रा`) → योजना कार्ड → **लाइव मौसम (`#मौसम`)** → गैलरी → परिवहन/मानचित्र (`#पहुंच`) → स्थानीय भोजन → **सुविधाएँ (`#सुविधाएँ`)** → **इतिहास (`#इतिहास`)** → **संस्कृति (`#संस्कृति`)** → **कहानियाँ (`#कहानियाँ`)** → आसपास (`#आसपास`) → FAQ → स्रोत

नए अनुभाग `src/components/{Weather,FacilitiesSection,HistorySection,CultureSection,StoriesSection}.astro` में हैं; सामग्री-अद्यतन के लिए इन्हीं फ़ाइलों को संपादित करें।

## तस्वीरें

वेबसाइट runtime में बाहरी फोटो URL का उपयोग नहीं करती। `public/images/` में 6 स्थानीय JPG हैं जिन्हें mozjpeg (progressive) में संपीड़ित किया गया है—कुल ~1.8 MB। लक्ष्य नाम और original-file links `public/images/REAL-PHOTO-DOWNLOAD-SOURCES.txt` में हैं; लाइसेंस `PHOTO-CREDITS.md` में है। नई तस्वीरें जोड़ते समय `pnpm optimize:images` चलाएँ (Sharp आधारित, idempotent)।
