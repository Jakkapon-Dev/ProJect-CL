/* ==========================================================================
   features-innovations.js — ColoristShop Next-Gen Personal Color Suite
   Contains:
   1. Digital Color Draping & AI Selfie Undertone Analyzer
   2. Interactive Mix & Match Capsule Wardrobe & Color Harmony Score
   3. Personal Color Digital Passport & Shareable Quiz Result Card
   4. Hex Color Swatch Catalog Filter & Web Audio Sound FX Synthesizer
   5. Admin Seasonal Demographics Analytics & Inventory Matrix
   ========================================================================== */

'use strict';

// ─── 1. WEB AUDIO AMBIENT SOUND FX SYNTHESIZER ────────────────────────────────
class ColoristSoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playSeasonTone(season) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const seasonFreqs = {
        spring: [523.25, 659.25, 783.99], // C5, E5, G5 (Bright Warm Major)
        summer: [440.00, 554.37, 659.25], // A4, C#5, E5 (Breezy Warm Sunshine)
        autumn: [349.23, 440.00, 523.25], // F4, A4, C5 (Deep Golden Hour Earth)
        winter: [587.33, 739.99, 880.00]  // D5, F#5, A5 (Crisp Clear Crystalline)
      };

      const freqs = seasonFreqs[season] || [440, 554, 659];
      
      freqs.forEach((freq, idx) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = idx % 2 === 0 ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(freq, now + idx * 0.08);

        g.gain.setValueAtTime(0.001, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.08 + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.6);

        o.connect(g);
        g.connect(this.ctx.destination);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.65);
      });
    } catch (e) {
      console.log('Audio FX error:', e);
    }
  }
}

window.coloristSound = new ColoristSoundFX();


// ─── 2. DIGITAL COLOR DRAPING & AI SELFIE ANALYZER ───────────────────────────
function openDigitalDrapingModal() {
  let modal = document.getElementById('drapingModal');
  if (!modal) {
    modal = createDrapingModalDOM();
    document.body.appendChild(modal);
  }
  modal.style.display = 'flex';
  initDrapingCanvas();
}

