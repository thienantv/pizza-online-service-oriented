-- ==========================================
-- TẠO CƠ SỞ DỮ LIỆU
-- ==========================================
CREATE DATABASE IF NOT EXISTS pizza_online
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE pizza_online;

-- ==========================================
-- 1. USERS
-- ==========================================
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  mat_khau VARCHAR(255) NOT NULL,
  ten VARCHAR(255) NOT NULL,
  vai_tro ENUM('admin','staff','customer') DEFAULT 'customer',
  so_dien_thoai VARCHAR(30),
  dia_chi TEXT,
  is_active TINYINT(1) DEFAULT 1,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  cap_nhat_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================
-- 2. CATEGORIES
-- ==========================================
CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(150) NOT NULL,
  mo_ta TEXT,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  cap_nhat_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================
-- 3. PIZZAS
-- ==========================================
CREATE TABLE pizzas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  danh_muc_id INT UNSIGNED NOT NULL,
  ten VARCHAR(255) NOT NULL,
  mo_ta TEXT,
  gia_co_ban DECIMAL(10,2) NOT NULL,
  trang_thai ENUM('available','hidden') DEFAULT 'available',
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  cap_nhat_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_pizzas_category
    FOREIGN KEY (danh_muc_id)
    REFERENCES categories(id)
    ON DELETE RESTRICT,
  INDEX idx_danh_muc (danh_muc_id),
  INDEX idx_gia (gia_co_ban)
) ENGINE=InnoDB;

-- ==========================================
-- 4. PIZZA_IMAGES
-- ==========================================
CREATE TABLE pizza_images (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pizza_images_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE CASCADE,
  INDEX idx_pizza_id (pizza_id)_images_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 5. PIZZA_SIZES
-- ==========================================
CREATE TABLE pizza_sizes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(50) NOT NULL,        -- S, M, L
  he_so_gia DECIMAL(4,2) NOT NULL
) ENGINE=InnoDB;

-- ==========================================
-- 6. CARTS (1 USER = 1 CART)
-- ==========================================
CREATE TABLE carts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_carts_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 7. CART_ITEMS
-- ==========================================
CREATE TABLE cart_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cart_id INT UNSIGNED NOT NULL,
  pizza_id INT UNSIGNED NOT NULL,
  size_id INT UNSIGNED NOT NULL,
  so_luong INT UNSIGNED DEFAULT 1,
  CONSTRAINT fk_cart_items_cart
    FOREIGN KEY (cart_id)
    REFERENCES carts(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_cart_items_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_cart_items_size
    FOREIGN KEY (size_id)
    REFERENCES pizza_sizes(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ==========================================
-- 8. ORDERS
-- ==========================================
CREATE TABLE orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  tong_tien DECIMAL(12,2) NOT NULL,
  trang_thai ENUM('pending','confirmed','delivering','completed','canceled')
             DEFAULT 'pending',
  phuong_thuc_thanh_toan VARCHAR(100),
  dia_chi_giao TEXT,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ==========================================
-- 9. ORDER_ITEMS
-- ==========================================
CREATE TABLE order_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  pizza_id INT UNSIGNED NOT NULL,
  size_id INT UNSIGNED NOT NULL,
  so_luong INT UNSIGNED NOT NULL,
  don_gia DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id)
    REFERENCES orders(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_order_items_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_order_items_size
    FOREIGN KEY (size_id)
    REFERENCES pizza_sizes(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;
REVIEWS
-- ==========================================
CREATE TABLE reviews (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  pizza_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  diem TINYINT UNSIGNED NOT NULL CHECK (diem BETWEEN 1 AND 5),
  tieu_de VARCHAR(255),
  noi_dung TEXT,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  cap_nhat_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reviews_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_reviews_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE,
  UNIQUE KEY uq_review_user_pizza (pizza_id, user_id),
  INDEX idx_pizza_id (pizza_id),
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- ==========================================
-- 11. WISHLISTS
-- ==========================================
CREATE TABLE wishlists (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  pizza_id INT UNSIGNED NOT NULL,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_wishlist_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_wishlist_pizza
    FOREIGN KEY (pizza_id)
    REFERENCES pizzas(id)
    ON DELETE CASCADE,
  UNIQUE KEY uq_wishlist_user_pizza (user_id, pizza_id),
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- ==========================================
-- 12. CHAT_MESSAGES
-- ==========================================
CREATE TABLE chat_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED DEFAULT NULL,
  noi_dung TEXT NOT NULL,
  ten_nguoi_gui VARCHAR(255),
  email_nguoi_gui VARCHAR(255),
  la_nguoi_dung TINYINT(1) DEFAULT 1,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_chat_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_email (email_nguoi_gui),
  INDEX idx_time (tao_luc)
) ENGINE=InnoDB;

-- ==========================================
-- 13. BANNERS
-- ==========================================
CREATE TABLE banners (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tieu_de VARCHAR(255),
  duong_dan VARCHAR(1000),
  link VARCHAR(500),
  vi_tri INT UNSIGNED DEFAULT 0,
  trang_thai ENUM('active','inactive') DEFAULT 'active',
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  cap_nhat_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (trang_thai),
  INDEX idx_position (vi_tri)
) ENGINE=InnoDB;

-- ==========================================
-- 14. CONTACTS
-- ==========================================
CREATE TABLE contacts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ten VARCHAR(255),
  email VARCHAR(255),
  dien_thoai VARCHAR(30),
  tieu_de VARCHAR(500),
  noi_dung TEXT,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_time (tao_luc)
  noi_dung TEXT,
  tao_luc TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;