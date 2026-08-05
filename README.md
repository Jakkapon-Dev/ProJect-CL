# 🎨 ColoristShop — Personal Color E-Commerce & Style Portal

**ColoristShop** คือแพลตฟอร์มแฟชั่น E-Commerce ที่ผสมผสานศาสตร์ **Personal Color 4 ฤดูกาล (Spring 🌸, Summer ☀️, Autumn 🍂, Winter ❄️)** เข้ากับประสบการณ์การช้อปปิ้งออนไลน์ระดับ World-Class มีดีไซน์เรียบหรู ตอบสนองการโต้ตอบด้วยแอนิเมชัน GSAP & ScrollTrigger 60fps และระบบ Auth พร้อม bcrypt password hashing

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
ColoristShop/
├── app/
│   ├── frontend/
│   │   ├── index.html          # Landing Visual Catalog (GSAP ScrollTrigger)
│   │   ├── style.css           # Design System: CSS Variables, Animations, Responsive
│   │   ├── app.js              # SPA Router, GSAP Engine, Cart, Auth, Quiz, Admin
│   │   ├── homepage.html       # E-Commerce Main Portal (Hero Slider, Catalog, Modals)
│   │   ├── homepage.css        # Homepage Stylesheet
│   │   ├── view-all.html       # Full Product Catalog + Filter + PDP Modal
│   │   ├── view-all.css        # View-All Stylesheet (Season Group Grid Layout)
│   │   ├── account.html        # User Account Page + Order History + Wishlist
│   │   ├── account.css         # Account Stylesheet
│   │   ├── signup.html         # Standalone Signup Page
│   │   ├── TEST-signin.html    # Standalone Signin Page
│   │   ├── assets/             # Hero fashion images (16 looks × 4 seasons)
│   │   │   ├── spring/         # spring_1.jpeg – spring_4.jpeg
│   │   │   ├── summer/         # summer_1.jpeg – summer_4.jpeg
│   │   │   ├── autumn/         # autumn_1.jpeg – autumn_4.jpeg
│   │   │   └── winter/         # winter_1.jpeg – winter_4.jpeg
│   │   └── images/             # Product catalog images (grouped by season/category/type)
│   │       ├── spring/         # tops, bottoms, shoes, accessories
│   │       ├── summer/
│   │       ├── autumn/
│   │       ├── winter/
│   │       ├── defaults/       # Fallback product images
│   │       └── guides/         # Personal Color guide assets
│   └── backend/
│       ├── server.js           # Express API Server
│       ├── package.json        # Dependencies (express, cors, bcryptjs)
│       ├── schema.sql          # MySQL Schema (seasons, sub_seasons, products, users…)
│       ├── schema_postgres.sql # PostgreSQL variant
│       ├── schema_supabase.sql # Supabase variant
│       └── data/
│           ├── products.json   # Product catalog (40+ items, 4 seasons)
│           └── users.json      # User store (bcrypt hashed passwords)
└── README.md
```

---

## 🖥️ หน้าเพจและฟังก์ชันหลัก (Pages & Features)

| # | หน้าเพจ | รายละเอียด |
|---|---|---|
| 1 | **`index.html`** — Landing Catalog | Full-screen GSAP ScrollTrigger, สลับสีพื้นหลังตามฤดูกาล, 16 Swatches + `data-object-pos` per-image framing |
| 2 | **`homepage.html`** — Main Portal | Hero Slider 4 ฤดูกาล, Curated Catalog, Quiz Modal, Auth Modal, PDP Modal, Wishlist, Cart |
| 3 | **`view-all.html`** — Full Catalog | กรองตามฤดูกาล/หมวดหมู่/ราคา, Season Group Grid Layout, PDP Modal, Color Swatch Switcher |
| 4 | **`account.html`** — User Account | Order History, Wallet, Wishlist, Fashion Model Viewer |
| 5 | **Color Analysis Quiz** | ตอบ 3 ข้อ (เส้นเลือด / ผิวกับแดด / เครื่องประดับ) → API วิเคราะห์ 12 Sub-Seasons |
| 6 | **PDP Modal** | รายละเอียดสินค้า, สลับรูปตามสี Swatch, เลือกไซส์, AI Best Match Badge, หยิบใส่ตะกร้า |
| 7 | **Cart & Checkout** | ตะกร้าสินค้า, คำนวณราคาสด, Checkout + บันทึก Order History |
| 8 | **Auth System** | Login / Register Modal → call `/api/auth/login` + `/api/auth/register` (bcrypt) + localStorage fallback |
| 9 | **Admin Dashboard** | จัดการสินค้า CRUD, รายงานสถิติยอดขายแบ่งตามฤดูกาล |
| 10 | **Lookbook & Blog** | Community Lookbook, บทความ Personal Color Style Guide |

---

## ✨ ฟีเจอร์เด่น (Technical Highlights)

### 🎨 Personal Color System
- **4 Main Seasons**: Spring (Warm) / Summer (Cool) / Autumn (Warm) / Winter (Cool)
- **12 Sub-Seasons**: Light Spring, Warm Spring, Clear Spring, Light Summer, Cool Summer, Muted Summer, Soft Autumn, Warm Autumn, Deep Autumn, Cool Winter, Deep Winter, Clear Winter
- **Color Match Algorithm**: คำนวณ Euclidean Distance ใน RGB Space เพื่อหา `matchScore` ของสินค้าแต่ละชิ้น

### 🌊 Ocean Wave Theme Morphing
- คลิกเลือกฤดูกาล → Circular Ripple Reveal ขยายจากจุดคลิก
- `ocean-wave-crest` (สีนำ) + `ocean-wave-body` (สีหลัก) animate พร้อมกัน
- CSS Variables (`--bg-dark`, `--neon-accent`, `--border-glass`) เปลี่ยนทันที

### 🛒 Cart System
- `localStorage` key: `colorist_cart`
- รองรับ `cartKey` fallback → `id` สำหรับ cart ข้ามเวอร์ชัน
- Cart badge อัปเดต real-time ทุกหน้า

### 🔐 Auth & Security
- Password hash ด้วย **bcryptjs** (salt rounds: 10)
- รองรับทั้ง hashed password และ legacy plain text (dev seed)
- localStorage keys: `isLoggedIn`, `userName`, `userRole`, `userAvatar`, `colorist_user`

### 📦 Product Catalog
- สินค้า 40+ รายการแบ่งตาม season / category / itemType
- แต่ละสินค้ามีหลาย `colors[]` พร้อม `hex` + `image` ของแต่ละสี
- Swatch คลิกแล้วสลับรูปสินค้าทันที (ทั้งใน card และ PDP modal)

---

## 🔌 API Endpoints (Backend)

Base URL: `http://localhost:5000`

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| `GET` | `/api/products` | ดึงสินค้าทั้งหมด พร้อม filter และ match score |
| `POST` | `/api/quiz/analyze` | วิเคราะห์ Personal Color จาก 3 คำตอบ Quiz |
| `POST` | `/api/personal-color/analyze` | (alias เดียวกัน) |
| `POST` | `/api/auth/login` | Login — bcrypt.compare password |
| `POST` | `/api/auth/register` | Register — bcrypt.hash password ก่อนบันทึก |
| `GET` | `/api/users` | รายชื่อ users ทั้งหมด (ไม่แสดง password) |
| `GET` | `/api/blogs` | ดึงข้อมูลบทความ |
| `GET` | `/api/lookbooks` | ดึงข้อมูล Community Lookbook |

