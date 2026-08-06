/* ==========================================================================
   COLORISTSHOP - Personal Color E-Commerce Application Engine (12 Pages SPA)
   ========================================================================== */

const API_BASE_URL = 'http://localhost:5000/api';

// Local Products Mock Data (Fallback if API server is offline)
const MOCK_PRODUCTS = [
  {
    id: "prod-1",
    name: "Neon Cyberpunk Oversized Jacket",
    category: "clothing",
    gender: "unisex",
    targetSeason: "winter",
    colorTone: "neon",
    colorHex: "#00f0ff",
    price: 3490,
    rating: 4.9,
    reviewsCount: 42,
    image: "images/products/winter/tops/jackets/all_colors.jpeg",
    description: "แจ็กเก็ตโอเวอร์ไซส์สไตล์ Cyberpunk ปักด้วยด้ายสะท้อนแสงนีออน ออกแบบด้วยผ้ากันน้ำเกรดพรีเมียม ระบายอากาศได้ดี ให้ลุคโดดเด่นในทุกสายตา",
    isNew: true,
    isBestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Neon Cyan", hex: "#00f0ff", image: "images/products/winter/tops/jackets/color_1_charcoal.jpeg" },
      { name: "Vivid Magenta", hex: "#ff007f", image: "images/products/winter/tops/jackets/color_2_cobalt.jpeg" },
      { name: "Deep Shadow", hex: "#1a1a2e", image: "images/products/winter/tops/jackets/color_3_red.jpeg" }
    ],
    aiMatchReason: "เหมาะที่สุดกับคนซีซั่น Winter ❄️ เพราะเฉดสี Neon Cyan สว่างคมตัดกับพื้นหลังเข้ม ช่วยขับสีผิวโทนเย็นให้สว่างโดดเด่นมีออร่า"
  },
  {
    id: "prod-2",
    name: "Vivid Pulse Colorblock Sneakers",
    category: "footwear",
    gender: "unisex",
    targetSeason: "spring",
    colorTone: "vivid",
    colorHex: "#ff007f",
    price: 4290,
    rating: 4.8,
    reviewsCount: 67,
    image: "images/products/spring/shoes/sneakers/all_colors.jpeg",
    description: "รองเท้าสนีกเกอร์ตัดต่อสีสันสดใส ออกแบบตามหลักสรีรศาสตร์พร้อมพื้น Air Cushion ซับแรงกระแทก นุ่มสบายตลอดการเดิน",
    isNew: true,
    isBestSeller: true,
    sizes: ["38", "39", "40", "41", "42", "43"],
    colors: [
      { name: "Electric Pulse", hex: "#ff007f", image: "images/products/spring/shoes/sneakers/color_3_coral.jpeg" },
      { name: "Cyber Blue", hex: "#00d4ff", image: "images/products/spring/shoes/sneakers/color_1_gold.jpeg" },
      { name: "Solar Flare", hex: "#ffaa00", image: "images/products/spring/shoes/sneakers/color_2_peach.jpeg" }
    ],
    aiMatchReason: "เข้ากันได้ดีเยี่ยมกับสาวก Spring 🌸 สีสันสดใสทรงพลังช่วยเสริมลุคให้ดูมีชีวิตชีวา อบอุ่น และเปี่ยมพลังงาน positive"
  },
  {
    id: "prod-3",
    name: "Prism Iridescent Leather Tote Bag",
    category: "accessories",
    gender: "women",
    targetSeason: "summer",
    colorTone: "pastel",
    colorHex: "#a855f7",
    price: 2890,
    rating: 5.0,
    reviewsCount: 29,
    image: "images/products/summer/accessories/hats/all_colors.jpeg",
    description: "กระเป๋าโท้ทหนังแท้เคลือบผิวโฮโลแกรมสลับสีพาสเทล เล่นแสงทุกมิติความเคลื่อนไหว มีช่องใส่ของกว้างขวางพร้อมช่องกันกระแทกใส่ iPad/Laptop",
    isNew: false,
    isBestSeller: true,
    sizes: ["One Size"],
    colors: [
      { name: "Prism Pastel", hex: "#a855f7", image: "images/products/summer/accessories/hats/color_2_lavender.jpeg" },
      { name: "Rose Gold Glow", hex: "#f43f5e", image: "images/products/summer/accessories/hats/color_1_fuchsia.jpeg" },
      { name: "Mint Aurora", hex: "#10b981", image: "images/products/summer/accessories/hats/color_3_sky.jpeg" }
    ],
    aiMatchReason: "ไอเทมลับของซีซั่น Summer ☀️ โทนสีพาสเทลละมุนตาช่วยเกื้อหนุนให้ผิวโทนซอฟต์ดูนุ่มนวล เรียบหรู และสะอาดตา"
  },
  {
    id: "prod-4",
    name: "Cyber Prism Spectrum Sunglasses",
    category: "accessories",
    gender: "unisex",
    targetSeason: "winter",
    colorTone: "neon",
    colorHex: "#3b82f6",
    price: 1890,
    rating: 4.7,
    reviewsCount: 53,
    image: "images/products/winter/accessories/gloves/all_colors.jpeg",
    description: "แว่นตากันแดดเลนส์โพลาไรซ์เคลือบสีสเปกตรัม UV400 กรอบน้ำหนักเบาสบายพิเศษ ดีไซน์ Geometric อนาคตนิยม",
    isNew: true,
    isBestSeller: false,
    sizes: ["One Size"],
    colors: [
      { name: "Spectrum Blue", hex: "#3b82f6", image: "images/products/winter/accessories/gloves/color_3_cobalt.jpeg" },
      { name: "Neon Amber", hex: "#f59e0b", image: "images/products/winter/accessories/gloves/color_1_crimson.jpeg" }
    ],
    aiMatchReason: "เติมความคมเข้มให้ Winter Profile ❄️ เลนส์สะท้อนแสงโพลาไรซ์ช่วยเน้นโครงหน้าให้ดูเฉียบคม สะท้อนความมั่นใจ"
  },
  {
    id: "prod-5",
    name: "Amber Earth High Platform Boots",
    category: "footwear",
    gender: "women",
    targetSeason: "autumn",
    colorTone: "earthy",
    colorHex: "#d97706",
    price: 4990,
    rating: 4.9,
    reviewsCount: 38,
    image: "images/products/autumn/shoes/boots/all_colors.jpeg",
    description: "รองเท้าบูทเสริมส้นหนังนิ่มโทนสีเอิร์ธโทนแอมเบอร์ ดีไซน์เรียบหรู คล่องตัว พื้นกันมวนเดินได้มั่นใจทุกพื้นผิว",
    isNew: false,
    isBestSeller: true,
    sizes: ["36", "37", "38", "39", "40"],
    colors: [
      { name: "Amber Gold", hex: "#d97706" },
      { name: "Earthy Espresso", hex: "#78350f" }
    ],
    aiMatchReason: "สมบูรณ์แบบสำหรับ Autumn Season 🍂 โทนสีแอมเบอร์และน้ำตาลอบอุ่น ขับเน้นผิว Under tone เหลืองให้ดูเปล่งประกายลุ่มลึก"
  },
  {
    id: "prod-6",
    name: "Holographic Pastel Dream Dress",
    category: "clothing",
    gender: "women",
    targetSeason: "summer",
    colorTone: "pastel",
    colorHex: "#ec4899",
    price: 3890,
    rating: 4.8,
    reviewsCount: 19,
    image: "./assets/summer/summer_1.jpeg",
    description: "เดรสยาวสายเดี่ยวผ้าไหมสังเคราะห์ทอเส้นใยโฮโลแกรม ให้สัมผัสพริ้วไหว พิมพ์ลายเกรเดียนท์พาสเทลสุดละมุน",
    isNew: true,
    isBestSeller: false,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Pastel Aurora", hex: "#ec4899" },
      { name: "Sky Pearl", "hex": "#38bdf8" }
    ],
    aiMatchReason: "ที่สุดของความหวานสไตล์ Summer ☀️ เส้นใยโฮโลแกรมพาสเทลช่วยสร้างออร่าละมุน สดใส นุ่มนวล"
  }
];