function createDrapingModalDOM() {
  const modal = document.createElement('div');
  modal.id = 'drapingModal';
  modal.className = 'cs-innov-modal';
  modal.innerHTML = `
    <div class="cs-innov-modal-content">
      <div class="cs-innov-header">
        <h2><i class="fa-solid fa-wand-magic-sparkles"></i> Digital Color Draping & AI Selfie Analyzer</h2>
        <button class="cs-innov-close" onclick="document.getElementById('drapingModal').style.display='none'">&times;</button>
      </div>

      <div class="cs-draping-body">
        <div class="cs-draping-preview-box">
          <canvas id="drapingCanvas" width="450" height="520"></canvas>
          <div class="cs-draping-controls">
            <label class="cs-btn-upload">
              <i class="fa-solid fa-camera"></i> อัปโหลดรูปภาพของคุณ
              <input type="file" id="drapingFileInput" accept="image/*" style="display:none;" onchange="handleDrapingFileUpload(event)">
            </label>
            <button class="cs-btn-sample" onclick="loadSampleDrapingAvatar()">
              <i class="fa-solid fa-user"></i> ใช้รูปนางแบบตัวอย่าง
            </button>
            <button class="cs-btn-analyze" onclick="runAISelfieAnalysis()">
              <i class="fa-solid fa-microchip"></i> AI วิเคราะห์ Skin Undertone
            </button>
          </div>
        </div>

        <div class="cs-draping-sidebar">
          <h3><i class="fa-solid fa-shirt"></i> เลือกผ้าเทียบสี (Color Draping Collar)</h3>
          <p class="cs-draping-sub">คลิกสลับโทนสีเพื่อเปรียบเทียบความสว่างและความผ่องของใบหน้า</p>

          <div class="cs-draping-season-selector">
            <button class="cs-draping-tab spring active" onclick="selectDrapingSeason('spring')">🌸 Spring</button>
            <button class="cs-draping-tab summer" onclick="selectDrapingSeason('summer')">☀️ Summer</button>
            <button class="cs-draping-tab autumn" onclick="selectDrapingSeason('autumn')">🍂 Autumn</button>
            <button class="cs-draping-tab winter" onclick="selectDrapingSeason('winter')">❄️ Winter</button>
          </div>

          <div class="cs-draping-palette-grid" id="drapingPalettes"></div>

          <div class="cs-draping-result-card" id="aiAnalysisResultCard" style="display:none;">
            <h4><i class="fa-solid fa-brain"></i> ผลการวิเคราะห์ AI Skin Undertone</h4>
            <div id="aiAnalysisText"></div>
            <button class="cs-btn-apply-result" id="btnApplyAiSeason">
              <i class="fa-solid fa-check-circle"></i> ปรับแต่งธีมเว็บเป็นฤดูกาลนี้
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  return modal;
}

let currentDrapingImage = null;
let currentDrapingColor = '#ff7f50';
let currentDrapingSeason = 'spring';

const drapingPalettes = {
  spring: [
    { name: 'Coral Pink', hex: '#ff7f50' },
    { name: 'Sunny Gold', hex: '#ffd700' },
    { name: 'Peach Warm', hex: '#ffdab9' },
    { name: 'Mint Refresh', hex: '#98ff98' }
  ],
  summer: [
    { name: 'Fuchsia Pink', hex: '#ff007f' },
    { name: 'Bright Teal', hex: '#008080' },
    { name: 'Canary Yellow', hex: '#ffeb3b' },
    { name: 'Pure White', hex: '#ffffff' }
  ],
  autumn: [
    { name: 'Burnt Orange', hex: '#cc5500' },
    { name: 'Mustard Yellow', hex: '#e1ad01' },
    { name: 'Forest Green', hex: '#1e4620' },
    { name: 'Terracotta', hex: '#8b4513' }
  ],
  winter: [
    { name: 'Cobalt Blue', hex: '#0047ab' },
    { name: 'Crimson Red', hex: '#dc143c' },
    { name: 'Pure Black', hex: '#111111' },
    { name: 'Icy Silver', hex: '#e2e8f0' }
  ]
};

function initDrapingCanvas() {
  selectDrapingSeason('spring');
  loadSampleDrapingAvatar();
}

function loadSampleDrapingAvatar() {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = 'assets/spring/spring_1.jpeg';
  img.onload = () => {
    currentDrapingImage = img;
    renderDrapingCanvas();
  };
}

function handleDrapingFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    const img = new Image();
    img.src = evt.target.result;
    img.onload = () => {
      currentDrapingImage = img;
      renderDrapingCanvas();
    };
  };
  reader.readAsDataURL(file);
}

function selectDrapingSeason(season) {
  currentDrapingSeason = season;
  document.querySelectorAll('.cs-draping-tab').forEach(btn => {
    btn.classList.toggle('active', btn.classList.contains(season));
  });

  const grid = document.getElementById('drapingPalettes');
  if (!grid) return;
  grid.innerHTML = '';

  const list = drapingPalettes[season] || [];
  list.forEach((item, idx) => {
    const btn = document.createElement('div');
    btn.className = `cs-draping-swatch-item ${idx === 0 ? 'active' : ''}`;
    btn.innerHTML = `<span class="cs-swatch-dot" style="background:${item.hex};"></span><span>${item.name}</span>`;
    btn.onclick = () => {
      grid.querySelectorAll('.cs-draping-swatch-item').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      currentDrapingColor = item.hex;
      renderDrapingCanvas();
    };
    grid.appendChild(btn);
  });

  if (list.length > 0) {
    currentDrapingColor = list[0].hex;
    renderDrapingCanvas();
  }
}

function renderDrapingCanvas() {
  const canvas = document.getElementById('drapingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0, '#f8fafc');
  bgGrad.addColorStop(1, '#e2e8f0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw Face/User Photo
  if (currentDrapingImage) {
    const scale = Math.min(canvas.width / currentDrapingImage.width, (canvas.height * 0.7) / currentDrapingImage.height);
    const w = currentDrapingImage.width * scale;
    const h = currentDrapingImage.height * scale;
    const x = (canvas.width - w) / 2;
    const y = 30;

    ctx.save();
    // Clip rounded top avatar frame
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, [16, 16, 0, 0]);
    ctx.clip();
    ctx.drawImage(currentDrapingImage, x, y, w, h);
    ctx.restore();
  }

  // Draw Color Draping Collar (ผ้าเทียบสีดิจิทัลทาบบนช่วงคอ/อก)
  const collarY = canvas.height - 150;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(30, canvas.height);
  ctx.lineTo(30, collarY + 30);
  ctx.quadraticCurveTo(canvas.width / 2, collarY - 20, canvas.width - 30, collarY + 30);
  ctx.lineTo(canvas.width - 30, canvas.height);
  ctx.closePath();

  ctx.fillStyle = currentDrapingColor;
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 5;
  ctx.fill();

  // Collar Label
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 4;
  ctx.fillText(`Seasonal Draping Collar (${currentDrapingSeason.toUpperCase()})`, canvas.width / 2, canvas.height - 25);
  ctx.restore();
}

function runAISelfieAnalysis() {
  const canvas = document.getElementById('drapingCanvas');
  if (!canvas || !currentDrapingImage) return;

  const ctx = canvas.getContext('2d');
  const imgData = ctx.getImageData(canvas.width / 2 - 50, 100, 100, 100).data;
  
  let rSum = 0, gSum = 0, bSum = 0;
  for (let i = 0; i < imgData.length; i += 4) {
    rSum += imgData[i];
    gSum += imgData[i + 1];
    bSum += imgData[i + 2];
  }
  const count = imgData.length / 4;
  const avgR = rSum / count;
  const avgG = gSum / count;
  const avgB = bSum / count;

  // Warmth ratio calculation
  const warmScore = (avgR + avgG * 0.8) - avgB * 1.2;
  let recommendedSeason = 'spring';
  let undertoneName = 'Warm Golden Undertone';

  if (warmScore > 40) {
    recommendedSeason = (avgR > 180) ? 'spring' : 'autumn';
    undertoneName = (avgR > 180) ? 'Warm Spring (สดใส ผิวสว่างโทนทอง)' : 'Warm Autumn (เอิร์ธโทน ผิวสีน้ำผึ้ง)';
  } else {
    recommendedSeason = (avgB > avgG) ? 'winter' : 'summer';
    undertoneName = (avgB > avgG) ? 'Cool Winter (เข้มคม ผิวโทนเย็น)' : 'Cool Summer (สว่างสดใส ผิวแทนทอง)';
  }

  const resultCard = document.getElementById('aiAnalysisResultCard');
  const resultText = document.getElementById('aiAnalysisText');
  const btnApply = document.getElementById('btnApplyAiSeason');

  if (resultCard && resultText) {
    resultText.innerHTML = `
      <p><strong>โทนสีผิวที่วิเคราะห์ได้:</strong> ${undertoneName}</p>
      <p><strong>ฤดูกาลแนะนำ:</strong> ${recommendedSeason.toUpperCase()} Palette</p>
      <p style="font-size:0.8rem;color:#666;">ประมวลผลจากค่าความอุ่นของพิกเซลแสง RGB (Warmth Index: ${Math.round(warmScore)})</p>
    `;
    resultCard.style.display = 'block';

    btnApply.onclick = () => {
      if (window.coloristSound) window.coloristSound.playSeasonTone(recommendedSeason);
      if (typeof applyUserSeasonTheme === 'function') applyUserSeasonTheme(recommendedSeason);
      localStorage.setItem('colorist_season', recommendedSeason);
      document.documentElement.setAttribute('data-season', recommendedSeason);
      document.getElementById('drapingModal').style.display = 'none';
      if (typeof showToastHP === 'function') showToastHP(`ปรับแต่งธีมร้านค้าเป็น ${recommendedSeason.toUpperCase()} เรียบร้อย!`, 'success');
    };
  }
}


// ─── 3. MIX & MATCH CAPSULE WARDROBE & COLOR HARMONY SCORE ────────────────────
function openMixMatchModal() {
  let modal = document.getElementById('mixMatchModal');
  if (!modal) {
    modal = createMixMatchModalDOM();
    document.body.appendChild(modal);
  }
  modal.style.display = 'flex';
  initMixMatchWorkspace();
}

function createMixMatchModalDOM() {
  const modal = document.createElement('div');
  modal.id = 'mixMatchModal';
  modal.className = 'cs-innov-modal';
  modal.innerHTML = `
    <div class="cs-innov-modal-content cs-mix-modal-content">
      <div class="cs-innov-header">
        <h2><i class="fa-solid fa-layer-group"></i> Mix & Match Capsule Wardrobe Builder</h2>
        <button class="cs-innov-close" onclick="document.getElementById('mixMatchModal').style.display='none'">&times;</button>
      </div>

      <div class="cs-mix-body">
        <div class="cs-mix-canvas-column">
          <div class="cs-mix-avatar-frame" id="mixAvatarFrame">
            <div class="cs-mix-slot top" id="slotTop">👕 เลือกเสื้อผ้าท่อนบน</div>
            <div class="cs-mix-slot bottom" id="slotBottom">👖 เลือกกางเกง/กระโปรง</div>
            <div class="cs-mix-slot bag" id="slotBag">👜 เลือกกระเป๋า</div>
            <div class="cs-mix-slot shoes" id="slotShoes">👠 เลือกรองเท้า</div>
          </div>

          <div class="cs-mix-score-card">
            <div class="cs-score-header">
              <span>Color Harmony Score</span>
              <strong id="harmonyScoreVal">100%</strong>
            </div>
            <div class="cs-score-bar-track">
              <div class="cs-score-bar-fill" id="harmonyScoreBar" style="width: 100%;"></div>
            </div>
            <p id="harmonyFeedbackText" class="cs-score-feedback">ความเข้ากันดีเยี่ยม! ทุกชิ้นอยู่ในโทน Seasonal Palette เดียวกัน</p>
          </div>
        </div>

        <div class="cs-mix-picker-column">
          <h3>เลือกไอเท็มแต่งชุด (Outfit Picker)</h3>
          <div class="cs-mix-category-tabs">
            <button class="cs-mix-cat-btn active" onclick="selectMixCategory('top')">👕 เสื้อ</button>
            <button class="cs-mix-cat-btn" onclick="selectMixCategory('bottom')">👖 ท่อนล่าง</button>
            <button class="cs-mix-cat-btn" onclick="selectMixCategory('bag')">👜 กระเป๋า</button>
            <button class="cs-mix-cat-btn" onclick="selectMixCategory('shoes')">👠 รองเท้า</button>
          </div>

          <div class="cs-mix-items-grid" id="mixItemsGrid"></div>

          <div class="cs-mix-actions">
            <button class="cs-btn-add-all-cart" onclick="addFullLookToCart()">
              <i class="fa-solid fa-cart-plus"></i> เพิ่มทั้งลุคลงตะกร้าสินค้า
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  return modal;
}

