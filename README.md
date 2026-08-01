# 🎨 ColoristShop - Personal Color E-Commerce & Style Portal

**ColoristShop** คือแพลตฟอร์มแฟชั่น E-Commerce นวัตกรรมใหม่ที่ผสมผสานศาสตร์ **Personal Color 4 ฤดูกาล (Spring 🌸, Summer ☀️, Autumn 🍂, Winter ❄️)** เข้ากับประสบการณ์การช้อปปิ้งออนไลน์ที่ลื่นไหลและโดดเด่นทางด้านงานดีไซน์

---

## 🌟 แนวคิดการออกแบบและระบบการเลือกธีมสี (Design Philosophy & Theme Systems)

1. **Monochrome Initial Canvas (ดำ - เทา - ขาวเป็นแบ็กกราวด์)**
   - เมื่อผู้ใช้เข้าสู่หน้าแรก (Landing Portal) เว็บไซต์จะแสดงผลในธีมไร้สีเรียบหรู **ดำ-เทา-ขาว** (Monochrome High-Contrast Dark Theme) เพื่อให้ผู้ใช้งานไม่ถูกรบกวนด้วยสีสันฉูดฉาดก่อนเริ่มค้นหาโทนสีของตัวเอง
2. **Circular Reveal Theme Morphing (อยู่หน้าเดิม ไม่เปลี่ยนหน้า)**
   - เมื่อผู้ใช้กดเลือกฤดูกาล ระบบจะเล่นแอนิเมชันวงคลื่นสีขยายตัว (Circular Reveal / Ripple Effect 5s) แผ่ออกจากจุดที่คลิก แล้วสลับโทนสีของทั้งเว็บไซต์เป็นฤดูกาลนั้นๆ **โดยผู้ใช้งานยังคงอยู่หน้าเดิม** ให้เห็นความเปลี่ยนแปลงของอินเทอร์เฟซทันที
3. **4 Personal Color Seasonal Themes**
   - **🌸 Spring**: โทนส้ม พีช และปะการัง (Warm Coral & Peach Glow)
   - **☀️ Summer**: โทนลาเวนเดอร์ ฟ้า และชมพูพาสเทล (Soft Lavender & Pastel Sky)
   - **🍂 Autumn**: โทนส้มอิฐ น้ำตาล และแอมเบอร์ (Amber Terracotta & Earthy Ochre)
   - **❄️ Winter**: โทนฟ้าไซแอน น้ำเงิน และเขียวมรกต (Cool Cyan & Midnight Contrast)
4. **Gamification Color Wheel (หมุนวงล้อเสี่ยงทายสี)**
   - เลือกสุ่มฤดูกาลเพื่อให้ได้ธีมสีผ่านมินิเกมวงล้อเสี่ยงทาย (Color Wheel Spin) ลุ้นรับคำใบ้ Personal Color ประจำตัวก่อนเริ่มสลับธีมสี
5. **Personal Color Quiz & Slot Machine Reveal (แบบทดสอบสีผิว + แอนิเมชันสล็อตแมชชีน)**
   - ตอบคำถามวิเคราะห์โทนสีผิว (Undertone) 3 ข้อ เมื่อตอบเสร็จระบบจะประกาศผลลัพธ์ด้วยแอนิเมชัน **Slot Machine** หมุนๆๆ สุ่มหยุดที่ฤดูกาลของคุณ (*"คุณคือ WINTER ❄️"*) พร้อมพาเลทสีที่ใช่สำหรับคุณ และปรับธีมสีของเว็บตามผลลัพธ์ทันที
6. **Direct Website Access & Default Season Theme (เข้าสู่หน้าร้านค้าโดยตรง + ธีมเริ่มต้น)**
   - สำหรับผู้ใช้งานที่ต้องการเข้าสู่หน้าร้านค้า (Catalog) โดยตรงโดยไม่ผ่านมินิเกมหรือแบบทดสอบ ระบบจะตั้งค่าธีมเริ่มต้นเป็น **Spring 🌸** (หรือใช้ค่าเริ่มต้นที่ตั้งไว้) โดยผู้ใช้ยังคงสามารถสลับเปลี่ยนธีมสีประจำฤดูกาลได้ตลอดเวลาผ่านตัวกรองสีในหน้าร้านค้าและเมนูของเว็บไซต์