// App State Management (Default Initial Theme = 'default' Plain Monochrome)
const state = {
  products: [...MOCK_PRODUCTS],
  blogs: [],
  lookbooks: [],
  userSeason: 'default',
  userProfile: JSON.parse(localStorage.getItem('clr_user') || 'null'),
  cart: JSON.parse(localStorage.getItem('clr_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('clr_wishlist') || '[]'),
  ordersHistory: JSON.parse(localStorage.getItem('clr_orders') || '[]'),
  quizAnswers: { q1: null, q2: null, q3: null },
  quizStep: 1,
  catalogFilter: { gender: 'all', category: 'all', season: 'all', search: '', sort: 'featured' },
  activePDPProduct: null,
  appliedPromo: null
};

// DOM References
const htmlTag = document.documentElement;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initSPARouter();
  applyUserSeasonTheme('default');
  initSeasonClickDelegation();
  fetchAppData();
  initQuizEvents();
  initWheelGame();
  initCatalogFilters();
  initAuthAndProfile();
  updateCartBadges();
});

// 1. SPA ROUTER ENGINE (TOGGLE HEADER/FOOTER FOR LANDING)
function initSPARouter() {
  const navLinks = document.querySelectorAll('.nav-link');

  function navigateTo(pageId) {
    document.querySelectorAll('.spa-page').forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(pageId) || document.getElementById('page-landing');
    targetPage.classList.add('active');

    // Toggle Landing Mode Body Class (Hides header/footer when on landing portal)
    const isLanding = (targetPage.id === 'page-landing');
    document.body.classList.toggle('landing-mode', isLanding);

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.page === pageId);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pageId === 'page-catalog') renderMainCatalog();
    else if (pageId === 'page-cart') renderCartPage();
    else if (pageId === 'page-checkout') renderCheckoutPage();
    else if (pageId === 'page-blog') renderBlogPage();
    else if (pageId === 'page-lookbook') renderLookbookPage();
    else if (pageId === 'page-profile') renderProfilePage();
    else if (pageId === 'page-admin-dashboard') renderAdminDashboard();
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('.nav-link');
    if (link && link.dataset.page) {
      e.preventDefault();
      const targetPageId = link.dataset.page;
      window.location.hash = targetPageId;
      navigateTo(targetPageId);
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash) navigateTo(hash);
  });

  const initialHash = window.location.hash.replace('#', '') || 'page-landing';
  navigateTo(initialHash);
}

