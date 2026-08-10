/* ==========================================================================
   homepage.js — ColoristShop Homepage Portal
   Hero Slider, Catalog, Quiz Modal, Auth Modal, PDP Modal, Cart, Wishlist
   ========================================================================== */

'use strict';

const API_BASE = 'http://localhost:5000/api';

// ─── Fallback product data (used when API is offline) ───────────────────────
const FALLBACK_PRODUCTS = [
  {
    id: 'spring-tops-1', name: 'Coral Bloom Linen Top', season: 'spring',
    category: 'clothing', price: 1290, rating: 4.8, reviewsCount: 32,
    description: 'เสื้อลินินโทนคอรัลอบอุ่น เหมาะกับผิวโทน Spring ขับออร่าสดใส',
    colors: [
      { name: 'Coral', hex: '#ff7f50', image: 'images/products/spring/tops/blouses/color_1_coral.jpeg' },
      { name: 'Peach', hex: '#ffdab9', image: 'images/products/spring/tops/blouses/color_2_peach.jpeg' }
    ]
  },
  {
    id: 'summer-shoes-1', name: 'Fuchsia Strappy Sandals', season: 'summer',
    category: 'shoes', price: 1890, rating: 4.7, reviewsCount: 18,
    description: 'รองเท้าแตะสายโทนฟุคเชียสด เด่นบนผิวแทนทอง Summer',
    colors: [
      { name: 'Fuchsia', hex: '#ff007f', image: 'images/products/summer/shoes/sandals/color_1_fuchsia.jpeg' },
      { name: 'Teal',    hex: '#008080', image: 'images/products/summer/shoes/sandals/color_2_teal.jpeg' }
    ]
  },
  {
    id: 'autumn-tops-1', name: 'Mustard Knit Sweater', season: 'autumn',
    category: 'clothing', price: 2190, rating: 4.9, reviewsCount: 44,
    description: 'สเวตเตอร์ถักโทนมัสตาร์ดลุ่มลึก คู่กับผิว Honey/Cinnamon ออกมาเป๊ะมาก',
    colors: [
      { name: 'Mustard',     hex: '#e1ad01', image: 'images/products/autumn/tops/sweaters/color_1_mustard.jpeg' },
      { name: 'Burnt Orange', hex: '#cc5500', image: 'images/products/autumn/tops/sweaters/color_2_burnt.jpeg' }
    ]
  },
  {
    id: 'winter-tops-1', name: 'Cobalt Wool Coat', season: 'winter',
    category: 'clothing', price: 4990, rating: 5.0, reviewsCount: 61,
    description: 'โค้ทขนสัตว์โทน Cobalt Blue คมเข้ม ขับผิวโทนเย็น Winter ให้โดดเด่น',
    colors: [
      { name: 'Cobalt',  hex: '#0047ab', image: 'images/products/winter/tops/coats/color_1_cobalt.jpeg' },
      { name: 'Crimson', hex: '#dc143c', image: 'images/products/winter/tops/coats/color_2_crimson.jpeg' }
    ]
  }
];