---

## 📁 โครงสร้างโปรเจกต์ (Project Architecture)

```text
ColoristShop/
├── app/
│   ├── frontend/                 # Client Single-Page Application (SPA)
│   │   ├── index.html            # โครงสร้าง 14 SPA Pages (Semantic HTML5)
│   │   ├── style.css             # Design System, Theme Variables & Micro-animations
│   │   ├── app.js                # SPA Router, Theme Engine, State & Quiz Engine
│   │   └── assets/               # รูปภาพสินค้าและแบนเนอร์แฟชั่น
│   └── backend/                  # RESTful API Server (Node.js & Express)
│       ├── server.js             # Express Server & API Endpoints
│       ├── package.json          # Server Dependencies
│       └── data/
│           └── products.json     # คลังข้อมูลสินค้า พร้อม AI Personal Color Match Data
└── README.md                     # เอกสารอธิบายโปรเจกต์และคู่มือการใช้งาน
```

---

## 🚀 สรุป 14 หน้าเพจในระบบ Single Page Application (14 SPA Views)

ColoristShop ขับเคลื่อนด้วยโครงสร้าง Single Page Application (SPA) ที่ประกอบด้วย 14 มุมมองหลัก สอดคล้องกับระบบเลือกธีมสีและการบริหารจัดการร้านค้า:

| # | หน้าเพจ (Page) | รายละเอียดและฟังก์ชันการทำงาน |
|---|---|---|
| 1 | **Landing Portal** | หน้าแรกธีมดำ-เทา-ขาว (Monochrome Canvas) พร้อมการ์ด 4 ซีซั่นสลับธีมสีแบบ Circular Reveal (โดยคงอยู่หน้าเดิม), มินิเกมวงล้อ, แบบทดสอบ และปุ่มเข้าสู่ร้านค้าโดยตรง |
| 2 | **Gamification Mystery Box** | วงล้อหมุนเสี่ยงทายสีประจำตัว (Color Wheel Spin) ลุ้นรับคำใบ้ซีซั่นประจำตัว พร้อมสลับธีมสีตามผลลัพธ์ |
| 3 | **Color Analysis Quiz** | แบบทดสอบวิเคราะห์ Personal Color สั้นๆ 3 ข้อ (เส้นเลือดข้อมือ, แสงแดด, เครื่องประดับ) |
| 4 | **Slot Machine Reveal** | หน้าประกาศผลลัพธ์ด้วยแอนิเมชัน **Slot Machine** หมุนๆๆ สุ่มหยุดที่ฤดูกาลของคุณ (*"คุณคือ WINTER ❄️"*) พร้อมแสดงพาเลทสีแนะนำ |
| 5 | **Catalog & Season Filters** | หน้าร้านค้าหลัก (ธีมเริ่มต้น Spring 🌸 หรือธีมที่เลือก) พร้อมตัวกรองเพศ หมวดหมู่ และปุ่มสลับธีมฤดูกาลได้ตลอดเวลา |
| 6 | **Product Detail Page (PDP)** | หน้าแสดงรายละเอียดสินค้า พร้อมป้าย **AI Personal Color Best Match Badge** วิเคราะห์ความเข้ากันกับผิว |
| 7 | **Cart & Summary** | ตะกร้าสินค้า คำนวณราคาสด และสรุปรายการสั่งซื้อ |
| 8 | **One-Page Checkout** | หน้าชำระเงินจำลอง กรอกที่อยู่จัดส่ง และเลือกวิธีชำระเงิน (PromptPay, Card, COD) |
| 9 | **Color Guide & Blog** | คลังบทความแนะนำเทคนิคการแต่งตัวและเลือกแมตช์สีเสื้อผ้าให้เข้ากับ Undertone |
| 10 | **Community Lookbook** | แกลเลอรีรูปภาพแต่งตัวจริงจากชุมชนผู้ใช้ พร้อมลิงก์กดช้อปตามลุค (Shoppable Photos) |
| 11 | **User Auth (Login/Register)** | หน้าเข้าสู่ระบบและสมัครสมาชิกด้วย Email, Google หรือ Facebook |
| 12 | **Profile & Wallet** | หน้าจัดการข้อมูลสมาชิก ประวัติคำสั่งซื้อย้อนหลัง และบัตรชำระเงินที่บันทึกไว้ |
| 13 | **Admin Dashboard & Inventory** | หน้าผู้ดูแลระบบ (Admin Portal) สำหรับจัดการสินค้า เพิ่ม/แก้ไข/ลบ (CRUD) และตั้งค่า Personal Color Season ประจำสินค้า |
| 14 | **Admin Orders & Season Analytics** | หน้าจัดการออเดอร์หลังบ้าน อัปเดตสถานะจัดส่ง และดูรายงานสถิตียอดขายแบ่งตามฤดูกาล Personal Color |

