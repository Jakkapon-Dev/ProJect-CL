# 🛠️ ColoristShop — Technical Deep Dive

บันทึกเทคนิคทุกส่วนในโปรเจกต์ ตั้งแต่ Frontend Animation ไปจนถึง Backend Algorithm  
เขียนไว้เพื่อ Portfolio, Interview Prep และ Code Review Reference

---

## 📐 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER                              │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ index.html  │  │homepage.html │  │  view-all.html    │  │
│  │ (Landing)   │  │ (Main Shop)  │  │  (Full Catalog)   │  │
│  └──────┬──────┘  └──────┬───────┘  └────────┬──────────┘  │
│         │                │                   │              │
│         └────────────────┼───────────────────┘              │
│                          │ Fetch / LocalStorage              │
└──────────────────────────┼──────────────────────────────────┘
                           │ HTTP REST API
┌──────────────────────────┼──────────────────────────────────┐
│                    Node.js + Express                         │
│                                                             │
│   ┌─────────────────┐  ┌─────────────────────────────────┐ │
│   │  Auth Middleware │  │   Color Match Algorithm Engine  │ │
│   │  (bcryptjs)     │  │   (Euclidean RGB Distance)      │ │
│   └────────┬────────┘  └─────────────────────────────────┘ │
│            │                                                │
│   ┌────────▼────────────────────────────────────────────┐  │
│   │              JSON File Storage                       │  │
│   │   products.json (48 items)  |  users.json           │  │
│   └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 FRONTEND TECHNIQUES

### 1. GSAP ScrollTrigger — Landing Page Animation (`index.html`)

ใช้ GSAP 3 + ScrollTrigger plugin สร้าง immersive scroll experience บน `index.html`

```javascript
// Pin section ไว้กับ viewport ขณะ scroll ผ่าน
gsap.to(".season-panel", {
  scrollTrigger: {
    trigger: ".seasons-container",
    start: "top top",
    end: "+=400%",
    scrub: 1,       // smooth animation tied to scroll position
    pin: true       // fix element while user scrolls
  },
  x: "-300%"        // slide through 4 panels
});

// Background color morph ตาม season
ScrollTrigger.create({
  trigger: "#section-summer",
  start: "top center",
  onEnter: () => morphTheme("summer"),
  onLeaveBack: () => morphTheme("spring")
});
```

**สิ่งที่เรียนรู้:**
- `scrub: true` vs `scrub: 1` — ตัวเลขหมายถึง delay seconds ในการ catch up
- `pin: true` ต้องระวัง layout shifts กับ fixed headers
- ต้องเรียก `ScrollTrigger.refresh()` หลัง DOM เปลี่ยน

---

### 2. CSS Custom Properties — Dynamic Theme System

ทั้งโปรเจกต์ใช้ CSS Variables เปลี่ยน theme ทั้งหน้าด้วย JavaScript บรรทัดเดียว

```css
/* Design tokens ที่กำหนดไว้ใน :root */
:root {
  --bg-dark: #0A0A0A;
  --neon-accent: #00D4FF;
  --border-glass: rgba(255,255,255,0.08);
  --season-primary: #FFB703;
}

/* Component ใช้ token แทน hardcode */
.card {
  background: var(--bg-dark);
  border: 1px solid var(--border-glass);
  box-shadow: 0 0 20px var(--neon-accent);
}
```

```javascript
// เปลี่ยน theme ทั้งหน้าด้วย JS
function morphTheme(season) {
  const themes = {
    spring: { '--neon-accent': '#FF6B9D', '--season-primary': '#FFB703' },
    summer: { '--neon-accent': '#00D4FF', '--season-primary': '#7C5AC2' },
    autumn: { '--neon-accent': '#FF8C00', '--season-primary': '#D97706' },
    winter: { '--neon-accent': '#00B4D8', '--season-primary': '#03045E' }
  };
  const root = document.documentElement;
  Object.entries(themes[season]).forEach(([k, v]) => root.style.setProperty(k, v));
}
```

**สิ่งที่เรียนรู้:**
- CSS Variables สืบทอด (inherit) ผ่าน DOM tree โดยอัตโนมัติ
- การ transition ด้วย `transition: color 0.3s` ทำงานกับ CSS Variables โดยตรง
- ดีกว่า class switching เพราะไม่ต้อง override specificity

---

### 3. Product Card Color Swatch Switcher