// ─── App state ───────────────────────────────────────────────────────────────
const hpState = {
  products: [],
  filteredProducts: [],
  activeFilter: 'all',
  activePDP: null,
  cart: JSON.parse(localStorage.getItem('colorist_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('colorist_wishlist') || '[]'),
  isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
  userName: localStorage.getItem('userName') || '',
  pdmSelectedSize: null,
  pdmSelectedColor: null
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function saveCart() {
  localStorage.setItem('colorist_cart', JSON.stringify(hpState.cart));
}

function saveWishlist() {
  localStorage.setItem('colorist_wishlist', JSON.stringify(hpState.wishlist));
}

function updateCartBadge() {
  const total = hpState.cart.reduce((s, i) => s + (i.quantity || 1), 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = total;
}

function showToastHP(msg, type = 'info') {
  const existing = document.getElementById('hp-toast');
  if (existing) existing.remove();

  const t = document.createElement('div');
  t.id = 'hp-toast';
  t.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem; z-index: 9999;
    background: ${type === 'success' ? '#2d6a4f' : type === 'error' ? '#9b2335' : '#333'};
    color: #fff; padding: 0.85rem 1.4rem; border-radius: 10px;
    font-size: 0.9rem; box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    animation: fadeInUp 0.3s ease;
  `;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ─── Season badge helper ──────────────────────────────────────────────────────
function seasonEmoji(season) {
  return { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }[season] || '✨';
}

// ─── Fetch products from API, fallback to local data ─────────────────────────
async function loadProducts() {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        hpState.products = data.data;
        return;
      }
    }
  } catch (_) { /* offline — use fallback */ }
  hpState.products = FALLBACK_PRODUCTS;
}

// ─── Render product grid (homepage catalog section, max 4 cards) ─────────────
function renderCatalog() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  let list = [...hpState.products];
  if (hpState.activeFilter !== 'all') {
    list = list.filter(p => (p.season || p.targetSeason) === hpState.activeFilter);
  }
  if (hpState.hexFilter && hpState.hexFilter !== 'all') {
    list = list.filter(p => p.colors && p.colors.some(c => c.hex.toLowerCase() === hpState.hexFilter.toLowerCase()));
  }
  list = list.slice(0, 4);

  grid.innerHTML = list.length === 0
    ? '<p style="color:var(--color-text-muted,#999);text-align:center;padding:2rem;">ไม่พบสินค้าในฤดูกาลนี้</p>'
    : list.map(p => buildProductCard(p)).join('');

  // Attach card events
  grid.querySelectorAll('.hp-card-btn-pdp').forEach(btn => {
    btn.addEventListener('click', () => openProductDetailModal(btn.dataset.id));
  });
  grid.querySelectorAll('.hp-card-btn-wish').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlistItem(btn.dataset.id));
  });
}

function buildProductCard(p) {
  const season = p.season || p.targetSeason || 'spring';
  const mainImg = (p.colors && p.colors[0] && p.colors[0].image)
    ? p.colors[0].image
    : (p.image || `assets/defaults/${season}_default.jpeg`);
  const price = typeof p.price === 'number' ? p.price.toLocaleString() : p.price;
  const stars = '★'.repeat(Math.round(p.rating || 5));
  const inWish = hpState.wishlist.some(w => w.id === p.id);

  return `
    <div class="product-card" data-season="${season}">
      <div class="product-card-img-wrap" style="position:relative;overflow:hidden;border-radius:12px 12px 0 0;">
        <img src="${mainImg}"
          onerror="this.onerror=null;this.src='assets/${season}/${season}_1.jpeg';"
          alt="${p.name}" style="width:100%;height:260px;object-fit:cover;">
        <span style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.55);color:#fff;
          padding:3px 10px;border-radius:20px;font-size:0.72rem;font-weight:700;">
          ${seasonEmoji(season)} ${season.toUpperCase()}
        </span>
        <button class="hp-card-btn-wish" data-id="${p.id}"
          style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,0.85);
          border:none;border-radius:50%;width:34px;height:34px;cursor:pointer;font-size:1rem;">
          ${inWish ? '❤️' : '🤍'}
        </button>
      </div>
      <div style="padding:1rem 1rem 1.2rem;">
        <h3 style="font-size:0.95rem;font-weight:700;margin:0 0 0.3rem;">${p.name}</h3>
        <div style="font-size:0.8rem;color:var(--color-brand-primary,#c97d4e);margin-bottom:0.5rem;">
          ${stars} <span style="color:#999;">(${p.reviewsCount || 0})</span>
        </div>
        <div style="font-size:1.1rem;font-weight:700;margin-bottom:0.75rem;">฿${price}</div>
        <button class="hp-card-btn-pdp" data-id="${p.id}"
          style="width:100%;padding:0.6rem;border:none;border-radius:8px;
          background:var(--color-brand-primary,#c97d4e);color:#fff;cursor:pointer;font-weight:600;font-size:0.87rem;">
          ดูรายละเอียด
        </button>
      </div>
    </div>
  `;
}

// ─── Filter pills ─────────────────────────────────────────────────────────────
function initCatalogFilters() {
  document.querySelectorAll('.filter-pill[data-filter]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      hpState.activeFilter = pill.dataset.filter;
      hpState.hexFilter = 'all';
      renderCatalog();
    });
  });

  if (typeof injectHexSwatchFilter === 'function') {
    injectHexSwatchFilter('productsGrid', (hex) => {
      hpState.hexFilter = hex;
      renderCatalog();
    });
  }
}


// ─── Hero Slider ──────────────────────────────────────────────────────────────
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const tabBtns = document.querySelectorAll('.slider-tab-btn');

  function switchSlide(season) {
    slides.forEach(s => s.classList.toggle('active', s.dataset.slideSeason === season));
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tabSeason === season));
    document.documentElement.setAttribute('data-season', season);
    if (window.coloristSound) window.coloristSound.playSeasonTone(season);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchSlide(btn.dataset.tabSeason));
  });

  // Season trigger buttons (Hero CTA → view-all with filter)
  document.querySelectorAll('.filter-season-trigger[data-season]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const s = btn.dataset.season;
      // Only switch slide if it's inside the hero
      if (btn.closest('.hero-slider-section')) {
        e.preventDefault();
        switchSlide(s);
        setTimeout(() => { window.location.href = btn.href || `view-all.html?season=${s}`; }, 350);
      }
    });
  });
}

// ─── Quiz Modal ───────────────────────────────────────────────────────────────
function initQuizModal() {
  const modal    = document.getElementById('quizModal');
  const closeBtn = document.getElementById('quizClose');
  const form     = document.getElementById('quizForm');

  if (!modal) return;

  // Open quiz modal buttons
  document.querySelectorAll('.open-quiz-btn, .btn-start-quiz-lg').forEach(btn => {
    btn.addEventListener('click', () => { modal.style.display = 'flex'; });
  });

  closeBtn?.addEventListener('click', () => { modal.style.display = 'none'; });
  modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const veinColor   = form.querySelector('[name="veinColor"]:checked')?.value;
    const sunReaction = form.querySelector('[name="sunReaction"]:checked')?.value;
    const jewelryPref = form.querySelector('[name="jewelryPref"]:checked')?.value;

    let season = 'spring';
    try {
      const res = await fetch(`${API_BASE}/quiz/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ veinColor, sunReaction, metalTone: jewelryPref })
      });
      if (res.ok) {
        const data = await res.json();
        season = data.season || fallbackQuizResult(veinColor, sunReaction, jewelryPref);
      } else {
        season = fallbackQuizResult(veinColor, sunReaction, jewelryPref);
      }
    } catch (_) {
      season = fallbackQuizResult(veinColor, sunReaction, jewelryPref);
    }

    modal.style.display = 'none';
    showToastHP(`ผลลัพธ์ของคุณคือ: ${seasonEmoji(season)} ${season.toUpperCase()} Season!`, 'success');
    localStorage.setItem('colorist_season', season);
    document.documentElement.setAttribute('data-season', season);

    // Filter catalog to matched season
    hpState.activeFilter = season;
    document.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.filter === season);
    });
    renderCatalog();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function fallbackQuizResult(vein, sun, jewelry) {
  if (vein === 'green' && jewelry === 'gold') return sun === 'burns' ? 'spring' : 'autumn';
  if (vein === 'blue_purple' && jewelry === 'silver') return sun === 'burns' ? 'summer' : 'winter';
  if (vein === 'green') return 'autumn';
  if (vein === 'blue_purple') return 'winter';
  return 'spring';
}

