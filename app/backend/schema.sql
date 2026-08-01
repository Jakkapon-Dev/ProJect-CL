-- ============================================================
-- ColoristShop E-Commerce Database Schema (MySQL / MariaDB)
-- Personal Color E-Commerce & Style Portal
-- ============================================================

CREATE DATABASE IF NOT EXISTS `coloristshop_db` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `coloristshop_db`;

-- ------------------------------------------------------------
-- 1. Table: seasons (Personal Color 4 ฤดูกาล)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `seasons` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `code` VARCHAR(20) NOT NULL UNIQUE COMMENT 'spring, summer, autumn, winter, monochrome',
    `name_th` VARCHAR(50) NOT NULL COMMENT 'ชื่อฤดูกาลภาษาไทย',
    `name_en` VARCHAR(50) NOT NULL COMMENT 'ชื่อฤดูกาลภาษาอังกฤษ',
    `undertone` ENUM('warm', 'cool', 'neutral') NOT NULL COMMENT 'โทนสีผิว',
    `primary_hex` VARCHAR(10) NOT NULL COMMENT 'รหัสสีหลัก (Hex Code)',
    `description` TEXT NULL COMMENT 'รายละเอียดลักษณะเฉพาะของฤดูกาล',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. Table: categories (หมวดหมู่สินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name_th` VARCHAR(100) NOT NULL,
    `name_en` VARCHAR(100) NOT NULL,
    `slug` VARCHAR(100) NOT NULL UNIQUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. Table: users (ผู้ใช้งานและสมาชิก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `full_name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('customer', 'admin') DEFAULT 'customer',
    `personal_season_id` INT NULL,
    `profile_img` VARCHAR(255) DEFAULT './assets/default-avatar.png',
    `phone` VARCHAR(20) NULL,
    `address` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`personal_season_id`) REFERENCES `seasons`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. Table: products (คลังสินค้าหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
    `id` VARCHAR(50) PRIMARY KEY COMMENT 'รหัสสินค้า เช่น prod-1',
    `name` VARCHAR(150) NOT NULL,
    `category_id` INT NOT NULL,
    `season_id` INT NOT NULL COMMENT 'ฤดูกาลหลักที่แมตช์ (Personal Color Match)',
    `gender` ENUM('men', 'women', 'unisex') DEFAULT 'unisex',
    `color_tone` VARCHAR(50) NOT NULL COMMENT 'neon, vivid, pastel, earthy',
    `color_hex` VARCHAR(10) NOT NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `rating` DECIMAL(3, 2) DEFAULT 5.00,
    `reviews_count` INT DEFAULT 0,
    `image` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `is_new` TINYINT(1) DEFAULT 1,
    `is_bestseller` TINYINT(1) DEFAULT 0,
    `ai_match_reason` TEXT NULL COMMENT 'คำอธิบาย AI Matching',
    `stock_quantity` INT DEFAULT 100,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`),
    FOREIGN KEY (`season_id`) REFERENCES `seasons`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. Table: product_variants (ตัวเลือกขนาดและสีของสินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_variants` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `product_id` VARCHAR(50) NOT NULL,
    `size` VARCHAR(20) NOT NULL COMMENT 'S, M, L, XL, One Size, 38, 39, etc.',
    `color_name` VARCHAR(50) NOT NULL,
    `color_hex` VARCHAR(10) NOT NULL,
    `stock` INT DEFAULT 50,
    FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6. Table: orders (รายการสั่งซื้อ)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `orders` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `order_number` VARCHAR(50) NOT NULL UNIQUE COMMENT 'เช่น ORD-20260801-001',
    `user_id` INT NULL,
    `customer_name` VARCHAR(100) NOT NULL,
    `customer_email` VARCHAR(100) NOT NULL,
    `customer_phone` VARCHAR(20) NOT NULL,
    `shipping_address` TEXT NOT NULL,
    `payment_method` ENUM('promptpay', 'credit_card', 'cod') NOT NULL,
    `payment_status` ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
    `shipping_status` ENUM('processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'processing',
    `subtotal` DECIMAL(10, 2) NOT NULL,
    `discount` DECIMAL(10, 2) DEFAULT 0.00,
    `total_amount` DECIMAL(10, 2) NOT NULL,
    `season_tag` VARCHAR(20) NULL COMMENT 'ฤดูกาลของผู้ซื้อขณะสั่งซื้อ เพื่อสถิติ Sales Analytics',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7. Table: order_items (รายการสินค้าในออเดอร์)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `order_items` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `order_id` INT NOT NULL,
    `product_id` VARCHAR(50) NOT NULL,
    `product_name` VARCHAR(150) NOT NULL,
    `selected_size` VARCHAR(20) NULL,
    `selected_color` VARCHAR(50) NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `quantity` INT NOT NULL DEFAULT 1,
    `total_price` DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`product_id`) REFERENCES `products`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 8. Table: blogs (บทความ Color Guide)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `blogs` (
    `id` VARCHAR(50) PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `category` VARCHAR(100) NOT NULL,
    `season_id` INT NULL,
    `date` DATE NOT NULL,
    `image` VARCHAR(255) NOT NULL,
    `excerpt` TEXT NOT NULL,
    `content` LONGTEXT NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`season_id`) REFERENCES `seasons`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 9. Table: lookbooks (รูปภาพสไตล์แต่งตัวจากชุมชน)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `lookbooks` (
    `id` VARCHAR(50) PRIMARY KEY,
    `user_name` VARCHAR(100) NOT NULL,
    `user_avatar` VARCHAR(255) NULL,
    `season_id` INT NOT NULL,
    `caption` TEXT NOT NULL,
    `image` VARCHAR(255) NOT NULL,
    `likes` INT DEFAULT 0,
    `linked_product_id` VARCHAR(50) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`season_id`) REFERENCES `seasons`(`id`),
    FOREIGN KEY (`linked_product_id`) REFERENCES `products`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10. Table: quiz_logs (ประวัติการทำแบบทดสอบ Personal Color)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `quiz_logs` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NULL,
    `vein_color` VARCHAR(50) NOT NULL,
    `sun_reaction` VARCHAR(50) NOT NULL,
    `jewelry_pref` VARCHAR(50) NOT NULL,
    `result_season_id` INT NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`result_season_id`) REFERENCES `seasons`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- INITIAL DATA INSERTION (ข้อมูลเริ่มต้นสำหรับโปรเจกต์)
