-- ============================================================
-- ColoristShop E-Commerce Database Schema (PostgreSQL)
-- Personal Color E-Commerce & Style Portal
-- 4 Seasons & 12 Sub-Seasons Personal Color Database Design
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enum Types
DO $$ BEGIN
    CREATE TYPE undertone_type AS ENUM ('warm', 'cool', 'neutral');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_role_type AS ENUM ('customer', 'admin', 'stylist');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE gender_type AS ENUM ('men', 'women', 'unisex');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE order_status_type AS ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_status_type AS ENUM ('unpaid', 'paid', 'refunded', 'failed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ------------------------------------------------------------
-- 1. Table: seasons (4 ฤดูกาลหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS seasons (
    season_id SERIAL PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE, -- 'spring', 'summer', 'autumn', 'winter'
    name_th VARCHAR(50) NOT NULL,
    name_en VARCHAR(50) NOT NULL,
    undertone undertone_type NOT NULL,
    primary_hex VARCHAR(7) NOT NULL CHECK (primary_hex ~* '^#([A-Fa-f0-9]{6})$'),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 2. Table: sub_seasons (12 ฤดูกาลย่อย Sub-Seasons)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS sub_seasons (
    sub_season_id SERIAL PRIMARY KEY,
    season_id INT NOT NULL REFERENCES seasons(season_id) ON DELETE CASCADE,
    code VARCHAR(30) NOT NULL UNIQUE, -- 'light_spring', 'warm_spring', etc.
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    contrast_level VARCHAR(30) NOT NULL DEFAULT 'medium',
    primary_hex VARCHAR(7) NOT NULL CHECK (primary_hex ~* '^#([A-Fa-f0-9]{6})$'),
    description TEXT,
    style_tips TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 3. Table: color_palettes (จานสีอ้างอิง Hex Code Swatches)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS color_palettes (
    palette_id SERIAL PRIMARY KEY,
    sub_season_id INT NOT NULL REFERENCES sub_seasons(sub_season_id) ON DELETE CASCADE,
    color_name VARCHAR(50) NOT NULL,
    hex_code VARCHAR(7) NOT NULL CHECK (hex_code ~* '^#([A-Fa-f0-9]{6})$'),
    is_hero_color BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 4. Table: categories (หมวดหมู่สินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    category_id SERIAL PRIMARY KEY,
    parent_id INT REFERENCES categories(category_id) ON DELETE SET NULL,
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 5. Table: users (ผู้ใช้งานและสมาชิก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role user_role_type DEFAULT 'customer',
    matched_sub_season_id INT REFERENCES sub_seasons(sub_season_id) ON DELETE SET NULL,
    profile_image_url TEXT DEFAULT './assets/default-avatar.png',
    phone_number VARCHAR(20),
    shipping_address TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 6. Table: user_quiz_results (ประวัติการทำแบบทดสอบ Personal Color)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_quiz_results (
    quiz_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    vein_color VARCHAR(30) NOT NULL,
    sun_reaction VARCHAR(30) NOT NULL,
    natural_hair_eye VARCHAR(50) NOT NULL,
    jewelry_preference VARCHAR(20) NOT NULL,
    result_sub_season_id INT NOT NULL REFERENCES sub_seasons(sub_season_id),
    ai_analysis_score NUMERIC(5,2) DEFAULT 95.00,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 7. Table: products (คลังสินค้าหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
    product_id VARCHAR(50) PRIMARY KEY,
    category_id INT NOT NULL REFERENCES categories(category_id) ON DELETE RESTRICT,
    sku_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    gender gender_type DEFAULT 'unisex',
    base_price NUMERIC(12, 2) NOT NULL CHECK (base_price >= 0),
    main_image_url TEXT NOT NULL,
    description TEXT,
    material_composition VARCHAR(150),
    rating NUMERIC(3, 2) DEFAULT 5.00 CHECK (rating BETWEEN 0 AND 5),
    reviews_count INT DEFAULT 0 CHECK (reviews_count >= 0),
    is_active BOOLEAN DEFAULT TRUE,
    is_new BOOLEAN DEFAULT TRUE,
    is_bestseller BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- 8. Table: product_season_mappings (ผูกสินค้าเข้ากับ Sub-Seasons)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS product_season_mappings (
    mapping_id SERIAL PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL REFERENCES products(product_id) ON DELETE CASCADE,
    sub_season_id INT NOT NULL REFERENCES sub_seasons(sub_season_id) ON DELETE CASCADE,
    match_score NUMERIC(3,2) DEFAULT 1.00 CHECK (match_score BETWEEN 0 AND 1),
    ai_match_reason TEXT,
    UNIQUE(product_id, sub_season_id)
);

-- ------------------------------------------------------------
-- 9. Table: product_variants (ตัวเลือกไซส์และสีสินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS product_variants (
    variant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id VARCHAR(50) NOT NULL REFERENCES products(product_id) ON DELETE CASCADE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(7) NOT NULL CHECK (color_hex ~* '^#([A-Fa-f0-9]{6})$'),
    additional_price NUMERIC(12, 2) DEFAULT 0.00,
    stock_quantity INT DEFAULT 50 CHECK (stock_quantity >= 0),
    variant_image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(product_id, size, color_name)
);

-- ------------------------------------------------------------
-- 10. Table: carts & cart_items (ตะกร้าสินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS carts (
    cart_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE REFERENCES users(user_id) ON DELETE CASCADE,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cart_items (
    cart_item_id SERIAL PRIMARY KEY,
    cart_id UUID NOT NULL REFERENCES carts(cart_id) ON DELETE CASCADE,
    variant_id UUID NOT NULL REFERENCES product_variants(variant_id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(cart_id, variant_id)
);

-- ------------------------------------------------------------
-- 11. Table: orders & order_items (คำสั่งซื้อ)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    order_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) NOT NULL UNIQUE,
    user_id UUID REFERENCES users(user_id) ON DELETE SET NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    shipping_address JSONB NOT NULL,
    payment_method VARCHAR(30) NOT NULL DEFAULT 'promptpay',
    order_status order_status_type DEFAULT 'pending',
    payment_status payment_status_type DEFAULT 'unpaid',
    subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
    discount_amount NUMERIC(12, 2) DEFAULT 0.00,
    total_amount NUMERIC(12, 2) NOT NULL CHECK (total_amount >= 0),
    season_tag VARCHAR(30),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    variant_id UUID REFERENCES product_variants(variant_id) ON DELETE SET NULL,
    product_name VARCHAR(200) NOT NULL,
    selected_size VARCHAR(20) NOT NULL,
    selected_color VARCHAR(50) NOT NULL,
    unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price >= 0),
    quantity INT NOT NULL CHECK (quantity > 0),
    total_price NUMERIC(12, 2) NOT NULL CHECK (total_price >= 0)
);

-- ------------------------------------------------------------
-- 12. Table: blogs & lookbooks
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blogs (
    blog_id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    season_id INT REFERENCES seasons(season_id) ON DELETE SET NULL,
    date DATE NOT NULL,
    image_url TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lookbooks (
    lookbook_id VARCHAR(50) PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    user_avatar TEXT,
    season_id INT NOT NULL REFERENCES seasons(season_id),
    caption TEXT NOT NULL,
    image_url TEXT NOT NULL,
    likes INT DEFAULT 0,
    linked_product_id VARCHAR(50) REFERENCES products(product_id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INDEXES OPTIMIZATION FOR FAST FILTERING & QUERYING
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_product_season_mapping_lookup 
ON product_season_mappings(sub_season_id, match_score DESC, product_id);

CREATE INDEX IF NOT EXISTS idx_products_category_active_price 
ON products(category_id, is_active, base_price);

CREATE INDEX IF NOT EXISTS idx_users_matched_sub_season ON users(matched_sub_season_id);
CREATE INDEX IF NOT EXISTS idx_product_variants_product_id ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

-- ============================================================
-- INITIAL SEED DATA (ข้อมูลเริ่มต้นระบบ)
-- ============================================================

-- 1. Seasons Seed
INSERT INTO seasons (season_id, code, name_th, name_en, undertone, primary_hex, description) VALUES
(1, 'spring', 'สปริง (ฤดูใบไม้ผลิ)', 'Spring', 'warm', '#FF6B4A', 'โทนสีสดใส สดชื่น อบอุ่น เหมาะกับผู้มี Undertone สีทองหรือพีช'),
(2, 'summer', 'ซัมเมอร์ (ฤดูร้อน)', 'Summer', 'cool', '#7C5AC2', 'โทนสีพาสเทล ละมุน เย็นสบาย ตาดูอ่อนโยน สว่างใส'),
(3, 'autumn', 'ออทัมน์ (ฤดูใบไม้ร่วง)', 'Autumn', 'warm', '#D97706', 'โทนสีเอิร์ธโทน อบอุ่น ลุ่มลึก คลาสสิก หรูหรา'),
(4, 'winter', 'วินเทอร์ (ฤดูหนาว)', 'Winter', 'cool', '#00B4D8', 'โทนสีคมชัด นีออน เข้มสด ตัดกันจัดจ้าน ชวนมอง')
ON CONFLICT (season_id) DO NOTHING;

-- 2. Sub-Seasons Seed (12 ฤดูกาลย่อย)
INSERT INTO sub_seasons (sub_season_id, season_id, code, name_th, name_en, contrast_level, primary_hex, description) VALUES
(1, 1, 'light_spring', 'ไลท์สปริง', 'Light Spring', 'soft', '#FFB703', 'สว่าง อบอุ่น ละมุน โทนพีชและพาสเทลอุ่น'),
(2, 1, 'warm_spring', 'วอร์มสปริง', 'Warm Spring', 'medium', '#FF6B4A', 'อบอุ่น สดใส ชัดเจน โทนส้มทองและคอรัล'),
(3, 1, 'clear_spring', 'เคลียร์สปริง', 'Clear Spring', 'high', '#FB8500', 'สดใส สว่าง คอนทราสต์สูง'),
(4, 2, 'light_summer', 'ไลท์ซัมเมอร์', 'Light Summer', 'soft', '#A2D2FF', 'พาสเทลเย็น ละมุน โทนซอฟต์บลู'),
(5, 2, 'cool_summer', 'คูลซัมเมอร์', 'Cool Summer', 'medium', '#7C5AC2', 'เย็นสบาย ละมุน โทนลาเวนเดอร์'),
(6, 2, 'muted_summer', 'มิวเต็ดซัมเมอร์', 'Muted Summer', 'soft', '#CDB4DB', 'นุ่มนวล หม่นละมุน สไตล์ซอฟต์โรส'),
(7, 3, 'soft_autumn', 'ซอฟต์ออทัมน์', 'Soft Autumn', 'soft', '#A3B18A', 'นุ่มนวล อบอุ่น โทนเขียวพิสตาชิโอ'),
(8, 3, 'warm_autumn', 'วอร์มออทัมน์', 'Warm Autumn', 'medium', '#D97706', 'เอิร์ธโทนอบอุ่น โทนเทอราคอตตา'),
(9, 3, 'deep_autumn', 'ดีปออทัมน์', 'Deep Autumn', 'high', '#9A3412', 'ลุ่มลึก อบอุ่น โทนน้ำตาลอิฐเข้ม'),
(10, 4, 'cool_winter', 'คูลวินเทอร์', 'Cool Winter', 'high', '#00B4D8', 'คมชัด เย็นสดใส โทนไซแอน'),
(11, 4, 'deep_winter', 'ดีปวินเทอร์', 'Deep Winter', 'high', '#03045E', 'ลุ่มลึก คมเข้ม โทนกรมท่าและดำ'),
(12, 4, 'clear_winter', 'เคลียร์วินเทอร์', 'Clear Winter', 'high', '#7209B7', 'สดจัด คอนทราสต์สูงสุด โทนม่วงรอยัล')
ON CONFLICT (sub_season_id) DO NOTHING;

-- 3. Categories Seed
INSERT INTO categories (category_id, name_th, name_en, slug) VALUES
(1, 'เสื้อผ้าแฟชั่น', 'Clothing', 'clothing'),
(2, 'รองเท้า', 'Footwear', 'footwear'),
(3, 'เครื่องประดับ & แอคเซสเซอรี', 'Accessories', 'accessories')
ON CONFLICT (category_id) DO NOTHING;
