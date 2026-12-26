# NOIR & ESSENCE — Architectural Fragrance Gallery

Production static website featuring a photorealistic 5-arch gallery hero, transparent WebP photography for all 13 fragrances, an interactive 3D tilt stage, search/category filters, and direct WhatsApp ordering for Morocco.

## Project Structure

```
noir-essence/
├── index.html                    # Main website entry point
├── css/
│   └── styles.css                # Complete gallery styling & responsive rules
├── js/
│   ├── config.js                 # Easy store settings (WhatsApp, Instagram, currency)
│   └── app.js                    # Interactive 5-arch gallery, 3D stage, bag & checkout
├── assets/
│   ├── gallery_backdrop.webp     # 16:9 5-arch marble & cherry-blossom gallery backdrop
│   └── perfumes/*.webp           # 14 transparent studio WebP cutouts (all 13 scents + JPG set)
└── .nojekyll                     # Ensures clean static hosting on GitHub Pages
```

## Customize Your Store Details

Open `js/config.js` and replace the placeholder values:

```js
window.SITE_CONFIG = {
  brandName: 'NOIR & ESSENCE',
  whatsappNumber: '212600000000', // Digits only with country code
  instagramHandle: '@noirandessence.ma',
  currency: 'DH',
  deliveryLabel: 'Nationwide Morocco'
};
```

## Deploy Live (Free HTTPS URL)

- **Option 1 — GitHub Pages:** Push this folder to a GitHub repo, open **Settings → Pages**, select the `main` branch (`/root`), and save.
- **Option 2 — Netlify Drop:** Go to https://app.netlify.com/drop and drag the `noir-essence` folder (or unzip `noir-essence-website.zip` and drop the folder) for an instant public URL.
- **Option 3 — Vercel / Cloudflare Pages:** Connect the GitHub repo or upload the folder directly (zero build command required).
