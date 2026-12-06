# Mizan-e-Rahmath — Vercel-ready PWA

## Included
- `index.html`: your calculator app with a visible Install App button and whole-interface language selector (English, Urdu, Arabic, Roman Urdu).
- `icons/`: app icons generated from the supplied logo.
- `manifest.webmanifest`: installable app identity and icons.
- `service-worker.js`: app-shell/offline caching.
- `pwa.js`: retained support script; install and service-worker handling are also included in `index.html`.
- `vercel.json`: correct MIME/cache headers.

## Deploy with GitHub + Vercel
1. Extract this ZIP.
2. Create a new GitHub repository.
3. Upload **the contents of this folder** to the repository root (so `index.html` is at the root, not inside another nested folder).
4. In Vercel choose **Add New → Project**, import that GitHub repository.
5. Framework Preset: **Other**. Build Command: leave empty / Override off. Output Directory: `.` (or leave default if Vercel detects static files). Install Command: leave empty.
6. Deploy. Open the HTTPS Vercel URL.
7. In Chrome/Edge use the **Install App** button shown in the header. On iPhone/iPad use Safari → Share → Add to Home Screen.

## Important behaviour and limitations
- The app is static and requires no server functions, database, Firebase, environment variables, or paid backend to deploy.
- Calculator calculations run in the browser. Your original calculator code and content have been retained.
- The app shell is cached after the first successful online visit. The external Tailwind and Google Fonts CDN assets are cached when successfully fetched; the first visit should be online.
- “Sync Live Spot” still depends on the original third-party gold-price endpoint and internet/CORS availability. If it fails, use the manual rate fields. Historical prices and city presets are the values embedded in your original HTML, not a verified historical market-data feed.
- Currency conversion constants and prefilled market rates are static values from the original file and may become outdated.
- The Fara'id/Zakat/Qurbani outputs are informational calculations, not a binding fatwa or legal determination. Complex estates and fiqh differences should be reviewed by a qualified Sunni scholar/mufti. Please test representative cases before relying on a result.

## Updating
When you change the app later, update the cache version in `service-worker.js` (for example `mizan-e-rahmath-v2`) so installed copies fetch the new files.


## Language settings
- Choose the language from the Language selector in the top header. The setting is saved on the device and applies to existing interface text, labels, placeholders, and dynamically updated calculator results.
- First-time translations require an internet connection because the app uses Google's public translation endpoint. Translations are cached in the browser for later use. English is built in and works offline.
- Arabic and Urdu use right-to-left page direction; Roman Urdu remains left-to-right. Machine translations may need review for specialist fiqh terminology.
