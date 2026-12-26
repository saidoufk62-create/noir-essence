const CONFIG = window.SITE_CONFIG || {
  brandName: 'NOIR & ESSENCE',
  whatsappNumber: '212600000000', // Digits only with country code
  instagramHandle: '@noirandessence.ma',
  currency: 'DH',
  deliveryLabel: 'Nationwide Morocco'
};

const STORAGE_KEY = 'noir_essence_custom_photos_v2';

// Exact % coordinates calibrated to gallery_backdrop.webp (1344x756)
const ARCH_SLOTS = [
  { left: 17.2,  width: 12.2 },
  { left: 33.85, width: 12.8 },
  { left: 49.9,  width: 13.0 },
  { left: 66.2,  width: 12.2 },
  { left: 82.0,  width: 12.2 },
];

// 3 curated windows keeping all 5 arches beautifully full across all 13 fragrances
const GALLERY_WINDOWS = [
  [0, 1, 2, 3, 4],     // Dior, Chanel, Tom Ford, YSL, JPG Le Male Elixir
  [5, 6, 7, 8, 9],     // Khamrah, Paradise Garden, SWY Intensely, SWY Absolutely, Afnan 9PM
  [9, 10, 11, 12, 4],  // Complete Afnan 9PM Quartet + JPG Le Male Elixir centerpiece
];