Pattern สำหรับเปลี่ยนรูปสินค้าเมื่อคลิก color swatch โดยไม่ reload page

```javascript
// Generate swatch HTML จาก colors array
function renderColorSwatches(product) {
  return (product.colors || []).map((color, idx) => `
    <span class="color-swatch ${idx === 0 ? 'active' : ''}"
          style="background: ${color.hex}"
          title="${color.name}"
          onclick="switchProductColor('${product.id}', '${color.image}', this)">
    </span>
  `).join('');
}

// Switch image + active state
function switchProductColor(productId, imageUrl, swatchEl) {
  // Update image
  const img = document.querySelector(`#card-img-${productId}`);
  if (img) img.src = imageUrl;

  // Move active class
  swatchEl.closest('.swatches-row')
    .querySelectorAll('.color-swatch')
    .forEach(s => s.classList.remove('active'));
  swatchEl.classList.add('active');
}
```

**Product Object Schema** (จาก `AGENTS.md`):
```json
{
  "id": "prod-spring-shirts",
  "name": "Colorist Spring Linen Shirt",
  "category": "clothing",
  "itemType": "shirts",
  "targetSeason": "spring",
  "price": 1690,
  "rating": 4.9,
  "reviewsCount": 104,
  "image": "images/products/spring/tops/shirts/all_colors.jpeg",
  "colors": [
    { "name": "Coral Pink", "hex": "#FF7F50", "image": "images/products/spring/tops/shirts/color_1_coral.jpeg" },
    { "name": "Sunny Gold", "hex": "#FFD700", "image": "images/products/spring/tops/shirts/color_2_gold.jpeg" }
  ],
  "sizes": ["S", "M", "L", "XL"],
  "isBestSeller": true,
  "isNew": true
}
```

---

### 4. Cart System — localStorage Persistence

```javascript
// Cart key constants
const CART_KEY = 'colorist_cart';

// Read cart
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

// Add to cart (idempotent — increment qty if exists)
function addToCart(product, size, color) {
  const cart = getCart();
  const cartItemId = product.cartKey || product.id; // fallback for cross-version
  const existing = cart.find(item => 
    (item.cartKey || item.id) === cartItemId && item.size === size
  );

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, size, color, qty: 1 });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge(); // real-time badge update
}

