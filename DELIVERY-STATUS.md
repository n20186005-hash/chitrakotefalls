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

---

## 2026-09-03 राउंड: सामग्री विस्तार + मौसम + छवि अनुकूलन (पूर्ण)

इस राउंड में कोई भी मौजूदा सामग्री नहीं हटाई गई—सब कुछ “जोड़कर” किया गया:

1. **नए सामग्री-अनुभाग** (सभी `src/components/*.astro`, एकल पृष्ठ में जुड़े):
   - `Weather.astro` (`#मौसम`) — Open-Meteo (बिना कुंजी), निर्देशांक 19.205998/81.696201, timezone Asia/Kolkata; build-समय server-side स्नैपशॉट JSON + पृष्ठ खुलते ही client refresh (अभी का तापमान/नमी/हवा + 5-दिन पूर्वानुमान); WMO कोड → हिंदी विवरण; fetch-विफलता पर सुंदर fallback।
   - `FacilitiesSection.astro` (`#सुविधाएँ`) — 10 श्रेणियाँ (शौचालय, पार्किंग, भोजन, आवास, किराना, ईंधन/EV, एटीएम/नकदी, चिकित्सा, मोबाइल, हस्तशिल्प) — केवल प्रकार, कोई व्यावसायिक नाम नहीं (गैर-लाभकारी नीति)।
   - `HistorySection.astro` (`#इतिहास`) — इंद्रावती नदी (~535 किमी, गोदावरी सहायक), ऊँचाई 90–95 फीट, 3–7 धाराएँ, नाम-व्युत्पत्ति (आधिकारिक व्याख्या नहीं—ईमानदारी से लिखा), बस्तर रियासत (1324), रात्रि प्रकाश-व्यवस्था; 5 सांख्यिकी-चिप्स।
   - `CultureSection.astro` (`#संस्कृति`) — बस्तर दशहरा (~75 दिन), जनजातीय समुदाय, हस्तकला, वन-नदी संबंध (सामान्य, सत्यापित)।
   - `StoriesSection.astro` (`#कहानियाँ`) — 5 लघु कथाएँ (नियाग्रा-उपाधि, लाल-भूरा/सफ़ेद रंग, 1324-गूँज, 535 किमी यात्रा, रात्रि दृश्य) — प्रत्येक पर प्रकार-बैज; कोई निराधार कल्पना नहीं।
   - FAQ 6 → **8** प्रश्न (सुविधाएँ + पानी का रंग); FAQPage JSON-LD भी स्वतः 8 हुआ।
   - Header/Footer नेविगेशन में नए एंकर; `section[id]{scroll-margin-top:88px}`।
2. **छवि अनुकूलन**: `scripts/optimize-images.mjs` (Sharp/mozjpeg, EXIF-rotate, लंबे किनारे 1920/1800/1600, q82) + `pnpm optimize:images`। 6 JPG: 15.15 MB → 1.76 MB (−88%)। `width/height` विशेषताएँ वास्तविक नए आयामों से मिलाई गईं।
3. **SEO**: title/description में इतिहास/मौसम/सुविधाएँ-संकेत; चित्र `alt` बने रहे; हिंदी कीवर्ड नए अनुभागों में।

सत्यापन (इस sandbox में, npm-installed deps के साथ): `npm run check` — 0 errors / 0 warnings; `npm run build` — 4 pages PASS + build audit PASS; `audit:source`/`audit:language` PASS; dist में FAQ `<details>`=8, FAQPage `"@type":"Question"`=8, नए section ids सभी मौजूद, मौसम SSR स्नैपशॉट (Open-Meteo build-फ़ेच सफल) सम्मिलित।

बाकी: नए हिंदी अनुच्छेदों की मूल-वक्ता/संपादकीय समीक्षा; pnpm-lock के साथ अंतिम clean-install (उत्पादन gate); FAQ/इतिहास-स्रोतों में Google rating शामिल नहीं (केवल JSON-LD में है)।

---

## 2026-09-03 राउंड: SEO इकाई-बाइंडिंग (टेम्पलेट) + PWA (पूर्ण)

