# 🎨 ColoristShop — Personal Color E-Commerce & Style Portal

**ColoristShop** คือแพลตฟอร์มแฟชั่น E-Commerce ที่ผสมผสานศาสตร์ **Personal Color 4 ฤดูกาล** (Spring 🌸 · Summer ☀️ · Autumn 🍂 · Winter ❄️) เข้ากับประสบการณ์ช้อปปิ้งออนไลน์ระดับ World-Class  
ดีไซน์เรียบหรู แอนิเมชัน GSAP & ScrollTrigger 60fps และระบบ Auth พร้อม bcrypt password hashing

---

## 📁 โครงสร้างโปรเจกต์

```
ColoristShop/
├── app/
│   ├── frontend/
│   │   ├── index.html            # Landing Visual Catalog (GSAP ScrollTrigger)
│   │   ├── style.css             # Design System: CSS Variables, Animations, Responsive
│   │   ├── app.js                # SPA Router, GSAP Engine, Cart, Auth, Quiz, Admin
│   │   ├── homepage.html         # E-Commerce Main Portal (Hero Slider, Catalog, Modals)
│   │   ├── homepage.css          # Homepage Stylesheet
│   │   ├── view-all.html         # Full Product Catalog + Filter + PDP Modal
│   │   ├── view-all.css          # View-All Stylesheet
│   │   ├── account.html          # User Account Page + Order History + Wishlist
│   │   ├── account.css           # Account Stylesheet
│   │   ├── signup.html           # Standalone Signup Page
│   │   ├── TEST-signin.html      # Standalone Signin Page
│   │   ├── assets/
│   │   │   ├── spring/           # Hero fashion images (spring_1–4.jpeg)
│   │   │   ├── summer/           # Hero fashion images (summer_1–4.jpeg)
│   │   │   ├── autumn/           # Hero fashion images (autumn_1–4.jpeg)
│   │   │   ├── winter/           # Hero fashion images (winter_1–4.jpeg)
│   │   │   ├── defaults/         # Fallback product images per season
│   │   │   └── guides/           # Personal Color guide assets
│   │   └── images/
│   │       └── products/         # Product catalog images (235 files)
│   │           ├── spring/       # tops, bottoms, shoes, accessories
│   │           ├── summer/
│   │           ├── autumn/
│   │           └── winter/
│   └── backend/
│       ├── server.js             # Express API Server
│       ├── package.json          # Dependencies
│       ├── schema.sql            # MySQL Schema
│       ├── schema_postgres.sql   # PostgreSQL variant
│       ├── schema_supabase.sql   # Supabase variant
│       └── data/
│           ├── products.json     # Product catalog (48 items, 4 seasons)
│           └── users.json        # User store (bcrypt hashed passwords)
├── Use-case.excalidraw           # Use Case Diagram
├── er-diagram.excalidraw         # ER Diagram
└── README.md
```

---

## 🖥️ หน้าเพจและฟังก์ชันหลัก

| # | หน้าเพจ | รายละเอียด |
|---|---|---|
| 1 | **`index.html`** — Landing Catalog | Full-screen GSAP ScrollTrigger, สลับสีพื้นหลังตามฤดูกาล, 16 Swatches |
| 2 | **`homepage.html`** — Main Portal | Hero Slider 4 ฤดูกาล, Curated Catalog, Quiz Modal, Auth Modal, PDP Modal, Wishlist, Cart |
| 3 | **`view-all.html`** — Full Catalog | กรองตามฤดูกาล/หมวดหมู่/ราคา, Season Group Grid Layout, PDP Modal, Color Swatch Switcher |
| 4 | **`account.html`** — User Account | Order History, Wallet, Wishlist, Fashion Model Viewer |
| 5 | **Color Analysis Quiz** | ตอบ 3 ข้อ → วิเคราะห์ 12 Sub-Seasons |
| 6 | **PDP Modal** | รายละเอียดสินค้า, สลับรูปตาม Color Swatch, เลือกไซส์, AI Best Match Badge, Add to Cart |
| 7 | **Cart & Checkout** | ตะกร้าสินค้า, คำนวณราคาสด, Checkout + บันทึก Order History |
| 8 | **Auth System** | Login / Register Modal → bcrypt verify + localStorage fallback |
| 9 | **Admin Dashboard** | CRUD สินค้า, รายงานยอดขายแบ่งตามฤดูกาล |
| 10 | **Lookbook & Blog** | Community Lookbook, บทความ Personal Color Style Guide |

---

## ✨ ฟีเจอร์เด่น

### 🎨 Personal Color System
- **4 Main Seasons**: Spring (Warm) · Summer (Cool) · Autumn (Warm) · Winter (Cool)
- **12 Sub-Seasons**: Light Spring, Warm Spring, Clear Spring, Light Summer, Cool Summer, Muted Summer, Soft Autumn, Warm Autumn, Deep Autumn, Cool Winter, Deep Winter, Clear Winter
- **Color Match Algorithm**: Euclidean Distance ใน RGB Space คำนวณ `matchScore` ของสินค้าแต่ละชิ้น

### 🌊 Ocean Wave Theme Morphing
- คลิกเลือกฤดูกาล → Circular Ripple Reveal ขยายจากจุดคลิก
- `ocean-wave-crest` + `ocean-wave-body` animate พร้อมกัน
- CSS Variables (`--bg-dark`, `--neon-accent`, `--border-glass`) เปลี่ยนทันที

### 🛒 Cart System
- `localStorage` key: `colorist_cart`
- รองรับ `cartKey` fallback → `id` สำหรับ cart ข้ามเวอร์ชัน
- Cart badge อัปเดต real-time ทุกหน้า