// Update cart count badge (ทำงานทุกหน้า)
function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = total);
}
```

**สิ่งที่เรียนรู้:**
- ใช้ `cartKey` เป็น primary key แทน `id` เพื่อรองรับ migration
- `querySelectorAll` แทน `querySelector` เพราะ badge อาจมีหลาย instance (desktop + mobile nav)

---

### 5. API Fallback Pattern (Offline-First)

```javascript
async function loadProducts() {
  let products = [];

  // Priority 1: Backend API
  try {
    const res = await fetch('http://localhost:5000/api/products');
    const data = await res.json();
    if (data.success && data.data.length > 0) {
      products = data.data;
      return products;
    }
  } catch (e1) { /* API offline */ }

  // Priority 2: Local products.json (relative path)
  try {
    const res = await fetch('../backend/data/products.json');
    const data = await res.json();
    if (data && data.length > 0) { products = data; return products; }
  } catch (e2) {}

  // Priority 3: Hardcoded fallback products (inline JS)
  products = FALLBACK_PRODUCTS; // defined inline in homepage.html
  return products;
}
```

**สิ่งที่เรียนรู้:**
- 3-tier fallback ทำให้ frontend ทำงานได้แม้ backend ไม่ได้รัน
- ต้องใช้ `try/catch` ซ้อนกัน ไม่ใช่ `.catch()` chain เพราะต้อง early return

---

## ⚙️ BACKEND TECHNIQUES

### 6. Color Match Algorithm — Euclidean RGB Distance

อัลกอริทึมหลักของ ColoristShop คำนวณว่าสินค้าเหมาะกับ Personal Color ของ user แค่ไหน

```javascript
// Convert hex → RGB array
const hexToRgb = (hex) => {
  const cleanHex = hex.replace('#', '').replace(
    /^([a-f\d])([a-f\d])([a-f\d])$/i,
    (m, r, g, b) => r + r + g + g + b + b // expand shorthand #RGB → #RRGGBB
  );
  const num = parseInt(cleanHex, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
};

// Euclidean Distance ใน 3D RGB Space
// Range: 0 (identical) → ~441.67 (Black vs White)
const calculateColorDistance = (hex1, hex2) => {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  return Math.sqrt(
    Math.pow(r1 - r2, 2) +
    Math.pow(g1 - g2, 2) +
    Math.pow(b1 - b2, 2)
  );
};

// Final Match Score (75–99)
function computeMatchScore(product, subSeasonMeta) {
  let score = 80; // Base score สำหรับทุกสินค้า

  // +12 ถ้า season ตรงกัน (spring product → spring user)
  if (product.targetSeason === subSeasonMeta.season) score += 12;

  // +0~7 จาก color proximity
  if (product.colorHex) {
    const dist = calculateColorDistance(product.colorHex, subSeasonMeta.primaryHex);
    const colorBonus = Math.max(0, Math.round((200 - dist) / 25));
    score += colorBonus;
  }

  return Math.min(99, Math.max(75, score)); // clamp to [75, 99]
}
```

**สิ่งที่เรียนรู้:**
- Euclidean distance ใน RGB space ไม่ตรงกับ perception ของตาคน (human vision ไว colorต่อ G มากกว่า R, B)
- ถ้า scale ขึ้น ควรเปลี่ยนเป็น CIELAB color space (`deltaE` formula) ซึ่ง perceptually uniform
- แต่สำหรับ MVP นี้ RGB distance เพียงพอและ implement ง่ายกว่ามาก

---

### 7. Personal Color Quiz — Weighted Scoring System

```javascript
// Input: veinColor, sunReaction, jewelryPref
// Output: subSeason code + recommended products

function analyzePersonalColor({ veinColor, sunReaction, jewelryPref }) {
  // Initialize scores สำหรับ 4 main + 12 sub seasons
  const scores = { spring: 0, summer: 0, autumn: 0, winter: 0, /* ...12 sub-codes */ };

  // Question 1: สีเส้นเลือดที่ข้อมือ
  // Green = Warm undertone (Spring/Autumn)
  // Blue/Purple = Cool undertone (Summer/Winter)
  if (veinColor === 'green') {
    scores.spring += 3; scores.warm_spring += 4; // warm bias
    scores.autumn += 3; scores.warm_autumn += 4;
  } else if (veinColor === 'blue_purple') {
    scores.summer += 3; scores.cool_summer += 4; // cool bias
    scores.winter += 3; scores.cool_winter += 4;
  }

  // Question 2: ปฏิกิริยาต่อแสงแดด
  // Burns easily = Very fair, cool (Summer/Winter)
  // Tans easily = Warm melanin (Autumn/Spring)
  if (sunReaction === 'burns') {
    scores.light_summer += 3; scores.cool_winter += 2;
  } else if (sunReaction === 'tans') {
    scores.warm_autumn += 4; scores.deep_autumn += 3;
  }

  // Question 3: ความชอบเครื่องประดับ
  // Gold = Warm (Spring/Autumn), Silver = Cool (Summer/Winter)
  if (jewelryPref === 'gold') {
    scores.warm_spring += 3; scores.warm_autumn += 3;
  } else if (jewelryPref === 'silver') {
    scores.cool_summer += 3; scores.cool_winter += 3;
  }

  // หา sub-season ที่มี score สูงสุด
  // รวม sub-score + parent season score
  let best = { code: 'warm_spring', score: -1 };
  Object.keys(SUB_SEASONS_META).forEach(code => {
    const totalScore = scores[code] + scores[SUB_SEASONS_META[code].season];
    if (totalScore > best.score) best = { code, score: totalScore };
  });

  return SUB_SEASONS_META[best.code];
}
```

**สิ่งที่เรียนรู้:**
- Weighted scoring ง่ายกว่า decision tree แต่ต้องระวัง ties — ใน production ควร break tie ด้วย confidence score
- การแบ่ง 12 sub-seasons ทำให้ result ดูแม่นยำและ personalized กว่า 4 seasons

---

### 8. bcrypt Authentication Flow

```javascript
// REGISTER: Hash password ก่อน save
app.post('/api/auth/register', async (req, res) => {
  const { username, email, password } = req.body;

  // Validate inputs
  if (!username || !email || !password)
    return res.status(400).json({ message: 'กรุณากรอกข้อมูลให้ครบถ้วน' });

  // Check duplicate
  const users = getUsersData();
  if (users.find(u => u.email === email || u.username === username))
    return res.status(409).json({ message: 'Email หรือ Username นี้ถูกใช้งานแล้ว' });

  // Hash password (salt rounds: 10 ≈ ~100ms per hash on modern hardware)
  const salt = await bcrypt.genSalt(10);
  const password_hash = await bcrypt.hash(password, salt);

  // Save new user (ไม่ save raw password เด็ดขาด)
  const newUser = { user_id: 'user-' + Date.now(), username, email, password_hash, role: 'customer' };
  users.push(newUser);
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  // Return user data (ตัด password_hash ออก)
  const { password_hash: _ph, ...safeUser } = newUser;
  res.status(201).json({ success: true, user: safeUser });
});

// LOGIN: Compare แบบ constant-time (ป้องกัน timing attack)
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username || u.email === username);

  if (!user) return res.status(401).json({ message: 'ไม่พบผู้ใช้' });

  // Detect hash vs plain text (backward compat สำหรับ dev seed)
  const storedPw = user.password_hash || user.password || '';
  const isHashed = storedPw.startsWith('$2');

  const match = isHashed
    ? await bcrypt.compare(password, storedPw) // constant-time compare
    : storedPw === password; // legacy plain text (dev only)

  if (!match) return res.status(401).json({ message: 'Password ไม่ถูกต้อง' });

  const { password: _p, password_hash: _ph, ...safeUser } = user;
  res.json({ success: true, user: safeUser });
});
```

**สิ่งที่เรียนรู้:**
- `bcrypt.compare()` ทำ constant-time comparison — ป้องกัน timing side-channel attack
- `salt rounds: 10` เป็น standard — เพิ่มเป็น 12–14 สำหรับ production ที่ security สูง
- ต้องใช้ destructuring ตัด sensitive field ออกก่อน return เสมอ

---

### 9. Static Files Serving — Express Middleware

```javascript
// Serve product images และ assets จาก frontend folder
app.use('/assets', express.static(path.join(__dirname, '../frontend/assets')));
app.use('/images', express.static(path.join(__dirname, '../frontend/images')));