const sampleWardrobeItems = {
  top: [
    { id: 'top-1', name: 'Coral Bloom Blouse', season: 'spring', hex: '#ff7f50', price: 1290, img: 'images/products/standalone/coral_blouse.jpg' },
    { id: 'top-2', name: 'Mustard Knit Sweater', season: 'autumn', hex: '#e1ad01', price: 2190, img: 'images/products/standalone/mustard_sweater.jpg' },
    { id: 'top-3', name: 'Cobalt Wool Coat', season: 'winter', hex: '#0047ab', price: 4990, img: 'images/products/standalone/cobalt_coat.jpg' }
  ],
  bottom: [
    { id: 'btm-1', name: 'Peach Linen Skirt', season: 'spring', hex: '#ffdab9', price: 1190, img: 'images/products/standalone/peach_skirt.jpg' },
    { id: 'btm-2', name: 'Teal Wide-Leg Pants', season: 'summer', hex: '#008080', price: 1690, img: 'images/products/standalone/teal_pants.jpg' }
  ],
  bag: [
    { id: 'bag-1', name: 'Coral Canvas Crossbody Bag', season: 'spring', hex: '#ff7f50', price: 1590, img: 'images/products/standalone/coral_bag.jpg' },
    { id: 'bag-2', name: 'Cream Classic Leather Tote', season: 'spring', hex: '#fff8e7', price: 1990, img: 'images/products/standalone/cream_bag.jpg' }
  ],
  shoes: [
    { id: 'sh-1', name: 'Coral Canvas Sneakers', season: 'spring', hex: '#ff7f50', price: 1890, img: 'images/products/standalone/coral_sneakers.jpg' },
    { id: 'sh-2', name: 'Cognac Leather Boots', season: 'autumn', hex: '#8b4513', price: 3990, img: 'images/products/standalone/cognac_boots.jpg' }
  ]
};

