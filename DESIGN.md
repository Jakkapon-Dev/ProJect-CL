# DESIGN.md — ColoristShop Design System & Architecture

> เอกสารนี้ครอบคลุม Design System, CSS Architecture, Component Patterns, Color System, และ Frontend/Backend Structure ของ ColoristShop

---

## สารบัญ

1. [Design Philosophy](#1-design-philosophy)
2. [Color System — Personal Color 4 Seasons](#2-color-system--personal-color-4-seasons)
3. [CSS Variables & Theming](#3-css-variables--theming)
4. [Typography](#4-typography)
5. [Spacing & Layout Grid](#5-spacing--layout-grid)
6. [Component Patterns](#6-component-patterns)
7. [Animation & Motion](#7-animation--motion)
8. [Page Architecture](#8-page-architecture)
9. [Frontend State & Data Flow](#9-frontend-state--data-flow)
10. [Backend API Design](#10-backend-api-design)
11. [File & Asset Conventions](#11-file--asset-conventions)
12. [CSS File Ownership Map](#12-css-file-ownership-map)

---

## 1. Design Philosophy

ColoristShop ยึดหลัก **"Personal Color First"** — ทุก UI decision ต้องย้อนกลับมาที่ระบบสี 4 ฤดูกาล:

- **Warm Undertone** (Spring & Autumn) → palette โทนส้ม, ทอง, น้ำตาล, คอรัล
- **Cool Undertone** (Summer & Winter) → palette โทนม่วง, น้ำเงิน, เงิน, ฟ้า

แนวคิดหลัก:
- **Immersive over Minimal** — ใช้ animation และ theme morphing เพื่อให้ผู้ใช้รู้สึก "อยู่ในฤดูกาล"
- **Warm Natural Base** — พื้นฐาน UI ใช้ `#faf7f2` (Warm Cream) ไม่ใช่ Pure White เพราะนุ่มนวลกว่า
- **Self-contained Pages** — แต่ละหน้าต้อง load CSS ของตัวเองได้ ไม่ผูกติดกัน

---

## 2. Color System — Personal Color 4 Seasons

### 2.1 Main Season Palette

| Season | Brand Color | Background | Border | Use Case |
|--------|------------|------------|--------|----------|
| 🌸 Spring | `#e07a5f` Warm Coral | `#fdf6f3` | `rgba(224,122,95,.25)` | Tops, Blouses, Light Accessories |
| ☀️ Summer | `#7b9acc` Pastel Blue | `#f5f8fc` | `rgba(123,154,204,.25)` | Sandals, Crop Tops, Jewelry |
| 🍂 Autumn | `#d4a373` Earthy Gold | `#faf5ee` | `rgba(212,163,115,.25)` | Jackets, Boots, Scarves |
| ❄️ Winter | `#3d405b` Midnight | `#f2f4f8` | `rgba(61,64,91,.25)` | Coats, Turtlenecks, Formal |

### 2.2 12 Sub-Seasons

```
SPRING (Warm & Bright)
├── Light Spring    — #FFB703  พีชพาสเทล อบอุ่นสว่าง
├── Warm Spring     — #FF6B4A  ส้มคอรัล พลังสูง
└── Clear Spring    — #FB8500  สดจัด คอนทราสต์สูง

SUMMER (Cool & Soft)
├── Light Summer    — #A2D2FF  พาสเทลฟ้าอ่อน ละมุน
├── Cool Summer     — #7C5AC2  ลาเวนเดอร์ซอฟต์
└── Muted Summer    — #CDB4DB  โรสเทาหม่น เรียบหรู

AUTUMN (Warm & Deep)
├── Soft Autumn     — #A3B18A  พิสตาชิโอเบจ
├── Warm Autumn     — #D97706  เทอราคอตตาทอง
└── Deep Autumn     — #9A3412  อิฐแดงเข้ม ช็อกโกแลต

WINTER (Cool & Vivid)
├── Cool Winter     — #00B4D8  ไซแอนสด คมเข้ม
├── Deep Winter     — #03045E  กรมท่า มาร์รูนลึก
└── Clear Winter    — #7209B7  ม่วงนีออน เพชรสเปกตรัม
```

### 2.3 Color Match Algorithm

ใช้ **Euclidean Distance ใน RGB Space** คำนวณ match score ระหว่างสีสินค้ากับ palette ของ sub-season ที่เลือก:

```js
// server.js
const dist = Math.sqrt(
  (r1-r2)² + (g1-g2)² + (b1-b2)²
)
// max distance ≈ 441 (ขาว→ดำ)
// matchScore = Math.max(0, 100 - (dist / 441) * 100)
```

---

## 3. CSS Variables & Theming

### 3.1 Variable Sets ตามไฟล์

| ไฟล์ | Variable Prefix | ใช้กับหน้า |
|------|----------------|-----------|
| `style.css` | `--bg-dark`, `--text-main`, `--neon-accent`, `--border-glass` | `index.html` |
| `homepage.css` | `--color-bg`, `--color-text-dark`, `--color-brand-primary`, `--color-border` | `homepage.html` |
| `mix-match.css` | `:root` standalone (copy จาก homepage variables) | `mix-match.html` |

> ⚠️ **สำคัญ:** `style.css` และ `homepage.css` ใช้ CSS variable คนละชุดกัน ห้ามโหลดสลับกัน

### 3.2 Theme Morphing — `style.css` (index.html)

Season เปลี่ยนโดย set `html[data-season="..."]` → CSS Variables เปลี่ยนทั้งหน้าพร้อมกัน:

```css
html[data-season="spring"]  { --bg-dark: #fff5f0; --neon-accent: #ff6b4a; }
html[data-season="summer"]  { --bg-dark: #f4f3fa; --neon-accent: #7c5ac2; }
html[data-season="autumn"]  { --bg-dark: #fdf5ec; --neon-accent: #d97706; }
html[data-season="winter"]  { --bg-dark: #edfcf9; --neon-accent: #00b4d8; }
```

### 3.3 Theme Morphing — `homepage.css` (homepage.html)

```css
html[data-season="spring"]  { --color-bg: #fdf6f3; --color-brand-primary: #e07a5f; }
html[data-season="summer"]  { --color-bg: #f5f8fc; --color-brand-primary: #7b9acc; }
html[data-season="autumn"]  { --color-bg: #faf5ee; --color-brand-primary: #d4a373; }
html[data-season="winter"]  { --color-bg: #f2f4f8; --color-brand-primary: #3d405b; }
```

---

## 4. Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display / Logo / Hero | Playfair Display (Serif) | 700 | 2.5–4rem |
| Heading (H2–H3) | Playfair Display | 600 | 1.5–2.2rem |
| Body / UI | Outfit | 400–600 | 0.85–1rem |
| Caption / Badge | Outfit | 700 | 0.7–0.8rem |
| Price / Score | Outfit | 700–800 | 0.9–1.35rem |

Fallback stack: `'Outfit', 'Inter', -apple-system, sans-serif`

---

## 5. Spacing & Layout Grid

### 5.1 Breakpoints

| Name | Width | Layout |
|------|-------|--------|
| Mobile | `< 480px` | 1 column |
| Tablet | `480–768px` | 2 columns |
| Desktop | `768–1024px` | 3–4 columns |
| Wide | `> 1024px` | 4+ columns, max-width 1320px |

### 5.2 Common Spacing Scale

```
0.25rem  — gap ขนาดเล็ก (icon + text)
0.5rem   — gap ปกติภายใน component
1rem     — padding card ขนาดเล็ก
1.5rem   — padding section / gap ระหว่าง cards
2rem     — padding container หลัก
4–5rem   — padding section ใหญ่ (hero, footer)
```

### 5.3 Max Widths

```
.header-container   max-width: 1320px
.mix-workspace      max-width: 1280px
.footer-container   max-width: 1320px
.mix-hero-container max-width: 800px
```

---

## 6. Component Patterns

### 6.1 Product Card

ใช้ทั้ง `homepage.html`, `view-all.html`, `mix-match.html` — pattern เดียวกัน:

```
┌─────────────────────┐
│  [Season Tag Badge] │  ← absolute, top-left
│                     │
│    [Product Image]  │  ← object-fit: cover, aspect-ratio controlled
│                     │
│  Product Name       │  ← font-weight: 700
│  ฿Price             │  ← brand-primary color
│  [Color Swatches]   │  ← click → swap image
└─────────────────────┘
```

Color Swatch คลิกแล้ว swap `img.src` → ใช้ `p.colors[i].image`

### 6.2 PDP Modal (Product Detail Page)

โครงสร้าง:
```
overlay → .pdp-modal-container
  ├── [Image Gallery]          ← สลับรูปตาม color swatch
  ├── [Season Badge + Name]
  ├── [Price + Rating]
  ├── [Color Swatch Row]       ← highlight active
  ├── [Size Selector]
  ├── [Add to Cart Button]
  ├── [AI Best Match Badge]    ← แสดงเมื่อ matchScore ≥ 80
  └── [Complete The Look]      ← สินค้าเข้าเซ็ตแนะนำ
```

### 6.3 Auth Modal

```
overlay → .auth-modal
  ├── [Tab: Login / Register]
  ├── [Form Fields]
  ├── [Submit → POST /api/auth/login or /register]
  └── [Error Message zone]
```

bcrypt flow:
- Register → `bcrypt.hash(password, 10)` → save to `users.json`
- Login → `bcrypt.compare(plain, hash)` → return user object (sans password)
- localStorage keys: `isLoggedIn`, `userName`, `userRole`, `userAvatar`, `colorist_user`

### 6.4 Cart

- Key: `colorist_cart` (localStorage)
- Item shape: `{ id, cartKey, name, price, img, season, quantity }`
- `cartKey` fallback: ถ้าไม่มี `cartKey` ให้ใช้ `id` แทน (cross-version compatibility)
- Badge `#cart-count` อัปเดตทุก page load + ทุกครั้งที่ add/remove

### 6.5 Outfit Canvas (Mix & Match)

```
state.selection = { top, bottom, bag, shoes, accessories }
     ↓
updateOutfitCanvas()  — render slot cards พร้อมรูปสินค้า
     +
calculateHarmonyScore()
  → นับจำนวน items ที่ season ตรงกับ selection[0].season
  → score 100 (all match) → 85 → 70 → 55
```

---

## 7. Animation & Motion

### 7.1 Ocean Wave Theme Morphing (`index.html`)

```
คลิก Season Button
  → สร้าง .ocean-wave-crest + .ocean-wave-body
  → position: fixed, transform-origin: click coordinates
  → animation: oceanWaveSweep (scale 0 → 5, rotate 180deg)
  → หลัง animation จบ → ลบ element + set html[data-season]
```

Duration controlled by: `--theme-morph-duration: 30s` (ช้ามากตั้งใจ — เป็น ambient transition ไม่ใช่ instant)

### 7.2 GSAP ScrollTrigger (`index.html`)

- Cards fade-in + translateY เมื่อ scroll เข้า viewport
- Hero text stagger entrance
- 60fps target ด้วย `will-change: transform`

### 7.3 Standard Transitions

```css
--transition-fast:   all 0.2s ease-in-out      /* hover states */
--transition-smooth: all 0.4s cubic-bezier(0.16, 1, 0.3, 1)  /* modals, panels */
--transition-normal: 0.4s cubic-bezier(0.25, 1, 0.5, 1)      /* cards */
```

### 7.4 Sound FX (Mix & Match)

Web Audio API synthesizer — ไม่ใช้ไฟล์เสียง เพื่อลด asset size:

```js
// playTone(freq) — oscillator + gain envelope 0.35s
523Hz → เลือกสินค้า
880Hz → สุ่มจัดชุด
300Hz → รีเซ็ต
```

---

## 8. Page Architecture

### 8.1 หน้าหลัก & CSS Dependencies

```
index.html
  └── style.css          ← Dark/Neon theme, GSAP animations, Ocean Wave

homepage.html
  ├── homepage.css        ← Main design system, product cards, modals
  └── homepage.js         ← hpState, API fetch, cart, auth, quiz, PDP

view-all.html
  ├── homepage.css        ← shared header/footer/base
  ├── view-all.css        ← filter bar, season group grid, PDP modal
  └── view-all.js         ← vaState, filters, sort, wishlist

mix-match.html
  ├── style.css           ← global reset + CSS variables fallback
  ├── mix-match.css       ← standalone (รวม header, footer, variables)
  └── mix-match.js        ← state, renderPickerGrid, harmonyScore, cart

account.html
  ├── homepage.css
  ├── account.css
  └── account.js

TEST-signin.html / signup.html
  ├── TEST-signin.css / signup.css
  └── TEST-signin.js / signup.js
```

### 8.2 Navbar Structure (ทุกหน้า)

```html
<div class="promo-bar">              ← sticky top, dismissible
<header class="site-header">
  <div class="header-container">
    <a class="logo">                 ← COLORISTSHOP. (Playfair + brand color)
    <nav class="nav-categories">     ← หน้าแรก / 4 ฤดูกาล / Mix&Match / สินค้า / บทความ
    <div class="nav-utilities">      ← ตะกร้า (#cart-count) + Login button
```

---

## 9. Frontend State & Data Flow

### 9.1 State Objects ต่อหน้า

```js
// homepage.js
window.hpState = {
  products: [],       // โหลดจาก API หรือ FALLBACK_PRODUCTS
  cart: [],
  wishlist: [],
  isLoggedIn: bool,
  activeSeason: string,
  activePDP: object | null
}

// view-all.js
window.vaState = {
  allProducts: [],
  filtered: [],
  activeSeason: 'all',
  activeCategory: 'all',
  activeSort: 'featured',
  searchQuery: '',
  cart: [], wishlist: [],
  activePDP: object | null
}

// mix-match.js
const state = {
  currentCategory: 'top',
  currentSeasonFilter: 'all',
  cart: [],
  selection: { top, bottom, bag, shoes, accessories }
}
```

### 9.2 API → Fallback Pattern

```js
// ทุกหน้าใช้ pattern เดียวกัน
try {
  const res = await fetch(`${API_BASE}/products?season=...`);
  const data = await res.json();
  // ใช้ API data
} catch (err) {
  // fallback to inline constant (FALLBACK_PRODUCTS / VA_FALLBACK)
  console.warn('API offline, using fallback products');
}
```

---

## 10. Backend API Design

Base URL: `http://localhost:5000`
Runtime: Node.js + Express 4
Auth: bcryptjs (salt rounds: 10)
Data: JSON files (`data/products.json`, `data/users.json`)

### 10.1 Endpoints

```
GET  /api/products          Filter + match score calculation
POST /api/quiz/analyze      Personal Color analysis (3 answers → sub-season)
POST /api/personal-color/analyze  (alias)
POST /api/auth/login        bcrypt.compare → return user
POST /api/auth/register     bcrypt.hash → save user
GET  /api/users             List users (password field stripped)
GET  /api/blogs             Mock blog data
GET  /api/lookbooks         Mock community lookbook data
```

### 10.2 Product Schema (products.json)

```json
{
  "id": "string",
  "name": "string",
  "season": "spring|summer|autumn|winter",
  "category": "clothing|shoes|accessories",
  "price": number,
  "rating": number,
  "reviewsCount": number,
  "description": "string",
  "colors": [
    {
      "name": "string",
      "hex": "#rrggbb",
      "image": "images/products/{season}/{category}/{itemType}/color_N_name.jpeg"
    }
  ]
}
```

### 10.3 Quiz Analysis Logic

รับ 3 คำตอบ → map ไปยัง sub-season จาก `SUB_SEASONS_META`:
- Q1: Skin Undertone (Warm / Cool / Neutral)
- Q2: Natural Hair Color (Light / Medium / Dark)
- Q3: Eye Color (Light / Dark)

Return: `{ subSeason, season, palette[], description, products[] }`

---

## 11. File & Asset Conventions

### 11.1 Product Image Path

```
images/products/{season}/{category}/{itemType}/color_{N}_{colorName}.jpeg

ตัวอย่าง:
images/products/spring/tops/blouses/color_1_coral.jpeg
images/products/winter/shoes/boots/color_2_cobalt.jpeg
images/products/autumn/accessories/scarves/color_1_burnt_orange.jpeg
```

Standalone fallback images (ไม่ผูกกับ season):
```
images/products/standalone/coral_blouse.jpg
images/products/standalone/peach_skirt.jpg
images/products/standalone/coral_sneakers.jpg
images/products/standalone/cognac_boots.jpg
images/products/standalone/gold_necklace.jpg
```

### 11.2 Hero & Guide Assets

```
assets/{season}/         ← hero fashion images (spring_1–4.jpeg)
assets/defaults/         ← fallback product images per season
assets/guides/           ← Personal Color guide visuals
```

### 11.3 JavaScript Naming Conventions

```js
// State objects — camelCase
const hpState = {}      // homepage
const vaState = {}      // view-all
const state   = {}      // mix-match (standalone)

// Functions — camelCase verb + noun
renderPickerGrid()
updateOutfitCanvas()
filterPickerBySeason()
switchCategoryTab()
addFullLookToCart()

// API base constants — SCREAMING_SNAKE
const API_BASE = 'http://localhost:5000/api'
const VA_API   = 'http://localhost:5000/api'
```

---

## 12. CSS File Ownership Map

ตารางนี้ระบุว่า selector แต่ละกลุ่มอยู่ที่ไฟล์ไหน — เพื่อป้องกัน conflict เวลาแก้โค้ด:

| Selector Group | `style.css` | `homepage.css` | `mix-match.css` | `view-all.css` | `account.css` |
|----------------|:-----------:|:--------------:|:---------------:|:--------------:|:-------------:|
| `:root` variables | ✅ (dark) | ✅ (warm) | ✅ (standalone copy) | — | — |
| `.promo-bar` | — | ✅ | ✅ | — | — |
| `.site-header` / `.header-container` | — | ✅ | ✅ (scoped `body.mix-match-page`) | — | — |
| `.site-footer` / `.footer-container` | — | ✅ | ✅ | — | — |
| `.panel-card` / `.mix-*` | — | — | ✅ | — | — |
| `.season-group-*` / `.view-all-*` | — | — | — | ✅ | — |
| `.ocean-wave-*` / GSAP | ✅ | — | — | — | — |

> **กฎ:** ถ้าหน้าไหนโหลด `style.css` พร้อมกับ `homepage.css` ต้องระวัง `.header-container` conflict — `homepage.css` จะชนะเสมอเพราะโหลดทีหลัง

---

*อัปเดตล่าสุด: 2026-08-06 — ColoristShop v1.2.0*
