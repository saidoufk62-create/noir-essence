'use strict';

/* ==================== CONFIGURATION & STATE ==================== */
const CONFIG = window.SITE_CONFIG || {
  brandName: 'OLD FRAGRANCES',
  whatsappNumber: '212771772981',
  whatsappDisplay: '+212 771-772981',
  instagramHandle: '@old_fragrances',
  instagramUrl: 'https://www.instagram.com/old_fragrances?avpt=OGs3ZnZreHgyYnBk',
  currency: 'DH',
  shippingZones: [{ id: 'national', label: { en: 'All Morocco (24–48h)', fr: 'Tout le Maroc (24–48h)', ar: 'جميع مدن المغرب' }, fee: 35, freeOver: 1000 }],
  coupons: {},
  decantOptions: [
    { key: 'bottle', ml: null },
    { key: '5ml', ml: 5, multiplier: 1.28 },
    { key: '10ml', ml: 10, multiplier: 1.18 },
    { key: '20ml', ml: 20, multiplier: 1.10 }
  ],
  adminPinHash: '',
  cloudinary: { cloudName: '', uploadPreset: '' }
};

const STORAGE_PHOTOS_KEY = 'old_fragrances_owner_photos_v1';
const STORAGE_BAG_KEY = 'old_fragrances_bag_v1';
const STORAGE_LANG_KEY = 'old_fragrances_lang_v1';
const STORAGE_SHIP_KEY = 'old_fragrances_ship_v1';
const STORAGE_COUPON_KEY = 'old_fragrances_coupon_v1';

// Exact % coordinates calibrated to gallery_backdrop.webp (1344x756)
const ARCH_SLOTS = [
  { left: 17.2,  width: 12.2 },
  { left: 33.85, width: 12.8 },
  { left: 49.9,  width: 13.0 },
  { left: 66.2,  width: 12.2 },
  { left: 82.0,  width: 12.2 }
];

// 3 curated windows keeping all 5 arches full across all 13 fragrances
const GALLERY_WINDOWS = [
  [0, 1, 2, 3, 4],     // Dior, Chanel, Tom Ford, YSL, JPG Le Male Elixir
  [5, 6, 7, 8, 9],     // Khamrah, Paradise Garden, SWY Intensely, SWY Absolutely, Afnan 9PM
  [9, 10, 11, 12, 4]   // Complete Afnan 9PM Quartet + JPG Le Male Elixir centerpiece
];