// Result: GET http://localhost:5000/images/products/spring/tops/shirts/color_1_coral.jpeg
// → แสดงไฟล์จาก app/frontend/images/products/spring/tops/shirts/color_1_coral.jpeg
```

**สิ่งที่เรียนรู้:**
- `path.join(__dirname, '../frontend/...')` ทำงาน cross-platform (Windows `\` vs Unix `/`)
- ลำดับ `app.use()` สำคัญ — Static middleware ต้องอยู่ก่อน route handlers

---

## 📂 IMAGE ASSET STRUCTURE

### Naming Convention (v1.2.0+)

```
images/products/{season}/{category}/{itemType}/
├── all_colors.jpeg        # ภาพแสดงทุกสีในคราวเดียว (ใช้เป็น product.image)
├── color_1_{name}.jpeg    # สีที่ 1 (default selected)
├── color_2_{name}.jpeg    # สีที่ 2
├── color_3_{name}.jpeg    # สีที่ 3
└── color_4_{name}.jpeg    # สีที่ 4 (บาง category มี 5)
```

ตัวอย่าง:
```
images/products/spring/tops/shirts/
├── all_colors.jpeg
├── color_1_coral.jpeg
├── color_2_gold.jpeg
├── color_3_peach.jpeg
└── color_4_white.jpeg
```

### สรุปจำนวน Assets

| Season | Products | Images |
|--------|----------|--------|
| Spring | 12 | ~65 |
| Summer | 12 | ~60 |
| Autumn | 12 | ~65 |
| Winter | 12 | ~45 |
| **Total** | **48** | **235** |

### Image Integrity Script

```javascript
// ตรวจสอบว่า products.json อ้างอิงไฟล์ที่มีอยู่จริงทั้งหมด
const products = JSON.parse(fs.readFileSync('app/backend/data/products.json', 'utf8'));
const base = 'app/frontend';
let missing = 0;