-- ============================================================

-- ข้อมูลฤดูกาล Personal Color
INSERT INTO `seasons` (`id`, `code`, `name_th`, `name_en`, `undertone`, `primary_hex`, `description`) VALUES
(1, 'spring', 'สปริง (ฤดูใบไม้ผลิ)', 'Spring', 'warm', '#ffaa00', 'โทนสีสดใส สดชื่น อบอุ่น เหมาะกับผู้มี Undertone สีทองหรือพีช'),
(2, 'summer', 'ซัมเมอร์ (ฤดูร้อน)', 'Summer', 'cool', '#a855f7', 'โทนสีพาสเทล ละมุน เย็นสบาย ตาดูอ่อนโยน สว่างใส'),
(3, 'autumn', 'ออทัมน์ (ฤดูใบไม้ร่วง)', 'Autumn', 'warm', '#d97706', 'โทนสีเอิร์ธโทน อบอุ่น ลุ่มลึก คลาสสิก หรูหรา'),
(4, 'winter', 'วินเทอร์ (ฤดูหนาว)', 'Winter', 'cool', '#00f0ff', 'โทนสีคมชัด นีออน เข้มสด ตัดกันจัดจ้าน ชวนมอง');

-- ข้อมูลหมวดหมู่สินค้า
INSERT INTO `categories` (`id`, `name_th`, `name_en`, `slug`) VALUES
(1, 'เสื้อผ้าแฟชั่น', 'Clothing', 'clothing'),
(2, 'รองเท้า', 'Footwear', 'footwear'),
(3, 'เครื่องประดับ & แอคเซสเซอรี', 'Accessories', 'accessories');

