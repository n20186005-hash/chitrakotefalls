# चित्रकोट जलप्रपात यात्रा मार्गदर्शिका

बस्तर, छत्तीसगढ़ के चित्रकोट जलप्रपात के लिए स्वतंत्र और गैर-लाभकारी हिंदी पर्यटन सूचना वेबसाइट।

## तकनीक

- Astro + Tailwind CSS + TypeScript
- pnpm (पूरा संस्करण `packageManager` में पिन)
- Cloudflare Workers Static Assets / Wrangler
- कोई डेटाबेस, लॉगिन या CMS नहीं
- GA4 `G-HXM22WWPKP` केवल विश्लेषण सहमति के बाद लोड होता है

## डोमेन

सार्वजनिक डोमेन केवल `astro.config.ts` में `site` मान से तय होता है। जब `site` खाली है, build चलना चाहिए और absolute canonical / `og:url` / sitemap नहीं बनाए जाते। वास्तविक डोमेन मिलने पर केवल इसी एक मान को भरें और पुनः build करें। `@astrojs/sitemap` तभी सक्रिय होता है।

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

## कानूनी पृष्ठ

- `/privacy-policy/`
- `/terms/`
- `/cookie-settings/`

## तस्वीरें

वेबसाइट runtime में बाहरी फोटो URL का उपयोग नहीं करती। इस sandbox में बाहरी binary download अवरुद्ध होने के कारण वास्तविक JPG binaries इस source-candidate package में शामिल नहीं हो सके। लक्ष्य नाम और original-file links `public/images/REAL-PHOTO-DOWNLOAD-SOURCES.txt` में हैं; लाइसेंस `PHOTO-CREDITS.md` में है।
