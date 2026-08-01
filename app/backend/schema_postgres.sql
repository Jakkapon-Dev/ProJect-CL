-- ============================================================
-- ColoristShop E-Commerce Database Schema (PostgreSQL)
-- Personal Color E-Commerce & Style Portal
-- ============================================================

-- Note: ใน PostgreSQL คำสั่งสร้าง Database ต้องรันแยก หรือสร้าง Database ชื่อ coloristshop_db ก่อน
-- CREATE DATABASE coloristshop_db;

-- ------------------------------------------------------------
-- 1. Table: seasons (Personal Color 4 ฤดูกาล)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS seasons (
    id SERIAL PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name_th VARCHAR(50) NOT NULL,
    name_en VARCHAR(50) NOT NULL,
    undertone VARCHAR(10) NOT NULL CHECK (undertone IN ('warm', 'cool', 'neutral')),
    primary_hex VARCHAR(10) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 2. Table: categories (หมวดหมู่สินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 3. Table: users (ผู้ใช้งานและสมาชิก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    personal_season_id INT REFERENCES seasons(id) ON DELETE SET NULL,
    profile_img VARCHAR(255) DEFAULT './assets/default-avatar.png',
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 4. Table: products (คลังสินค้าหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category_id INT NOT NULL REFERENCES categories(id),
    season_id INT NOT NULL REFERENCES seasons(id),
    gender VARCHAR(10) DEFAULT 'unisex' CHECK (gender IN ('men', 'women', 'unisex')),
    color_tone VARCHAR(50) NOT NULL,
    color_hex VARCHAR(10) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    image VARCHAR(255) NOT NULL,
    description TEXT,
    is_new BOOLEAN DEFAULT TRUE,
    is_bestseller BOOLEAN DEFAULT FALSE,
    ai_match_reason TEXT,
    stock_quantity INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 5. Table: product_variants (ตัวเลือกขนาดและสีของสินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS product_variants (
    id SERIAL PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(10) NOT NULL,
    stock INT DEFAULT 50
);

-- ------------------------------------------------------------
-- 6. Table: orders (รายการสั่งซื้อ)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    shipping_address TEXT NOT NULL,
    payment_method VARCHAR(20) NOT NULL CHECK (payment_method IN ('promptpay', 'credit_card', 'cod')),
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
    shipping_status VARCHAR(20) DEFAULT 'processing' CHECK (shipping_status IN ('processing', 'shipped', 'delivered', 'cancelled')),
    subtotal NUMERIC(10, 2) NOT NULL,
    discount NUMERIC(10, 2) DEFAULT 0.00,
    total_amount NUMERIC(10, 2) NOT NULL,
    season_tag VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 7. Table: order_items (รายการสินค้าในออเดอร์)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(50) NOT NULL REFERENCES products(id),
    product_name VARCHAR(150) NOT NULL,
    selected_size VARCHAR(20),
    selected_color VARCHAR(50),
    price NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    total_price NUMERIC(10, 2) NOT NULL
);

-- ------------------------------------------------------------
-- 8. Table: blogs (บทความ Color Guide)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blogs (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    season_id INT REFERENCES seasons(id) ON DELETE SET NULL,
    date DATE NOT NULL,
    image VARCHAR(255) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 9. Table: lookbooks (รูปภาพสไตล์แต่งตัวจากชุมชน)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS lookbooks (
    id VARCHAR(50) PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    user_avatar VARCHAR(255),
    season_id INT NOT NULL REFERENCES seasons(id),
    caption TEXT NOT NULL,
    image VARCHAR(255) NOT NULL,
    likes INT DEFAULT 0,
    linked_product_id VARCHAR(50) REFERENCES products(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 10. Table: quiz_logs (ประวัติการทำแบบทดสอบ Personal Color)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS quiz_logs (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    vein_color VARCHAR(50) NOT NULL,
    sun_reaction VARCHAR(50) NOT NULL,
    jewelry_pref VARCHAR(50) NOT NULL,
    result_season_id INT NOT NULL REFERENCES seasons(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INITIAL DATA INSERTION
-- ============================================================

INSERT INTO seasons (id, code, name_th, name_en, undertone, primary_hex, description) VALUES
(1, 'spring', 'สปริง (ฤดูใบไม้ผลิ)', 'Spring', 'warm', '#ffaa00', 'โทนสีสดใส สดชื่น อบอุ่น เหมาะกับผู้มี Undertone สีทองหรือพีช'),
(2, 'summer', 'ซัมเมอร์ (ฤดูร้อน)', 'Summer', 'cool', '#a855f7', 'โทนสีพาสเทล ละมุน เย็นสบาย ตาดูอ่อนโยน สว่างใส'),
(3, 'autumn', 'ออทัมน์ (ฤดูใบไม้ร่วง)', 'Autumn', 'warm', '#d97706', 'โทนสีเอิร์ธโทน อบอุ่น ลุ่มลึก คลาสสิก หรูหรา'),
(4, 'winter', 'วินเทอร์ (ฤดูหนาว)', 'Winter', 'cool', '#00f0ff', 'โทนสีคมชัด นีออน เข้มสด ตัดกันจัดจ้าน ชวนมอง')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, name_th, name_en, slug) VALUES
(1, 'เสื้อผ้าแฟชั่น', 'Clothing', 'clothing'),
(2, 'รองเท้า', 'Footwear', 'footwear'),
(3, 'เครื่องประดับ & แอคเซสเซอรี', 'Accessories', 'accessories')
ON CONFLICT (id) DO NOTHING;

INSERT INTO users (id, full_name, email, password_hash, role, personal_season_id) VALUES
(1, 'Admin Colorist', 'admin@coloristshop.com', '$2b$10$e8wYg...hash', 'admin', 4),
(2, 'Customer Test', 'user@example.com', '$2b$10$e8wYg...hash', 'customer', 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, name, category_id, season_id, gender, color_tone, color_hex, price, rating, reviews_count, image, description, is_new, is_bestseller, ai_match_reason, stock_quantity) VALUES
('prod-1', 'Neon Cyberpunk Oversized Jacket', 1, 4, 'unisex', 'neon', '#00f0ff', 3490.00, 4.90, 42, './assets/jacket.png', 'แจ็กเก็ตโอเวอร์ไซส์สไตล์ Cyberpunk ปักด้วยด้ายสะท้อนแสงนีออน ออกแบบด้วยผ้ากันน้ำเกรดพรีเมียม', TRUE, TRUE, 'เหมาะที่สุดกับคนซีซั่น Winter ❄️ เพราะเฉดสี Neon Cyan สว่างคมตัดกับพื้นหลังเข้ม', 50),
('prod-2', 'Vivid Pulse Colorblock Sneakers', 2, 1, 'unisex', 'vivid', '#ff007f', 4290.00, 4.80, 67, './assets/sneakers.png', 'รองเท้าสนีกเกอร์ตัดต่อสีสันสดใส ออกแบบตามหลักสรีรศาสตร์พร้อมพื้น Air Cushion', TRUE, TRUE, 'เข้ากันได้ดีเยี่ยมกับสาวก Spring 🌸 สีสันสดใสทรงพลังช่วยเสริมลุคให้ดูมีชีวิตชีวา', 35),
('prod-3', 'Prism Iridescent Leather Tote Bag', 3, 2, 'women', 'pastel', '#a855f7', 2890.00, 5.00, 29, './assets/bag.png', 'กระเป๋าโท้ทหนังแท้เคลือบผิวโฮโลแกรมสลับสีพาสเทล เล่นแสงทุกมิติความเคลื่อนไหว', FALSE, TRUE, 'ไอเทมลับของซีซั่น Summer ☀️ โทนสีพาสเทลละมุนตาช่วยเกื้อหนุนให้ผิวโทนซอฟต์ดูนุ่มนวล', 40),
('prod-4', 'Cyber Prism Spectrum Sunglasses', 3, 4, 'unisex', 'neon', '#3b82f6', 1890.00, 4.70, 53, './assets/sunglasses.png', 'แว่นตากันแดดเลนส์โพลาไรซ์เคลือบสีสเปกตรัม UV400 กรอบน้ำหนักเบาสบายพิเศษ', TRUE, FALSE, 'เติมความคมเข้มให้ Winter Profile ❄️ เลนส์สะท้อนแสงโพลาไรซ์ช่วยเน้นโครงหน้าให้ดูเฉียบคม', 60),
('prod-5', 'Amber Earth High Platform Boots', 2, 3, 'women', 'earthy', '#d97706', 3890.00, 4.90, 38, './assets/boots.png', 'รองเท้าบูทส้นสูงหนังแท้โทนสีแอมเบอร์น้ำตาลอุ่น ทรงคลาสสิกใส่สบายตลอดวัน', TRUE, TRUE, 'ออกแบบมาเพื่อ Autumn Season 🍂 โทนสีน้ำตาลแอมเบอร์ช่วยขับผิวโทนอุ่นให้ลุ่มลึกมีเสน่ห์', 25)
ON CONFLICT (id) DO NOTHING;
