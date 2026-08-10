/* ==========================================================================
   mix-match.js — Standalone Mix & Match Capsule Wardrobe Builder Script
   ========================================================================== */

'use strict';

const API_BASE = 'http://localhost:5000/api';

// ─── Standalone Pure Product Items Fallback ───────────────────────────────────
const STANDALONE_PRODUCTS = {
  top: [
    { id: 'top-1', name: 'Coral Bloom Blouse', season: 'spring', hex: '#ff7f50', price: 1290, img: 'images/products/standalone/coral_blouse.jpg' },
    { id: 'top-2', name: 'Warm Gold Wrap Top', season: 'spring', hex: '#ffd700', price: 1590, img: 'images/products/spring/tops/shirts/color_2_gold.jpeg' },
    { id: 'top-3', name: 'Fuchsia Linen Shirt', season: 'summer', hex: '#ff007f', price: 1390, img: 'images/products/summer/tops/shirts/color_2_fuchsia.jpeg' },
    { id: 'top-4', name: 'Canary Yellow Crop Top', season: 'summer', hex: '#ffeb3b', price: 1090, img: 'images/products/summer/tops/crop-tops/color_3_sky.jpeg' },
    { id: 'top-5', name: 'Mustard Knit Sweater', season: 'autumn', hex: '#e1ad01', price: 2190, img: 'images/products/standalone/mustard_sweater.jpg' },
    { id: 'top-6', name: 'Burnt Orange Jacket', season: 'autumn', hex: '#cc5500', price: 2990, img: 'images/products/autumn/tops/jackets/color_2_burnt_orange.jpeg' },
    { id: 'top-7', name: 'Cobalt Wool Coat', season: 'winter', hex: '#0047ab', price: 4990, img: 'images/products/standalone/cobalt_coat.jpg' },
    { id: 'top-8', name: 'Crimson Turtleneck', season: 'winter', hex: '#dc143c', price: 1790, img: 'images/products/winter/tops/hoodies/color_2_crimson.jpeg' }
  ],
  bottom: [
    { id: 'btm-1', name: 'Peach Linen Skirt', season: 'spring', hex: '#ffdab9', price: 1190, img: 'images/products/standalone/peach_skirt.jpg' },
    { id: 'btm-2', name: 'Teal Wide-Leg Pants', season: 'summer', hex: '#008080', price: 1690, img: 'images/products/standalone/teal_pants.jpg' },
    { id: 'btm-3', name: 'Caramel Corduroy Pants', season: 'autumn', hex: '#8b4513', price: 1890, img: 'images/products/autumn/bottoms/pants/color_1_burnt_orange.jpeg' },
    { id: 'btm-4', name: 'Black Tailored Trousers', season: 'winter', hex: '#111111', price: 2190, img: 'images/products/winter/bottoms/pants/color_1_charcoal.jpeg' }
  ],
  bag: [
    { id: 'bag-1', name: 'Coral Canvas Crossbody Bag', season: 'spring', hex: '#ff7f50', price: 1590, img: 'images/products/standalone/coral_bag.jpg' },
    { id: 'bag-2', name: 'Cream Classic Leather Tote', season: 'spring', hex: '#fff8e7', price: 1990, img: 'images/products/standalone/cream_bag.jpg' },
    { id: 'bag-3', name: 'Spring Soft Peach Leather Bag', season: 'spring', hex: '#ffdab9', price: 1690, img: 'images/products/spring/accessories/bags/color_1_peach.jpeg' },
    { id: 'bag-4', name: 'Sunny Gold Handbag', season: 'spring', hex: '#ffd700', price: 1790, img: 'images/products/spring/accessories/bags/color_3_gold.jpeg' }
  ],
  shoes: [
    { id: 'sh-1', name: 'Coral Canvas Sneakers', season: 'spring', hex: '#ff7f50', price: 1890, img: 'images/products/standalone/coral_sneakers.jpg' },
    { id: 'sh-2', name: 'Fuchsia Strappy Sandals', season: 'summer', hex: '#ff007f', price: 1790, img: 'images/products/summer/shoes/sandals/color_2_fuchsia.jpeg' },
    { id: 'sh-3', name: 'Cognac Leather Boots', season: 'autumn', hex: '#8b4513', price: 3990, img: 'images/products/standalone/cognac_boots.jpg' },
    { id: 'sh-4', name: 'Black Leather Derby', season: 'winter', hex: '#111111', price: 2890, img: 'images/products/winter/shoes/boots/color_3_charcoal.jpeg' }
  ],
  accessories: [
    { id: 'acc-1', name: 'Sunny Gold Necklace', season: 'spring', hex: '#ffd700', price: 890, img: 'images/products/standalone/gold_necklace.jpg' },
    { id: 'acc-2', name: 'Silver Hoop Earrings', season: 'summer', hex: '#c0c0c0', price: 790, img: 'images/products/standalone/silver_earrings.jpg' },
    { id: 'acc-3', name: 'Silk Peach Scarf', season: 'spring', hex: '#ffdab9', price: 990, img: 'images/products/standalone/silk_scarf.jpg' },
    { id: 'acc-4', name: 'Summer Fuchsia Sunglasses', season: 'summer', hex: '#ff007f', price: 1290, img: 'images/products/summer/accessories/sunglasses/color_1_fuchsia.jpeg' },
    { id: 'acc-5', name: 'Autumn Burnt Orange Scarf', season: 'autumn', hex: '#cc5500', price: 1190, img: 'images/products/autumn/accessories/scarves/color_1_burnt_orange.jpeg' },
    { id: 'acc-6', name: 'Winter Cobalt Beanie', season: 'winter', hex: '#0047ab', price: 890, img: 'images/products/winter/accessories/beanies/color_2_cobalt.jpeg' }
  ]
};