### Query Parameters — `GET /api/products`

```
?season=spring|summer|autumn|winter
?category=clothing|footwear|accessories
?subSeason=warm_spring|cool_winter|...   ← เปิด match score calculation
?gender=men|women|unisex
?colorTone=neon|pastel|earthy|vivid
?search=คำค้นหา
?sort=price-low|price-high|rating|match
?minMatchScore=80
```

---

## 🛠️ Tech Stack

| Layer | เทคโนโลยี |
|---|---|
| Frontend | HTML5, Vanilla CSS3 (Custom Variables, Grid/Flexbox), JavaScript ES6+ |
| Animation | GSAP 3 + ScrollTrigger (CDN) |
| Icons | FontAwesome 6 |
| Fonts | Playfair Display, Outfit, Inter (Google Fonts) |
| Backend | Node.js + Express.js |
| Security | bcryptjs (password hashing) |
| Data | JSON Files (products.json, users.json) |
| Database Schema | MySQL / PostgreSQL / Supabase (.sql files) |
| Static Files | Express static middleware (`/assets`, `/images`) |

---

## ⚡ วิธีติดตั้งและเริ่มใช้งาน (How to Run)

### 1. Backend API Server

```bash
cd app/backend
npm install
npm start
# → http://localhost:5000
```

Dev mode (auto-restart):
```bash
npm run dev
```

### 2. Frontend

เปิดไฟล์ตรงใน browser หรือใช้ Live Server:

```bash
cd app/frontend
npx serve .
# → http://localhost:3000
```

### 3. Default Login Credentials (Dev/Seed)

| Role | Username / Email | Password |
|---|---|---|
| Admin | `admin` / `admin@coloristshop.com` | `123456` |
| Customer | `user-01` / `autumn@example.com` | `123456` |

> ⚠️ Seed data ใช้ plain text password — สำหรับ dev เท่านั้น ผู้ใช้ที่ register ใหม่จะถูก hash ด้วย bcrypt อัตโนมัติ

---

## 🌿 Git Branches

| Branch | คำอธิบาย |
|---|---|
| `main` | Production-ready code |
| `feature/debug-and-ui-fixes` | Bug fixes: view-all layout, bcrypt auth, cart key, quiz handler, PDP color swap |

---

## 📋 Changelog

### v1.1.0 — 2026-08-05
- ✅ แก้ `view-all.css` — Season Group Grid Layout (4 คอลัมน์ ตาม season section)
- ✅ แก้ `server.js` — เพิ่ม `bcryptjs` สำหรับ password hashing + เพิ่ม `/api/auth/register`
- ✅ แก้ `app.js` — Cart `cartKey` fallback fix ใน `renderCartPage` / `updateCartQty`
- ✅ แก้ `homepage.html` — Quiz form submit handler, PDP color swatch สลับรูปได้, Login/Register call API จริง

### v1.0.0 — 2026-08-05
- 🎉 Initial release — Landing Catalog, Homepage Portal, View All, Account, Backend API

---

© 2026 **ColoristShop Platform**. All Rights Reserved.