// ─── Auth Modal ───────────────────────────────────────────────────────────────
function initAuthModal() {
  const modal    = document.getElementById('authModal');
  const closeBtn = document.getElementById('authClose');

  if (!modal) return;

  const openBtn = document.getElementById('openAuthBtn');
  openBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (hpState.isLoggedIn) {
      window.location.href = 'account.html';
    } else {
      modal.style.display = 'flex';
    }
  });

  closeBtn?.addEventListener('click', () => { modal.style.display = 'none'; });
  modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });

  // Login form
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email    = document.getElementById('loginEmail')?.value.trim();
    const password = document.getElementById('loginPassword')?.value;
    await handleLogin(email, password);
  });

  // Register form
  document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name     = document.getElementById('regName')?.value.trim();
    const email    = document.getElementById('regEmail')?.value.trim();
    const password = document.getElementById('regPassword')?.value;
    const season   = document.getElementById('regSeason')?.value;
    await handleRegister(name, email, password, season);
  });

  updateAuthUI();
}

// Exposed for inline onclick in HTML
function switchAuthTab(tab) {
  const loginForm    = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const tabLogin     = document.getElementById('tabLoginBtn');
  const tabReg       = document.getElementById('tabRegisterBtn');

  if (tab === 'login') {
    loginForm?.classList.add('active');
    registerForm?.classList.remove('active');
    tabLogin?.classList.add('active');
    tabReg?.classList.remove('active');
  } else {
    registerForm?.classList.add('active');
    loginForm?.classList.remove('active');
    tabReg?.classList.add('active');
    tabLogin?.classList.remove('active');
  }
}