function getDynamicWardrobeItems() {
  const allProds = [
    ...(window.hpState?.products || []),
    ...(window.vaState?.allProducts || []),
    ...(typeof VA_FALLBACK !== 'undefined' ? VA_FALLBACK : []),
    ...(typeof FALLBACK_PRODUCTS !== 'undefined' ? FALLBACK_PRODUCTS : [])
  ];

  const uniqueProds = [];
  const seen = new Set();
  allProds.forEach(p => {
    if (p && p.id && !seen.has(p.id)) {
      seen.add(p.id);
      uniqueProds.push(p);
    }
  });

  const categories = { top: [], bottom: [], bag: [], shoes: [] };

  uniqueProds.forEach(p => {
    const idName = (p.id + ' ' + p.name + ' ' + (p.category || '')).toLowerCase();
    const season = p.season || p.targetSeason || 'spring';
    const hex = p.colors?.[0]?.hex || '#c97d4e';
    const img = p.colors?.[0]?.image || p.image || `images/products/standalone/coral_blouse.jpg`;

    const itemObj = { id: p.id, name: p.name, season, hex, price: p.price, img };

    if (idName.includes('shoe') || idName.includes('boot') || idName.includes('sandal') || idName.includes('sneaker') || idName.includes('derby') || p.category === 'shoes') {
      categories.shoes.push(itemObj);
    } else if (idName.includes('bag') || idName.includes('tote') || idName.includes('clutch') || idName.includes('acc') || p.category === 'accessories') {
      categories.bag.push(itemObj);
    } else if (idName.includes('btm') || idName.includes('skirt') || idName.includes('pant') || idName.includes('trouser') || idName.includes('jean')) {
      categories.bottom.push(itemObj);
    } else {
      categories.top.push(itemObj);
    }
  });

  // Fallback to sample items if a category has no items
  Object.keys(sampleWardrobeItems).forEach(cat => {
    if (!categories[cat] || categories[cat].length === 0) {
      categories[cat] = sampleWardrobeItems[cat];
    }
  });

  return categories;
}