products.forEach(p => {
  if (p.image && !fs.existsSync(path.join(base, p.image))) {
    console.log('MISSING MAIN:', p.id, '->', p.image);
    missing++;
  }
  (p.colors || []).forEach(c => {
    if (c.image && !fs.existsSync(path.join(base, c.image))) {
      console.log('MISSING COLOR:', p.id, `[${c.name}]`, '->', c.image);
      missing++;
    }
  });
});
console.log(`Total missing: ${missing}`); // ควรได้ 0
```

---

## 🗄️ DATA SCHEMA

### Product JSON Schema

```json
{
  "id": "prod-spring-shirts",
  "name": "Colorist Spring Linen Shirt",
  "category": "clothing",
  "itemType": "shirts",
  "gender": "unisex",
  "targetSeason": "spring",
  "price": 1690,
  "rating": 4.9,
  "reviewsCount": 104,
  "image": "images/products/spring/tops/shirts/all_colors.jpeg",
  "description": "เสื้อเชิ้ตผ้าลินินแท้ พลิ้วไหวสบาย โทนสีครีมและทองสดใส",
  "isNew": true,
  "isBestSeller": true,
  "colors": [
    { "name": "Coral Pink", "hex": "#FF7F50", "season": "spring", "image": "images/products/spring/tops/shirts/color_1_coral.jpeg" }
  ],
  "sizes": ["S", "M", "L", "XL"],
  "sizeChart": {
    "S": "รอบอก 34-36\" ยาว 26\"",
    "M": "รอบอก 38-40\" ยาว 27\"",
    "L": "รอบอก 42-44\" ยาว 28\"",
    "XL": "รอบอก 46-48\" ยาว 29\""
  }
}
```

### User JSON Schema

```json
{
  "user_id": "user-1234567890",
  "username": "john_spring",
  "email": "john@example.com",
  "password_hash": "$2b$10$...",
  "full_name": "John Doe",
  "role": "customer",
  "season": "spring",
  "profile_img": "https://..."
}
```

---

## 🔐 Security Notes

| หัวข้อ | Implementation | ระดับ |
|--------|---------------|-------|
| Password Hashing | bcryptjs salt rounds: 10 | ✅ Good |
| Timing Attack | bcrypt.compare() constant-time | ✅ Good |
| Sensitive Field Stripping | Destructuring exclude password before response | ✅ Good |
| Input Validation | Basic required field check | ⚠️ Basic |
| SQL Injection | N/A (JSON file storage) | ✅ N/A |
| JWT / Session | ❌ Not implemented (localStorage only) | ❌ Dev only |
| HTTPS | ❌ Not configured | ❌ Dev only |
| Rate Limiting | ❌ Not implemented | ❌ Dev only |
| CORS | Enabled for all origins (`cors()`) | ⚠️ Dev only |

> Production checklist: เพิ่ม JWT, HTTPS, rate-limit, และ CORS whitelist ก่อน deploy

---

## 🚀 Performance Notes

| หัวข้อ | Technique |
|--------|-----------|
| Animation FPS | GSAP transforms (`translate`, `opacity`) แทน layout properties |
| Image Loading | `onerror` fallback → season default image |
| Product Fetch | Single fetch on page load → cache ใน JS variable |
| Cart Update | localStorage read/write ทุก action (ไม่มี debounce) |
| CSS Variables | ไม่ trigger layout reflow เมื่อ change value |

---

## 🌿 Git Workflow

```
main
 └── feature/debug-and-ui-fixes   ← active development branch
       ├── fix: homepage catalog fallback products
       ├── fix: debug full project — view-all, auth, cart, quiz, PDP
       └── refactor: restructure image assets + fix all image paths
```

**Commit Convention ที่ใช้:**
- `feat:` — feature ใหม่
- `fix:` — bug fix
- `refactor:` — restructure code/assets ที่ไม่ได้เปลี่ยน behavior
- `docs:` — documentation update

---

## 💡 Skills Demonstrated in This Project

| Skill | ตัวอย่างใน Code |
|-------|----------------|
| **Vanilla JS ES6+** | async/await, destructuring, spread, template literals, Array methods |
| **CSS Architecture** | Custom Properties (tokens), BEM-like classes, Grid + Flexbox |
| **GSAP Animation** | ScrollTrigger, timeline, scrub, pin |
| **REST API Design** | Express routes, query params, HTTP status codes |
| **Security** | bcrypt hashing, constant-time compare, sensitive field stripping |
| **Algorithm** | Euclidean distance, weighted scoring, color space math |
| **Data Modeling** | JSON Schema, relational schema (SQL files) |
| **Asset Management** | Structured naming convention, integrity verification script |
| **Git** | Feature branches, conventional commits, PR workflow |
| **Offline-first UX** | 3-tier API fallback (API → local JSON → hardcoded) |

---

*อัปเดตล่าสุด: 2026-08-06 | Branch: `feature/debug-and-ui-fixes`*
