// OLD FRAGRANCES — Store Configuration
// Security note: On a static host (GitHub Pages), visitors cannot edit this file.
// Only the repository owner can update prices, coupons, shipping, or catalog data.
window.SITE_CONFIG = {
  brandName: 'OLD FRAGRANCES',
  brandTagline: 'Royal Fragrance Gallery',
  whatsappNumber: '212771772981', // Digits only with country code
  whatsappDisplay: '+212 771-772981',
  instagramHandle: '@old_fragrances',
  instagramUrl: 'https://www.instagram.com/old_fragrances?avpt=OGs3ZnZreHgyYnBk',
  currency: 'DH',
  deliveryLabel: 'Nationwide Morocco',

  // Shipping / Livraison zones (prices in DH)
  shippingZones: [
    { id: 'casablanca', label: { en: 'Casablanca / Rabat (24h)', fr: 'Casablanca / Rabat (24h)', ar: 'الدار البيضاء / الرباط (24 ساعة)' }, fee: 30, freeOver: 1000 },
    { id: 'safi',       label: { en: 'Safi Express (Same/Next day)', fr: 'Safi Express (24h)', ar: 'آسفي إكسبريس (24 ساعة)' }, fee: 20, freeOver: 600 },
    { id: 'national',   label: { en: 'All Morocco Cities (24–48h)', fr: 'Toutes les villes du Maroc (24–48h)', ar: 'جميع مدن المغرب (24–48 ساعة)' }, fee: 35, freeOver: 1000 },
    { id: 'pickup',     label: { en: 'In-Person Pickup (Free)', fr: 'Retrait en main propre (Gratuit)', ar: 'الاستلام المباشر (مجاني)' }, fee: 0, freeOver: 0 }
  ],

  // Coupon codes (uppercase keys)
  coupons: {
    'OLD10':    { type: 'percent', value: 10, minSubtotal: 0,    label: { en: '10% off your order', fr: '-10% sur votre commande', ar: 'خصم 10% على طلبك' } },
    'FIRST50':  { type: 'fixed',   value: 50, minSubtotal: 300,  label: { en: '50 DH off (min 300 DH)', fr: '-50 DH (min 300 DH)', ar: 'خصم 50 درهم (أكثر من 300 درهم)' } },
    'FREESHIP': { type: 'freeship', value: 0, minSubtotal: 0,    label: { en: 'Free Delivery', fr: 'Livraison gratuite', ar: 'توصيل مجاني' } },
    'VIP15':    { type: 'percent', value: 15, minSubtotal: 1000, label: { en: '15% VIP off (min 1,000 DH)', fr: '-15% VIP (min 1 000 DH)', ar: 'خصم VIP 15% (أكثر من 1000 درهم)' } }
  },

  // Decant sizes available on every fragrance (priced fairly per ml)
  decantOptions: [
    { key: 'bottle', ml: null },
    { key: '5ml',    ml: 5,  multiplier: 1.28 },
    { key: '10ml',   ml: 10, multiplier: 1.18 },
    { key: '20ml',   ml: 20, multiplier: 1.10 }
  ],

  // Optional: SHA-256 hash of owner PIN for private local photo preview/export tool
  // Default PIN is disabled/empty unless set by the owner. Keep empty on public builds to fully lock UI.
  // To generate a SHA-256 hash in browser console:
  // crypto.subtle.digest('SHA-256', new TextEncoder().encode('YOUR_PIN')).then(b => console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')))
  adminPinHash: '',

  // Optional public image upload endpoint (for global photos visible to every customer)
  // Fill in your Cloudinary unsigned upload preset ONLY if you want direct browser uploads.
  // Otherwise, commit new photos to ./assets/perfumes/ on GitHub for maximum security.
  cloudinary: {
    cloudName: '',
    uploadPreset: ''
  }
};