const currentMixSelection = {
  top: sampleWardrobeItems.top[0],
  bottom: sampleWardrobeItems.bottom[0],
  bag: sampleWardrobeItems.bag[0],
  shoes: sampleWardrobeItems.shoes[0]
};

let currentMixCat = 'top';

function initMixMatchWorkspace() {
  selectMixCategory('top');
  updateMixAvatarDisplay();
}

function selectMixCategory(cat) {
  currentMixCat = cat;
  document.querySelectorAll('.cs-mix-cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.includes(cat === 'top' ? 'เสื้อ' : cat === 'bottom' ? 'ท่อนล่าง' : cat === 'bag' ? 'กระเป๋า' : 'รองเท้า'));
  });

  const grid = document.getElementById('mixItemsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const dynamicItems = getDynamicWardrobeItems();
  const items = dynamicItems[cat] || sampleWardrobeItems[cat] || [];
  items.forEach(item => {
    const card = document.createElement('div');
    const isSel = currentMixSelection[cat]?.id === item.id;
    card.className = `cs-mix-item-card ${isSel ? 'active' : ''}`;
    card.innerHTML = `
      <img src="${item.img}" onerror="this.onerror=null;this.src='images/products/standalone/coral_blouse.jpg';" alt="${item.name}">
      <div class="cs-mix-item-info">
        <strong>${item.name}</strong>
        <span>฿${typeof item.price === 'number' ? item.price.toLocaleString() : item.price} • ${item.season.toUpperCase()}</span>
      </div>
    `;
    card.onclick = () => {
      currentMixSelection[cat] = item;
      grid.querySelectorAll('.cs-mix-item-card').forEach(el => el.classList.remove('active'));
      card.classList.add('active');
      updateMixAvatarDisplay();
    };
    grid.appendChild(card);
  });
}

