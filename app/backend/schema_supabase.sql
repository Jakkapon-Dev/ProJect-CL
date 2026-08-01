-- 1. ตารางฤดูกาล Personal Color (Spring, Summer, Autumn, Winter)
CREATE TABLE IF NOT EXISTS public.seasons (
    id SERIAL PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name_th VARCHAR(50) NOT NULL,
    name_en VARCHAR(50) NOT NULL,
    undertone VARCHAR(10) NOT NULL CHECK (undertone IN ('warm', 'cool', 'neutral')),
    primary_hex VARCHAR(10) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. ตารางหมวดหมู่สินค้า
CREATE TABLE IF NOT EXISTS public.categories (
    id SERIAL PRIMARY KEY,
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ตารางผู้ใช้งานและสมาชิก
CREATE TABLE IF NOT EXISTS public.users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    personal_season_id INT REFERENCES public.seasons(id) ON DELETE SET NULL,
    profile_img VARCHAR(255) DEFAULT './assets/default-avatar.png',
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ตารางคลังสินค้าหลัก
CREATE TABLE IF NOT EXISTS public.products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category_id INT NOT NULL REFERENCES public.categories(id),
    season_id INT NOT NULL REFERENCES public.seasons(id),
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
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ตารางตัวเลือกขนาดและสีของสินค้า
CREATE TABLE IF NOT EXISTS public.product_variants (
    id SERIAL PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(10) NOT NULL,
    stock INT DEFAULT 50
);

-- 6. ตารางออเดอร์คำสั่งซื้อ
CREATE TABLE IF NOT EXISTS public.orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    user_id INT REFERENCES public.users(id) ON DELETE SET NULL,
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
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ตารางรายการสินค้าในออเดอร์
CREATE TABLE IF NOT EXISTS public.order_items (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id VARCHAR(50) NOT NULL REFERENCES public.products(id),
    product_name VARCHAR(150) NOT NULL,
    selected_size VARCHAR(20),
    selected_color VARCHAR(50),
    price NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    total_price NUMERIC(10, 2) NOT NULL
);

-- ------------------------------------------------------------
-- ข้อมูลเริ่มต้น (Initial Data)
-- ------------------------------------------------------------
INSERT INTO public.seasons (id, code, name_th, name_en, undertone, primary_hex, description) VALUES
(1, 'spring', 'สปริง (ฤดูใบไม้ผลิ)', 'Spring', 'warm', '#ffaa00', 'โทนสีสดใส สดชื่น อบอุ่น เหมาะกับผู้มี Undertone สีทองหรือพีช'),
(2, 'summer', 'ซัมเมอร์ (ฤดูร้อน)', 'Summer', 'cool', '#a855f7', 'โทนสีพาสเทล ละมุน เย็นสบาย ตาดูอ่อนโยน สว่างใส'),
(3, 'autumn', 'ออทัมน์ (ฤดูใบไม้ร่วง)', 'Autumn', 'warm', '#d97706', 'โทนสีเอิร์ธโทน อบอุ่น ลุ่มลึก คลาสสิก หรูหรา'),
(4, 'winter', 'วินเทอร์ (ฤดูหนาว)', 'Winter', 'cool', '#00f0ff', 'โทนสีคมชัด นีออน เข้มสด ตัดกันจัดจ้าน ชวนมอง')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.categories (id, name_th, name_en, slug) VALUES
(1, 'เสื้อผ้าแฟชั่น', 'Clothing', 'clothing'),
(2, 'รองเท้า', 'Footwear', 'footwear'),
(3, 'เครื่องประดับ & แอคเซสเซอรี', 'Accessories', 'accessories')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.products (id, name, category_id, season_id, gender, color_tone, color_hex, price, rating, reviews_count, image, description, is_new, is_bestseller, ai_match_reason, stock_quantity) VALUES
('prod-1', 'Neon Cyberpunk Oversized Jacket', 1, 4, 'unisex', 'neon', '#00f0ff', 3490.00, 4.90, 42, './assets/jacket.png', 'แจ็กเก็ตโอเวอร์ไซส์สไตล์ Cyberpunk ปักด้วยด้ายสะท้อนแสงนีออน', TRUE, TRUE, 'เหมาะที่สุดกับคนซีซั่น Winter ❄️ เพราะเฉดสี Neon Cyan สว่างคมตัดกับพื้นหลังเข้ม', 50),
('prod-2', 'Vivid Pulse Colorblock Sneakers', 2, 1, 'unisex', 'vivid', '#ff007f', 4290.00, 4.80, 67, './assets/sneakers.png', 'รองเท้าสนีกเกอร์ตัดต่อสีสันสดใส ออกแบบตามหลักสรีรศาสตร์', TRUE, TRUE, 'เข้ากันได้ดีเยี่ยมกับสาวก Spring 🌸 สีสันสดใสทรงพลังช่วยเสริมลุค', 35),
('prod-3', 'Prism Iridescent Leather Tote Bag', 3, 2, 'women', 'pastel', '#a855f7', 2890.00, 5.00, 29, './assets/bag.png', 'กระเป๋าโท้ทหนังแท้เคลือบผิวโฮโลแกรมสลับสีพาสเทล', FALSE, TRUE, 'ไอเทมลับของซีซั่น Summer ☀️ โทนสีพาสเทลละมุนตาช่วยเกื้อหนุนให้ผิวโทนซอฟต์ดูนุ่มนวล', 40),
('prod-4', 'Cyber Prism Spectrum Sunglasses', 3, 4, 'unisex', 'neon', '#3b82f6', 1890.00, 4.70, 53, './assets/sunglasses.png', 'แว่นตากันแดดเลนส์โพลาไรซ์เคลือบสีสเปกตรัม UV400', TRUE, FALSE, 'เติมความคมเข้มให้ Winter Profile ❄️ เลนส์สะท้อนแสงโพลาไรซ์ช่วยเน้นโครงหน้า', 60),
('prod-5', 'Amber Earth High Platform Boots', 2, 3, 'women', 'earthy', '#d97706', 3890.00, 4.90, 38, './assets/boots.png', 'รองเท้าบูทส้นสูงหนังแท้โทนสีแอมเบอร์น้ำตาลอุ่น', TRUE, TRUE, 'ออกแบบมาเพื่อ Autumn Season 🍂 โทนสีน้ำตาลแอมเบอร์ช่วยขับผิวโทนอุ่น', 25)
ON CONFLICT (id) DO NOTHING;
