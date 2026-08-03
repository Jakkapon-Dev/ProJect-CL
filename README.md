# 🎨 ColoristShop - Personal Color E-Commerce & Style Portal

**ColoristShop** คือแพลตฟอร์มแฟชั่น E-Commerce นวัตกรรมใหม่ที่ผสมผสานศาสตร์ **Personal Color 4 ฤดูกาล (Spring 🌸, Summer ☀️, Autumn 🍂, Winter ❄️)** เข้ากับประสบการณ์การช้อปปิ้งออนไลน์ระดับเวิลด์คลาส มีดีไซน์เรียบหรูและตอบสนองการโต้ตอบด้วยแอนิเมชัน GSAP และ ScrollTrigger ที่ลื่นไหล 60fps

---

## 🌟 แนวคิดการออกแบบและสถาปัตยกรรมระบบ (Design System & Architecture)

1. **Modular Architecture & Separated Files (แยกไฟล์ CSS / JS อย่างเป็นสัดส่วน)**
   - **`index.html`**: หน้า Landing Catalog แสดงผลภาพรวม 4 ฤดูกาลแบบเต็มจอ (Full-Screen Visual Sections)
   - **`style.css`**: Design System Token (CSS Variables), Layout Grid, Micro-animations และ Responsive Breakpoints
   - **`app.js`**: Unified GSAP 3 & ScrollTrigger Engine, Smooth Section Color Transitions (`data-bg` / `data-text`) และระบบการสลับภาพ Swatch Dynamic Positioning Engine
   - **`homepage.html` & `homepage.css`**: หน้าร้านค้าหลัก E-Commerce Portal พร้อม 4-Seasons Interactive Banner, Shoppable Catalog และ Auth Modal

2. **Per-Image Dynamic Swatch Framing (`data-object-pos`)**
   - รูปภาพทั้ง 16 ลุคประจำ 4 ฤดูกาล สามารถจัดปรับมุมกล้องและตำแหน่งภาพให้อยู่ในตำแหน่งที่สวยงามที่สุดผ่านแอตทริบิวต์ `data-object-pos` (เช่น `center 15%`, `center 70%`) ในไฟล์ HTML โดยตรง โดยมีระบบ JS Auto-Positioning ช่วยคำนวณตำแหน่งภาพทั้งตอนโหลดหน้าเว็บและตอนคลิกสลับสี Swatch

3. **Silk-Smooth 60fps Crossfade Transitions**
   - เมื่อผู้ใช้คลิกสลับสี Swatches บนการ์ดฤดูกาล ภาพจะเปลี่ยนด้วยแอนิเมชัน **Opacity Crossfade (0 -> 1)** ที่นุ่มนวล โดยปราศจากอาการวูบหรืออาการภาพสไลด์ขึ้นลง (Vertical Slide Jitter)
   - ปุ่มกด CTA ทุกปุ่มออกแบบระบบ Hover High-Contrast (`#111111` Dark Pill + White Text) ช่วยให้ข้อความอ่านง่ายและคมชัด 100% ในทุกธีมฤดูกาล

