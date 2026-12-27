# OLD FRAGRANCES — Royal Fragrance Gallery

Luxury 5-arch perfume gallery website customized for **OLD FRAGRANCES** (Morocco).

## Features
- **Brand & Royal Purple Theme**: Official wax seal logo (`assets/logo-seal.webp`), banner logo (`assets/logo-banner.webp`), favicon, and royal-purple recolored 5-arch gallery backdrop (`assets/gallery_backdrop.webp`).
- **Single-Arch Spotlight**: Clicking any of the 5 arches illuminates **only** the selected arch while dimming the other 4.
- **Full Bottle Specs + Decant Options**: Every fragrance displays concentration, olfactory family, season, stock status, notes pyramid, longevity/sillage meters, and selectable formats: **Full Bottle**, **Decant 5 ML**, **Decant 10 ML**, and **Decant 20 ML**.
- **Multi-Language (EN / FR / AR)**: Full English, French, and Arabic translations with automatic RTL support (keeping the 5-arch hero pixel-aligned in LTR).
- **Coupon Codes & Livraison**: Configurable in `js/config.js` (`OLD10`, `FIRST50`, `FREESHIP`, `VIP15` + delivery zones & free-shipping thresholds).
- **WhatsApp & Instagram Checkout**: Direct order checkout to `+212 771-772981` and official Instagram `@old_fragrances`.
- **Locked & Hardened**: Public photo upload/edit buttons removed, CSP meta header added, XSS HTML escaping & URL validation implemented, authoritative catalog pricing (cannot be tampered via localStorage), persistent shopping bag.

## Updating Photos for All Customers
Static GitHub Pages sites cannot save local uploads globally for other visitors. To update a perfume photo so **everyone** sees it:
1. Replace the matching `.webp` file inside `assets/perfumes/` and commit/push to GitHub.
2. *(Optional)* Configure `cloudinary.cloudName` and `cloudinary.uploadPreset` + a SHA-256 `adminPinHash` in `js/config.js`.
