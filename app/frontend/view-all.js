/* ==========================================================================
   view-all.js — ColoristShop Full Product Catalog Page
   Filters (season / category / sort / search), PDP Modal, Cart, Wishlist
   ========================================================================== */

'use strict';

const VA_API = 'http://localhost:5000/api';

// ─── Fallback products (48 items across 4 seasons) ───────────────────────────
const VA_FALLBACK = [
  // Spring
  { id:'sp-top-1',   season:'spring', category:'clothing', name:'Coral Bloom Blouse',      price:1290, rating:4.8, reviewsCount:22, description:'เสื้อลินินโทน Coral สดใส ขับผิว Spring', colors:[{name:'Coral',hex:'#ff7f50',image:'images/products/spring/tops/blouses/color_1_coral.jpeg'},{name:'Peach',hex:'#ffdab9',image:'images/products/spring/tops/blouses/color_2_peach.jpeg'}] },
  { id:'sp-top-2',   season:'spring', category:'clothing', name:'Warm Gold Wrap Top',      price:1590, rating:4.7, reviewsCount:15, description:'เสื้อพันรอบสีทองอบอุ่น', colors:[{name:'Gold',hex:'#ffd700',image:'images/products/spring/tops/t-shirts/color_1_gold.jpeg'},{name:'Mint',hex:'#98ff98',image:'images/products/spring/tops/t-shirts/color_2_mint.jpeg'}] },
  { id:'sp-btm-1',   season:'spring', category:'clothing', name:'Peach Linen Skirt',       price:1190, rating:4.6, reviewsCount:18, description:'กระโปรงลินินโทน Peach นุ่มสบาย', colors:[{name:'Peach',hex:'#ffdab9',image:'images/products/spring/bottoms/skirts/color_1_peach.jpeg'}] },
  { id:'sp-shoe-1',  season:'spring', category:'shoes',    name:'Coral Canvas Sneakers',    price:1890, rating:4.9, reviewsCount:31, description:'สนีกเกอร์ผ้าใบโทน Coral', colors:[{name:'Coral',hex:'#ff7f50',image:'images/products/spring/shoes/sneakers/color_1_gold.jpeg'},{name:'Peach',hex:'#ffdab9',image:'images/products/spring/shoes/sneakers/color_2_peach.jpeg'},{name:'Mint',hex:'#98ff98',image:'images/products/spring/shoes/sneakers/color_3_coral.jpeg'}] },
  { id:'sp-acc-1',   season:'spring', category:'accessories', name:'Sunny Gold Necklace',  price: 890, rating:4.9, reviewsCount:12, description:'สร้อยคอโทนทองสปริง', colors:[{name:'Gold',hex:'#ffd700',image:'images/products/spring/accessories/jewelry/color_1_gold.jpeg'}] },
  // Summer
  { id:'su-top-1',   season:'summer', category:'clothing', name:'Fuchsia Linen Shirt',     price:1390, rating:4.7, reviewsCount:19, description:'เสื้อลินินโทน Fuchsia สดจ้า', colors:[{name:'Fuchsia',hex:'#ff007f',image:'images/products/summer/tops/t-shirts/color_1_fuchsia.jpeg'},{name:'Teal',hex:'#008080',image:'images/products/summer/tops/t-shirts/color_2_teal.jpeg'}] },
  { id:'su-top-2',   season:'summer', category:'clothing', name:'Canary Yellow Crop Top',  price:1090, rating:4.6, reviewsCount:14, description:'ครอปท็อปสีเหลืองสดใส', colors:[{name:'Yellow',hex:'#ffeb3b',image:'images/products/summer/tops/blouses/color_1_sky.jpeg'}] },
  { id:'su-btm-1',   season:'summer', category:'clothing', name:'Teal Wide-Leg Pants',     price:1690, rating:4.8, reviewsCount:21, description:'กางเกงขาบานโทน Teal', colors:[{name:'Teal',hex:'#008080',image:'images/products/summer/bottoms/pants/color_1_fuchsia.jpeg'},{name:'White',hex:'#ffffff',image:'images/products/summer/bottoms/pants/color_2_lavender.jpeg'}] },
  { id:'su-shoe-1',  season:'summer', category:'shoes',    name:'Fuchsia Strappy Sandals', price:1790, rating:4.7, reviewsCount:17, description:'รองเท้าแตะสายโทน Fuchsia', colors:[{name:'Fuchsia',hex:'#ff007f',image:'images/products/summer/shoes/sandals/color_1_fuchsia.jpeg'},{name:'Teal',hex:'#008080',image:'images/products/summer/shoes/sandals/color_2_teal.jpeg'}] },
  { id:'su-acc-1',   season:'summer', category:'accessories', name:'Silver Hoop Earrings', price: 790, rating:4.8, reviewsCount:25, description:'ต่างหูห่วงเงินขับผิว Summer', colors:[{name:'Silver',hex:'#c0c0c0',image:'images/products/summer/accessories/jewelry/color_1_fuchsia.jpeg'}] },
  // Autumn
  { id:'au-top-1',   season:'autumn', category:'clothing', name:'Mustard Knit Sweater',    price:2190, rating:4.9, reviewsCount:44, description:'สเวตเตอร์ถักโทนมัสตาร์ด', colors:[{name:'Mustard',hex:'#e1ad01',image:'images/products/autumn/tops/sweaters/color_1_mustard.jpeg'},{name:'Burnt',hex:'#cc5500',image:'images/products/autumn/tops/sweaters/color_2_burnt.jpeg'}] },
  { id:'au-top-2',   season:'autumn', category:'clothing', name:'Burnt Orange Jacket',     price:2990, rating:4.8, reviewsCount:33, description:'แจ็กเก็ต Burnt Orange ลุ่มลึก', colors:[{name:'Burnt',hex:'#cc5500',image:'images/products/autumn/tops/jackets/color_1_burnt.jpeg'},{name:'Forest',hex:'#1e4620',image:'images/products/autumn/tops/jackets/color_2_forest.jpeg'}] },
  { id:'au-btm-1',   season:'autumn', category:'clothing', name:'Caramel Corduroy Pants',  price:1890, rating:4.7, reviewsCount:26, description:'กางเกงกำมะหยี่โทน Caramel', colors:[{name:'Caramel',hex:'#8b4513',image:'images/products/autumn/bottoms/pants/color_1_caramel.jpeg'}] },
  { id:'au-shoe-1',  season:'autumn', category:'shoes',    name:'Cognac Leather Boots',    price:3990, rating:4.9, reviewsCount:38, description:'บูทหนังแท้โทน Cognac', colors:[{name:'Cognac',hex:'#d97706',image:'images/products/autumn/shoes/boots/color_1_cognac.jpeg'},{name:'Brown',hex:'#78350f',image:'images/products/autumn/shoes/boots/color_2_brown.jpeg'}] },
  { id:'au-acc-1',   season:'autumn', category:'accessories', name:'Gold Leaf Bracelet',   price: 990, rating:4.8, reviewsCount:20, description:'กำไลใบไม้ทองโทน Autumn', colors:[{name:'Gold',hex:'#e1ad01',image:'images/products/autumn/accessories/jewelry/color_1_mustard.jpeg'}] },
  // Winter
  { id:'wi-top-1',   season:'winter', category:'clothing', name:'Cobalt Wool Coat',        price:4990, rating:5.0, reviewsCount:61, description:'โค้ทขนสัตว์โทน Cobalt Blue', colors:[{name:'Cobalt',hex:'#0047ab',image:'images/products/winter/tops/coats/color_1_cobalt.jpeg'},{name:'Crimson',hex:'#dc143c',image:'images/products/winter/tops/coats/color_2_crimson.jpeg'}] },
  { id:'wi-top-2',   season:'winter', category:'clothing', name:'Crimson Turtleneck',      price:1790, rating:4.8, reviewsCount:29, description:'เสื้อคอเต่าโทน Crimson', colors:[{name:'Crimson',hex:'#dc143c',image:'images/products/winter/tops/t-shirts/color_1_crimson.jpeg'},{name:'Black',hex:'#111111',image:'images/products/winter/tops/t-shirts/color_2_black.jpeg'}] },
  { id:'wi-btm-1',   season:'winter', category:'clothing', name:'Black Tailored Trousers', price:2190, rating:4.7, reviewsCount:35, description:'กางเกงทรงตัดเย็บโทนดำ', colors:[{name:'Black',hex:'#111111',image:'images/products/winter/bottoms/pants/color_1_black.jpeg'},{name:'Cobalt',hex:'#0047ab',image:'images/products/winter/bottoms/pants/color_2_cobalt.jpeg'}] },
  { id:'wi-shoe-1',  season:'winter', category:'shoes',    name:'Black Leather Derby',     price:2890, rating:4.9, reviewsCount:42, description:'รองเท้าหนังดำแบบ Derby', colors:[{name:'Black',hex:'#111111',image:'images/products/winter/shoes/boots/color_1_black.jpeg'},{name:'Cobalt',hex:'#0047ab',image:'images/products/winter/shoes/boots/color_2_cobalt.jpeg'}] },
  { id:'wi-acc-1',   season:'winter', category:'accessories', name:'Silver Chain Necklace',price:1190, rating:4.9, reviewsCount:18, description:'สร้อยคอโซ่เงิน ขับผิวโทนเย็น Winter', colors:[{name:'Silver',hex:'#c0c0c0',image:'images/products/winter/accessories/jewelry/color_1_cobalt.jpeg'}] }
];

