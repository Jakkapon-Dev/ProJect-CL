-- ============================================================
-- ColoristShop E-Commerce Database Schema (MySQL / MariaDB)
-- Personal Color E-Commerce & Style Portal
-- 4 Seasons & 12 Sub-Seasons Personal Color Database Design
-- ============================================================

CREATE DATABASE IF NOT EXISTS `coloristshop_db` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `coloristshop_db`;

-- ------------------------------------------------------------
-- 1. Table: seasons (Personal Color 4 ฤดูกาลหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `seasons` (
    `season_id` INT AUTO_INCREMENT PRIMARY KEY,
    `code` VARCHAR(20) NOT NULL UNIQUE,
    `name_th` VARCHAR(50) NOT NULL,
    `name_en` VARCHAR(50) NOT NULL,
    `undertone` ENUM('warm', 'cool', 'neutral') NOT NULL,
    `primary_hex` VARCHAR(10) NOT NULL,
    `description` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. Table: sub_seasons (12 ฤดูกาลย่อย Sub-Seasons)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `sub_seasons` (
    `sub_season_id` INT AUTO_INCREMENT PRIMARY KEY,
    `season_id` INT NOT NULL,
    `code` VARCHAR(30) NOT NULL UNIQUE,
    `name_th` VARCHAR(100) NOT NULL,
    `name_en` VARCHAR(100) NOT NULL,
    `contrast_level` VARCHAR(30) DEFAULT 'medium',
    `primary_hex` VARCHAR(10) NOT NULL,
    `description` TEXT NULL,
    `style_tips` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`season_id`) REFERENCES `seasons`(`season_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. Table: color_palettes (จานสีอ้างอิง Hex Code Swatches)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `color_palettes` (
    `palette_id` INT AUTO_INCREMENT PRIMARY KEY,
    `sub_season_id` INT NOT NULL,
    `color_name` VARCHAR(50) NOT NULL,
    `hex_code` VARCHAR(10) NOT NULL,
    `is_hero_color` TINYINT(1) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`sub_season_id`) REFERENCES `sub_seasons`(`sub_season_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. Table: categories (หมวดหมู่สินค้า)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
    `category_id` INT AUTO_INCREMENT PRIMARY KEY,
    `parent_id` INT NULL,
    `name_th` VARCHAR(100) NOT NULL,
    `name_en` VARCHAR(100) NOT NULL,
    `slug` VARCHAR(100) NOT NULL UNIQUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`parent_id`) REFERENCES `categories`(`category_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. Table: users (ผู้ใช้งานและสมาชิก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
    `user_id` VARCHAR(50) PRIMARY KEY,
    `email` VARCHAR(150) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(100) NOT NULL,
    `role` ENUM('customer', 'admin', 'stylist') DEFAULT 'customer',
    `matched_sub_season_id` INT NULL,
    `profile_img` VARCHAR(255) DEFAULT './assets/default-avatar.png',
    `phone` VARCHAR(20) NULL,
    `address` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`matched_sub_season_id`) REFERENCES `sub_seasons`(`sub_season_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6. Table: products (คลังสินค้าหลัก)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
    `product_id` VARCHAR(50) PRIMARY KEY,
    `category_id` INT NOT NULL,
    `sku_code` VARCHAR(50) NOT NULL UNIQUE,
    `name` VARCHAR(200) NOT NULL,
    `gender` ENUM('men', 'women', 'unisex') DEFAULT 'unisex',
    `base_price` DECIMAL(12, 2) NOT NULL,
    `main_image_url` TEXT NOT NULL,
    `description` TEXT NULL,
    `material_composition` VARCHAR(150) NULL,
    `rating` DECIMAL(3, 2) DEFAULT 5.00,
    `reviews_count` INT DEFAULT 0,
    `is_active` TINYINT(1) DEFAULT 1,
    `is_new` TINYINT(1) DEFAULT 1,
    `is_bestseller` TINYINT(1) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7. Table: product_season_mappings (ผูกสินค้าเข้ากับ Sub-Seasons)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_season_mappings` (
    `mapping_id` INT AUTO_INCREMENT PRIMARY KEY,
    `product_id` VARCHAR(50) NOT NULL,
    `sub_season_id` INT NOT NULL,
    `match_score` DECIMAL(3,2) DEFAULT 1.00,
    `ai_match_reason` TEXT NULL,
    UNIQUE KEY `unique_product_season` (`product_id`, `sub_season_id`),
    FOREIGN KEY (`product_id`) REFERENCES `products`(`product_id`) ON DELETE CASCADE,
    FOREIGN KEY (`sub_season_id`) REFERENCES `sub_seasons`(`sub_season_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- INITIAL SEED DATA
-- ============================================================

INSERT INTO `seasons` (`season_id`, `code`, `name_th`, `name_en`, `undertone`, `primary_hex`, `description`) VALUES
(1, 'spring', 'สปริง (ฤดูใบไม้ผลิ)', 'Spring', 'warm', '#FF6B4A', 'โทนสีสดใส สดชื่น อบอุ่น เหมาะกับผู้มี Undertone สีทองหรือพีช'),
(2, 'summer', 'ซัมเมอร์ (ฤดูร้อน)', 'Summer', 'cool', '#7C5AC2', 'โทนสีพาสเทล ละมุน เย็นสบาย ตาดูอ่อนโยน สว่างใส'),
(3, 'autumn', 'ออทัมน์ (ฤดูใบไม้ร่วง)', 'Autumn', 'warm', '#D97706', 'โทนสีเอิร์ธโทน อบอุ่น ลุ่มลึก คลาสสิก หรูหรา'),
(4, 'winter', 'วินเทอร์ (ฤดูหนาว)', 'Winter', 'cool', '#00B4D8', 'โทนสีคมชัด นีออน เข้มสด ตัดกันจัดจ้าน ชวนมอง')
ON DUPLICATE KEY UPDATE `code`=`code`;

INSERT INTO `sub_seasons` (`sub_season_id`, `season_id`, `code`, `name_th`, `name_en`, `contrast_level`, `primary_hex`, `description`) VALUES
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
ON DUPLICATE KEY UPDATE `code`=`code`;

INSERT INTO `categories` (`category_id`, `name_th`, `name_en`, `slug`) VALUES
(1, 'เสื้อผ้าแฟชั่น', 'Clothing', 'clothing'),
(2, 'รองเท้า', 'Footwear', 'footwear'),
(3, 'เครื่องประดับ & แอคเซสเซอรี', 'Accessories', 'accessories')
ON DUPLICATE KEY UPDATE `slug`=`slug`;

-- ------------------------------------------------------------
-- INITIAL USERS SEED DATA (Admin & Default Customer)
-- ------------------------------------------------------------
INSERT INTO `users` (`user_id`, `email`, `password_hash`, `full_name`, `role`, `profile_img`) VALUES
('admin', 'admin@coloristshop.com', '123456', 'System Administrator', 'admin', 'https://i.pinimg.com/736x/9d/16/4e/9d164e4e074d11ce4de0a508914537a8.jpg'),
('user-01', 'autumn@example.com', '123456', 'Autumn Gurll', 'customer', 'https://i.pinimg.com/736x/9d/16/4e/9d164e4e074d11ce4de0a508914537a8.jpg')
ON DUPLICATE KEY UPDATE `full_name`=`full_name`;