// ─── State Management ─────────────────────────────────────────────────────────
const state = {
  currentCategory: 'top',
  currentSeasonFilter: 'all',
  cart: JSON.parse(localStorage.getItem('colorist_cart') || '[]'),
  selection: {
    top: STANDALONE_PRODUCTS.top[0],
    bottom: STANDALONE_PRODUCTS.bottom[0],
    bag: STANDALONE_PRODUCTS.bag[0],
    shoes: STANDALONE_PRODUCTS.shoes[0],
    accessories: STANDALONE_PRODUCTS.accessories[0]
  }
};

// ─── Sound FX Synthesizer ─────────────────────────────────────────────────────
function playTone(freq = 440) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (_) {}
}

// ─── Fetch All Store Products Dynamically ────────────────────────────────────
function getAllStoreProducts() {
  const all = [
    ...STANDALONE_PRODUCTS.top,
    ...STANDALONE_PRODUCTS.bottom,
    ...STANDALONE_PRODUCTS.bag,
    ...STANDALONE_PRODUCTS.shoes,
    ...STANDALONE_PRODUCTS.accessories
  ];
  
  if (window.hpState?.products?.length) all.push(...window.hpState.products);
  if (window.vaState?.allProducts?.length) all.push(...window.vaState.allProducts);

  const categories = { top: [], bottom: [], bag: [], shoes: [], accessories: [] };
  const seen = new Set();

  all.forEach(p => {
    if (!p || !p.id || seen.has(p.id)) return;
    seen.add(p.id);

    const name = (p.name || '').toLowerCase();
    const category = (p.category || '').toLowerCase();
    const season = p.season || p.targetSeason || 'spring';
    const hex = p.colors?.[0]?.hex || p.hex || '#c97d4e';
    let img = p.colors?.[0]?.image || p.image || p.img || 'images/products/standalone/coral_blouse.jpg';

    if (p.id === 'sp-shoe-1') {
      img = 'images/products/standalone/coral_sneakers.jpg';
    } else if (p.id === 'au-shoe-1') {
      img = 'images/products/standalone/cognac_boots.jpg';
    } else if (p.id === 'su-shoe-1') {
      img = 'images/products/summer/shoes/sandals/color_1_fuchsia.jpeg';
    } else if (p.id === 'wi-shoe-1') {
      img = 'images/products/winter/shoes/boots/color_1_black.jpeg';
    }

    const item = { id: p.id, name: p.name, season, hex, price: p.price, img };

    const isShoe = category === 'shoes' || p.id.includes('shoe') || name.includes('sneaker') || name.includes('sandal') || name.includes('boot') || name.includes('derby');
    const isAcc = category === 'accessories' || p.id.includes('acc') || name.includes('necklace') || name.includes('earring') || name.includes('bracelet') || name.includes('jewelry') || name.includes('beanie') || name.includes('glove') || name.includes('scarf') || name.includes('sunglasses');
    const isBag = p.id.includes('bag') || name.includes('bag') || name.includes('tote') || name.includes('clutch') || name.includes('crossbody') || name.includes('handbag');
    const isBottom = p.id.includes('btm') || name.includes('skirt') || name.includes('pant') || name.includes('trouser') || name.includes('jean');

    if (isShoe) {
      categories.shoes.push(item);
    } else if (isAcc) {
      categories.accessories.push(item);
    } else if (isBag) {
      categories.bag.push(item);
    } else if (isBottom) {
      categories.bottom.push(item);
    } else {
      categories.top.push(item);
    }
  });

  // Ensure default fallback items if empty
  Object.keys(STANDALONE_PRODUCTS).forEach(c => {
    if (!categories[c] || categories[c].length === 0) {
      categories[c] = STANDALONE_PRODUCTS[c];
    }
  });

  return categories;
}