-- ข้อมูลตัวอย่างผู้ใช้ (Admin & Users)
INSERT INTO `users` (`id`, `full_name`, `email`, `password_hash`, `role`, `personal_season_id`) VALUES
(1, 'Admin Colorist', 'admin@coloristshop.com', '$2b$10$e8wYg...hash', 'admin', 4),
(2, 'Customer Test', 'user@example.com', '$2b$10$e8wYg...hash', 'customer', 1);

-- ข้อมูลสินค้าตัวอย่าง (ตรงตาม data/products.json)
INSERT INTO `products` (`id`, `name`, `category_id`, `season_id`, `gender`, `color_tone`, `color_hex`, `price`, `rating`, `reviews_count`, `image`, `description`, `is_new`, `is_bestseller`, `ai_match_reason`, `stock_quantity`) VALUES
('prod-1', 'Neon Cyberpunk Oversized Jacket', 1, 4, 'unisex', 'neon', '#00f0ff', 3490.00, 4.90, 42, './assets/jacket.png', 'แจ็กเก็ตโอเวอร์ไซส์สไตล์ Cyberpunk ปักด้วยด้ายสะท้อนแสงนีออน ออกแบบด้วยผ้ากันน้ำเกรดพรีเมียม ระบายอากาศได้ดี', 1, 1, 'เหมาะที่สุดกับคนซีซั่น Winter ❄️ เพราะเฉดสี Neon Cyan สว่างคมตัดกับพื้นหลังเข้ม ช่วยขับสีผิวโทนเย็นให้สว่างโดดเด่น', 50),
('prod-2', 'Vivid Pulse Colorblock Sneakers', 2, 1, 'unisex', 'vivid', '#ff007f', 4290.00, 4.80, 67, './assets/sneakers.png', 'รองเท้าสนีกเกอร์ตัดต่อสีสันสดใส ออกแบบตามหลักสรีรศาสตร์พร้อมพื้น Air Cushion ซับแรงกระแทก', 1, 1, 'เข้ากันได้ดีเยี่ยมกับสาวก Spring 🌸 สีสันสดใสทรงพลังช่วยเสริมลุคให้ดูมีชีวิตชีวา อบอุ่น และเปี่ยมพลังงาน', 35),
('prod-3', 'Prism Iridescent Leather Tote Bag', 3, 2, 'women', 'pastel', '#a855f7', 2890.00, 5.00, 29, './assets/bag.png', 'กระเป๋าโท้ทหนังแท้เคลือบผิวโฮโลแกรมสลับสีพาสเทล เล่นแสงทุกมิติความเคลื่อนไหว', 0, 1, 'ไอเทมลับของซีซั่น Summer ☀️ โทนสีพาสเทลละมุนตาช่วยเกื้อหนุนให้ผิวโทนซอฟต์ดูนุ่มนวล เรียบหรู', 40),
('prod-4', 'Cyber Prism Spectrum Sunglasses', 3, 4, 'unisex', 'neon', '#3b82f6', 1890.00, 4.70, 53, './assets/sunglasses.png', 'แว่นตากันแดดเลนส์โพลาไรซ์เคลือบสีสเปกตรัม UV400 กรอบน้ำหนักเบาสบายพิเศษ', 1, 0, 'เติมความคมเข้มให้ Winter Profile ❄️ เลนส์สะท้อนแสงโพลาไรซ์ช่วยเน้นโครงหน้าให้ดูเฉียบคม', 60),
('prod-5', 'Amber Earth High Platform Boots', 2, 3, 'women', 'earthy', '#d97706', 3890.00, 4.90, 38, './assets/boots.png', 'รองเท้าบูทส้นสูงหนังแท้โทนสีแอมเบอร์น้ำตาลอุ่น ทรงคลาสสิกใส่สบายตลอดวัน', 1, 1, 'ออกแบบมาเพื่อ Autumn Season 🍂 โทนสีน้ำตาลแอมเบอร์ช่วยขับผิวโทนอุ่นให้ลุ่มลึกมีเสน่ห์', 25);