const perfumes = [
  {
    id: 'sauvage-elixir', brand: 'Dior', shortName: 'Sauvage Elixir', name: 'Sauvage Elixir',
    size: '60 ML', bottleMl: 60, price: 1650, concentration: 'Extrait de Parfum',
    family: { en: 'Spicy Woody', fr: 'Boisé Épicé', ar: 'خشبي توابل' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['designer', 'fresh'],
    img: './assets/perfumes/sauvage-elixir.webp', nicheH: '72%',
    desc: {
      en: 'Concentrated midnight-indigo spicy elixir laced with warm nutmeg, cinnamon, lavender, and smooth sandalwood.',
      fr: 'Élixir épicé ultra-concentré mêlant muscade chaude, cannelle, lavande et bois de santal crémeux.',
      ar: 'إكسير فاخر فائق التركيز يجمع بين جوزة الطيب الدافئة والقرفة والخزامى وخشب الصندل الناعم.'
    },
    top: 'Cinnamon, Nutmeg, Cardamom', heart: 'Lavender', base: 'Licorice, Sandalwood',
    longevity: 96, sillage: 95,
    theme: { bgTop: '#14173a', bgMid: '#0b0c20', bgBottom: '#05040c', accent: '#8ca6ff', glow: 'rgba(92,126,255,0.46)', niche: 'rgba(96,132,255,0.36)' }
  },
  {
    id: 'bleu-de-chanel', brand: 'Chanel', shortName: 'Bleu de Chanel', name: 'Bleu de Chanel Parfum',
    size: '100 ML', bottleMl: 100, price: 1550, concentration: 'Parfum',
    family: { en: 'Aromatic Woody', fr: 'Boisé Aromatique', ar: 'خشبي أروماتيك' },
    season: { en: 'All Year', fr: 'Toute Saison', ar: 'طوال السنة' },
    cats: ['designer', 'fresh'],
    img: './assets/perfumes/bleu-de-chanel.webp', nicheH: '68%',
    desc: {
      en: 'Deep navy architectural bottle with crisp lemon zest, aromatic lavender, and creamy New Caledonian sandalwood.',
      fr: 'Flacon bleu profond au zeste de citron frais, lavande aromatique et bois de santal de Nouvelle-Calédonie.',
      ar: 'زجاجة كحلية أنيقة تضم قشر الليمون المنعش والخزامى وخشب الصندل الفاخر من كاليدونيا الجديدة.'
    },
    top: 'Lemon Zest, Bergamot, Mint', heart: 'Lavender', base: 'Cedar, Sandalwood',
    longevity: 88, sillage: 82,
    theme: { bgTop: '#111834', bgMid: '#090e20', bgBottom: '#04060d', accent: '#e0bd59', glow: 'rgba(54,116,204,0.44)', niche: 'rgba(62,122,210,0.34)' }
  },
  {
    id: 'tom-ford-oud-wood', brand: 'Tom Ford', shortName: 'Oud Wood', name: 'Oud Wood',
    size: '100 ML', bottleMl: 100, price: 2650, concentration: 'Eau de Parfum',
    family: { en: 'Oud & Smoky', fr: 'Oud & Fumé', ar: 'عود ودخاني' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['designer', 'fresh'],
    img: './assets/perfumes/tom-ford-oud-wood.webp', nicheH: '74%',
    desc: {
      en: 'Smoky espresso Private Blend icon crafted with rare exotic oud, cardamom, rosewood, and warm amber.',
      fr: 'Icône Private Blend fumée façonnée autour du oud rare, de la cardamome, du bois de rose et de l’ambre chaud.',
      ar: 'أيقونة فاخرة مميزة تجمع بين العود النادر والهيل وخشب الورد والعنبر الدافئ.'
    },
    top: 'Rosewood, Cardamom', heart: 'Oud, Sandalwood', base: 'Vanilla, Amber',
    longevity: 82, sillage: 78,
    theme: { bgTop: '#241819', bgMid: '#130d10', bgBottom: '#070508', accent: '#d8aa74', glow: 'rgba(164,106,62,0.42)', niche: 'rgba(182,126,78,0.34)' }
  },
  {
    id: 'ysl-y-le-parfum', brand: 'Yves Saint Laurent', shortName: 'Y Le Parfum', name: 'Y Le Parfum',
    size: '100 ML', bottleMl: 100, price: 1380, concentration: 'Le Parfum',
    family: { en: 'Fougère Amber', fr: 'Fougère Ambrée', ar: 'فوجير عنبري' },
    season: { en: 'All Year / Evening', fr: 'Soir / Toute Saison', ar: 'المساء / طوال السنة' },
    cats: ['designer', 'fresh'],
    img: './assets/perfumes/ysl-y-le-parfum.webp', nicheH: '78%',
    desc: {
      en: 'Sleek midnight-blue lacquered flacon slashed with a silver Y, pairing crisp apple, sage, and rich tonka bean.',
      fr: 'Flacon noir laqué élégant associant pomme croquante, sauge aromatique et fève tonka intense.',
      ar: 'زجاجة سوداء مصقولة فاخرة تمزج التفاح المنعش والميرمية وحبوب التونكا الغنية.'
    },
    top: 'Apple, Aldehydes, Grapefruit', heart: 'Sage, Lavender', base: 'Tonka Bean',
    longevity: 89, sillage: 86,
    theme: { bgTop: '#16162a', bgMid: '#0c0b18', bgBottom: '#05040a', accent: '#d8dced', glow: 'rgba(168,176,225,0.32)', niche: 'rgba(140,152,198,0.30)' }
  },
  {
    id: 'jpg-le-male-elixir', brand: 'Jean Paul Gaultier', shortName: 'Le Male Elixir', name: 'Le Male Elixir',
    size: '125 ML', bottleMl: 125, price: 1290, concentration: 'Parfum',
    family: { en: 'Sweet Honey Amber', fr: 'Ambré Miel Sucré', ar: 'عسل عنبر حلو' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['designer', 'sweet'],
    img: './assets/perfumes/jpg-le-male-elixir.webp',
    stageImg: './assets/perfumes/jpg-le-male-elixir-set.webp', nicheH: '82%',
    desc: {
      en: 'Sculptural golden torso paired with its iconic ribbed tin canister — rich honey, benzoin, vanilla, and tobacco.',
      fr: 'Buste doré sculptural accompagné de sa boîte iconique — miel riche, benjoin, vanille et tabac.',
      ar: 'زجاجة ذهبية أيقونية مع علبتها الشهيرة — عسل غني وبنزوين وفانيلا وتبغ فاخر.'
    },
    top: 'Lavender, Mint', heart: 'Vanilla, Benzoin', base: 'Honey, Tonka Bean, Tobacco',
    longevity: 95, sillage: 92,
    theme: { bgTop: '#2b1c0b', bgMid: '#181008', bgBottom: '#090604', accent: '#f4c14e', glow: 'rgba(242,188,68,0.44)', niche: 'rgba(232,168,48,0.36)' }
  },
  {
    id: 'lattafa-khamrah', brand: 'Lattafa', shortName: 'Khamrah', name: 'Khamrah',
    size: '100 ML', bottleMl: 100, price: 380, concentration: 'Eau de Parfum',
    family: { en: 'Gourmand Spiced', fr: 'Gourmand Épicé', ar: 'غورماند توابل' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['sweet'],
    img: './assets/perfumes/lattafa-khamrah.webp', nicheH: '68%',
    desc: {
      en: 'Heavy cognac crystal flacon layered with spiced cinnamon, sweet dates, praline, vanilla, and warm myrrh.',
      fr: 'Flacon cristal ambré riche en cannelle épicée, dattes sucrées, praline, vanille et myrrhe chaude.',
      ar: 'زجاجة كريستالية فخمة تجمع القرفة الحلوة والتمر والبرالين والفانيلا والمر الدافئ.'
    },
    top: 'Cinnamon, Nutmeg, Bergamot', heart: 'Dates, Praline', base: 'Vanilla, Myrrh',
    longevity: 94, sillage: 91,
    theme: { bgTop: '#2d1712', bgMid: '#180d0b', bgBottom: '#0a0505', accent: '#eaa86b', glow: 'rgba(222,134,58,0.42)', niche: 'rgba(216,128,58,0.34)' }
  },
  {
    id: 'jpg-paradise-garden', brand: 'Jean Paul Gaultier', shortName: 'Paradise Garden', name: 'Le Beau Paradise Garden',
    size: '125 ML', bottleMl: 125, price: 1250, concentration: 'Eau de Parfum',
    family: { en: 'Green Tropical', fr: 'Vert Tropical', ar: 'أخضر استوائي' },
    season: { en: 'Spring / Summer', fr: 'Printemps / Été', ar: 'ربيع / صيف' },
    cats: ['designer', 'fresh'],
    img: './assets/perfumes/jpg-paradise-garden.webp', nicheH: '80%',
    desc: {
      en: 'Emerald botanical torso embroidered with tropical foliage, blending mint, green fig, coconut, and sandalwood.',
      fr: 'Buste émeraude botanique mêlant menthe fraîche, figue verte, noix de coco et bois de santal.',
      ar: 'زجاجة زمردية استوائية تمزج النعناع والتين الأخضر وجوز الهند وخشب الصندل.'
    },
    top: 'Green Notes, Watery Notes, Mint', heart: 'Coconut, Fig', base: 'Sandalwood',
    longevity: 85, sillage: 84,
    theme: { bgTop: '#0b2522', bgMid: '#061515', bgBottom: '#03090a', accent: '#3adba9', glow: 'rgba(45,212,164,0.38)', niche: 'rgba(38,195,148,0.32)' }
  },
  {
    id: 'swy-intensely', brand: 'Giorgio Armani', shortName: 'SWY Intensely', name: 'Stronger With You Intensely',
    size: '100 ML', bottleMl: 100, price: 1180, concentration: 'Eau de Parfum',
    family: { en: 'Sweet Amber', fr: 'Ambré Sucré', ar: 'عنبر حلو' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['designer', 'sweet'],
    img: './assets/perfumes/swy-intensely.webp', nicheH: '72%',
    desc: {
      en: 'Radiant amber-copper flacon fusing pink pepper, toffee, spiced cinnamon, lavender, and smooth vanilla.',
      fr: 'Flacon cuivré fusionnant poivre rose, toffee fondant, cannelle épicée, lavande et vanille.',
      ar: 'عطر شتوي جذاب يمزج الفلفل الوردي والتوفي والقرفة والخزامى مع فانيلا ناعمة.'
    },
    top: 'Pink Pepper, Juniper', heart: 'Toffee, Cinnamon, Lavender', base: 'Vanilla, Amber',
    longevity: 93, sillage: 90,
    theme: { bgTop: '#2f1212', bgMid: '#19090b', bgBottom: '#090306', accent: '#ec794c', glow: 'rgba(220,88,52,0.44)', niche: 'rgba(218,98,52,0.34)' }
  },
  {
    id: 'swy-absolutely', brand: 'Giorgio Armani', shortName: 'SWY Absolutely', name: 'Stronger With You Absolutely',
    size: '100 ML', bottleMl: 100, price: 1240, concentration: 'Parfum',
    family: { en: 'Boozy Vanilla', fr: 'Vanille Boisée', ar: 'فانيلا دافئة' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['designer', 'sweet'],
    img: './assets/perfumes/swy-absolutely.webp', nicheH: '72%',
    desc: {
      en: 'Smoky lacquered cognac edition wrapping rum accord, bergamot, roasted chestnut, and Madagascar vanilla.',
      fr: 'Édition cognac fumée enveloppant accord rhum, bergamote, châtaigne grillée et vanille de Madagascar.',
      ar: 'إصدار غني فاخر يجمع البرغموت والكستناء المحمصة وفانيلا مدغشقر الفاخرة.'
    },
    top: 'Rum, Elemi, Bergamot', heart: 'Lavender', base: 'Madagascar Vanilla, Chestnut',
    longevity: 94, sillage: 89,
    theme: { bgTop: '#261411', bgMid: '#140a0a', bgBottom: '#080405', accent: '#e3a858', glow: 'rgba(186,112,46,0.42)', niche: 'rgba(190,118,52,0.34)' }
  },
  {
    id: 'afnan-9pm', brand: 'Afnan', shortName: '9PM', name: '9PM',
    size: '100 ML', bottleMl: 100, price: 360, concentration: 'Eau de Parfum',
    family: { en: 'Sweet Night', fr: 'Sucré Soirée', ar: 'حلو ليلي' },
    season: { en: 'Fall / Winter / Night', fr: 'Soirée / Hiver', ar: 'السهرة / شتاء' },
    cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm.webp', nicheH: '80%',
    desc: {
      en: 'Sleek monochrome-silver evening icon combining crisp apple, cinnamon, orange blossom, and creamy vanilla.',
      fr: 'Icône de soirée argentée associant pomme croquante, cannelle, fleur d’oranger et vanille crémeuse.',
      ar: 'أيقونة المساء الفضية التي تجمع التفاح المنعش والقرفة وزهر البرتقال والفانيلا الكريمية.'
    },
    top: 'Apple, Cinnamon, Lavender', heart: 'Orange Blossom', base: 'Vanilla, Tonka Bean',
    longevity: 91, sillage: 89,
    theme: { bgTop: '#22183a', bgMid: '#120c22', bgBottom: '#07040d', accent: '#cbb8f0', glow: 'rgba(155,126,225,0.42)', niche: 'rgba(146,118,214,0.36)' }
  },
  {
    id: 'afnan-9pm-rebel', brand: 'Afnan', shortName: '9PM Rebel', name: '9PM Rebel',
    size: '100 ML', bottleMl: 100, price: 450, concentration: 'Eau de Parfum',
    family: { en: 'Fruity Woody', fr: 'Fruité Boisé', ar: 'فواكه وخشب' },
    season: { en: 'All Year', fr: 'Toute Saison', ar: 'طوال السنة' },
    cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm-rebel.webp', nicheH: '80%',
    desc: {
      en: 'Crimson ruby statement bursting with pineapple, mandarin, caramel, crisp apple, and dry oakmoss.',
      fr: 'Édition rubis explosive aux notes d’ananas, mandarine, caramel, pomme croquante et mousse de chêne.',
      ar: 'عطر جريء غني بالأناناس والماندرين والكراميل والتفاح مع قاعدة طحلب البلوط.'
    },
    top: 'Mandarin, Pineapple, Apple', heart: 'Cedarwood, Oakmoss', base: 'Vanilla, Caramel',
    longevity: 92, sillage: 91,
    theme: { bgTop: '#2f0b18', bgMid: '#19060e', bgBottom: '#0a0206', accent: '#f45876', glow: 'rgba(224,48,86,0.44)', niche: 'rgba(218,52,86,0.34)' }
  },
  {
    id: 'afnan-9pm-elixir', brand: 'Afnan', shortName: '9PM Elixir', name: '9PM Elixir',
    size: '100 ML', bottleMl: 100, price: 490, concentration: 'Extrait de Parfum',
    family: { en: 'Leather Spiced', fr: 'Cuir Épicé', ar: 'جلد وتوابل' },
    season: { en: 'Fall / Winter', fr: 'Automne / Hiver', ar: 'خريف / شتاء' },
    cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm-elixir.webp', nicheH: '80%',
    desc: {
      en: 'Smoked copper-and-obsidian Extrait blending spiced cardamom, nutmeg, supple leather, and warm labdanum.',
      fr: 'Extrait cuivré intense mêlant cardamome épicée, muscade, cuir souple et labdanum chaleureux.',
      ar: 'إكستريت مركز يجمع الهيل وجوزة الطيب والجلد الفاخر واللابدانوم الدافئ.'
    },
    top: 'Cardamom, Nutmeg, Elemi', heart: 'Lavender, Leather', base: 'Vanilla, Labdanum',
    longevity: 95, sillage: 93,
    theme: { bgTop: '#28110e', bgMid: '#140808', bgBottom: '#080304', accent: '#e5ad50', glow: 'rgba(208,118,48,0.42)', niche: 'rgba(198,110,50,0.34)' }
  },
  {
    id: 'afnan-9pm-dive', brand: 'Afnan', shortName: '9PM Dive', name: '9PM Dive',
    size: '100 ML', bottleMl: 100, price: 390, concentration: 'Eau de Parfum',
    family: { en: 'Fresh Aquatic', fr: 'Frais Aquatique', ar: 'منعش مائي' },
    season: { en: 'Spring / Summer', fr: 'Printemps / Été', ar: 'ربيع / صيف' },
    cats: ['afnan', 'fresh'],
    img: './assets/perfumes/afnan-9pm-dive.webp', nicheH: '80%',
    desc: {
      en: 'Vibrant oceanic sapphire & cyan freshness built on lemon, mint, black currant, apple, and woody incense.',
      fr: 'Fraîcheur marine vibrante au citron, menthe, cassis, pomme et encens boisé.',
      ar: 'انتعاش بحري حيوي يجمع الليمون والنعناع والكشمش الأسود والتفاح مع لمسة بخور خشبية.'
    },
    top: 'Lemon, Mint, Black Currant', heart: 'Apple, Incense', base: 'Cedar, Sandalwood',
    longevity: 86, sillage: 83,
    theme: { bgTop: '#0b2231', bgMid: '#06131c', bgBottom: '#03080d', accent: '#3ccdf0', glow: 'rgba(54,202,238,0.42)', niche: 'rgba(44,186,226,0.34)' }
  }
];

/* ==================== SECURITY HELPERS ==================== */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeImageUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (/^\.\/[a-zA-Z0-9._\-\/]+$/.test(trimmed)) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch (e) {}
  return '';
}

function safeJsonParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (e) {
    return fallback;
  }
}

/* ==================== PERSISTENT STATE ==================== */
let lang = localStorage.getItem(STORAGE_LANG_KEY) || 'en';
if (!window.I18N || !window.I18N[lang]) lang = 'en';

let customPhotos = {};
const savedPhotos = safeJsonParse(localStorage.getItem(STORAGE_PHOTOS_KEY) || '{}', {});
if (savedPhotos && typeof savedPhotos === 'object') {
  Object.keys(savedPhotos).forEach(k => {
    const clean = safeImageUrl(savedPhotos[k]);
    if (clean) customPhotos[k] = clean;
  });
}

let activeIndex = 0;
let windowIdx = 0;
let activeFormat = 'bottle'; // format selected on main spec card
let cardFormats = {};        // per-card selected format in Collection view
let activeFilter = 'all';
let searchText = '';
let photoEditId = null;
let ownerUnlocked = false;

let shippingZoneId = localStorage.getItem(STORAGE_SHIP_KEY) || (CONFIG.shippingZones[0]?.id || 'national');
if (!CONFIG.shippingZones.some(z => z.id === shippingZoneId)) {
  shippingZoneId = CONFIG.shippingZones[0]?.id || 'national';
}

let appliedCouponCode = (localStorage.getItem(STORAGE_COUPON_KEY) || '').toUpperCase();
if (appliedCouponCode && !CONFIG.coupons[appliedCouponCode]) appliedCouponCode = '';

// Load bag safely and always recompute authoritative prices from catalog
let bag = [];
(function loadBag() {
  const raw = safeJsonParse(localStorage.getItem(STORAGE_BAG_KEY) || '[]', []);
  if (!Array.isArray(raw)) return;
  raw.forEach(item => {
    if (!item || typeof item.id !== 'string') return;
    const p = perfumes.find(x => x.id === item.id);
    if (!p) return;
    const formatKey = CONFIG.decantOptions.some(o => o.key === item.format) ? item.format : 'bottle';
    const qty = Math.max(1, Math.min(99, parseInt(item.qty, 10) || 1));
    bag.push({ id: p.id, format: formatKey, qty });
  });
})();

function saveBag() {
  try { localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(bag)); } catch (e) {}
}

/* ==================== TRANSLATION & PRICING HELPERS ==================== */
const t = (key) => (window.I18N?.[lang]?.[key]) || (window.I18N?.en?.[key]) || key;
const localize = (val) => (val && typeof val === 'object') ? (val[lang] || val.en || '') : String(val ?? '');
const formatMoney = (amount) => `${Math.round(amount).toLocaleString('en-US').replace(/,/g, ' ')} ${CONFIG.currency}`;

function getVariantDetails(p, formatKey) {
  const opt = CONFIG.decantOptions.find(o => o.key === formatKey) || CONFIG.decantOptions[0];
  if (!opt || opt.key === 'bottle' || !opt.ml) {
    return {
      key: 'bottle',
      shortLabel: p.size,
      fullLabel: `${t('fullBottle')} • ${p.size}`,
      price: p.price,
      isDecant: false
    };
  }
  const perMl = p.price / p.bottleMl;
  const raw = perMl * opt.ml * (opt.multiplier || 1.18);
  const rounded = Math.max(30, Math.round(raw / 5) * 5);
  return {
    key: opt.key,
    shortLabel: `${opt.ml} ML`,
    fullLabel: `${t('decantLabel')} ${opt.ml} ML`,
    price: rounded,
    isDecant: true
  };
}

const currentPerfume = () => perfumes[activeIndex];
const getBottleSrc = (p, forStage = false) => {
  if (!p) return '';
  if (customPhotos[p.id]) return customPhotos[p.id];
  return (forStage && p.stageImg) ? p.stageImg : p.img;
};

/* ==================== LANGUAGE APPLICATION ==================== */
function applyLanguage(newLang) {
  if (!window.I18N || !window.I18N[newLang]) return;
  lang = newLang;
  try { localStorage.setItem(STORAGE_LANG_KEY, lang); } catch (e) {}

  document.documentElement.lang = lang;
  document.documentElement.dir = t('dir') || 'ltr';

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });

  populateShippingSelect();
  renderWindowControls();
  renderArchSlots();
  updateSpecAndStage();
  renderGalleryPills();
  renderCollection();
  renderNotes();
  syncBag();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});

