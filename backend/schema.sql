-- Eşyan Kampüste - Database Schema for Supabase / PostgreSQL

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    surname VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    university_number VARCHAR(100) UNIQUE,
    phone VARCHAR(50),
    profile_img VARCHAR(255),
    reset_password_token VARCHAR(255),
    reset_password_expire TIMESTAMP,
    generate_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Product Ads Table
CREATE TABLE IF NOT EXISTS product_ads (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) DEFAULT 0.00,
    islost BOOLEAN DEFAULT false,
    isactive BOOLEAN DEFAULT true,
    img_url VARCHAR(255),
    slug VARCHAR(255),
    published_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Liked Products Table
CREATE TABLE IF NOT EXISTS liked_products (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES product_ads(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    slug VARCHAR(255)
);

-- 4. Apply Forms Table
CREATE TABLE IF NOT EXISTS apply_forms (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_ad_id INTEGER REFERENCES product_ads(id) ON DELETE CASCADE,
    price NUMERIC(10, 2),
    is_accepted BOOLEAN DEFAULT false,
    description TEXT,
    img_url VARCHAR(255),
    name VARCHAR(255),
    surname VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50)
);