// 2. 5-SECOND COLOR RIPPLE ANIMATION (THEME MORPHING FROM เทคนิคการเปลี่ยนสี.html)
function triggerCircularReveal(e, targetSeason, callback = null) {
  let rippleContainer = document.getElementById('ripple-container');
  if (!rippleContainer) {
    rippleContainer = document.createElement('div');
    rippleContainer.id = 'ripple-container';
    document.body.prepend(rippleContainer);
  }

  const seasonBgColors = {
    default: '#f8f9fa',
    spring: '#fff5f0',
    summer: '#f4f3fa',
    autumn: '#fdf5ec',
    winter: '#edfcf9'
  };

  const seasonWaveCrests = {
    default: 'rgba(180, 180, 195, 0.45)',
    spring: 'rgba(255, 175, 150, 0.5)',
    summer: 'rgba(175, 160, 230, 0.5)',
    autumn: 'rgba(235, 190, 140, 0.5)',
    winter: 'rgba(150, 225, 235, 0.5)'
  };

  const selectedBgColor = seasonBgColors[targetSeason] || '#f8f9fa';
  const selectedCrestColor = seasonWaveCrests[targetSeason] || 'rgba(180, 180, 195, 0.45)';

  // 1. Instant Text & Attribute Morphing
  applyUserSeasonTheme(targetSeason);

  const size = Math.max(window.innerWidth, window.innerHeight) * 2.8;
  const clickX = e && e.clientX ? e.clientX : window.innerWidth / 2;
  const clickY = e && e.clientY ? e.clientY : window.innerHeight / 2;

  // 2. Wave Crest (Leading fluid wave edge)
  const waveCrest = document.createElement('div');
  waveCrest.classList.add('ocean-wave-crest');
  waveCrest.style.backgroundColor = selectedCrestColor;
  waveCrest.style.width = `${size}px`;
  waveCrest.style.height = `${size}px`;
  waveCrest.style.left = `${clickX - size / 2}px`;
  waveCrest.style.top = `${clickY - size / 2}px`;

  // 3. Wave Body (Main solid season wave washing behind)
  const waveBody = document.createElement('div');
  waveBody.classList.add('ocean-wave-body');
  waveBody.style.backgroundColor = selectedBgColor;
  waveBody.style.width = `${size}px`;
  waveBody.style.height = `${size}px`;
  waveBody.style.left = `${clickX - size / 2}px`;
  waveBody.style.top = `${clickY - size / 2}px`;

  rippleContainer.appendChild(waveCrest);
  rippleContainer.appendChild(waveBody);

  waveBody.addEventListener('animationend', () => {
    document.body.style.backgroundColor = selectedBgColor;
    while (rippleContainer.children.length > 0) {
      rippleContainer.removeChild(rippleContainer.firstChild);
    }
  });

  if (callback) callback();
}

// 3. EVENT DELEGATION FOR SEASON CLICK CARDS & CHIPS
function initSeasonClickDelegation() {
  document.addEventListener('click', (e) => {
    const seasonCard = e.target.closest('[data-select-season]');
    if (seasonCard) {
      const selectedSeason = seasonCard.dataset.selectSeason;
      
      triggerCircularReveal(e, selectedSeason, () => {
        state.catalogFilter.season = selectedSeason;
        document.querySelectorAll('.season-filter-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.season === selectedSeason);
        });

        const seasonTitles = {
          default: 'ดำ-เทา-ขาว (Default)',
          spring: 'SPRING 🌸',
          summer: 'SUMMER ☀️',
          autumn: 'AUTUMN 🍂',
          winter: 'WINTER ❄️'
        };

        showToast(`สลับธีมสีเป็น ${seasonTitles[selectedSeason] || selectedSeason} เรียบร้อย!`, 'success');

        // IMPORTANT REQUIREMENT: STAY ON THE CURRENT PAGE!
        // Do NOT automatically navigate away to page-catalog on season selection.
      });
    }
  });
}

// 4. DYNAMIC SEASON THEME SWITCHER
function applyUserSeasonTheme(season) {
  state.userSeason = season;
  localStorage.setItem('clr_season', season);
  htmlTag.setAttribute('data-season', season);

  const seasonNames = {
    default: 'DEFAULT (ดำ-เทา-ขาว)',
    winter: 'WINTER ❄️ (Cool Cyan)',
    spring: 'SPRING 🌸 (Warm Coral)',
    summer: 'SUMMER ☀️ (Soft Lavender)',
    autumn: 'AUTUMN 🍂 (Amber Earthy)'
  };

  const topSeasonName = document.getElementById('top-season-name');
  if (topSeasonName) topSeasonName.textContent = seasonNames[season] || season;

  const landingThemeName = document.getElementById('landing-theme-name');
  if (landingThemeName) landingThemeName.textContent = seasonNames[season] || season;
}

// 5. FETCH API DATA
async function fetchAppData() {
  try {
    const resProducts = await fetch(`${API_BASE_URL}/products`);
    if (resProducts.ok) {
      const data = await resProducts.json();
      if (data.success) state.products = data.data;
    }
    const resBlogs = await fetch(`${API_BASE_URL}/blogs`);
    if (resBlogs.ok) {
      const data = await resBlogs.json();
      if (data.success) state.blogs = data.data;
    }
    const resLookbooks = await fetch(`${API_BASE_URL}/lookbooks`);
    if (resLookbooks.ok) {
      const data = await resLookbooks.json();
      if (data.success) state.lookbooks = data.data;
    }
  } catch (err) {
    console.log('Using local dataset mode');
  }
}

// 6. MODULE 1: GAMIFICATION WHEEL & MYSTERY BOX
function initWheelGame() {
  const spinBtn = document.getElementById('spin-wheel-btn');
  const wheel = document.getElementById('color-wheel');
  const resultBox = document.getElementById('game-result-box');

  if (!spinBtn) return;

  spinBtn.addEventListener('click', (e) => {
    const randomDeg = 1440 + Math.floor(Math.random() * 360);
    wheel.style.transform = `rotate(${randomDeg}deg)`;

    spinBtn.disabled = true;
    spinBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังหมุน...';

    setTimeout(() => {
      spinBtn.disabled = false;
      spinBtn.innerHTML = '<i class="fa-solid fa-rotate"></i> หมุนเสี่ยงทายอีกครั้ง';

      const seasons = ['winter', 'spring', 'summer', 'autumn'];
      const prizeSeason = seasons[Math.floor(Math.random() * seasons.length)];
      
      resultBox.classList.remove('hidden');
      document.getElementById('game-prize-title').textContent = `🎉 คำใบ้ซีซั่นของคุณคือ: ${prizeSeason.toUpperCase()}`;
      document.getElementById('game-prize-desc').textContent = `คุณได้รับโค้ดส่วนลดพิเศษ 10% (ใช้โค้ด COLOR10 ในหน้าชำระเงิน)`;

      triggerCircularReveal(e, prizeSeason);
    }, 4000);
  });
}