async function handleLogin(email, password) {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: email, password })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setLoggedIn(data.user || { name: email.split('@')[0], email });
      document.getElementById('authModal').style.display = 'none';
      showToastHP(`ยินดีต้อนรับกลับมา ${hpState.userName}!`, 'success');
    } else {
      showToastHP(data.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', 'error');
    }
  } catch (_) {
    showToastHP('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้', 'error');
  }
}

async function handleRegister(name, email, password, season) {
  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, season })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setLoggedIn(data.user || { name, email });
      document.getElementById('authModal').style.display = 'none';
      showToastHP(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับ ${name}!`, 'success');
    } else {
      showToastHP(data.message || 'สมัครสมาชิกไม่สำเร็จ', 'error');
    }
  } catch (_) {
    showToastHP('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้', 'error');
  }
}

function setLoggedIn(user) {
  hpState.isLoggedIn = true;
  hpState.userName   = user.name || user.username || user.email;
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userName', hpState.userName);
  localStorage.setItem('colorist_user', JSON.stringify(user));
  updateAuthUI();
}

function updateAuthUI() {
  const container = document.getElementById('userAuthContainer');
  if (!container) return;
  if (hpState.isLoggedIn) {
    container.innerHTML = `
      <a href="account.html" style="display:flex;align-items:center;gap:0.5rem;
        color:var(--color-brand-primary,#c97d4e);font-weight:600;text-decoration:none;font-size:0.88rem;">
        <i class="fa-solid fa-circle-user"></i> ${hpState.userName}
      </a>`;
  }
}

// Exposed for inline onclick in HTML
function socialLogin(provider) {
  showToastHP(`${provider} login ยังไม่เปิดใช้งาน`, 'info');
}

// ─── Login Alert Modal ────────────────────────────────────────────────────────
function closeLoginAlertModal() {
  const m = document.getElementById('loginAlertModal');
  if (m) m.style.display = 'none';
}

function openLoginFromAlert() {
  closeLoginAlertModal();
  document.getElementById('authModal').style.display = 'flex';
}

// ─── Wishlist toggle ──────────────────────────────────────────────────────────
function toggleWishlistItem(productId) {
  if (!hpState.isLoggedIn) {
    const m = document.getElementById('loginAlertModal');
    if (m) m.style.display = 'flex';
    return;
  }
  const idx = hpState.wishlist.findIndex(w => w.id === productId);
  if (idx >= 0) {
    hpState.wishlist.splice(idx, 1);
    showToastHP('นำออกจาก Wishlist แล้ว', 'info');
  } else {
    const prod = hpState.products.find(p => p.id === productId);
    if (prod) hpState.wishlist.push({ id: prod.id, name: prod.name });
    showToastHP('เพิ่มใน Wishlist แล้ว ❤️', 'success');
  }
  saveWishlist();
  renderCatalog(); // refresh heart icons
}

// ─── PDP Modal ────────────────────────────────────────────────────────────────
function openProductDetailModal(productId) {
  const p = hpState.products.find(x => x.id === productId);
  if (!p) return;
  hpState.activePDP      = p;
  hpState.pdmSelectedSize  = null;
  hpState.pdmSelectedColor = p.colors?.[0] || null;

  const season = p.season || p.targetSeason || 'spring';
  const img    = hpState.pdmSelectedColor?.image || p.image || `assets/${season}/${season}_1.jpeg`;
  const price  = typeof p.price === 'number' ? p.price.toLocaleString() : p.price;
  const stars  = '★'.repeat(Math.round(p.rating || 5)) + '☆'.repeat(5 - Math.round(p.rating || 5));

  const modal = document.getElementById('productDetailModal');
  if (!modal) return;

  document.getElementById('pdmProductImg').src = img;
  document.getElementById('pdmProductImg').onerror = function () {
    this.onerror = null; this.src = `assets/${season}/${season}_1.jpeg`;
  };
  document.getElementById('pdmSeasonBadge').textContent  = `${seasonEmoji(season)} ${season.toUpperCase()}`;
  document.getElementById('pdmSeasonBadge').className    = `pdm-season-badge ${season}`;
  document.getElementById('pdmProductName').textContent  = p.name;
  document.getElementById('pdmProductRating').textContent = `${stars} (${p.reviewsCount || 0})`;
  document.getElementById('pdmProductPrice').textContent  = `฿${price}`;
  document.getElementById('pdmProductDesc').textContent   = p.description || '';

  // Color swatches
  const swatchRow = document.getElementById('pdmColorSwatches');
  swatchRow.innerHTML = '';
  (p.colors || []).forEach((c, i) => {
    const sw = document.createElement('span');
    sw.title  = c.name;
    sw.style.cssText = `display:inline-block;width:26px;height:26px;border-radius:50%;
      background:${c.hex};cursor:pointer;margin-right:6px;border:3px solid ${i === 0 ? '#333' : 'transparent'};`;
    sw.addEventListener('click', () => {
      swatchRow.querySelectorAll('span').forEach(s => s.style.borderColor = 'transparent');
      sw.style.borderColor = '#333';
      hpState.pdmSelectedColor = c;
      document.getElementById('pdmProductImg').src = c.image || img;
    });
    swatchRow.appendChild(sw);
  });

  // Size reset
  document.querySelectorAll('.pdm-size-pill').forEach(b => b.classList.remove('active'));
  document.getElementById('pdmSizeChartInfo').textContent = 'กรุณาเลือกไซส์เพื่อดูรายละเอียดรอบอก';

  // Add to cart button
  const addBtn = document.getElementById('pdmAddToCartBtn');
  addBtn.onclick = () => addToCart(p);

  // Favourite button
  const favBtn = document.getElementById('pdmFavoriteBtn');
  const inWish = hpState.wishlist.some(w => w.id === p.id);
  favBtn.innerHTML = `<i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  favBtn.onclick = () => {
    toggleWishlistItem(p.id);
    const nowIn = hpState.wishlist.some(w => w.id === p.id);
    favBtn.innerHTML = `<i class="${nowIn ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  };

  modal.style.display = 'flex';
}

function closeProductDetailModal() {
  const m = document.getElementById('productDetailModal');
  if (m) m.style.display = 'none';
}

// Exposed for inline onclick in HTML
function selectPdmSize(size) {
  hpState.pdmSelectedSize = size;
  document.querySelectorAll('.pdm-size-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.size === size);
  });
  const sizeChart = { S: '32-34"', M: '35-37"', L: '38-40"', XL: '41-43"' };
  const info = document.getElementById('pdmSizeChartInfo');
  if (info) info.textContent = `ไซส์ ${size}: รอบอก ${sizeChart[size] || '—'}`;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
function addToCart(product) {
  if (!product) return;
  const key      = product.id;
  const existing = hpState.cart.find(i => i.id === key);
  if (existing) {
    existing.quantity += 1;
  } else {
    const season = product.season || product.targetSeason || 'spring';
    hpState.cart.push({
      id: key, cartKey: key, name: product.name, price: product.price,
      quantity: 1,
      image: hpState.pdmSelectedColor?.image || product.colors?.[0]?.image || product.image || `assets/${season}/${season}_1.jpeg`
    });
  }
  saveCart();
  updateCartBadge();
  closeProductDetailModal();
  showToastHP(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว 🛒`, 'success');
}

// ─── Mobile menu ──────────────────────────────────────────────────────────────
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const nav       = document.querySelector('.nav-categories');
  if (!toggleBtn || !nav) return;
  toggleBtn.addEventListener('click', () => nav.classList.toggle('mobile-open'));
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await loadProducts();
  renderCatalog();
  initCatalogFilters();
  initHeroSlider();
  initQuizModal();
  initAuthModal();
  initMobileMenu();
  updateCartBadge();

  // Close PDP modal on backdrop click
  document.getElementById('productDetailModal')?.addEventListener('click', function (e) {
    if (e.target === this) closeProductDetailModal();
  });
});