function updateMixAvatarDisplay() {
  ['top', 'bottom', 'bag', 'shoes'].forEach(cat => {
    const slot = document.getElementById(`slot${cat.charAt(0).toUpperCase() + cat.slice(1)}`);
    const item = currentMixSelection[cat];
    if (slot && item) {
      slot.innerHTML = `
        <div class="cs-mix-slot-filled" style="border-left: 5px solid ${item.hex};">
          <img src="${item.img}" onerror="this.onerror=null;this.src='assets/${item.season}/${item.season}_1.jpeg';">
          <div>
            <strong>${item.name}</strong>
            <small>฿${item.price.toLocaleString()}</small>
          </div>
        </div>
      `;
    }
  });

  // Calculate Color Harmony Score
  const selectedSeasons = Object.values(currentMixSelection).map(i => i.season);
  const mainSeason = selectedSeasons[0];
  const matchingCount = selectedSeasons.filter(s => s === mainSeason).length;
  
  let score = 100;
  if (matchingCount === 3) score = 85;
  else if (matchingCount === 2) score = 70;
  else if (matchingCount === 1) score = 55;

  const valEl = document.getElementById('harmonyScoreVal');
  const barEl = document.getElementById('harmonyScoreBar');
  const txtEl = document.getElementById('harmonyFeedbackText');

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
}

function addFullLookToCart() {
  const items = Object.values(currentMixSelection);
  let cart = JSON.parse(localStorage.getItem('colorist_cart') || '[]');
  items.forEach(item => {
    const existing = cart.find(x => x.id === item.id);
    if (existing) existing.quantity = (existing.quantity || 1) + 1;
    else cart.push({ ...item, quantity: 1 });
  });
  localStorage.setItem('colorist_cart', JSON.stringify(cart));
  if (typeof updateCartBadge === 'function') updateCartBadge();
  if (typeof vaUpdateCartBadge === 'function') vaUpdateCartBadge();
  document.getElementById('mixMatchModal').style.display = 'none';
  if (typeof showToastHP === 'function') showToastHP(`เพิ่มทั้ง ${items.length} ไอเท็มลงตะกร้าเรียบร้อย!`, 'success');
}


// ─── 4. HEX COLOR SWATCH FILTER & COMPLETE THE LOOK ───────────────────────────
function injectHexSwatchFilter(containerId, onFilterCallback) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const hexSwatches = [
    { label: 'ทั้งหมด', hex: 'all' },
    { label: 'Coral', hex: '#ff7f50' },
    { label: 'Peach', hex: '#ffdab9' },
    { label: 'Sunny Gold', hex: '#ffd700' },
    { label: 'Fuchsia', hex: '#ff007f' },
    { label: 'Teal', hex: '#008080' },
    { label: 'Mustard', hex: '#e1ad01' },
    { label: 'Burnt Orange', hex: '#cc5500' },
    { label: 'Cobalt', hex: '#0047ab' },
    { label: 'Crimson', hex: '#dc143c' }
  ];

  const bar = document.createElement('div');
  bar.className = 'cs-hex-filter-bar';
  bar.innerHTML = '<span class="cs-hex-filter-title"><i class="fa-solid fa-palette"></i> Filter By Color Swatch:</span>';

  hexSwatches.forEach(sw => {
    const btn = document.createElement('button');
    btn.className = `cs-hex-swatch-btn ${sw.hex === 'all' ? 'active' : ''}`;
    if (sw.hex === 'all') {
      btn.textContent = sw.label;
    } else {
      btn.innerHTML = `<span class="cs-hex-dot" style="background:${sw.hex}"></span> ${sw.label}`;
    }
    btn.onclick = () => {
      bar.querySelectorAll('.cs-hex-swatch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (onFilterCallback) onFilterCallback(sw.hex);
    };
    bar.appendChild(btn);
  });

  container.parentNode.insertBefore(bar, container);
}