/* ==================== THEME & ARCH GALLERY ==================== */
function applyTheme(p) {
  const s = document.documentElement.style;
  s.setProperty('--bg-top', p.theme.bgTop);
  s.setProperty('--bg-mid', p.theme.bgMid);
  s.setProperty('--bg-bottom', p.theme.bgBottom);
  s.setProperty('--accent', p.theme.accent);
  s.setProperty('--glow', p.theme.glow);
  s.setProperty('--niche-light', p.theme.niche);
}

function renderWindowControls() {
  document.getElementById('gallery-window-label').textContent = `${t('windowLabel')} ${windowIdx + 1} / ${GALLERY_WINDOWS.length}`;
  document.getElementById('win-dots').innerHTML = GALLERY_WINDOWS.map((_, i) => `
    <button type="button" class="win-dot ${i === windowIdx ? 'active' : ''}" onclick="setWindow(${i})" aria-label="${escapeHtml(t('windowLabel'))} ${i + 1}"></button>
  `).join('');
}

function setWindow(wIdx) {
  windowIdx = (wIdx + GALLERY_WINDOWS.length) % GALLERY_WINDOWS.length;
  const indices = GALLERY_WINDOWS[windowIdx];
  if (!indices.includes(activeIndex)) activeIndex = indices[0];
  renderArchSlots();
  renderWindowControls();
  updateSpecAndStage();
  renderGalleryPills();
}