4. **Overlapping Image Glass Dock & User-Tuned Per-Image Framing**
   - หน้าหลัก [homepage.html](file:///d:/coding/ColoristShop/app/frontend/homepage.html) จัดวางแถบปุ่มสลับ 4 ฤดูกาล (`🌸 Spring`, `☀️ Summer`, `🍂 Autumn`, `❄️ Winter`) ลอยอยู่ **กึ่งกลางคร่อมขอบล่างของกรอบรูปภาพฝั่งขวา (Overlapping Bottom Border Glass Dock)** ด้วย `bottom: -1.4rem;` และ `z-index: 25` สวยงาม สมดุล ไร้รอยต่อ
   - บันทึกตำแหน่งมุมกล้องและระยะการวางรูปภาพของหน้าหลัก [homepage.html](file:///d:/coding/ColoristShop/app/frontend/homepage.html) ตามที่คุณผู้ใช้ปรับแต่งและเลือกไว้ดีที่สุด **(User-Tuned Per-Image Framing)**:
     - **🌸 Spring (`spring_1.jpeg`)**: `center 60%`
     - **☀️ Summer (`summer_1.jpeg`)**: `center 38%`
     - **🍂 Autumn (`autumn_1.jpeg`)**: `center 70%`
     - **❄️ Winter (`winter_1.jpeg`)**: `center 45%`

5. **Continuous Smooth Scroll & Horizontal Lookbook Motion in `index.html` (Option 1)**
   - **Continuous Smooth Scroll**: การ Scroll ขึ้น-ลงไหลลื่นเป็นธรรมชาติ ถอดแรงกระชากของ Browser Snap ออก เพื่อมอบประสบการณ์การรับชมภาพแบบลักชัวรี อิสระ 100%
   - **Horizontal Lookbook Scrub**: เมื่อ Scroll ผ่านแต่ละฤดูกาล รูปภาพฝั่งขวาจะขยับสไลด์แนวนอนนุ่มนวล (`x: 30px` -> `x: -30px`) ตามแรง Scroll ด้วย GSAP ScrollTrigger Scrub
   - **Silk-Smooth 60fps Color Morphing**: สีพื้นหลังและข้อความเปลี่ยนผ่านสีธีมประจำฤดูกาล (`#fdf3e7` -> `#f0f4fa` -> `#fbe9e7` -> `#e0f7fa`) อย่างสมูทละมุนตาผ่าน GSAP 60fps Interpolation

---

## 📁 โครงสร้างโปรเจกต์ (Project Architecture)

```text
ColoristShop/
├── app/
│   ├── frontend/                 # Front-End Web Application
│   │   ├── index.html            # Landing Visual Catalog (GSAP ScrollTrigger Experience)
│   │   ├── style.css             # Unified CSS Design System & Theme Variables
│   │   ├── app.js                # Unified GSAP Scroll Engine & Swatch Auto-Positioning
│   │   ├── homepage.html         # Main E-Commerce Shopping Portal
│   │   ├── homepage.css          # Main E-Commerce Portal Stylesheet
│   │   └── assets/               # คลังรูปภาพแฟชั่น 16 Swatches 40 ลุคแบ่งตามฤดูกาล
│   │       ├── spring/           # 🌸 Spring Looks (spring_1.jpeg - spring_4.jpeg)
│   │       ├── summer/           # ☀️ Summer Looks (summer_1.jpeg - summer_4.jpeg)
│   │       ├── autumn/           # 🍂 Autumn Looks (autumn_1.jpeg - autumn_4.jpeg)
│   │       └── winter/           # ❄️ Winter Looks (winter_1.jpeg - winter_4.jpeg)
│   └── backend/                  # RESTful API Server (Node.js & Express)
│       ├── server.js             # Express Server & API Endpoints
│       ├── package.json          # Server Dependencies
│       └── data/
│           └── products.json     # คลังข้อมูลสินค้า พร้อม AI Personal Color Match Data
└── README.md                     # เอกสารอธิบายโปรเจกต์และคู่มือการใช้งาน
```

---

## 🚀 สรุป 14 หน้าเพจและฟังก์ชันหลักในระบบ (System Overview)

| # | หน้าเพจ (Page) | รายละเอียดและฟังก์ชันการทำงาน |
|---|---|---|
| 1 | **Landing Visual Catalog (`index.html`)** | หน้าแรกเต็มจอ พร้อมแอนิเมชัน GSAP ScrollTrigger สลับสีฉากหลังตามฤดูกาล (`data-bg` / `data-text`) และ 16 Swatches พร้อมระบบจัดตำแหน่งภาพเฉพาะตัว |
| 2 | **E-Commerce Main Portal (`homepage.html`)** | หน้าร้านค้าหลัก พร้อม 4-Seasons Interactive Banner, เมนูหลัก, ปุ่มเข้าสู่ระบบ/สมัครสมาชิกด้านขวาสุด และปุ่มตะกร้าสินค้า |
| 3 | **Interactive Season Swatches** | วงกลมสลับสี Swatches ในแต่ละฤดูกาล เปลี่ยนรูปภาพและตำแหน่งโฟกัสให้อย่างลื่นไหล 60fps |
| 4 | **Color Analysis Quiz & Slot Machine** | แบบทดสอบวิเคราะห์ Personal Color สั้นๆ 3 ข้อ พร้อมแอนิเมชัน Slot Machine หมุนสุ่มประกาศผล |
| 5 | **Catalog & Season Filters** | หน้าร้านค้าพร้อมตัวกรองตามฤดูกาล หมวดหมู่สินค้า และระดับราคา |
| 6 | **Product Detail Page (PDP)** | หน้าแสดงรายละเอียดสินค้า พร้อมป้าย **AI Personal Color Best Match Badge** |
| 7 | **Cart & Checkout Summary** | ตะกร้าสินค้า คำนวณราคาสด จำลองการชำระเงิน (PromptPay, Card, COD) |
| 8 | **Community Lookbook** | แกลเลอรีรูปภาพแต่งตัวจริงจากชุมชนผู้ใช้งาน พร้อมลิงก์ช้อปตามลุค |
| 9 | **User Auth (Login/Register)** | หน้าเข้าสู่ระบบและสมัครสมาชิก |
| 10 | **Admin Dashboard & Inventory** | หน้าผู้ดูแลระบบจัดการสินค้า (CRUD) และรายงานสถิตียอดขายแบ่งตามฤดูกาล |

---

## ✨ ฟีเจอร์เด่นและเทคนิคทางวิศวกรรม (Technical Highlights)

1. **Per-Image Swatch Framing System (`data-object-pos`)**
   - กำหนดค่า `data-object-pos` ให้แก่รูปภาพทั้ง 16 Swatches ใน HTML โดยตรง เพื่อปรับระยะความสูงแนวตั้งของนางแบบและลดพื้นที่ว่างด้านบนให้อยู่ในมุมมองที่สวยงามที่สุด
2. **GSAP 3 ScrollTrigger Smooth Color Shift**
   - เปลี่ยนสีฉากหลังและตัวอักษรของทั้งหน้าเว็บตามแต่ละฤดูกาลขณะสกรอลล์ลงหรือสกรอลล์กลับขึ้นด้านบนอย่างละมุน
3. **High-Contrast Interactive Hover**
   - ปุ่มกด CTA มีแอนิเมชันย่อขยายการ์ดแบบไร้ขอบภาพ (`transform: scale(0.95)`) พร้อมพื้นหลังสีดำหรูหรา (`#111111`) ตัวหนังสือสีขาว อ่านง่าย คมชัด 100%
4. **Clean Modular Structure**
   - แยกโค้ด CSS และ JavaScript ออกมาเป็นไฟล์ภายนอกอย่างชัดเจนตามหลัก Clean Code Standard

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend Engine**: HTML5 Semantic Architecture, Vanilla CSS3 (Custom Design System, Dynamic CSS Variables, Flexbox/Grid), Pure JavaScript ES6+, GSAP 3 & ScrollTrigger CDN Engine
- **Backend API**: Node.js, Express.js RESTful API Server (`/api/products`, `/api/orders`, `/api/analytics`)
- **Typography & Icons**: FontAwesome 6 Icons, Google Fonts (*Playfair Display*, *Outfit*, *Inter*)

---

## ⚡ วิธีการติดตั้งและเริ่มใช้งาน (How to Run)

### 1. เริ่มต้นใช้งาน Backend Server (Express API)

```bash
cd app/backend
npm install
npm start
```
> RESTful API Server จะทำงานที่ URL: `http://localhost:5000`

### 2. เริ่มต้นใช้งาน Frontend Web Application

เปิดไฟล์ `app/frontend/index.html` หรือ `app/frontend/homepage.html` ผ่านเว็บเบราว์เซอร์ หรือรันผ่าน Live Server / Node HTTP Server:

```bash
cd app/frontend
npx serve .
```

---

© 2026 **ColoristShop Platform**. All Rights Reserved.