// ─── UI Render Functions ──────────────────────────────────────────────────────
function renderPickerGrid() {
  const grid = document.getElementById('pickerGrid');
  const countBadge = document.getElementById('itemCountBadge');
  if (!grid) return;

  const catalog = getAllStoreProducts();
  let items = catalog[state.currentCategory] || [];

  if (state.currentSeasonFilter !== 'all') {
    items = items.filter(i => i.season === state.currentSeasonFilter);
  }

  if (countBadge) countBadge.textContent = `${items.length} ไอเท็ม`;

  if (items.length === 0) {
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #94a3b8; padding: 2rem;">ไม่พบสินค้าในฤดูกาลนี้</div>';
    return;
  }

  const categoryFallbacks = {
    top: 'images/products/standalone/coral_blouse.jpg',
    bottom: 'images/products/standalone/peach_skirt.jpg',
    bag: 'images/products/standalone/coral_bag.jpg',
    shoes: 'images/products/standalone/coral_sneakers.jpg',
    accessories: 'images/products/standalone/gold_necklace.jpg'
  };
  const currentFallback = categoryFallbacks[state.currentCategory] || categoryFallbacks.top;

  grid.innerHTML = items.map(item => {
    const isSelected = state.selection[state.currentCategory]?.id === item.id;
    const seasonEmoji = { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }[item.season] || '✨';
    return `
      <div class="picker-item-card ${isSelected ? 'active' : ''}" data-id="${item.id}">
        <span class="picker-season-tag">${seasonEmoji} ${item.season.toUpperCase()}</span>
        <img src="${item.img}" onerror="this.onerror=null;this.src='${currentFallback}';" alt="${item.name}">
        <div class="picker-item-info">
          <h4>${item.name}</h4>
          <p>฿${typeof item.price === 'number' ? item.price.toLocaleString() : item.price}</p>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.picker-item-card').forEach((card, idx) => {
    card.addEventListener('click', () => {
      const selectedItem = items[idx];
      state.selection[state.currentCategory] = selectedItem;
      playTone(523 + idx * 40);
      renderPickerGrid();
      updateOutfitCanvas();
    });
  });
}

function updateOutfitCanvas() {
  let totalPrice = 0;

  const categoryFallbacks = {
    top: 'images/products/standalone/coral_blouse.jpg',
    bottom: 'images/products/standalone/peach_skirt.jpg',
    bag: 'images/products/standalone/coral_bag.jpg',
    shoes: 'images/products/standalone/coral_sneakers.jpg',
    accessories: 'images/products/standalone/gold_necklace.jpg'
  };

  ['top', 'bottom', 'bag', 'shoes', 'accessories'].forEach(cat => {
    const slot = document.getElementById(`slot${cat.charAt(0).toUpperCase() + cat.slice(1)}`);
    const item = state.selection[cat];
    const catFallback = categoryFallbacks[cat] || categoryFallbacks.top;

    if (slot) {
      if (item) {
        totalPrice += (item.price || 0);
        const seasonEmoji = { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }[item.season] || '✨';
        slot.innerHTML = `
          <span class="slot-badge">${cat === 'top' ? '👕 เสื้อ' : cat === 'bottom' ? '👖 ท่อนล่าง' : cat === 'bag' ? '👜 กระเป๋า' : cat === 'shoes' ? '👠 รองเท้า' : '💍 เครื่องประดับ'}</span>
          <div class="slot-content-filled">
            <img src="${item.img}" onerror="this.onerror=null;this.src='${catFallback}';" alt="${item.name}">
            <div class="slot-details">
              <strong>${item.name}</strong>
              <span>฿${typeof item.price === 'number' ? item.price.toLocaleString() : item.price}</span>
              <small style="border-left: 3px solid ${item.hex}">${seasonEmoji} ${item.season.toUpperCase()}</small>
            </div>
          </div>
        `;
      } else {
        slot.innerHTML = `<span class="slot-badge">${cat}</span><div class="slot-content-empty">ยังไม่ได้เลือกไอเท็ม</div>`;
      }
    }
  });

  // Calculate Color Harmony Score
  const selectedItems = Object.values(state.selection).filter(Boolean);
  const selectedSeasons = selectedItems.map(i => i.season);
  const mainSeason = selectedSeasons[0] || 'spring';
  const matchingCount = selectedSeasons.filter(s => s === mainSeason).length;

  let score = 100;
  if (matchingCount === 3) score = 85;
  else if (matchingCount === 2) score = 70;
  else if (matchingCount === 1) score = 55;

  const valEl = document.getElementById('harmonyScoreVal');
  const barEl = document.getElementById('harmonyScoreBar');
  const txtEl = document.getElementById('harmonyFeedbackText');
  const priceEl = document.getElementById('totalOutfitPrice');

  if (valEl) valEl.textContent = `${score}%`;
  if (barEl) {
    barEl.style.width = `${score}%`;
    barEl.style.backgroundColor = score >= 85 ? '#2d6a4f' : score >= 70 ? '#d97706' : '#9b2335';
  }
  if (txtEl) {
    txtEl.textContent = score === 100
      ? '🌟 Perfect Harmony! ทั้งลุคเป็นจานสีฤดูกาลเดียวกัน เสริมออร่าได้สูงสุด'
      : score >= 70
      ? '✨ Good Harmony! สีค่อนข้างเข้ากันได้ลงตัว มีการตัดกันของเฉดสีเล็กน้อย'
      : '⚠️ Mixed Undertones! แนะนำให้ปรับสีเพื่อเพิ่มความละมุนและเข้ากัน';
  }
  if (priceEl) priceEl.textContent = `฿${totalPrice.toLocaleString()}`;
}

function switchCategoryTab(cat) {
  state.currentCategory = cat;

  // Highlight Category Tab button
  document.querySelectorAll('.cat-tab-btn').forEach(btn => {
    const attr = btn.getAttribute('onclick') || '';
    btn.classList.toggle('active', attr.includes(`'${cat}'`));
  });

  // Highlight active slot card on outfit canvas
  document.querySelectorAll('.outfit-slot-card').forEach(slot => {
    const slotType = slot.dataset.slot;
    slot.classList.toggle('active-slot', slotType === cat);
  });

  renderPickerGrid();
}

function filterPickerBySeason(season) {
  state.currentSeasonFilter = season;
  document.querySelectorAll('.season-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.season === season);
  });
  renderPickerGrid();
}

function randomizeOutfitLook() {
  const catalog = getAllStoreProducts();
  ['top', 'bottom', 'bag', 'shoes', 'accessories'].forEach(cat => {
    const items = catalog[cat] || [];
    if (items.length > 0) {
      let pool = items;
      if (state.currentSeasonFilter !== 'all') {
        const filtered = items.filter(i => i.season === state.currentSeasonFilter);
        if (filtered.length > 0) pool = filtered;
      }
      const randomIdx = Math.floor(Math.random() * pool.length);
      state.selection[cat] = pool[randomIdx];
    }
  });

  playTone(880);
  renderPickerGrid();
  updateOutfitCanvas();
}

function resetOutfitLook() {
  state.selection = {
    top: STANDALONE_PRODUCTS.top[0],
    bottom: STANDALONE_PRODUCTS.bottom[0],
    bag: STANDALONE_PRODUCTS.bag[0],
    shoes: STANDALONE_PRODUCTS.shoes[0],
    accessories: STANDALONE_PRODUCTS.accessories[0]
  };
  playTone(300);
  renderPickerGrid();
  updateOutfitCanvas();
}

function addFullLookToCart() {
  const items = Object.values(state.selection).filter(Boolean);
  if (items.length === 0) return;

  let cart = JSON.parse(localStorage.getItem('colorist_cart') || '[]');
  items.forEach(item => {
    const existing = cart.find(x => x.id === item.id);
    if (existing) existing.quantity = (existing.quantity || 1) + 1;
    else cart.push({ ...item, quantity: 1 });
  });

  localStorage.setItem('colorist_cart', JSON.stringify(cart));
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cart.reduce((s, i) => s + (i.quantity || 1), 0);
  }

  // Toast feedback
  const toast = document.createElement('div');
  toast.style.cssText = 'position:fixed;bottom:2rem;right:2rem;background:#2d6a4f;color:#fff;padding:1rem 1.5rem;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.2);z-index:9999;font-weight:600;font-size:0.9rem;';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> เพิ่มทั้ง ${items.length} ไอเท็มลงในตะกร้าสินค้าเรียบร้อย!`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ─── Initialize Page ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderPickerGrid();
  updateOutfitCanvas();

  const cart = JSON.parse(localStorage.getItem('colorist_cart') || '[]');
  const cartCountEl = document.getElementById('cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cart.reduce((s, i) => s + (i.quantity || 1), 0);
  }
});
