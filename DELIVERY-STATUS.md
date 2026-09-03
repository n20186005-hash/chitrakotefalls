# सुपुर्दगी सत्यापन स्थिति

स्रोत, स्थानीय logo/favicon, Hindi content, legal pages, schema, conditional sitemap configuration और Cloudflare Workers config तैयार हैं।

इस निर्माण sandbox में outbound HTTPS/DNS blocked है। इसलिए दो चीज़ें यहाँ झूठे रूप से "PASS" नहीं लिखी गईं:

1. npm registry से dependency graph प्राप्त कर पूर्ण `pnpm-lock.yaml` बनाना / `--frozen-lockfile` clean install चलाना।
2. Wikimedia Commons से चुने गए वास्तविक चित्रकोट JPG binaries को local filesystem में डाउनलोड करना।

अंतिम उत्पादन gate नेटवर्क वाले Node 24.20.0 वातावरण में है:

```bash
corepack enable
pnpm install
rm -rf node_modules dist .astro
CI=1 corepack pnpm install --frozen-lockfile
pnpm audit:source
pnpm audit:language
pnpm check
pnpm build
```

फोटो स्रोत और स्थानीय target filenames `PHOTO-CREDITS.md` में हैं।