// ─── State ────────────────────────────────────────────────────────────────────
const vaState = {
  allProducts: [],
  filtered: [],
  activeSeason: 'all',
  activeCategory: 'all',
  activeSort: 'featured',
  searchQuery: '',
  cart: JSON.parse(localStorage.getItem('colorist_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('colorist_wishlist') || '[]'),
  isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
  activePDP: null,
  pdmSelectedColor: null,
  pdmSelectedSize: null
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function vaSaveCart() { localStorage.setItem('colorist_cart', JSON.stringify(vaState.cart)); }
function vaSaveWishlist() { localStorage.setItem('colorist_wishlist', JSON.stringify(vaState.wishlist)); }

function vaUpdateCartBadge() {
  const total = vaState.cart.reduce((s, i) => s + (i.quantity || 1), 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = total;
}

function vaToast(msg, type = 'info') {
  const old = document.getElementById('va-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.id = 'va-toast';
  t.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;
    background:${type === 'success' ? '#2d6a4f' : type === 'error' ? '#9b2335' : '#333'};
    color:#fff;padding:.85rem 1.4rem;border-radius:10px;font-size:.9rem;
    box-shadow:0 4px 20px rgba(0,0,0,.3)`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function seasonEmoji(s) {
  return { spring:'🌸', summer:'☀️', autumn:'🍂', winter:'❄️' }[s] || '✨';
}

// ─── Load products ─────────────────────────────────────────────────────────────
async function vaLoadProducts() {
  const urlParams = new URLSearchParams(window.location.search);
  const seasonParam = urlParams.get('season');

  try {
    const res = await fetch(`${VA_API}/products`);
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        vaState.allProducts = data.data.map(p => ({
          ...p,
          season: p.season || p.targetSeason
        }));
      }
    }
  } catch (_) { /* offline */ }

  if (vaState.allProducts.length === 0) vaState.allProducts = VA_FALLBACK;

  if (seasonParam) {
    vaState.activeSeason = seasonParam;
    // Activate matching pill
    document.querySelectorAll('.filter-pill-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.season === seasonParam);
    });
    document.querySelectorAll('.season-badge-pill[data-season]').forEach(b => {
      if (b.dataset.season === seasonParam) b.classList.add('active');
    });
  }

  vaApplyFiltersAndRender();
}


// ─── Filter + sort + search → render ─────────────────────────────────────────
function vaApplyFiltersAndRender() {
  let list = [...vaState.allProducts];

  if (vaState.activeSeason !== 'all') {
    list = list.filter(p => (p.season || p.targetSeason) === vaState.activeSeason);
  }
  if (vaState.activeCategory !== 'all') {
    list = list.filter(p => p.category === vaState.activeCategory);
  }
  if (vaState.searchQuery) {
    const q = vaState.searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)
    );
  }
  if (vaState.activeSort === 'price-low')  list.sort((a, b) => a.price - b.price);
  if (vaState.activeSort === 'price-high') list.sort((a, b) => b.price - a.price);
  if (vaState.activeSort === 'rating')     list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  vaState.filtered = list;

  const countEl = document.getElementById('resultsCount');
  if (countEl) countEl.textContent = `แสดงสินค้า ${list.length} จาก ${vaState.allProducts.length} รายการ`;

  const pillAll = document.querySelector('.filter-pill-btn[data-season="all"]');
  if (pillAll) pillAll.textContent = `ทั้งหมด (${vaState.allProducts.length})`;

  vaRenderGrid(list);
}

function vaRenderGrid(list) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '<p style="color:#999;text-align:center;padding:3rem;">ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>';
    return;
  }

  grid.innerHTML = list.map(p => vaBuildCard(p)).join('');

  grid.querySelectorAll('.va-btn-pdp').forEach(btn => {
    btn.addEventListener('click', () => vaOpenPDP(btn.dataset.id));
  });
  grid.querySelectorAll('.va-btn-wish').forEach(btn => {
    btn.addEventListener('click', () => vaToggleWishlist(btn.dataset.id));
  });
}

function vaBuildCard(p) {
  const season  = p.season || p.targetSeason || 'spring';
  const mainImg = p.colors?.[0]?.image || p.image || `assets/defaults/${season}_default.jpeg`;
  const price   = typeof p.price === 'number' ? p.price.toLocaleString() : p.price;
  const stars   = '★'.repeat(Math.round(p.rating || 5));
  const inWish  = vaState.wishlist.some(w => w.id === p.id);

  return `
    <div class="product-card" data-season="${season}">
      <div style="position:relative;overflow:hidden;border-radius:12px 12px 0 0;">
        <img src="${mainImg}"
          onerror="this.onerror=null;this.src='assets/${season}/${season}_1.jpeg';"
          alt="${p.name}" style="width:100%;height:260px;object-fit:cover;display:block;">
        <span style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,.55);
          color:#fff;padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:700;">
          ${seasonEmoji(season)} ${season.toUpperCase()}
        </span>
        <button class="va-btn-wish" data-id="${p.id}"
          style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,.85);
          border:none;border-radius:50%;width:34px;height:34px;cursor:pointer;font-size:1rem;">
          ${inWish ? '❤️' : '🤍'}
        </button>
      </div>
      <div style="padding:1rem 1rem 1.2rem;">
        <h3 style="font-size:.95rem;font-weight:700;margin:0 0 .3rem;">${p.name}</h3>
        <div style="font-size:.8rem;color:#c97d4e;margin-bottom:.5rem;">
          ${stars} <span style="color:#999;">(${p.reviewsCount || 0})</span>
        </div>
        <div style="font-size:1.1rem;font-weight:700;margin-bottom:.75rem;">฿${price}</div>
        <button class="va-btn-pdp" data-id="${p.id}"
          style="width:100%;padding:.6rem;border:none;border-radius:8px;
          background:var(--color-brand-primary,#c97d4e);color:#fff;cursor:pointer;
          font-weight:600;font-size:.87rem;">
          ดูรายละเอียด
        </button>
      </div>
    </div>
  `;
}

// ─── Filter controls init ─────────────────────────────────────────────────────
function vaInitFilters() {
  // Season pills
  document.querySelectorAll('.filter-pill-btn[data-season]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      vaState.activeSeason = btn.dataset.season;
      vaApplyFiltersAndRender();
    });
  });

  // Hero badge pills
  document.querySelectorAll('.season-badge-pill[data-season]').forEach(badge => {
    badge.addEventListener('click', () => {
      vaState.activeSeason = badge.dataset.season;
      document.querySelectorAll('.filter-pill-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.season === badge.dataset.season)
      );
      vaApplyFiltersAndRender();
      document.querySelector('.controls-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Category
  document.getElementById('categoryFilter')?.addEventListener('change', e => {
    const raw = e.target.value;
    vaState.activeCategory = raw === 'shoes' ? 'shoes' : raw;
    vaApplyFiltersAndRender();
  });

  // Sort
  document.getElementById('sortSelect')?.addEventListener('change', e => {
    vaState.activeSort = e.target.value;
    vaApplyFiltersAndRender();
  });

  // Search
  let searchTimer;
  document.getElementById('searchInput')?.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      vaState.searchQuery = e.target.value.trim();
      vaApplyFiltersAndRender();
    }, 300);
  });
}

// ─── PDP Modal ────────────────────────────────────────────────────────────────
function vaOpenPDP(productId) {
  const p = vaState.allProducts.find(x => x.id === productId);
  if (!p) return;
  vaState.activePDP = p;
  vaState.pdmSelectedColor = p.colors?.[0] || null;
  vaState.pdmSelectedSize  = null;

  const season = p.season || p.targetSeason || 'spring';
  const img    = vaState.pdmSelectedColor?.image || p.image || `assets/${season}/${season}_1.jpeg`;
  const price  = typeof p.price === 'number' ? p.price.toLocaleString() : p.price;
  const stars  = '★'.repeat(Math.round(p.rating || 5)) + '☆'.repeat(5 - Math.round(p.rating || 5));

  const modal = document.getElementById('productDetailModal');
  if (!modal) return;

  document.getElementById('pdmProductImg').src = img;
  document.getElementById('pdmProductImg').onerror = function () {
    this.onerror = null; this.src = `assets/${season}/${season}_1.jpeg`;
  };
  document.getElementById('pdmSeasonBadge').textContent = `${seasonEmoji(season)} ${season.toUpperCase()}`;
  document.getElementById('pdmSeasonBadge').className   = `pdm-season-badge ${season}`;
  document.getElementById('pdmProductName').textContent  = p.name;
  document.getElementById('pdmProductRating').textContent = `${stars} (${p.reviewsCount || 0})`;
  document.getElementById('pdmProductPrice').textContent  = `฿${price}`;
  document.getElementById('pdmProductDesc').textContent   = p.description || '';

  // Swatches
  const swRow = document.getElementById('pdmColorSwatches');
  swRow.innerHTML = '';
  (p.colors || []).forEach((c, i) => {
    const sw = document.createElement('span');
    sw.title = c.name;
    sw.style.cssText = `display:inline-block;width:26px;height:26px;border-radius:50%;
      background:${c.hex};cursor:pointer;margin-right:6px;
      border:3px solid ${i === 0 ? '#333' : 'transparent'}`;
    sw.addEventListener('click', () => {
      swRow.querySelectorAll('span').forEach(s => s.style.borderColor = 'transparent');
      sw.style.borderColor = '#333';
      vaState.pdmSelectedColor = c;
      document.getElementById('pdmProductImg').src = c.image || img;
    });
    swRow.appendChild(sw);
  });

  // Sizes reset
  document.querySelectorAll('.pdm-size-pill').forEach(b => b.classList.remove('active'));
  document.getElementById('pdmSizeChartInfo').textContent = 'กรุณาเลือกไซส์เพื่อดูรายละเอียดรอบอก';

  document.getElementById('pdmAddToCartBtn').onclick = () => vaAddToCart(p);

  const favBtn = document.getElementById('pdmFavoriteBtn');
  const inWish = vaState.wishlist.some(w => w.id === p.id);
  favBtn.innerHTML = `<i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  favBtn.onclick = () => {
    vaToggleWishlist(p.id);
    favBtn.innerHTML = `<i class="${vaState.wishlist.some(w => w.id === p.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  };

  modal.style.display = 'flex';
}

function closeProductDetailModal() {
  const m = document.getElementById('productDetailModal');
  if (m) m.style.display = 'none';
}

function selectPdmSize(size) {
  vaState.pdmSelectedSize = size;
  document.querySelectorAll('.pdm-size-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.size === size);
  });
  const chart = { S:'32-34"', M:'35-37"', L:'38-40"', XL:'41-43"' };
  const info = document.getElementById('pdmSizeChartInfo');
  if (info) info.textContent = `ไซส์ ${size}: รอบอก ${chart[size] || '—'}`;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
function vaAddToCart(product) {
  const key = product.id;
  const ex  = vaState.cart.find(i => i.id === key);
  if (ex) {
    ex.quantity += 1;
  } else {
    const season = product.season || product.targetSeason || 'spring';
    vaState.cart.push({
      id: key, cartKey: key, name: product.name, price: product.price, quantity: 1,
      image: vaState.pdmSelectedColor?.image || product.colors?.[0]?.image || product.image || `assets/${season}/${season}_1.jpeg`
    });
  }
  vaSaveCart();
  vaUpdateCartBadge();
  closeProductDetailModal();
  vaToast(`เพิ่ม "${product.name}" ลงตะกร้า 🛒`, 'success');
}

// ─── Wishlist ─────────────────────────────────────────────────────────────────
function vaToggleWishlist(productId) {
  if (!vaState.isLoggedIn) {
    const m = document.getElementById('loginAlertModal');
    if (m) m.style.display = 'flex';
    return;
  }
  const idx = vaState.wishlist.findIndex(w => w.id === productId);
  if (idx >= 0) {
    vaState.wishlist.splice(idx, 1);
    vaToast('นำออกจาก Wishlist แล้ว', 'info');
  } else {
    const prod = vaState.allProducts.find(p => p.id === productId);
    if (prod) vaState.wishlist.push({ id: prod.id, name: prod.name });
    vaToast('เพิ่มใน Wishlist ❤️', 'success');
  }
  vaSaveWishlist();
  vaApplyFiltersAndRender();
}

// ─── Login alert modal helpers (called from inline HTML onclick) ──────────────
function closeLoginAlertModal() {
  const m = document.getElementById('loginAlertModal');
  if (m) m.style.display = 'none';
}

function openLoginFromAlert() {
  closeLoginAlertModal();
  window.location.href = 'TEST-signin.html';
}

// ─── Auth UI ──────────────────────────────────────────────────────────────────
function vaUpdateAuthUI() {
  const container = document.getElementById('userAuthContainer');
  if (!container) return;
  if (vaState.isLoggedIn) {
    const name = localStorage.getItem('userName') || 'คุณ';
    container.innerHTML = `
      <a href="account.html" style="display:flex;align-items:center;gap:.5rem;
        color:var(--color-brand-primary,#c97d4e);font-weight:600;text-decoration:none;font-size:.88rem;">
        <i class="fa-solid fa-circle-user"></i> ${name}
      </a>`;
  }
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  vaInitFilters();
  await vaLoadProducts();
  vaUpdateCartBadge();
  vaUpdateAuthUI();

  // Close PDP on backdrop click
  document.getElementById('productDetailModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeProductDetailModal();
  });

  // Close login alert on backdrop click
  document.getElementById('loginAlertModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeLoginAlertModal();
  });
});