let renderedWindowKey = null;

function renderArchSlots(forceRebuild = false) {
  const indices = GALLERY_WINDOWS[windowIdx];
  const layer = document.getElementById('arch-slots-layer');
  const winKey = `${windowIdx}|${lang}`;

  if (forceRebuild || renderedWindowKey !== winKey || layer.children.length !== indices.length) {
    renderedWindowKey = winKey;
    layer.innerHTML = indices.map((pIdx, slotPos) => {
      const p = perfumes[pIdx];
      const geo = ARCH_SLOTS[slotPos];
      const active = pIdx === activeIndex;
      const src = escapeHtml(getBottleSrc(p, false));
      const code = String(pIdx + 1).padStart(2, '0');
      return `
        <button
          type="button"
          class="arch-slot ${active ? 'is-active' : ''}"
          data-pidx="${pIdx}"
          aria-pressed="${active ? 'true' : 'false'}"
          style="left:${geo.left}%; width:${geo.width}%; --slot-glow:${p.theme.glow}; --slot-accent:${p.theme.accent}; --bottle-h:${p.nicheH || '76%'};"
          onclick="selectPerfume(${pIdx}, false, true)"
          title="${escapeHtml(p.brand)} ${escapeHtml(p.name)} — ${escapeHtml(formatMoney(p.price))}"
          aria-label="Select ${escapeHtml(p.brand)} ${escapeHtml(p.name)}"
        >
          <div class="arch-dim-veil"></div>
          <div class="arch-light-wash"></div>
          <div class="arch-active-beam"></div>
          <div class="arch-floor-glow"></div>
          <div class="arch-floor-reflection">
            <img src="${src}" alt="" loading="eager" />
          </div>
          <div class="arch-contact-shadow"></div>
          <div class="arch-bottle-holder">
            <img src="${src}" alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)}" class="arch-bottle-img" loading="eager" />
          </div>
          <div class="arch-plaque">
            <p class="arch-plaque-num">${code} • ${escapeHtml(p.shortName)}</p>
            <p class="arch-plaque-price">${escapeHtml(formatMoney(p.price))}</p>
          </div>
        </button>
      `;
    }).join('');
  } else {
    // Only toggle classes so CSS blackout/spotlight transitions animate smoothly!
    layer.querySelectorAll('.arch-slot').forEach(btn => {
      const pIdx = Number(btn.getAttribute('data-pidx'));
      const isAct = pIdx === activeIndex;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }

  // Mobile strip shows all 13 — toggle class smoothly when already rendered
  const mobileStrip = document.getElementById('mobile-arch-strip');
  if (forceRebuild || mobileStrip.children.length !== perfumes.length) {
    mobileStrip.innerHTML = perfumes.map((p, idx) => {
      const active = idx === activeIndex;
      return `
        <button type="button" class="mobile-niche-card ${active ? 'is-active' : ''}"
          data-pidx="${idx}"
          aria-pressed="${active ? 'true' : 'false'}"
          style="--m-glow:${p.theme.niche}; --m-accent:${p.theme.accent};"
          onclick="selectPerfume(${idx})">
          <img src="${escapeHtml(getBottleSrc(p, false))}" alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)}" />
          <div style="margin-top:10px; width:100%;">
            <p style="font-size:9px; letter-spacing:0.18em; text-transform:uppercase; color:${p.theme.accent};">${escapeHtml(p.brand)}</p>
            <p class="font-serif" style="font-size:15px; font-weight:600; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(p.name)}</p>
            <p style="font-size:11px; color:rgba(255,255,255,0.78);">${escapeHtml(formatMoney(p.price))}</p>
          </div>
        </button>
      `;
    }).join('');
  } else {
    mobileStrip.querySelectorAll('.mobile-niche-card').forEach(btn => {
      const idx = Number(btn.getAttribute('data-pidx'));
      const isAct = idx === activeIndex;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }
}

function renderGalleryPills() {
  document.getElementById('gallery-pills').innerHTML = perfumes.map((p, i) => `
    <button type="button" class="quick-pill ${i === activeIndex ? 'active' : ''}" onclick="selectPerfume(${i})">
      <span class="pill-dot" style="background:${p.theme.accent};"></span>
      <span>${escapeHtml(p.name)}</span>
    </button>
  `).join('');
}

function selectSpecFormat(formatKey) {
  activeFormat = CONFIG.decantOptions.some(o => o.key === formatKey) ? formatKey : 'bottle';
  updateSpecAndStage();
}

function updateSpecAndStage() {
  const p = currentPerfume();
  applyTheme(p);

  const variant = getVariantDetails(p, activeFormat);

  document.getElementById('stage-badge').textContent = `${String(activeIndex + 1).padStart(2, '0')} • ${p.brand.toUpperCase()} — 3D STUDIO`;
  const stageImg = document.getElementById('stage-bottle-img');
  const nextSrc = getBottleSrc(p, true);
  if (stageImg.getAttribute('src') !== nextSrc) {
    stageImg.classList.remove('swap-anim');
    void stageImg.offsetWidth; // trigger reflow for smooth swap animation
    stageImg.src = nextSrc;
    stageImg.classList.add('swap-anim');
  }
  stageImg.alt = `${p.brand} ${p.name}`;
  document.getElementById('stage-photo-status').textContent = t('verifiedPhoto');

  document.getElementById('spec-brand').textContent = p.brand;
  document.getElementById('spec-size').textContent = `${p.size} • ${t('authenticBadge')}`;
  document.getElementById('spec-name').textContent = p.name;
  document.getElementById('spec-price').textContent = formatMoney(variant.price);
  document.getElementById('spec-format-chip').textContent = variant.fullLabel;
  document.getElementById('spec-desc').textContent = localize(p.desc);
  document.getElementById('spec-concentration').textContent = p.concentration;
  document.getElementById('spec-family').textContent = localize(p.family);
  document.getElementById('spec-season').textContent = localize(p.season);

  // Format selector pills (Full Bottle + 5ml / 10ml / 20ml Decants)
  document.getElementById('spec-format-pills').innerHTML = CONFIG.decantOptions.map(opt => {
    const v = getVariantDetails(p, opt.key);
    const active = opt.key === activeFormat;
    const label = opt.key === 'bottle' ? p.size : `${t('decantLabel')} ${opt.ml}ml`;
    return `
      <button type="button" class="format-pill ${active ? 'active' : ''}" onclick="selectSpecFormat('${opt.key}')" aria-pressed="${active ? 'true' : 'false'}">
        <span class="fp-size">${escapeHtml(label)}</span>
        <span class="fp-price">${escapeHtml(formatMoney(v.price))}</span>
      </button>
    `;
  }).join('');

  document.getElementById('spec-top').textContent = p.top;
  document.getElementById('spec-heart').textContent = p.heart;
  document.getElementById('spec-base').textContent = p.base;
  document.getElementById('spec-longevity-val').textContent = `${p.longevity}%`;
  document.getElementById('spec-sillage-val').textContent = `${p.sillage}%`;
  document.getElementById('spec-longevity-bar').style.width = `${p.longevity}%`;
  document.getElementById('spec-sillage-bar').style.width = `${p.sillage}%`;
}

function selectPerfume(index, goGallery = false, gentleScroll = false) {
  activeIndex = (index + perfumes.length) % perfumes.length;
  const curWin = GALLERY_WINDOWS[windowIdx];
  if (!curWin.includes(activeIndex)) {
    const foundWin = GALLERY_WINDOWS.findIndex(arr => arr.includes(activeIndex));
    if (foundWin !== -1) windowIdx = foundWin;
  }
  renderArchSlots();
  renderWindowControls();
  updateSpecAndStage();
  renderGalleryPills();

  // Smoothly keep active pill / mobile card visible inside horizontal scrollers
  requestAnimationFrame(() => {
    const activePill = document.querySelector('#gallery-pills .quick-pill.active');
    if (activePill) activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    const activeMobile = document.querySelector('#mobile-arch-strip .mobile-niche-card.is-active');
    if (activeMobile) activeMobile.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });

  if (goGallery) {
    switchView('gallery');
  } else if (gentleScroll && window.innerWidth <= 720) {
    document.getElementById('inspection-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==================== 3D DRAG TILT (fixed jitter & pointercancel) ==================== */
const stageWrap = document.getElementById('stage-perspective');
const stageCard = document.getElementById('stage-card-3d');
let dragging = false, startX = 0, startY = 0, rotX = 0, rotY = 0;

function stopDrag() {
  if (!dragging) return;
  dragging = false;
  stageCard.classList.remove('is-dragging');
}

stageWrap.addEventListener('pointerdown', e => {
  dragging = true;
  startX = e.clientX;
  startY = e.clientY;
  stageCard.classList.add('is-dragging');
});
window.addEventListener('pointermove', e => {
  if (!dragging) return;
  rotY += (e.clientX - startX) * 0.45;
  rotX = Math.max(-22, Math.min(22, rotX - (e.clientY - startY) * 0.35));
  startX = e.clientX;
  startY = e.clientY;
  stageCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
});
window.addEventListener('pointerup', stopDrag);
window.addEventListener('pointercancel', stopDrag);
stageWrap.addEventListener('dblclick', () => {
  rotX = 0;
  rotY = 0;
  stageCard.style.transform = '';
  stageCard.classList.remove('is-dragging');
});

/* ==================== COLLECTION & NOTES ==================== */
function setCardFormat(id, formatKey) {
  cardFormats[id] = CONFIG.decantOptions.some(o => o.key === formatKey) ? formatKey : 'bottle';
  renderCollection();
}

function renderCollection() {
  const q = searchText.trim().toLowerCase();
  const list = perfumes.filter(p => {
    const fOk = activeFilter === 'all' || p.cats.includes(activeFilter);
    const haystack = `${p.brand} ${p.name} ${p.concentration} ${p.top} ${p.heart} ${p.base} ${localize(p.family)} ${localize(p.season)} ${localize(p.desc)}`.toLowerCase();
    const qOk = !q || haystack.includes(q);
    return fOk && qOk;
  });

  const grid = document.getElementById('collection-grid');
  if (!list.length) {
    grid.innerHTML = `<p style="color:rgba(255,255,255,0.52); grid-column:1/-1; text-align:center; padding:48px 0;">${escapeHtml(t('noMatch'))}</p>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const idx = perfumes.findIndex(x => x.id === p.id);
    const fmt = cardFormats[p.id] || 'bottle';
    const v = getVariantDetails(p, fmt);
    const variantButtons = CONFIG.decantOptions.map(opt => {
      const lbl = opt.key === 'bottle' ? p.size.replace(' ML', 'ml') : `${opt.ml}ml`;
      return `<button type="button" class="cv-btn ${opt.key === fmt ? 'active' : ''}" onclick="setCardFormat('${p.id}', '${opt.key}')">${escapeHtml(lbl)}</button>`;
    }).join('');
    return `
      <div class="perfume-card glass">
        <div>
          <div class="card-visual" style="background:radial-gradient(ellipse at 50% 25%, ${p.theme.niche}, rgba(9,6,16,0.95));">
            <img src="${escapeHtml(getBottleSrc(p, false))}" alt="${escapeHtml(p.brand)} ${escapeHtml(p.name)}" loading="lazy" />
            <span class="card-conc-badge">${escapeHtml(p.concentration)}</span>
          </div>
          <div class="card-body">
            <div class="card-head">
              <div>
                <p class="card-brand" style="color:${p.theme.accent};">${escapeHtml(p.brand)}</p>
                <h3 class="card-title">${escapeHtml(p.name)}</h3>
              </div>
              <span class="card-price">${escapeHtml(formatMoney(v.price))}</span>
            </div>
            <p class="card-desc">${escapeHtml(localize(p.desc))}</p>
            <div class="card-variant-row" role="group" aria-label="${escapeHtml(t('formatLabel'))}">
              ${variantButtons}
            </div>
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn-accent" style="flex:1; padding:11px; border-radius:12px; background:${p.theme.accent}; color:#0b0714;" onclick="addToBag('${p.id}', '${fmt}')">${escapeHtml(t('addToBag'))}</button>
          <button type="button" class="btn-ghost" style="padding:11px 14px; border-radius:12px;" onclick="selectPerfume(${idx}, true)" title="${escapeHtml(t('viewInGallery'))}" aria-label="${escapeHtml(t('viewInGallery'))}">
            <i class="fa-solid fa-landmark"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderNotes() {
  document.getElementById('notes-grid').innerHTML = perfumes.map((p, idx) => `
    <div class="notes-card glass" onclick="selectPerfume(${idx}, true)">
      <img src="${escapeHtml(getBottleSrc(p, false))}" alt="${escapeHtml(p.name)}" loading="lazy" />
      <div style="min-width:0; display:flex; flex-direction:column; gap:4px;">
        <p style="font-size:9.5px; letter-spacing:0.2em; text-transform:uppercase; color:${p.theme.accent}; font-weight:600;">${escapeHtml(p.brand)} • ${escapeHtml(p.concentration)}</p>
        <h3 class="font-serif" style="font-size:21px; color:#fff; line-height:1.1;">${escapeHtml(p.name)}</h3>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.74);"><strong style="color:rgba(255,255,255,0.48);">${escapeHtml(t('topNote'))}:</strong> ${escapeHtml(p.top)}</p>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.74);"><strong style="color:rgba(255,255,255,0.48);">${escapeHtml(t('heartNote'))}:</strong> ${escapeHtml(p.heart)}</p>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.74);"><strong style="color:rgba(255,255,255,0.48);">${escapeHtml(t('baseNote'))}:</strong> ${escapeHtml(p.base)}</p>
      </div>
    </div>
  `).join('');
}

/* ==================== SHIPPING / LIVRAISON & COUPONS ==================== */
function populateShippingSelect() {
  const sel = document.getElementById('shipping-select');
  sel.innerHTML = CONFIG.shippingZones.map(z => {
    const feeTxt = z.fee === 0 ? t('freeLabel') : formatMoney(z.fee);
    return `<option value="${escapeHtml(z.id)}" ${z.id === shippingZoneId ? 'selected' : ''}>${escapeHtml(localize(z.label))} — ${escapeHtml(feeTxt)}</option>`;
  }).join('');
}

document.getElementById('shipping-select').addEventListener('change', e => {
  shippingZoneId = e.target.value;
  try { localStorage.setItem(STORAGE_SHIP_KEY, shippingZoneId); } catch (err) {}
  syncBag();
});

function calculateOrderTotals() {
  let subtotal = 0;
  bag.forEach(item => {
    const p = perfumes.find(x => x.id === item.id);
    if (!p) return;
    const v = getVariantDetails(p, item.format);
    subtotal += v.price * item.qty;
  });

  const zone = CONFIG.shippingZones.find(z => z.id === shippingZoneId) || CONFIG.shippingZones[0];
  let shipping = zone ? zone.fee : 0;
  if (zone && zone.freeOver > 0 && subtotal >= zone.freeOver) shipping = 0;

  let discount = 0;
  let validCoupon = null;
  let couponError = '';

  if (appliedCouponCode && CONFIG.coupons[appliedCouponCode]) {
    const c = CONFIG.coupons[appliedCouponCode];
    if (subtotal < (c.minSubtotal || 0)) {
      couponError = `${t('couponMinOrder')} ${formatMoney(c.minSubtotal)}`;
    } else {
      validCoupon = { code: appliedCouponCode, ...c };
      if (c.type === 'percent') discount = Math.round(subtotal * (c.value / 100));
      else if (c.type === 'fixed') discount = Math.min(subtotal, c.value);
      else if (c.type === 'freeship') shipping = 0;
    }
  }

  const finalTotal = Math.max(0, subtotal - discount + (subtotal > 0 ? shipping : 0));
  return { subtotal, discount, shipping: subtotal > 0 ? shipping : 0, finalTotal, validCoupon, couponError, zone };
}

document.getElementById('apply-coupon-btn').addEventListener('click', () => {
  const input = document.getElementById('coupon-input');
  const code = input.value.trim().toUpperCase();
  const feedback = document.getElementById('coupon-feedback');

  if (!code) {
    appliedCouponCode = '';
    try { localStorage.removeItem(STORAGE_COUPON_KEY); } catch (e) {}
    feedback.classList.add('hidden');
    syncBag();
    return;
  }

  const coupon = CONFIG.coupons[code];
  if (!coupon) {
    feedback.className = 'coupon-feedback err';
    feedback.innerHTML = `<span>${escapeHtml(t('couponInvalid'))}</span>`;
    return;
  }

  appliedCouponCode = code;
  try { localStorage.setItem(STORAGE_COUPON_KEY, code); } catch (e) {}
  syncBag();
  showToast(`${t('couponApplied')}: ${code}`);
});

document.getElementById('coupon-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('apply-coupon-btn').click();
  }
});

function removeCoupon() {
  appliedCouponCode = '';
  document.getElementById('coupon-input').value = '';
  try { localStorage.removeItem(STORAGE_COUPON_KEY); } catch (e) {}
  syncBag();
}

/* ==================== BAG & WHATSAPP CHECKOUT ==================== */
function addToBag(id, formatKey = 'bottle') {
  const p = perfumes.find(x => x.id === id);
  if (!p) return;
  const fmt = CONFIG.decantOptions.some(o => o.key === formatKey) ? formatKey : 'bottle';
  const existing = bag.find(i => i.id === id && i.format === fmt);
  if (existing) existing.qty = Math.min(99, existing.qty + 1);
  else bag.push({ id: p.id, format: fmt, qty: 1 });
  saveBag();
  syncBag();
  const v = getVariantDetails(p, fmt);
  showToast(`${t('addedToast')}: ${p.name} (${v.shortLabel})`);
}

function changeQty(id, formatKey, delta) {
  const item = bag.find(i => i.id === id && i.format === formatKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) bag = bag.filter(i => !(i.id === id && i.format === formatKey));
  saveBag();
  syncBag();
}

function syncBag() {
  const totalQty = bag.reduce((s, i) => s + i.qty, 0);
  document.getElementById('bag-badge').textContent = totalQty;

  const { subtotal, discount, shipping, finalTotal, validCoupon, couponError, zone } = calculateOrderTotals();

  document.getElementById('bag-subtotal').textContent = formatMoney(subtotal);
  document.getElementById('bag-shipping').textContent = shipping === 0 ? t('freeLabel') : formatMoney(shipping);
  document.getElementById('bag-total').textContent = formatMoney(finalTotal);

  const discountRow = document.getElementById('bag-discount-row');
  if (discount > 0 && validCoupon) {
    discountRow.classList.remove('hidden');
    document.getElementById('bag-coupon-tag').textContent = `(${validCoupon.code})`;
    document.getElementById('bag-discount').textContent = `-${formatMoney(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  const couponFeedback = document.getElementById('coupon-feedback');
  if (appliedCouponCode && CONFIG.coupons[appliedCouponCode]) {
    if (couponError) {
      couponFeedback.className = 'coupon-feedback err';
      couponFeedback.innerHTML = `<span>${escapeHtml(couponError)}</span><button type="button" class="coupon-remove-btn" onclick="removeCoupon()">${escapeHtml(t('couponRemove'))}</button>`;
    } else if (validCoupon) {
      couponFeedback.className = 'coupon-feedback ok';
      couponFeedback.innerHTML = `<span><i class="fa-solid fa-tag"></i> ${escapeHtml(validCoupon.code)} — ${escapeHtml(localize(validCoupon.label))}</span><button type="button" class="coupon-remove-btn" onclick="removeCoupon()">${escapeHtml(t('couponRemove'))}</button>`;
    }
  } else {
    couponFeedback.classList.add('hidden');
  }

  const freeNote = document.getElementById('free-ship-note');
  if (zone && zone.freeOver > 0 && subtotal < zone.freeOver && (!validCoupon || validCoupon.type !== 'freeship')) {
    freeNote.textContent = `${t('freeShipTip')} ${formatMoney(zone.freeOver)}`;
  } else {
    freeNote.textContent = '';
  }

  const el = document.getElementById('bag-items');
  if (!bag.length) {
    el.innerHTML = `<p style="text-align:center; color:rgba(255,255,255,0.45); font-size:13px; padding:54px 0;">${escapeHtml(t('bagEmpty'))}</p>`;
    return;
  }

  el.innerHTML = bag.map(i => {
    const p = perfumes.find(x => x.id === i.id);
    if (!p) return '';
    const v = getVariantDetails(p, i.format);
    return `
      <div class="bag-item glass">
        <div style="display:flex; align-items:center; gap:11px; min-width:0;">
          <img class="bag-thumb" src="${escapeHtml(getBottleSrc(p, false))}" alt="${escapeHtml(p.name)}" />
          <div style="min-width:0;">
            <p style="font-size:9px; letter-spacing:0.16em; text-transform:uppercase; color:rgba(255,255,255,0.52);">${escapeHtml(p.brand)}</p>
            <h4 class="font-serif" style="font-size:16px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(p.name)}</h4>
            <span class="bag-item-variant">${escapeHtml(v.fullLabel)}</span>
            <p style="font-size:11.5px; color:${p.theme.accent}; margin-top:2px;">${escapeHtml(formatMoney(v.price * i.qty))}</p>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:6px; background:rgba(0,0,0,0.48); border-radius:10px; padding:4px 8px; border:1px solid rgba(255,255,255,0.12); flex-shrink:0;">
          <button type="button" onclick="changeQty('${p.id}', '${i.format}', -1)" style="width:22px; height:22px; background:none; border:none; color:#ddd; cursor:pointer;" aria-label="Decrease quantity">-</button>
          <span style="font-size:12px; color:#fff; font-weight:600; min-width:14px; text-align:center;">${i.qty}</span>
          <button type="button" onclick="changeQty('${p.id}', '${i.format}', 1)" style="width:22px; height:22px; background:none; border:none; color:#ddd; cursor:pointer;" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join('');
}

const bagDrawer = document.getElementById('bag-drawer');
const bagBackdrop = document.getElementById('bag-backdrop');
const openBag = () => { bagDrawer.classList.add('open'); bagBackdrop.classList.remove('hidden'); };
const closeBag = () => { bagDrawer.classList.remove('open'); bagBackdrop.classList.add('hidden'); };
document.getElementById('open-bag-btn').addEventListener('click', openBag);
document.getElementById('close-bag-btn').addEventListener('click', closeBag);
bagBackdrop.addEventListener('click', closeBag);

document.getElementById('wa-order-btn').addEventListener('click', () => {
  if (!bag.length) return showToast(t('emptyBagToast'));
  const name = document.getElementById('bag-name').value.trim();
  const phone = document.getElementById('bag-phone').value.trim();
  const city = document.getElementById('bag-city').value.trim() || 'Morocco';

  if (!name || !phone) {
    showToast(t('missingInfoToast'));
    if (!name) document.getElementById('bag-name').focus();
    else document.getElementById('bag-phone').focus();
    return;
  }

  const { subtotal, discount, shipping, finalTotal, validCoupon, zone } = calculateOrderTotals();
  let msg = `${t('waGreeting')}\n\n`;
  bag.forEach(i => {
    const p = perfumes.find(x => x.id === i.id);
    if (!p) return;
    const v = getVariantDetails(p, i.format);
    msg += `• ${p.brand} ${p.name} [${v.fullLabel}] x${i.qty} — ${formatMoney(v.price * i.qty)}\n`;
  });
  msg += `\n${t('waSubtotal')}: ${formatMoney(subtotal)}\n`;
  if (validCoupon && discount > 0) {
    msg += `${t('waCoupon')} (${validCoupon.code}): -${formatMoney(discount)}\n`;
  } else if (validCoupon && validCoupon.type === 'freeship') {
    msg += `${t('waCoupon')} (${validCoupon.code}): ${t('freeLabel')}\n`;
  }
  msg += `${t('waShipping')} (${zone ? localize(zone.label) : ''}): ${shipping === 0 ? t('freeLabel') : formatMoney(shipping)}\n`;
  msg += `${t('waTotal')}: ${formatMoney(finalTotal)}\n`;
  msg += `\n${t('waCustomer')}:\n${t('waName')}: ${name}\n${t('waPhone')}: ${phone}\n${t('waAddress')}: ${city}\n${t('waPayment')}`;

  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
});

/* ==================== CONTACT FORM (explicit element IDs) ==================== */
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const city = document.getElementById('contact-city').value.trim();
  const note = document.getElementById('contact-message').value.trim();
  const msg = `${t('waContactGreeting')}\n${t('waName')}: ${name}\n${t('waPhone')}: ${city}\n\n${note}`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
});

/* ==================== NAVIGATION, SEARCH & FILTERS ==================== */
function switchView(tab) {
  const target = document.getElementById(`view-${tab}`);
  if (!target) return;
  document.querySelectorAll('.view-panel').forEach(v => v.classList.add('hidden'));
  target.classList.remove('hidden');
  document.querySelectorAll('.nav-tab').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-tab') === tab));
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-tab') === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobile(force) {
  const m = document.getElementById('mobile-drawer');
  const toggle = document.getElementById('mobile-toggle');
  const open = typeof force === 'boolean' ? force : !m.classList.contains('open');
  m.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

document.getElementById('mobile-toggle').addEventListener('click', e => {
  e.stopPropagation();
  toggleMobile();
});
document.addEventListener('click', e => {
  const header = document.getElementById('site-header');
  if (!header.contains(e.target)) toggleMobile(false);
});

document.getElementById('niche-prev').addEventListener('click', () => setWindow(windowIdx - 1));
document.getElementById('niche-next').addEventListener('click', () => setWindow(windowIdx + 1));
document.getElementById('stage-add-btn').addEventListener('click', () => addToBag(currentPerfume().id, activeFormat));

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.getAttribute('data-filter');
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderCollection();
  });
});

document.getElementById('collection-search').addEventListener('input', e => {
  searchText = e.target.value;
  renderCollection();
});

window.addEventListener('scroll', () => {
  document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 36);
});

/* ==================== LOCKED OWNER-ONLY PHOTO TOOL (disabled unless adminPinHash is set) ==================== */
const photoModal = document.getElementById('photo-modal');

async function sha256Hex(text) {
  const enc = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', enc);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function openOwnerPhotoTool() {
  if (!CONFIG.adminPinHash) return; // Fully locked for all public builds
  if (!ownerUnlocked) {
    const pin = window.prompt('Owner PIN:');
    if (!pin) return;
    const hex = await sha256Hex(pin);
    if (hex !== CONFIG.adminPinHash) return showToast('Access denied');
    ownerUnlocked = true;
  }
  const p = currentPerfume();
  photoEditId = p.id;
  document.getElementById('photo-modal-title').textContent = `${p.brand} — ${p.name}`;
  document.getElementById('photo-url-input').value = customPhotos[p.id] || '';
  document.getElementById('photo-file-input').value = '';
  photoModal.classList.remove('hidden');
  photoModal.setAttribute('aria-hidden', 'false');
}

const closePhotoModal = () => {
  photoModal.classList.add('hidden');
  photoModal.setAttribute('aria-hidden', 'true');
};
document.getElementById('close-photo-modal').addEventListener('click', closePhotoModal);
photoModal.addEventListener('click', e => { if (e.target === photoModal) closePhotoModal(); });

function compressImageToDataUrl(file, maxW = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Read error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.88));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

document.getElementById('save-photo-btn').addEventListener('click', async () => {
  if (!ownerUnlocked || !photoEditId) return;
  const file = document.getElementById('photo-file-input').files[0];
  const url = document.getElementById('photo-url-input').value.trim();

  const commit = src => {
    const clean = safeImageUrl(src);
    if (!clean) return showToast('Invalid image URL');
    customPhotos[photoEditId] = clean;
    try {
      localStorage.setItem(STORAGE_PHOTOS_KEY, JSON.stringify(customPhotos));
    } catch (e) {
      return showToast('Storage limit reached');
    }
    renderArchSlots();
    updateSpecAndStage();
    renderCollection();
    renderNotes();
    syncBag();
    closePhotoModal();
    showToast('Owner preview updated');
  };

  if (file) {
    if (file.size > 6 * 1024 * 1024) return showToast('Image too large (max 6MB)');
    // Optional Cloudinary public upload so image becomes visible to ALL customers
    if (CONFIG.cloudinary?.cloudName && CONFIG.cloudinary?.uploadPreset) {
      try {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('upload_preset', CONFIG.cloudinary.uploadPreset);
        const res = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(CONFIG.cloudinary.cloudName)}/image/upload`, { method: 'POST', body: fd });
        const data = await res.json();
        if (data.secure_url) return commit(data.secure_url);
      } catch (err) {
        return showToast('Upload failed');
      }
    }
    try {
      const compressed = await compressImageToDataUrl(file);
      commit(compressed);
    } catch (err) {
      showToast('Invalid image file');
    }
  } else if (url) {
    commit(url);
  } else {
    showToast('Select a file or enter a URL');
  }
});

document.getElementById('reset-photo-btn').addEventListener('click', () => {
  if (!ownerUnlocked || !photoEditId) return;
  delete customPhotos[photoEditId];
  try { localStorage.setItem(STORAGE_PHOTOS_KEY, JSON.stringify(customPhotos)); } catch (e) {}
  renderArchSlots();
  updateSpecAndStage();
  renderCollection();
  renderNotes();
  syncBag();
  closePhotoModal();
  showToast('Restored studio photo');
});

/* ==================== AMBIENT DUST PARTICLES ==================== */
function initDust() {
  const c = document.getElementById('dust-canvas');
  const ctx = c.getContext('2d');
  if (!ctx) return;
  let w = c.width = window.innerWidth;
  let h = c.height = window.innerHeight;
  const dots = Array.from({ length: 30 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.5 + 0.5,
    vy: -(Math.random() * 0.25 + 0.08)
  }));
  window.addEventListener('resize', () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  });
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#cbb8f0';
    dots.forEach(d => {
      d.y += d.vy;
      if (d.y < 0) { d.y = h; d.x = Math.random() * w; }
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

/* ==================== TOAST & KEYBOARD ==================== */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeBag();
    closePhotoModal();
    toggleMobile(false);
    return;
  }
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    openOwnerPhotoTool();
    return;
  }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
  if (!document.getElementById('view-gallery').classList.contains('hidden')) {
    if (e.key === 'ArrowRight') selectPerfume(activeIndex + 1);
    if (e.key === 'ArrowLeft') selectPerfume(activeIndex - 1);
  }
});

/* ==================== BOOT ==================== */
document.getElementById('footer-year').textContent = String(new Date().getFullYear());
document.getElementById('contact-wa-link').href = `https://wa.me/${CONFIG.whatsappNumber}`;
document.getElementById('contact-ig-link').href = CONFIG.instagramUrl;
if (appliedCouponCode) document.getElementById('coupon-input').value = appliedCouponCode;

initDust();
applyLanguage(lang);
selectPerfume(0);
