-- ============================================================
-- ColoristShop E-Commerce Database Schema (Supabase / Postgres Cloud)
-- Personal Color E-Commerce & Style Portal (12 Sub-Seasons Enabled)
-- ============================================================

-- Enable pgcrypto for UUIDs
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Seasons Table
CREATE TABLE IF NOT EXISTS seasons (
    season_id SERIAL PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name_th VARCHAR(50) NOT NULL,
    name_en VARCHAR(50) NOT NULL,
    undertone VARCHAR(10) NOT NULL CHECK (undertone IN ('warm', 'cool', 'neutral')),
    primary_hex VARCHAR(7) NOT NULL CHECK (primary_hex ~* '^#([A-Fa-f0-9]{6})$'),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Sub-Seasons Table (12 Personal Color Sub-Seasons)
CREATE TABLE IF NOT EXISTS sub_seasons (
    sub_season_id SERIAL PRIMARY KEY,
    season_id INT NOT NULL REFERENCES seasons(season_id) ON DELETE CASCADE,
    code VARCHAR(30) NOT NULL UNIQUE,
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    contrast_level VARCHAR(30) DEFAULT 'medium',
    primary_hex VARCHAR(7) NOT NULL CHECK (primary_hex ~* '^#([A-Fa-f0-9]{6})$'),
    description TEXT,
    style_tips TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Categories Table
CREATE TABLE IF NOT EXISTS categories (
    category_id SERIAL PRIMARY KEY,
    name_th VARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Users Table (Supabase Auth Compatible)
CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(150) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin', 'stylist')),
    matched_sub_season_id INT REFERENCES sub_seasons(sub_season_id) ON DELETE SET NULL,
    profile_image_url TEXT DEFAULT './assets/default-avatar.png',
    phone_number VARCHAR(20),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Products Table
CREATE TABLE IF NOT EXISTS products (
    product_id VARCHAR(50) PRIMARY KEY,
    category_id INT NOT NULL REFERENCES categories(category_id),
    sku_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    gender VARCHAR(10) DEFAULT 'unisex' CHECK (gender IN ('men', 'women', 'unisex')),
    base_price NUMERIC(12, 2) NOT NULL CHECK (base_price >= 0),
    main_image_url TEXT NOT NULL,
    description TEXT,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Product Season Mappings Table
CREATE TABLE IF NOT EXISTS product_season_mappings (
    mapping_id SERIAL PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL REFERENCES products(product_id) ON DELETE CASCADE,
    sub_season_id INT NOT NULL REFERENCES sub_seasons(sub_season_id) ON DELETE CASCADE,
    match_score NUMERIC(3,2) DEFAULT 1.00 CHECK (match_score BETWEEN 0 AND 1),
    ai_match_reason TEXT,
    UNIQUE(product_id, sub_season_id)
);

-- 7. Product Variants Table
CREATE TABLE IF NOT EXISTS product_variants (
    variant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id VARCHAR(50) NOT NULL REFERENCES products(product_id) ON DELETE CASCADE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(7) NOT NULL CHECK (color_hex ~* '^#([A-Fa-f0-9]{6})$'),
    stock_quantity INT DEFAULT 50 CHECK (stock_quantity >= 0)
);

-- 8. Indexes Optimization
CREATE INDEX IF NOT EXISTS idx_sub_season_product_mapping 
ON product_season_mappings(sub_season_id, match_score DESC);

CREATE INDEX IF NOT EXISTS idx_products_category_active 
ON products(category_id, is_active, base_price);

-- Enable RLS (Row Level Security) on Supabase
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE sub_seasons ENABLE ROW LEVEL SECURITY;