इकाई डेटा (उपयोगकर्ता-प्रदत्त, ताज़ा): डोमेन **chitrakotefalls.com**; नाम Chitrakote Waterfalls / चित्रकूट वाटरफॉल्स; रेटिंग **4.6 (24,063)**; Plus Code **6M4X+2X8**, Tiratha, Chhattisgarh 494010; Maps short `https://maps.app.goo.gl/PDDbQtrpE98KXfyX8`; निर्देशांक 19.205998/81.696201; pb-iframe वही (भाषा-खंड `zh-CN`→`hi/in` — `audit:language` zh-CN-प्रतिबंध के अनुरूप; शेष सभी खंड बिल्कुल मूल के समान)।

जोड़े गए (किसी भी मौजूदा सामग्री को हटाया नहीं गया):

1. **डोमेन/sitemap**: `astro.config.ts` `site='https://chitrakotefalls.com'` → canonical/og absolute, `sitemap-index.xml` (4 URL) सक्रिय; `robots.txt` में Sitemap-सूचक।
2. **JSON-LD @graph 5 नोड** (फ़्रंटमैटर): Organization(`#organization`, logo favicon) + WebSite(`#website`, publisher-संदर्भ) + WebPage(`#webpage`, datePublished/dateModified 2026-09-03, about→attraction) + TouristAttraction + FAQPage(10)। TouristAttraction में अब: `@id` `...#attraction`, `isAccessibleForFree: true`, `hasMap`, `sameAs[0]=Maps-short`, image/aggregateRating/address/geo पहले से मौजूद।
3. **TDK/H1**: title = “चित्रकोट जलप्रपात (Chitrakote Waterfalls), जगदलपुर – यात्रा मार्गदर्शिका”; description में जगदलपुर/बस्तर + इंद्रावती + मौसम/सुविधाएँ; og:image:alt / twitter:card / twitter:image जोड़े।
4. **Entity बाइंडिंग टेक्स्ट**: परिचय में ब्रेडक्रम्ब-पंक्ति (होम→भारत→छत्तीसगढ़→बस्तर→चित्रकोट) + नया पैराग्राफ़ (नाम-समानता `Chitrakote Waterfalls` = चित्रकोट जलप्रपात; तीरथा/जगदलपुर; आस-पास समूह: तीरथगढ़, कांगेर घाटी, कोटमसर, नारायणपाल)।
5. **मानचित्र-निर्धारित अधिकृत आउटलिंक**: मानचित्र के नीचे “आधिकारिक राज्य/ज़िला स्रोत” (छत्तीसगढ़ पर्यटन मंडल + बस्तर ज़िला प्रशासन, `rel=noopener noreferrer`)।
6. **FAQ 8→10**: नए प्रश्न #1 “कहाँ स्थित है?” (पता/Plus Code/निर्देशांक) और #2 “निःशुल्क?” (प्राकृतिक सार्वजनिक स्थल; स्थायी दर प्रकाशित नहीं) — visible `<details>` 10 == FAQPage mainEntity 10।
7. **PWA**: `public/manifest.webmanifest` (hi-IN, theme `#0c3934`, start `/`, 4 icons) + `public/sw.js` (v2026-09-03: नेविगेशन network-first/ऑफ़लाइन होम, स्टैटिक cache-first, पुराने-कैश सफ़ाई, same-origin) + `public/icons/` (icon.svg=favicon; `scripts/generate-icons.mjs` द्वारा 192/512/maskable-512 PNG, `npm run pwa:icons`)। Registration BaseLayout+PolicyLayout; केवल `https`-context।

सत्यापन: `npm run check` 0 errors / 0 warnings (1 पूर्व-विद्यमान hint); `npm run build` PASS (4 pages, build audit PASS); `audit:source` / `audit:language` PASS; dist जाँच — 5-नोड graph, FAQ 10==10, canonical/og:url/og:image absolute, manifest link/theme-color/SW-रजिस्ट्रेशन मौजूद, sw.js/manifest/icons सभी dist में, sitemap 4 URL बिना `<lastmod>`, robots→sitemap-index।

बाकी: नए FAQ/टेक्स्ट की हिंदी मूल-वक्ता समीक्षा; Google-रेटिंग 4.6(24,063) की आवधिक पुनर्सत्यापन (Google डेटा बदलती है); लाइव जाँच के बाद (https+domain) PWA installable की पुष्टि; pnpm-lock के साथ उत्पादन clean-install।

---

## 2026-09-03 राउंड: 避坑清单全量重建 + 代码合规审计 — 48/48 PASS