// 7. MODULE 1: PERSONAL COLOR QUIZ LOGIC
function initQuizEvents() {
  const nextBtn = document.getElementById('quiz-next-btn');
  const prevBtn = document.getElementById('quiz-prev-btn');
  const progressFill = document.getElementById('quiz-progress-fill');

  if (!nextBtn) return;

  nextBtn.addEventListener('click', (e) => {
    const selected = document.querySelector(`input[name="q${state.quizStep}"]:checked`);
    if (!selected) {
      showToast('กรุณาเลือกคำตอบก่อนไปขั้นตอนถัดไป', 'error');
      return;
    }
    state.quizAnswers[`q${state.quizStep}`] = selected.value;

    if (state.quizStep < 3) {
      document.getElementById(`quiz-step-${state.quizStep}`).classList.add('hidden');
      state.quizStep += 1;
      document.getElementById(`quiz-step-${state.quizStep}`).classList.remove('hidden');
      
      prevBtn.classList.remove('hidden');
      progressFill.style.width = `${(state.quizStep / 3) * 100}%`;
    } else {
      evaluateQuizResults(e);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (state.quizStep > 1) {
      document.getElementById(`quiz-step-${state.quizStep}`).classList.add('hidden');
      state.quizStep -= 1;
      document.getElementById(`quiz-step-${state.quizStep}`).classList.remove('hidden');
      
      if (state.quizStep === 1) prevBtn.classList.add('hidden');
      progressFill.style.width = `${(state.quizStep / 3) * 100}%`;
    }
  });

  document.getElementById('run-slot-btn')?.addEventListener('click', (e) => runSlotMachineAnimation(e));
}

async function evaluateQuizResults(e) {
  let calculatedSeason = 'winter';

  try {
    const res = await fetch(`${API_BASE_URL}/quiz/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        veinColor: state.quizAnswers.q1,
        sunReaction: state.quizAnswers.q2,
        metalTone: state.quizAnswers.q3
      })
    });
    if (res.ok) {
      const data = await res.json();
      calculatedSeason = data.season;
    }
  } catch (err) {
    if (state.quizAnswers.q1 === 'green') calculatedSeason = 'spring';
    else if (state.quizAnswers.q2 === 'tans') calculatedSeason = 'autumn';
    else if (state.quizAnswers.q3 === 'both') calculatedSeason = 'summer';
  }

  triggerCircularReveal(e, calculatedSeason, () => {
    window.location.hash = 'page-color-result';
    document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-color-result').classList.add('active');
    document.body.classList.remove('landing-mode');
    runSlotMachineAnimation(e);
  });
}

function runSlotMachineAnimation(e) {
  const reel = document.getElementById('slot-reel');
  const detailsBox = document.getElementById('result-details-box');
  const runBtn = document.getElementById('run-slot-btn');

  runBtn.disabled = true;
  detailsBox.classList.add('hidden');

  const seasons = ['winter', 'spring', 'summer', 'autumn'];
  const targetIndex = seasons.indexOf(state.userSeason);
  const translateY = -(targetIndex * 90);

  reel.style.transform = `translateY(${translateY}px)`;

  setTimeout(() => {
    runBtn.disabled = false;
    detailsBox.classList.remove('hidden');
    
    document.getElementById('result-season-title').textContent = `${state.userSeason.toUpperCase()} SEASON`;
    
    const swatchesContainer = document.getElementById('result-swatches');
    swatchesContainer.innerHTML = '';
    const palettes = {
      winter: ["#00f0ff", "#ff007f", "#1a1a2e", "#ffffff"],
      spring: ["#ff8a65", "#ffd54f", "#81c784", "#ff7043"],
      summer: ["#b39ddb", "#90caf9", "#f48fb1", "#a5d6a7"],
      autumn: ["#d97706", "#e65100", "#558b2f", "#78350f"]
    };

    (palettes[state.userSeason] || palettes.winter).forEach(hex => {
      const circle = document.createElement('div');
      circle.className = 'swatch-circle';
      circle.style.background = hex;
      swatchesContainer.appendChild(circle);
    });

    showToast(`ผลลัพธ์ซีซั่นคือ ${state.userSeason.toUpperCase()}!`, 'success');
  }, 3000);
}

// 8. MODULE 2: CATALOG & SIDEBAR FILTERS
function initCatalogFilters() {
  const genderSelect = document.getElementById('filter-gender');
  const categorySelect = document.getElementById('filter-category');
  const searchInput = document.getElementById('catalog-search-input');
  const sortSelect = document.getElementById('catalog-sort-select');
  const resetBtn = document.getElementById('catalog-reset-btn');

  if (!genderSelect) return;

  genderSelect.addEventListener('change', (e) => {
    state.catalogFilter.gender = e.target.value;
    renderMainCatalog();
  });
  categorySelect.addEventListener('change', (e) => {
    state.catalogFilter.category = e.target.value;
    renderMainCatalog();
  });
  searchInput.addEventListener('input', (e) => {
    state.catalogFilter.search = e.target.value.trim();
    renderMainCatalog();
  });
  sortSelect.addEventListener('change', (e) => {
    state.catalogFilter.sort = e.target.value;
    renderMainCatalog();
  });

  document.querySelectorAll('.season-filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.season-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.catalogFilter.season = btn.dataset.season;
      if (btn.dataset.season !== 'all') {
        triggerCircularReveal(e, btn.dataset.season, () => renderMainCatalog());
      } else {
        renderMainCatalog();
      }
    });
  });

  resetBtn.addEventListener('click', () => {
    state.catalogFilter = { gender: 'all', category: 'all', season: 'all', search: '', sort: 'featured' };
    genderSelect.value = 'all';
    categorySelect.value = 'all';
    searchInput.value = '';
    sortSelect.value = 'featured';
    document.querySelectorAll('.season-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.season === 'all'));
    renderMainCatalog();
  });
}

function renderMainCatalog() {
  const grid = document.getElementById('main-catalog-grid');
  if (!grid) return;

  grid.innerHTML = '';

  let list = [...state.products];

  if (state.catalogFilter.gender !== 'all') {
    list = list.filter(p => p.gender === 'unisex' || p.gender === state.catalogFilter.gender);
  }
  if (state.catalogFilter.category !== 'all') {
    list = list.filter(p => p.category === state.catalogFilter.category);
  }
  if (state.catalogFilter.season !== 'all') {
    list = list.filter(p => p.targetSeason === state.catalogFilter.season);
  }
  if (state.catalogFilter.search) {
    const q = state.catalogFilter.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card glass-card';
    card.innerHTML = `
      <div class="product-image-box">
        <img src="${p.image}" onerror="this.onerror=null; this.src='assets/${p.targetSeason || 'spring'}_1.jpeg';" alt="${p.name}" class="product-img">
        <span class="season-tag-badge">${p.targetSeason.toUpperCase()} MATCH</span>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">฿${p.price.toLocaleString()}</div>
        <button class="btn btn-primary btn-sm pdp-trigger" style="margin-top: 0.8rem;">
          <i class="fa-regular fa-eye"></i> ดูรายละเอียด
        </button>
      </div>
    `;

    card.querySelector('.pdp-trigger').addEventListener('click', () => {
      openPDP(p);
    });

    grid.appendChild(card);
  });
}

// 9. MODULE 2: PRODUCT DETAIL PAGE (PDP) WITH AI MATCH BADGE
function openPDP(product) {
  state.activePDPProduct = product;
  window.location.hash = 'page-pdp';
  document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-pdp').classList.add('active');
  document.body.classList.remove('landing-mode');

  const container = document.getElementById('pdp-content-container');
  container.innerHTML = `
    <div class="pdp-media">
      <img src="${product.image}" onerror="this.onerror=null; this.src='assets/${product.targetSeason || 'spring'}_1.jpeg';" alt="${product.name}" class="pdp-img">
    </div>
    <div class="pdp-details">
      <h2>${product.name}</h2>
      <div class="product-price" style="font-size: 1.8rem; margin: 0.5rem 0;">฿${product.price.toLocaleString()}</div>
      <p style="color: var(--text-muted);">${product.description}</p>

      <!-- AI BEST MATCH BADGE -->
      <div class="ai-match-badge">
        <div class="ai-badge-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
        <div>
          <h4>AI Personal Color Best Match</h4>
          <p>${product.aiMatchReason || 'เหมาะสำหรับสวมใส่เสริมออร่าให้ผิวของคุณอย่างโดดเด่น'}</p>
        </div>
      </div>

      <div class="pdp-actions" style="display: flex; gap: 1rem; margin-top: 1.5rem;">
        <button class="btn btn-primary btn-glow" id="pdp-add-cart-btn">
          <i class="fa-solid fa-cart-plus"></i> เพิ่มลงในตะกร้า
        </button>
      </div>
    </div>
  `;

  document.getElementById('pdp-add-cart-btn').addEventListener('click', () => {
    addToCart(product);
  });
}

// 10. MODULE 3: CART & SUMMARY PAGE
function renderCartPage() {
  const container = document.getElementById('cart-page-list');
  if (!container) return;

  container.innerHTML = '';

  if (state.cart.length === 0) {
    container.innerHTML = `<p class="text-center">ตะกร้าสินค้าว่างเปล่า</p>`;
    return;
  }

  state.cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-price">฿${(item.price * item.quantity).toLocaleString()}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn dec-btn">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn inc-btn">+</button>
      </div>
    `;

    row.querySelector('.dec-btn').addEventListener('click', () => updateCartQty(item.cartKey || item.id, -1));
    row.querySelector('.inc-btn').addEventListener('click', () => updateCartQty(item.cartKey || item.id, 1));
    container.appendChild(row);
  });

  updateCartSummaryDisplay();
}

function updateCartQty(cartKey, delta) {
  const item = state.cart.find(i => (i.cartKey || i.id) === cartKey);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(i => (i.cartKey || i.id) !== cartKey);
  }
  localStorage.setItem('clr_cart', JSON.stringify(state.cart));
  updateCartBadges();
  renderCartPage();
}