### 🔐 Auth & Security
- Password hash ด้วย **bcryptjs** (salt rounds: 10)
- รองรับทั้ง hashed (`$2...`) และ legacy plain text (dev seed)
- localStorage keys: `isLoggedIn`, `userName`, `userRole`, `userAvatar`, `colorist_user`

### 📦 Product Catalog
- สินค้า **48 รายการ** แบ่งตาม season / category / itemType (12 items × 4 seasons)
- แต่ละสินค้ามีหลาย `colors[]` พร้อม `hex` + `image` path ของแต่ละสี
- รูปภาพ **235 ไฟล์** ใน `images/products/{season}/{category}/{itemType}/color_N_name.jpeg`
- Color Swatch คลิกแล้วสลับรูปสินค้าทันที (ทั้งใน card และ PDP Modal)

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| `GET` | `/api/products` | ดึงสินค้าทั้งหมด พร้อม filter และ match score |
| `POST` | `/api/quiz/analyze` | วิเคราะห์ Personal Color จาก 3 คำตอบ |
| `POST` | `/api/personal-color/analyze` | (alias เดียวกัน) |
| `POST` | `/api/auth/login` | Login — bcrypt.compare password |
| `POST` | `/api/auth/register` | Register — bcrypt.hash password |
| `GET` | `/api/users` | รายชื่อ users ทั้งหมด (ซ่อน password fields) |
| `GET` | `/api/blogs` | ดึงข้อมูลบทความ |
| `GET` | `/api/lookbooks` | ดึงข้อมูล Community Lookbook |

### Query Parameters — `GET /api/products`

| Parameter | ค่าที่รับได้ | คำอธิบาย |
|---|---|---|
| `season` | `spring\|summer\|autumn\|winter` | กรองตามฤดูกาล |
| `category` | `clothing\|footwear\|accessories` | กรองตามหมวดหมู่ |
| `subSeason` | `warm_spring\|cool_winter\|...` | เปิด match score calculation |
| `gender` | `men\|women\|unisex` | กรองตามเพศ |
| `colorTone` | `neon\|pastel\|earthy\|vivid` | กรองตาม color tone |
| `search` | string | ค้นหาจาก name, description |
| `sort` | `price-low\|price-high\|rating\|match` | เรียงลำดับ |
| `minMatchScore` | number (0–99) | กรองคะแนน match ขั้นต่ำ |

---

## 🛠️ Tech Stack

| Layer | เทคโนโลยี |
|---|---|
| Frontend | HTML5, Vanilla CSS3 (Custom Variables, Grid/Flexbox), JavaScript ES6+ |
| Animation | GSAP 3 + ScrollTrigger (CDN) |
| Icons | FontAwesome 6 |
| Fonts | Playfair Display, Outfit, Inter (Google Fonts) |
| Backend | Node.js + Express.js 4 |
| Security | bcryptjs 2.4.3 (password hashing, salt rounds: 10) |
| Data | JSON Files (products.json, users.json) |
| Database Schema | MySQL / PostgreSQL / Supabase (.sql files included) |
| Static Files | Express static middleware (`/assets`, `/images`) |
| Diagrams | Excalidraw (Use-case, ER Diagram) |

---

## ⚡ วิธีติดตั้งและเริ่มใช้งาน

### 1. Backend API Server

```bash
cd app/backend
npm install
npm start
# → http://localhost:5000
```

Dev mode (auto-restart with `node --watch`):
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

> **หมายเหตุ:** ต้องรัน Backend ก่อน เพื่อให้ Frontend โหลดสินค้าจาก API ได้  
> หาก API offline ระบบจะ fallback ไปใช้ products ในตัว (inline JS) โดยอัตโนมัติ

### 3. Default Login Credentials (Dev/Seed)

| Role | Username / Email | Password |
|---|---|---|
| Admin | `admin` / `admin@coloristshop.com` | `123456` |
| Customer | `user-01` / `autumn@example.com` | `123456` |

> ⚠️ Seed data ใช้ plain text password สำหรับ dev เท่านั้น  
> ผู้ใช้ที่ register ใหม่จะถูก hash ด้วย bcrypt โดยอัตโนมัติ

---

## 🌿 Git Branches

| Branch | คำอธิบาย |
|---|---|
| `main` | Production-ready code |
| `feature/debug-and-ui-fixes` | Bug fixes & refactor: image restructure, auth, cart, quiz, PDP |

---

## 📋 Changelog

### v1.2.0 — 2026-08-06
- ✅ Restructure รูปภาพสินค้าทั้งหมด → `images/products/{season}/{category}/{itemType}/color_N_name.jpeg`
- ✅ ย้าย fallback images → `assets/defaults/` และ `assets/guides/`
- ✅ ตรวจสอบ image integrity ด้วย Node.js script — **0 missing files**
- ✅ เพิ่มสินค้า spring shorts และ spring skirts (รวม 48 items, 235 รูปภาพ)
- ✅ อัปเดต `homepage.html`: fallback products ใช้ path ใหม่, ปรับปรุง card rendering
- ✅ เพิ่ม `Use-case.excalidraw` และ `er-diagram.excalidraw`

### v1.1.0 — 2026-08-05
- ✅ แก้ `view-all.css` — Season Group Grid Layout (4 คอลัมน์ตาม season section)
- ✅ แก้ `server.js` — เพิ่ม bcryptjs + `/api/auth/register`
- ✅ แก้ `app.js` — Cart `cartKey` fallback fix
- ✅ แก้ `homepage.html` — Quiz form submit, PDP color swatch, Login/Register call API

### v1.0.0 — 2026-08-05
- 🎉 Initial release — Landing Catalog, Homepage Portal, View All, Account, Backend API

---

© 2026 **ColoristShop Platform**. All Rights Reserved.