---

## ✨ ฟีเจอร์เด่น (Key Features)

1. **Dynamic Season Theme Engine & Circular Reveal**
   - ธีมเริ่มต้นหน้าแรกแบบ **Monochrome (ดำ-เทา-ขาว)** เพื่อความเรียบหรู พร้อมระบบสลับตัวแปรสี CSS ตามฤดูกาลทันทีด้วยแอนิเมชัน **Circular Reveal 5s Ripple** โดยผู้ใช้งานยังคงอยู่หน้าเดิม
2. **Gamification Color Wheel & Slot Machine Reveal**
   - วงล้อหมุนเสี่ยงทายสี (Color Wheel Spin) และแบบทดสอบวิเคราะห์สีผิว (Undertone Quiz 3 ข้อ) ที่ประกาศผลลัพธ์ผ่านแอนิเมชัน **Slot Machine** หมุนๆๆ สุ่มหยุดที่ซีซั่นของคุณ
3. **AI Personal Color Matching Engine**
   - วิเคราะห์และแนะนำเหตุผลความเข้ากันของสินค้าแต่ละชิ้นกับ Undertone ของผู้ใช้งานอย่างละเอียดผ่านป้าย **AI Best Match Badge**
4. **Admin Portal & Season Sales Analytics**
   - ระบบบริหารจัดการหลังบ้านสำหรับผู้ดูแลระบบ จัดการคลังสินค้า (CRUD Products) และดูรายงานสรุปสถิตียอดขายแยกตามฤดูกาล Personal Color
5. **Seamless 14-SPA Navigation & State Management**
   - สลับมุมมองทั้ง 14 หน้าเพจอย่างลื่นไหลไร้การ Re-load หน้าจอ พร้อมบันทึกสถานะตะกร้าสินค้าและซีซั่นไว้ใน `localStorage`
6. **Simulated Payment Engine**
   - คำนวณราคาสด จำลองการชำระเงิน (PromptPay, บัตรเครดิต, COD) พร้อมระบบออกใบเสร็จสั่งซื้อเสร็จสมบูรณ์

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend Engine**: HTML5 Semantic Architecture, Vanilla CSS3 (Custom Design System, Glassmorphic Effects, Dynamic CSS Variables), Pure JavaScript (ES6 SPA Router, Event Delegation & Theme Engine)
- **Backend API**: Node.js, Express.js RESTful API Server (`/api/products`, `/api/orders`, `/api/analytics`)
- **Design & Typography**: FontAwesome 6 Icons, Google Fonts (*Playfair Display*, *Outfit*, *Plus Jakarta Sans*)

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

เปิดไฟล์ `app/frontend/index.html` ผ่านเว็บเบราว์เซอร์ หรือรันผ่าน Live Server / Node HTTP Server:

```bash
cd app/frontend
npx serve .
```

---

© 2026 **ColoristShop Platform**. All Rights Reserved.