const perfumes = [
  {
    id: 'sauvage-elixir', brand: 'Dior', shortName: 'Sauvage Elixir', name: 'Sauvage Elixir',
    size: '60 ML', price: 1650, cats: ['designer', 'fresh'],
    img: './assets/perfumes/sauvage-elixir.webp', nicheH: '72%',
    desc: 'Concentrated midnight-indigo spicy elixir laced with warm nutmeg, cinnamon, lavender, and smooth sandalwood.',
    top: 'Cinnamon, Nutmeg, Cardamom', heart: 'Lavender', base: 'Licorice, Sandalwood',
    longevity: 96, sillage: 95,
    theme: { bgTop: '#0b1433', bgMid: '#070b1a', bgBottom: '#030408', accent: '#7596ff', glow: 'rgba(76,114,255,0.42)', niche: 'rgba(92,132,255,0.34)' }
  },
  {
    id: 'bleu-de-chanel', brand: 'Chanel', shortName: 'Bleu de Chanel', name: 'Bleu de Chanel Parfum',
    size: '100 ML', price: 1550, cats: ['designer', 'fresh'],
    img: './assets/perfumes/bleu-de-chanel.webp', nicheH: '68%',
    desc: 'Deep navy architectural bottle with crisp lemon zest, aromatic lavender, and creamy New Caledonian sandalwood.',
    top: 'Lemon Zest, Bergamot, Mint', heart: 'Lavender', base: 'Cedar, Sandalwood',
    longevity: 88, sillage: 82,
    theme: { bgTop: '#09182e', bgMid: '#060f1d', bgBottom: '#03070e', accent: '#d8b44c', glow: 'rgba(38,98,184,0.44)', niche: 'rgba(54,116,204,0.32)' }
  },
  {
    id: 'tom-ford-oud-wood', brand: 'Tom Ford', shortName: 'Oud Wood', name: 'Oud Wood',
    size: '100 ML', price: 2650, cats: ['designer', 'fresh'],
    img: './assets/perfumes/tom-ford-oud-wood.webp', nicheH: '74%',
    desc: 'Smoky espresso Private Blend icon crafted with rare exotic oud, cardamom, rosewood, and warm amber.',
    top: 'Rosewood, Cardamom', heart: 'Oud, Sandalwood', base: 'Vanilla, Amber',
    longevity: 82, sillage: 78,
    theme: { bgTop: '#1f1611', bgMid: '#120d0a', bgBottom: '#070504', accent: '#cfa06b', glow: 'rgba(150,96,54,0.42)', niche: 'rgba(176,122,74,0.32)' }
  },
  {
    id: 'ysl-y-le-parfum', brand: 'Yves Saint Laurent', shortName: 'Y Le Parfum', name: 'Y Le Parfum',
    size: '100 ML', price: 1380, cats: ['designer', 'fresh'],
    img: './assets/perfumes/ysl-y-le-parfum.webp', nicheH: '78%',
    desc: 'Sleek midnight-blue lacquered flacon slashed with a silver Y, pairing crisp apple, sage, and rich tonka bean.',
    top: 'Apple, Aldehydes, Grapefruit', heart: 'Sage, Lavender', base: 'Tonka Bean',
    longevity: 89, sillage: 86,
    theme: { bgTop: '#111622', bgMid: '#090c13', bgBottom: '#040508', accent: '#d4dce8', glow: 'rgba(165,185,220,0.30)', niche: 'rgba(130,152,190,0.28)' }
  },
  {
    id: 'jpg-le-male-elixir', brand: 'Jean Paul Gaultier', shortName: 'Le Male Elixir', name: 'Le Male Elixir',
    size: '125 ML', price: 1290, cats: ['designer', 'sweet'],
    img: './assets/perfumes/jpg-le-male-elixir.webp',
    stageImg: './assets/perfumes/jpg-le-male-elixir-set.webp', nicheH: '82%',
    desc: 'Sculptural golden torso paired with its iconic ribbed tin canister — rich honey, benzoin, vanilla, and tobacco.',
    top: 'Lavender, Mint', heart: 'Vanilla, Benzoin', base: 'Honey, Tonka Bean, Tobacco',
    longevity: 95, sillage: 92,
    theme: { bgTop: '#2b1c06', bgMid: '#181004', bgBottom: '#090602', accent: '#f2bd46', glow: 'rgba(240,185,66,0.42)', niche: 'rgba(232,168,48,0.34)' }
  },
  {
    id: 'lattafa-khamrah', brand: 'Lattafa', shortName: 'Khamrah', name: 'Khamrah',
    size: '100 ML', price: 380, cats: ['sweet'],
    img: './assets/perfumes/lattafa-khamrah.webp', nicheH: '68%',
    desc: 'Heavy cognac crystal flacon layered with spiced cinnamon, sweet dates, praline, vanilla, and warm myrrh.',
    top: 'Cinnamon, Nutmeg, Bergamot', heart: 'Dates, Praline', base: 'Vanilla, Myrrh',
    longevity: 94, sillage: 91,
    theme: { bgTop: '#2c170b', bgMid: '#180d06', bgBottom: '#0a0503', accent: '#e7a467', glow: 'rgba(222,134,58,0.42)', niche: 'rgba(216,128,58,0.34)' }
  },
  {
    id: 'jpg-paradise-garden', brand: 'Jean Paul Gaultier', shortName: 'Paradise Garden', name: 'Le Beau Paradise Garden',
    size: '125 ML', price: 1250, cats: ['designer', 'fresh'],
    img: './assets/perfumes/jpg-paradise-garden.webp', nicheH: '80%',
    desc: 'Emerald botanical torso embroidered with tropical foliage, blending mint, green fig, coconut, and sandalwood.',
    top: 'Green Notes, Watery Notes, Mint', heart: 'Coconut, Fig', base: 'Sandalwood',
    longevity: 85, sillage: 84,
    theme: { bgTop: '#06261d', bgMid: '#041611', bgBottom: '#020a08', accent: '#35daa9', glow: 'rgba(45,212,164,0.38)', niche: 'rgba(38,195,148,0.32)' }
  },
  {
    id: 'swy-intensely', brand: 'Giorgio Armani', shortName: 'SWY Intensely', name: 'Stronger With You Intensely',
    size: '100 ML', price: 1180, cats: ['designer', 'sweet'],
    img: './assets/perfumes/swy-intensely.webp', nicheH: '72%',
    desc: 'Radiant amber-copper flacon fusing pink pepper, toffee, spiced cinnamon, lavender, and smooth vanilla.',
    top: 'Pink Pepper, Juniper', heart: 'Toffee, Cinnamon, Lavender', base: 'Vanilla, Amber',
    longevity: 93, sillage: 90,
    theme: { bgTop: '#2e110c', bgMid: '#190906', bgBottom: '#0a0302', accent: '#e87346', glow: 'rgba(218,86,48,0.44)', niche: 'rgba(218,98,52,0.34)' }
  },
  {
    id: 'swy-absolutely', brand: 'Giorgio Armani', shortName: 'SWY Absolutely', name: 'Stronger With You Absolutely',
    size: '100 ML', price: 1240, cats: ['designer', 'sweet'],
    img: './assets/perfumes/swy-absolutely.webp', nicheH: '72%',
    desc: 'Smoky lacquered cognac edition wrapping rum, bergamot, roasted chestnut, and Madagascar vanilla.',
    top: 'Rum, Elemi, Bergamot', heart: 'Lavender', base: 'Madagascar Vanilla, Chestnut',
    longevity: 94, sillage: 89,
    theme: { bgTop: '#24130b', bgMid: '#140a06', bgBottom: '#080402', accent: '#dfa355', glow: 'rgba(182,108,42,0.40)', niche: 'rgba(188,116,52,0.32)' }
  },
  {
    id: 'afnan-9pm', brand: 'Afnan', shortName: '9PM', name: '9PM',
    size: '100 ML', price: 360, cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm.webp', nicheH: '80%',
    desc: 'Sleek monochrome-silver evening icon combining crisp apple, cinnamon, orange blossom, and creamy vanilla.',
    top: 'Apple, Cinnamon, Lavender', heart: 'Orange Blossom', base: 'Vanilla, Tonka Bean',
    longevity: 91, sillage: 89,
    theme: { bgTop: '#161129', bgMid: '#0d0918', bgBottom: '#06040a', accent: '#c5cddb', glow: 'rgba(165,175,205,0.34)', niche: 'rgba(148,158,185,0.28)' }
  },
  {
    id: 'afnan-9pm-rebel', brand: 'Afnan', shortName: '9PM Rebel', name: '9PM Rebel',
    size: '100 ML', price: 450, cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm-rebel.webp', nicheH: '80%',
    desc: 'Crimson ruby statement bursting with pineapple, mandarin, caramel, crisp apple, and dry oakmoss.',
    top: 'Mandarin, Pineapple, Apple', heart: 'Cedarwood, Oakmoss', base: 'Vanilla, Caramel',
    longevity: 92, sillage: 91,
    theme: { bgTop: '#2e0910', bgMid: '#190509', bgBottom: '#0a0204', accent: '#f24a64', glow: 'rgba(224,42,74,0.44)', niche: 'rgba(218,48,78,0.34)' }
  },
  {
    id: 'afnan-9pm-elixir', brand: 'Afnan', shortName: '9PM Elixir', name: '9PM Elixir',
    size: '100 ML', price: 490, cats: ['afnan', 'sweet'],
    img: './assets/perfumes/afnan-9pm-elixir.webp', nicheH: '80%',
    desc: 'Smoked copper-and-obsidian Extrait blending spiced cardamom, nutmeg, supple leather, and warm labdanum.',
    top: 'Cardamom, Nutmeg, Elemi', heart: 'Lavender, Leather', base: 'Vanilla, Labdanum',
    longevity: 95, sillage: 93,
    theme: { bgTop: '#261009', bgMid: '#140805', bgBottom: '#080302', accent: '#e0a94c', glow: 'rgba(204,114,44,0.42)', niche: 'rgba(196,108,48,0.34)' }
  },
  {
    id: 'afnan-9pm-dive', brand: 'Afnan', shortName: '9PM Dive', name: '9PM Dive',
    size: '100 ML', price: 390, cats: ['afnan', 'fresh'],
    img: './assets/perfumes/afnan-9pm-dive.webp', nicheH: '80%',
    desc: 'Vibrant oceanic sapphire & cyan freshness built on lemon, mint, black currant, apple, and woody incense.',
    top: 'Lemon, Mint, Black Currant', heart: 'Apple, Incense', base: 'Cedar, Sandalwood',
    longevity: 86, sillage: 83,
    theme: { bgTop: '#07222b', bgMid: '#041419', bgBottom: '#02090c', accent: '#36c9eb', glow: 'rgba(50,200,235,0.42)', niche: 'rgba(42,182,224,0.34)' }
  }
];