function updateCartSummaryDisplay() {
  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);

  const subtotalEl = document.getElementById('page-cart-subtotal');
  if (subtotalEl) subtotalEl.textContent = `฿${subtotal.toLocaleString()}`;
  
  const grandtotalEl = document.getElementById('page-cart-grandtotal');
  if (grandtotalEl) grandtotalEl.textContent = `฿${subtotal.toLocaleString()}`;

  const headerTotal = document.getElementById('header-cart-total');
  if (headerTotal) headerTotal.textContent = `฿${subtotal.toLocaleString()}`;
}

// 11. MODULE 3: ONE-PAGE CHECKOUT
function renderCheckoutPage() {
  const totalEl = document.getElementById('chk-total-amount');
  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);

  if (totalEl) totalEl.textContent = `฿${subtotal.toLocaleString()}`;

  document.getElementById('page-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast('ตะกร้าสินค้าว่างเปล่า', 'error');
      return;
    }

    const newOrder = {
      orderId: 'CLR-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('th-TH'),
      total: subtotal,
      itemsCount: state.cart.length,
      status: 'Processing (กำลังจัดเตรียมสินค้า)'
    };

    state.ordersHistory.unshift(newOrder);
    localStorage.setItem('clr_orders', JSON.stringify(state.ordersHistory));

    state.cart = [];
    localStorage.setItem('clr_cart', JSON.stringify(state.cart));
    updateCartBadges();

    showToast('สั่งซื้อสินค้าและชำระเงินสำเร็จ!', 'success');
    window.location.hash = 'page-profile';
    document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-profile').classList.add('active');
    document.body.classList.remove('landing-mode');
    renderProfilePage();
  });
}