清単 source: 已知合规项 (JSON-LD/开放时间/E-E-A-T/sitemap/图片署名/GA4 同意门控/PWA/404/官方外链/语言一致性/天气/机器人-元) + 前两轮待办 (404、legal robots 等), 48 项全部以 dist HTML + 源码逐项自动核对 (一次性脚本 scripts/tmp-audit-final.mjs, 验证后删除)。

**审计发现并修复 2 项 (本轮实际代码缺口)**:
1. **无自定义 404** — 原仅 4 路由, Astro 缺省走平台软 404 → 新增 `src/pages/404.astro` (`robots="noindex,follow"`, 卡片式 नोट-फाउंड + 回首页/यात्रा CTA); `BaseLayout.astro` 增加 `robots` prop (默认 `'index,follow,max-image-preview:large'`) 并改为变量输出。
2. **PolicyLayout (隐私/条款/Cookie) 缺 robots meta** — 三个法律页 `<head>` 无 `<meta name="robots">` → 补齐 `index,follow,max-image-preview:large` (与首页一致)。
3. (审计脚本自身 3 处断言缺陷修正: robots content 完整值含 `max-image-preview` 后缀匹配、404 canonical 为尾斜杠 `/404/`、禁用词扫描排除 `scripts/` 中审计模式定义 — 非代码问题。)

构建/校验 (修复后): `npm run check` **0 errors / 0 warnings** (1 पूर्व-विद्यमान hint @ jsonLd `set:html`); `npm run build` PASS — **5 pages** (/,404,privacy,terms,cookie) + build audit PASS; `audit:source` / `audit:language` PASS。

48 项核验高亮 (全部 PASS): 5 页 `lang="hi-IN"`; robots home/legal=index,follow、404=noindex,follow; canonical/og:url 绝对+尾斜杠(404 `/404/`); og:image 绝对+og:image:alt+twitter:image; viewport 无 maximum-scale; 每页唯一 `<h1>`; Header/Footer 8 锚点 id 全命中; home 8 `<img>` 全 alt 且本地资源存在; JSON-LD 单块可解析、@graph 五节点、TouristAttraction `@id #attraction`/image/url/isAccessibleForFree/hasMap/geo 精确/NAP(494010/छत्तीसगढ़/IN)/aggregateRating 4.6×24063 best 5/sameAs 4 官方、Organization(#organization,logo)+WebSite.publisher+WebPage(date 2026-09-03/inLanguage hi-IN/about)、FAQPage 10==visible `<details>` 10; 面包屑/实体绑定段/周边集群; map-sources 2 gov 外链; 官方可见链接 ≥3; Footer 独立声明+PHOTO-CREDITS 引用+© 2026; 法律页 lastUpdated सितंबर 2026; hero 可见评分 4.6·24,063; 地图 iframe 唯一+精确 pb(仅语言段 hi/sin)+lazy/referrer/title; 全页无 zh-CN/Baguio 残留; 天气坐标/Asia/Kolkata/Open-Meteo/SSR 快照/兜底; GA 全库唯一 G-HXM22WWPKP + 同意门控(localStorage `chitrakote-cookie-preferences` → `chitrakote-consent-updated` 事件)+anonymize_ip+无静态 gtag 直载; PWA manifest/sw.js/图标 dist 齐全、PNG 实测 192/512/512、SW 三监听+离线 `/`+同源守卫+注册 5/5 仅 https; robots.txt→sitemap-index; 7 个外链全 target=_blank+rel=noopener noreferrer; 禁止令牌零命中 (排除 scripts/ 审计定义); 6 张图 PHOTO-CREDITS+源清单+dist 齐备; SHA256SUMS 与 FILE-INVENTORY 45 项一致。

文件变更: `src/pages/404.astro`(新增), `src/layouts/BaseLayout.astro`, `src/layouts/PolicyLayout.astro`, `src/styles/global.css`(.notfound), `FILE-INVENTORY.txt`(+404.astro), `SHA256SUMS.txt`(45 项), `DELIVERY-STATUS.md`, README 404 说明。

बाकी (人工/外部, 非代码缺口): 印地语新文案母语终校; Google 4.6(24,063) 周期复核; https 上线后 PWA installable 实测; public/images 6 张 JPG 与 Wikimedia CC BY-SA 源的一致性人工抽查; pnpm-lock 生产 clean-install。