let customPhotos = {};
try { customPhotos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) {}

let activeIndex = 0;
let windowIdx = 0;
let activeFilter = 'all';
let searchText = '';
let bag = [];
let photoEditId = null;

const currentPerfume = () => perfumes[activeIndex];
const getBottleSrc = (p, forStage = false) => {
  if (customPhotos[p.id]) return customPhotos[p.id];
  return (forStage && p.stageImg) ? p.stageImg : p.img;
};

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
  document.getElementById('gallery-window-label').textContent = `Window ${windowIdx + 1} / ${GALLERY_WINDOWS.length}`;
  document.getElementById('win-dots').innerHTML = GALLERY_WINDOWS.map((_, i) => `
    <button class="win-dot ${i === windowIdx ? 'active' : ''}" onclick="setWindow(${i})" aria-label="Show gallery window ${i + 1}"></button>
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

function renderArchSlots() {
  const indices = GALLERY_WINDOWS[windowIdx];
  const layer = document.getElementById('arch-slots-layer');
  layer.innerHTML = indices.map((pIdx, slotPos) => {
    const p = perfumes[pIdx];
    const geo = ARCH_SLOTS[slotPos];
    const active = pIdx === activeIndex;
    const src = getBottleSrc(p, false);
    const code = String(pIdx + 1).padStart(2, '0');
    return `
      <button
        class="arch-slot ${active ? 'is-active' : ''}"
        style="left:${geo.left}%; width:${geo.width}%; --slot-glow:${p.theme.glow}; --slot-accent:${p.theme.accent}; --bottle-h:${p.nicheH || '76%'};"
        onclick="selectPerfume(${pIdx}, false, true)"
        title="${p.brand} ${p.name} — ${p.price.toLocaleString()} DH"
        aria-label="Select ${p.brand} ${p.name}"
      >
        <div class="arch-light-wash"></div>
        <div class="arch-active-beam"></div>
        <div class="arch-floor-glow"></div>
        <div class="arch-floor-reflection">
          <img src="${src}" alt="" loading="eager" />
        </div>
        <div class="arch-contact-shadow"></div>
        <div class="arch-bottle-holder">
          <img src="${src}" alt="${p.brand} ${p.name}" class="arch-bottle-img" loading="eager" />
        </div>
        <div class="arch-plaque">
          <p class="arch-plaque-num">${code} • ${p.shortName}</p>
          <p class="arch-plaque-price">${p.price.toLocaleString()} DH</p>
        </div>
      </button>
    `;
  }).join('');

  // Mobile strip shows all 13 seamlessly
  document.getElementById('mobile-arch-strip').innerHTML = perfumes.map((p, idx) => `
    <button class="mobile-niche-card ${idx === activeIndex ? 'is-active' : ''}"
      style="--m-glow:${p.theme.niche}; --m-accent:${p.theme.accent};"
      onclick="selectPerfume(${idx})">
      <img src="${getBottleSrc(p, false)}" alt="${p.brand} ${p.name}" />
      <div style="margin-top:10px; width:100%;">
        <p style="font-size:9px; letter-spacing:0.2em; text-transform:uppercase; color:${p.theme.accent};">${p.brand}</p>
        <p class="font-serif" style="font-size:15px; font-weight:600; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</p>
        <p style="font-size:11px; color:rgba(255,255,255,0.72);">${p.price.toLocaleString()} DH</p>
      </div>
    </button>
  `).join('');
}

function renderGalleryPills() {
  document.getElementById('gallery-pills').innerHTML = perfumes.map((p, i) => `
    <button class="quick-pill ${i === activeIndex ? 'active' : ''}" onclick="selectPerfume(${i})">
      <span class="pill-dot" style="background:${p.theme.accent};"></span>
      <span>${p.name}</span>
    </button>
  `).join('');
}

function updateSpecAndStage() {
  const p = currentPerfume();
  applyTheme(p);

  document.getElementById('stage-badge').textContent = `${String(activeIndex + 1).padStart(2, '0')} • ${p.brand.toUpperCase()} — 3D STUDIO`;
  const stageImg = document.getElementById('stage-bottle-img');
  stageImg.src = getBottleSrc(p, true);
  stageImg.alt = `${p.brand} ${p.name}`;
  document.getElementById('stage-photo-status').textContent = customPhotos[p.id] ? 'Custom Uploaded Photo' : 'Verified Studio Photo';

  document.getElementById('spec-brand').textContent = p.brand;
  document.getElementById('spec-size').textContent = `${p.size} • ORIGINAL`;
  document.getElementById('spec-name').textContent = p.name;
  document.getElementById('spec-price').textContent = `${p.price.toLocaleString()} DH`;
  document.getElementById('spec-desc').textContent = p.desc;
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
  // Auto-switch window if chosen bottle isn't currently displayed in the 5 arches
  const curWin = GALLERY_WINDOWS[windowIdx];
  if (!curWin.includes(activeIndex)) {
    const foundWin = GALLERY_WINDOWS.findIndex(arr => arr.includes(activeIndex));
    if (foundWin !== -1) windowIdx = foundWin;
  }
  renderArchSlots();
  renderWindowControls();
  updateSpecAndStage();
  renderGalleryPills();
  if (goGallery) switchView('gallery');
  else if (gentleScroll && window.innerWidth > 720) {
    // tiny nudge only if stage is well off-screen? Keep hero visible so user watches lighting shift!
  }
}

// 3D drag tilt
const stageWrap = document.getElementById('stage-perspective');
const stageCard = document.getElementById('stage-card-3d');
let dragging = false, startX = 0, startY = 0, rotX = 0, rotY = 0;
stageWrap.addEventListener('pointerdown', e => { dragging = true; startX = e.clientX; startY = e.clientY; });
window.addEventListener('pointermove', e => {
  if (!dragging) return;
  rotY += (e.clientX - startX) * 0.45;
  rotX = Math.max(-22, Math.min(22, rotX - (e.clientY - startY) * 0.35));
  startX = e.clientX; startY = e.clientY;
  stageCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
});
window.addEventListener('pointerup', () => { dragging = false; });

// Collection
function renderCollection() {
  const q = searchText.trim().toLowerCase();
  const list = perfumes.filter(p => {
    const fOk = activeFilter === 'all' || p.cats.includes(activeFilter);
    const qOk = !q || `${p.brand} ${p.name} ${p.top} ${p.heart} ${p.base}`.toLowerCase().includes(q);
    return fOk && qOk;
  });
  document.getElementById('collection-grid').innerHTML = list.map(p => {
    const idx = perfumes.findIndex(x => x.id === p.id);
    return `
      <div class="perfume-card glass" style="border-color:rgba(255,255,255,0.12);">
        <div>
          <div class="card-visual" style="background:radial-gradient(ellipse at 50% 25%, ${p.theme.niche}, rgba(6,7,11,0.94));">
            <img src="${getBottleSrc(p, false)}" alt="${p.brand} ${p.name}" loading="lazy" />
            <button class="card-photo-btn" onclick="openPhotoManager('${p.id}')">
              <i class="fa-solid fa-camera" style="margin-right:4px;"></i>Photo
            </button>
          </div>
          <div class="card-body">
            <div class="card-head">
              <div>
                <p class="card-brand" style="color:${p.theme.accent};">${p.brand}</p>
                <h3 class="card-title">${p.name}</h3>
              </div>
              <span class="card-price">${p.price.toLocaleString()} DH</span>
            </div>
            <p class="card-desc">${p.desc}</p>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn-accent" style="flex:1; padding:11px; border-radius:12px; background:${p.theme.accent};" onclick="addToBag('${p.id}')">Add to Bag</button>
          <button class="btn-ghost" style="padding:11px 14px; border-radius:12px;" onclick="selectPerfume(${idx}, true)" title="View in Gallery">
            <i class="fa-solid fa-landmark"></i>
          </button>
        </div>
      </div>
    `;
  }).join('') || `<p style="color:rgba(255,255,255,0.5); grid-column:1/-1; text-align:center; padding:48px 0;">No fragrances match your search.</p>`;
}

function renderNotes() {
  document.getElementById('notes-grid').innerHTML = perfumes.map(p => `
    <div class="notes-card glass">
      <img src="${getBottleSrc(p, false)}" alt="${p.name}" loading="lazy" />
      <div style="min-width:0; display:flex; flex-direction:column; gap:5px;">
        <p style="font-size:9.5px; letter-spacing:0.22em; text-transform:uppercase; color:${p.theme.accent}; font-weight:600;">${p.brand}</p>
        <h3 class="font-serif" style="font-size:22px; color:#fff; line-height:1.1;">${p.name}</h3>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.72);"><strong style="color:rgba(255,255,255,0.45);">Top:</strong> ${p.top}</p>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.72);"><strong style="color:rgba(255,255,255,0.45);">Heart:</strong> ${p.heart}</p>
        <p style="font-size:11.5px; color:rgba(255,255,255,0.72);"><strong style="color:rgba(255,255,255,0.45);">Base:</strong> ${p.base}</p>
      </div>
    </div>
  `).join('');
}

// Photo manager modal
const photoModal = document.getElementById('photo-modal');
function openPhotoManager(id) {
  photoEditId = id;
  const p = perfumes.find(x => x.id === id);
  document.getElementById('photo-modal-title').textContent = `${p.brand} — ${p.name}`;
  document.getElementById('photo-url-input').value = customPhotos[id] || '';
  document.getElementById('photo-file-input').value = '';
  photoModal.classList.add('open');
}
const closePhotoModal = () => photoModal.classList.remove('open');
document.getElementById('close-photo-modal').addEventListener('click', closePhotoModal);
photoModal.addEventListener('click', e => { if (e.target === photoModal) closePhotoModal(); });

document.getElementById('save-photo-btn').addEventListener('click', () => {
  if (!photoEditId) return;
  const file = document.getElementById('photo-file-input').files[0];
  const url = document.getElementById('photo-url-input').value.trim();
  const commit = src => {
    customPhotos[photoEditId] = src;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(customPhotos)); } catch (e) {}
    renderArchSlots();
    updateSpecAndStage();
    renderCollection();
    renderNotes();
    syncBag();
    closePhotoModal();
    showToast('Custom photo saved');
  };
  if (file) {
    const reader = new FileReader();
    reader.onload = () => commit(reader.result);
    reader.readAsDataURL(file);
  } else if (url) {
    commit(url);
  }
});

document.getElementById('reset-photo-btn').addEventListener('click', () => {
  if (!photoEditId) return;
  delete customPhotos[photoEditId];
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(customPhotos)); } catch (e) {}
  renderArchSlots();
  updateSpecAndStage();
  renderCollection();
  renderNotes();
  syncBag();
  closePhotoModal();
  showToast('Restored verified studio photo');
});

// Navigation & Filters
function switchView(tab) {
  document.querySelectorAll('.view-panel').forEach(v => v.classList.add('hidden'));
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-tab') === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function toggleMobile(force) {
  const m = document.getElementById('mobile-drawer');
  if (typeof force === 'boolean') m.classList.toggle('open', force);
  else m.classList.toggle('open');
}
document.getElementById('mobile-toggle').addEventListener('click', () => toggleMobile());

document.getElementById('niche-prev').addEventListener('click', () => setWindow(windowIdx - 1));
document.getElementById('niche-next').addEventListener('click', () => setWindow(windowIdx + 1));
document.getElementById('stage-add-btn').addEventListener('click', () => addToBag(currentPerfume().id));

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.getAttribute('data-filter');
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderCollection();
  });
});
document.getElementById('collection-search').addEventListener('input', e => { searchText = e.target.value; renderCollection(); });

window.addEventListener('scroll', () => {
  document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 36);
});

// Bag
function addToBag(id) {
  const p = perfumes.find(x => x.id === id);
  if (!p) return;
  const found = bag.find(i => i.id === id);
  if (found) found.qty += 1;
  else bag.push({ id: p.id, brand: p.brand, name: p.name, price: p.price, theme: p.theme, qty: 1 });
  syncBag();
  showToast(`Added "${p.name}" to bag`);
}
function changeQty(id, d) {
  const item = bag.find(i => i.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) bag = bag.filter(i => i.id !== id);
  syncBag();
}
function syncBag() {
  document.getElementById('bag-badge').textContent = bag.reduce((s, i) => s + i.qty, 0);
  const total = bag.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('bag-total').textContent = `${total.toLocaleString()} DH`;
  const el = document.getElementById('bag-items');
  if (!bag.length) {
    el.innerHTML = `<p style="text-align:center; color:rgba(255,255,255,0.42); font-size:13px; padding:64px 0;">Your bag is empty.</p>`;
    return;
  }
  el.innerHTML = bag.map(i => {
    const p = perfumes.find(x => x.id === i.id);
    return `
      <div class="bag-item glass">
        <div style="display:flex; align-items:center; gap:12px; min-width:0;">
          <img class="bag-thumb" src="${getBottleSrc(p, false)}" alt="${i.name}" />
          <div style="min-width:0;">
            <p style="font-size:9px; letter-spacing:0.18em; text-transform:uppercase; color:rgba(255,255,255,0.5);">${i.brand}</p>
            <h4 class="font-serif" style="font-size:16px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${i.name}</h4>
            <p style="font-size:11.5px; color:${i.theme.accent};">${i.price.toLocaleString()} DH</p>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:6px; background:rgba(0,0,0,0.48); border-radius:10px; padding:4px 8px; border:1px solid rgba(255,255,255,0.1);">
          <button onclick="changeQty('${i.id}', -1)" style="width:22px; height:22px; background:none; border:none; color:#ddd; cursor:pointer;">-</button>
          <span style="font-size:12px; color:#fff; font-weight:600; min-width:14px; text-align:center;">${i.qty}</span>
          <button onclick="changeQty('${i.id}', 1)" style="width:22px; height:22px; background:none; border:none; color:#ddd; cursor:pointer;">+</button>
        </div>
      </div>
    `;
  }).join('');
}

const bagDrawer = document.getElementById('bag-drawer');
const bagBackdrop = document.getElementById('bag-backdrop');
document.getElementById('open-bag-btn').addEventListener('click', () => { bagDrawer.classList.add('open'); bagBackdrop.classList.remove('hidden'); });
const closeBag = () => { bagDrawer.classList.remove('open'); bagBackdrop.classList.add('hidden'); };
document.getElementById('close-bag-btn').addEventListener('click', closeBag);
bagBackdrop.addEventListener('click', closeBag);

document.getElementById('wa-order-btn').addEventListener('click', () => {
  if (!bag.length) return showToast('Your bag is empty!');
  const name = document.getElementById('bag-name').value.trim() || 'Guest';
  const city = document.getElementById('bag-city').value.trim() || 'Morocco';
  const total = bag.reduce((s, i) => s + i.price * i.qty, 0);
  let msg = `Hello NOIR & ESSENCE! Order:\n\n`;
  bag.forEach(i => { msg += `• ${i.brand} ${i.name} (x${i.qty}) — ${(i.price * i.qty).toLocaleString()} DH\n`; });
  msg += `\nTotal: ${total.toLocaleString()} DH\nName: ${name}\nCity: ${city}`;
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
});

document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const [name, city, note] = [...e.target.elements].map(el => el.value.trim());
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello NOIR & ESSENCE!\nName: ${name}\nCity/Phone: ${city}\nMessage: ${note}`)}`, '_blank');
});

// Subtle floating dust particles
function initDust() {
  const c = document.getElementById('dust-canvas');
  const ctx = c.getContext('2d');
  let w = c.width = window.innerWidth, h = c.height = window.innerHeight;
  const dots = Array.from({ length: 34 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.5, vy: -(Math.random() * 0.28 + 0.08) }));
  window.addEventListener('resize', () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; });
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    const col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f2b9c9';
    ctx.fillStyle = col;
    dots.forEach(d => {
      d.y += d.vy;
      if (d.y < 0) { d.y = h; d.x = Math.random() * w; }
      ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

// Keyboard arrow cycling in Gallery view
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (!document.getElementById('view-gallery').classList.contains('hidden')) {
    if (e.key === 'ArrowRight') selectPerfume(activeIndex + 1);
    if (e.key === 'ArrowLeft') selectPerfume(activeIndex - 1);
  }
});

// Boot immediately
initDust();
renderCollection();
renderNotes();
syncBag();
renderWindowControls();
selectPerfume(0);