// 12. MODULE 4: BLOG PAGE
function renderBlogPage() {
  const grid = document.getElementById('blog-grid-container');
  if (!grid) return;

  grid.innerHTML = '';
  const blogs = state.blogs.length > 0 ? state.blogs : [
    {
      title: "วิธีค้นหา Personal Color ของตัวเองง่ายๆ ภายใน 3 นาที",
      excerpt: "ไขลับทฤษฎีสีผิว 4 ฤดูกาล (Winter, Spring, Summer, Autumn) ที่จะเปลี่ยนสไตล์การแต่งตัวของคุณให้เป๊ะตลอดกาล",
      image: "./assets/summer/summer_1.jpeg"
    },
    {
      title: "Winter Color Season Palette: แต่งอย่างไรให้ดูหรูหราคมเข้ม",
      excerpt: "เจาะลึกโทนสีสำหรับชาว Winter ผิวโทนเย็น คอนทราสต์สูง ที่เหมาะกับสี Cyber Cyan และ Magenta",
      image: "./assets/winter/winter_1.jpeg"
    }
  ];

  blogs.forEach(b => {
    const card = document.createElement('div');
    card.className = 'blog-card glass-card';
    card.innerHTML = `
      <img src="${b.image}" alt="${b.title}">
      <div class="blog-content">
        <h3>${b.title}</h3>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 0.5rem;">${b.excerpt}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// 13. MODULE 4: LOOKBOOK & SHOPPABLE PHOTOS
function renderLookbookPage() {
  const grid = document.getElementById('lookbook-grid-container');
  if (!grid) return;

  grid.innerHTML = '';
  const lookbooks = state.lookbooks.length > 0 ? state.lookbooks : [
    {
      userName: "Nicha_Style",
      caption: "จัดลุค Cyber Streetwear ชิคๆ ด้วยแจ็กเก็ต Cobalt Blue ขับผิวสว่างวาบ ❄️✨",
      image: "./assets/winter/winter_1.jpeg",
      linkedProduct: { name: "Neon Cyberpunk Oversized Jacket", price: 3490 }
    },
    {
      userName: "Beam_Krit",
      caption: "สตรีทแฟชั่นกับโทนสี Coral ในสวนซากุระ คู่นี้บอกเลยว่าดีงาม 🌸👟",
      image: "./assets/spring/spring_1.jpeg",
      linkedProduct: { name: "Vivid Pulse Colorblock Sneakers", price: 4290 }
    }
  ];

  lookbooks.forEach(lb => {
    const card = document.createElement('div');
    card.className = 'lookbook-card glass-card';
    card.innerHTML = `
      <img src="${lb.image}" alt="${lb.caption}">
      <div class="shoppable-tag">
        <div>
          <strong style="font-size: 0.85rem;">@${lb.userName}</strong>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${lb.linkedProduct?.name}</div>
        </div>
        <button class="btn btn-primary btn-sm buy-photo-btn"><i class="fa-solid fa-bag-shopping"></i> ช้อปตามรูป</button>
      </div>
    `;

    card.querySelector('.buy-photo-btn').addEventListener('click', () => {
      showToast(`เปิดหน้าสั่งซื้อไอเทมในรูป: ${lb.linkedProduct?.name}`, 'cart');
    });

    grid.appendChild(card);
  });
}

// 14. MODULE 5: AUTH & USER PROFILE WALLET
function initAuthAndProfile() {
  document.getElementById('auth-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value;
    state.userProfile = { name: email.split('@')[0], email };
    localStorage.setItem('clr_user', JSON.stringify(state.userProfile));

    showToast('เข้าสู่ระบบสำเร็จ!', 'success');
    window.location.hash = 'page-profile';
    document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-profile').classList.add('active');
    document.body.classList.remove('landing-mode');
    renderProfilePage();
  });
}

function renderProfilePage() {
  const nameEl = document.getElementById('profile-user-name');
  const emailEl = document.getElementById('profile-user-email');
  const seasonEl = document.getElementById('profile-season-tag');

  if (state.userProfile) {
    if (nameEl) nameEl.textContent = state.userProfile.name;
    if (emailEl) emailEl.textContent = state.userProfile.email;
  }
  if (seasonEl) seasonEl.textContent = `Personal Color: ${state.userSeason.toUpperCase()}`;

  const ordersContainer = document.getElementById('profile-orders-list');
  if (ordersContainer) {
    ordersContainer.innerHTML = '';
    if (state.ordersHistory.length === 0) {
      ordersContainer.innerHTML = `<p style="color: var(--text-muted);">ยังไม่มีประวัติคำสั่งซื้อ</p>`;
    } else {
      state.ordersHistory.forEach(ord => {
        const item = document.createElement('div');
        item.style.padding = '1rem';
        item.style.borderBottom = '1px solid var(--border-glass)';
        item.innerHTML = `
          <div><strong>ออเดอร์:</strong> ${ord.orderId} (${ord.date})</div>
          <div><strong>ยอดชำระ:</strong> ฿${ord.total.toLocaleString()}</div>
          <div style="color: var(--neon-accent);"><strong>สถานะ:</strong> ${ord.status}</div>
        `;
        ordersContainer.appendChild(item);
      });
    }
  }
}

// CART UTILS
function addToCart(product) {
  const cartKey = product.id;
  const existing = state.cart.find(i => i.cartKey === cartKey);
  if (existing) existing.quantity += 1;
  else {
    state.cart.push({
      cartKey,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  localStorage.setItem('clr_cart', JSON.stringify(state.cart));
  updateCartBadges();
  showToast(`เพิ่ม "${product.name}" ลงในตะกร้าเรียบร้อย`, 'cart');
}

function updateCartBadges() {
  const total = state.cart.reduce((s, i) => s + i.quantity, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) badge.textContent = total;

  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  const headerTotal = document.getElementById('header-cart-total');
  if (headerTotal) headerTotal.textContent = `฿${subtotal.toLocaleString()}`;
}

// TOAST SYSTEM
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// ADMIN DASHBOARD & INVENTORY RENDERER
function renderAdminDashboard() {
  const tableBody = document.getElementById('admin-product-table-body');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  state.products.forEach(p => {
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--border-glass)';
    tr.innerHTML = `
      <td style="padding: 0.8rem; font-family: monospace;">${p.id}</td>
      <td style="padding: 0.8rem; font-weight: 700;">${p.name}</td>
      <td style="padding: 0.8rem; text-transform: capitalize;">${p.category}</td>
      <td style="padding: 0.8rem;"><span class="season-tag-badge" style="position: static; display: inline-block;">${p.targetSeason.toUpperCase()}</span></td>
      <td style="padding: 0.8rem;">฿${p.price.toLocaleString()}</td>
      <td style="padding: 0.8rem; text-align: center;">
        <button class="btn btn-secondary btn-sm" style="padding: 0.3rem 0.6rem; margin-right: 0.4rem;" onclick="showToast('แก้ไขข้อมูลสินค้า ${p.id}', 'info')">
          <i class="fa-solid fa-pen-to-square"></i> แก้ไข
        </button>
        <button class="btn btn-secondary btn-sm" style="padding: 0.3rem 0.6rem; color: #ef4444;" onclick="showToast('ลบรายการสินค้า ${p.id}', 'info')">
          <i class="fa-solid fa-trash"></i> ลบ
        </button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

/* ==========================================================================
   GSAP 3 SEASONAL FLOATING PARTICLES & HERO ANIMATIONS ENGINE
   ========================================================================== */

const SEASON_PARTICLES_MAP = {
  spring: ['🌸', '🌺', '✨', '🍑', '🌸', '✨'],
  summer: ['☀️', '💜', '🪻', '✨', '🌊', '☁️'],
  autumn: ['🍂', '🍁', '🌾', '✨', '🌰', '🍂'],
  winter: ['❄️', '✨', '💎', '🧊', '❄️', '✨'],
  default: ['✨', '💎', '▫️', '▪️', '✨']
};

let activeParticleInterval = null;

function initGsapHeroAnimations() {
  if (typeof gsap === 'undefined') return;

  // 1. GSAP Entrance Animations for Hero Title & Season Cards
  gsap.from('.portal-main-title', {
    duration: 1.2,
    y: 40,
    opacity: 0,
    ease: 'power3.out'
  });

  gsap.from('.portal-sub-tagline', {
    duration: 1.0,
    y: 20,
    opacity: 0,
    delay: 0.3,
    ease: 'power2.out'
  });

  gsap.from('.season-card-ascii', {
    duration: 0.8,
    scale: 0.8,
    opacity: 0,
    stagger: 0.12,
    delay: 0.5,
    ease: 'back.out(1.7)'
  });

  // 2. Start Initial Particle Spawner
  const initialSeason = document.documentElement.getAttribute('data-season') || 'default';
  startSeasonalParticleEmitter(initialSeason);

  // 3. Listen to Season Card Click Events -> Switch Particles dynamically
  const seasonCards = document.querySelectorAll('[data-select-season], .season-pill, .filter-season-trigger');
  seasonCards.forEach(card => {
    card.addEventListener('click', () => {
      const season = card.getAttribute('data-select-season') || card.getAttribute('data-season');
      if (season) startSeasonalParticleEmitter(season);
    });
  });
}

function startSeasonalParticleEmitter(season) {
  if (typeof gsap === 'undefined') return;

  const container = document.getElementById('heroParticlesContainer');
  if (!container) return;

  // Clear existing particles
  container.innerHTML = '';
  if (activeParticleInterval) clearInterval(activeParticleInterval);

  const particlesList = SEASON_PARTICLES_MAP[season] || SEASON_PARTICLES_MAP.default;

  // Spawn new particles periodically
  function spawnParticle() {
    if (!container) return;
    
    const p = document.createElement('div');
    p.className = 'gsap-particle';
    p.innerText = particlesList[Math.floor(Math.random() * particlesList.length)];
    
    const startX = Math.random() * 100;
    p.style.left = `${startX}%`;
    p.style.fontSize = `${1.2 + Math.random() * 1.0}rem`;

    container.appendChild(p);

    // GSAP Float Upwards Animation
    const duration = 3.5 + Math.random() * 3.5;
    const horizontalSway = (Math.random() - 0.5) * 120;
    const rotateAngle = (Math.random() - 0.5) * 360;

    gsap.to(p, {
      y: -550,
      x: horizontalSway,
      rotation: rotateAngle,
      opacity: 0,
      duration: duration,
      ease: 'sine.out',
      onComplete: () => p.remove()
    });
  }

  // Initial burst of 8 particles
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnParticle, i * 150);
  }

  // Continuous spawn every 600ms
  activeParticleInterval = setInterval(spawnParticle, 600);
}

// Initialize GSAP Hero Engine on Load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initGsapHeroAnimations, 400);

  if (typeof gsap !== 'undefined') {
    // Ensure title and subtitle are fully visible immediately
    gsap.set('#brandTitle, #brandSub, .brand-title-wrapper', { opacity: 1, y: 0 });

    // Safety Fallback: Guarantee intro overlay hides & elements visible
    setTimeout(() => {
      const overlay = document.getElementById('introOverlay');
      if (overlay) overlay.style.display = 'none';
      gsap.to('#brandTitle, #brandSub', { opacity: 1, y: 0, duration: 0.4 });
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, 1500);

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Fast, smooth Intro sequence
      const introTL = gsap.timeline({
        onComplete: () => {
          const overlay = document.getElementById('introOverlay');
          if (overlay) overlay.style.display = 'none';
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        }
      });

      introTL.to('#welcomeText', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('#welcomeText', { opacity: 0, y: -15, duration: 0.5, ease: 'power2.in', delay: 0.2 })
        .to('#introOverlay', { opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.1')
        .to('#brandTitle', { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2')
        .to('#brandSub', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');

      // Hero Content Inertia Parallax
      gsap.to('.brand-title-wrapper', {
        scrollTrigger: { trigger: '#hero', start: 'top top', end: '75% top', scrub: 1.2 },
        y: -140, opacity: 0, ease: 'none'
      });

      gsap.to('#scrollHint', {
        scrollTrigger: { trigger: '#hero', start: 'top top', end: '40% top', scrub: 1.0 },
        y: -50, opacity: 0, ease: 'none'
      });

      // Hero Reset on Scroll Back Up
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top 60%',
        onEnterBack: () => {
          document.body.style.backgroundColor = '#faf8f5';
          document.body.style.color = '#1a1a1a';
          gsap.to('.brand-title-wrapper, #brandTitle, #brandSub', { opacity: 1, y: 0, duration: 0.4 });
        }
      });

      // Seasonal Color & Typography Scroll Transitions (Option 1: Horizontal Lookbook Gallery)
      const seasonSections = document.querySelectorAll('.season-section');
      seasonSections.forEach(section => {
        const bg = section.getAttribute('data-bg');
        const text = section.getAttribute('data-text');

        ScrollTrigger.create({
          trigger: section, start: 'top 60%', end: 'bottom 40%',
          onEnter: () => {
            gsap.to(document.body, { backgroundColor: bg, color: text, duration: 0.8, ease: 'power2.out' });
          },
          onEnterBack: () => {
            gsap.to(document.body, { backgroundColor: bg, color: text, duration: 0.8, ease: 'power2.out' });
          }
        });

        const content = section.querySelector('.season-content');
        const visualBox = section.querySelector('.season-visual-box');
        const visualImg = section.querySelector('.season-target-img');

        if (content) {
          gsap.fromTo(content.children,
            { opacity: 0, y: 40 },
            {
              scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none reverse' },
              opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power2.out'
            }
          );
        }

        if (visualBox) {
          gsap.fromTo(visualBox,
            { opacity: 0, scale: 0.94, y: 30 },
            {
              scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none reverse' },
              opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power2.out', delay: 0.1
            }
          );

          // Smooth Vertical Parallax Motion (with scale to avoid side gaps)
          if (visualImg) {
            gsap.fromTo(visualImg,
              { scale: 1.15, y: -20 },
              {
                scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
                scale: 1.08, y: 20, ease: 'none'
              }
            );
          }
        }
      });
    }
  }

  // Apply initial data-object-pos on page load for all default active swatches
  document.querySelectorAll('.season-section').forEach(section => {
    const activeSwatch = section.querySelector('.palette-swatch.active');
    const targetImg = section.querySelector('.season-target-img');
    if (activeSwatch && targetImg) {
      const initialPos = activeSwatch.getAttribute('data-object-pos') || 'center top';
      targetImg.style.objectPosition = initialPos;
    }
  });

  // Interactive Palette Swatch Click -> Smooth Opacity Crossfade & Custom Position
  const swatches = document.querySelectorAll('.palette-swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const parentSection = swatch.closest('.season-section');
      if (!parentSection) return;

      const siblingSwatches = parentSection.querySelectorAll('.palette-swatch');
      siblingSwatches.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      const targetImg = parentSection.querySelector('.season-target-img');
      let newImgSrc = swatch.getAttribute('data-swatch-img');

      if (targetImg && newImgSrc) {
        targetImg.style.opacity = '0';

        setTimeout(() => {
          const customPos = swatch.getAttribute('data-object-pos') || 'center top';
          targetImg.style.objectPosition = customPos;
          targetImg.src = newImgSrc;
          targetImg.onerror = function () {
            if (!this.dataset.triedFallback) {
              this.dataset.triedFallback = 'true';
              this.src = newImgSrc.replace('assets/', 'images/');
            }
          };
          targetImg.style.opacity = '1';
        }, 150);
      }
    });
  });
});