function injectCompleteTheLookPDP(product, containerEl) {
  if (!product || !containerEl) return;
  const season = product.season || product.targetSeason || 'spring';
  const matching = (sampleWardrobeItems.top.concat(sampleWardrobeItems.bottom, sampleWardrobeItems.bag, sampleWardrobeItems.shoes))
    .filter(x => x.season === season && x.id !== product.id).slice(0, 2);

  if (matching.length === 0) return;

  const lookBox = document.createElement('div');
  lookBox.className = 'cs-pdp-complete-look';
  lookBox.innerHTML = `
    <h4><i class="fa-solid fa-sparkles"></i> Complete The Look (แมตช์เข้าชุดโทน ${season.toUpperCase()})</h4>
    <div class="cs-complete-items">
      ${matching.map(item => `
        <div class="cs-complete-item">
          <img src="${item.img}">
          <div>
            <strong>${item.name}</strong>
            <span>฿${item.price.toLocaleString()}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  containerEl.appendChild(lookBox);
}


// ─── 5. SHAREABLE QUIZ RESULT CARD GENERATOR ──────────────────────────────────
function generateQuizShareableCard(userName, season) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 750;
  const ctx = canvas.getContext('2d');

  const seasonBgs = {
    spring: ['#fff5f0', '#ffe4d6'],
    summer: ['#f4f3fa', '#e2e0f5'],
    autumn: ['#fdf5ec', '#f7e5d2'],
    winter: ['#edfcf9', '#d2f5ee']
  };

  const colors = seasonBgs[season] || seasonBgs.spring;
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(1, colors[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border & Header
  ctx.strokeStyle = '#c97d4e';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 32px Playfair Display, serif';
  ctx.textAlign = 'center';
  ctx.fillText('COLORISTSHOP', canvas.width / 2, 80);

  ctx.font = '500 16px Outfit, sans-serif';
  ctx.fillStyle = '#6b7280';
  ctx.fillText('Personal Color Passport Result', canvas.width / 2, 115);

  // Avatar Icon / Emoji
  ctx.font = '80px sans-serif';
  const seasonEmoji = { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }[season] || '✨';
  ctx.fillText(seasonEmoji, canvas.width / 2, 230);

  // Title
  ctx.font = 'bold 42px Outfit, sans-serif';
  ctx.fillStyle = '#111827';
  ctx.fillText(`${season.toUpperCase()} SEASON`, canvas.width / 2, 310);

  ctx.font = '600 20px Outfit, sans-serif';
  ctx.fillStyle = '#c97d4e';
  ctx.fillText(`Belongs to: ${userName || 'Colorist VIP'}`, canvas.width / 2, 350);

  // Palette Circles
  const pal = drapingPalettes[season] || drapingPalettes.spring;
  const startX = canvas.width / 2 - ((pal.length - 1) * 45);
  pal.forEach((item, idx) => {
    ctx.beginPath();
    ctx.arc(startX + (idx * 90), 450, 30, 0, Math.PI * 2);
    ctx.fillStyle = item.hex;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
  });

  // Footer Tagline
  ctx.font = 'italic 16px Playfair Display, serif';
  ctx.fillStyle = '#374151';
  ctx.fillText('"Discover Your True Personal Color Expression"', canvas.width / 2, 600);

  ctx.font = '14px Outfit, sans-serif';
  ctx.fillStyle = '#9ca3af';
  ctx.fillText('www.coloristshop.com', canvas.width / 2, 680);

  return canvas.toDataURL('image/png');
}


// ─── 6. INJECT NAV & MODAL BUTTONS ON DOM LOADED ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Inject Quick Action Bar in header / floating
  const floatBar = document.createElement('div');
  floatBar.className = 'cs-floating-tools-bar';
  floatBar.innerHTML = `
    <button class="cs-float-btn" onclick="openDigitalDrapingModal()" title="AI Digital Draping">
      <i class="fa-solid fa-camera-retro"></i> Digital Draping AI
    </button>
    <button class="cs-float-btn" onclick="openMixMatchModal()" title="Mix & Match Capsule Wardrobe">
      <i class="fa-solid fa-layer-group"></i> Mix & Match Canvas
    </button>
  `;
  document.body.appendChild(floatBar);
});
