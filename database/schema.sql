-- ==============================================================
-- MediFinder Database Schema (MySQL 8.0+)
-- Database: medifinder_db
-- ==============================================================

CREATE DATABASE IF NOT EXISTS medifinder_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE medifinder_db;

-- -------------------------------------------------------------
-- 1. USERS TABLE (Admin, Pharmacy, Customer)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    mobile VARCHAR(20),
    role ENUM('ADMIN', 'PHARMACY', 'CUSTOMER') NOT NULL DEFAULT 'CUSTOMER',
    status ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    address TEXT,
    profile_image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 2. PHARMACIES TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pharmacies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    pharmacy_code VARCHAR(50) UNIQUE,
    name VARCHAR(200) NOT NULL,
    owner_name VARCHAR(150),
    license_number VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    upi_id VARCHAR(100) NOT NULL DEFAULT 'medifinder@upi',
    opening_time VARCHAR(20) DEFAULT '08:00',
    closing_time VARCHAR(20) DEFAULT '22:00',
    status ENUM('ACTIVE', 'PENDING', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_pharmacy_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 3. MEDICINES TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS medicines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    company VARCHAR(150) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    expiry_date VARCHAR(50) NOT NULL,
    category VARCHAR(100) DEFAULT 'General',
    description TEXT,
    image_url VARCHAR(500),
    pharmacy_id BIGINT,
    pharmacy_name VARCHAR(200) NOT NULL,
    pharmacy_latitude DECIMAL(10, 8),
    pharmacy_longitude DECIMAL(11, 8),
    pharmacy_upi_id VARCHAR(100),
    opening_time VARCHAR(20) DEFAULT '08:00',
    closing_time VARCHAR(20) DEFAULT '22:00',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_medicine_name (name),
    INDEX idx_medicine_pharmacy (pharmacy_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 4. RESERVATIONS TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reservations (
    id VARCHAR(64) PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(150),
    customer_mobile VARCHAR(20) NOT NULL,
    customer_address TEXT,
    customer_latitude DECIMAL(10, 8),
    customer_longitude DECIMAL(11, 8),
    medicine_id BIGINT,
    medicine_name VARCHAR(200) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    pharmacy_id BIGINT,
    pharmacy_name VARCHAR(200) NOT NULL,
    pharmacy_latitude DECIMAL(10, 8),
    pharmacy_longitude DECIMAL(11, 8),
    pharmacy_upi_id VARCHAR(100),
    payment_method VARCHAR(50) NOT NULL DEFAULT 'COD',
    payment_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    transaction_id VARCHAR(100),
    status VARCHAR(50) NOT NULL DEFAULT 'CONFIRMED',
    reservation_date VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_res_customer (customer_email),
    INDEX idx_res_pharmacy (pharmacy_id),
    INDEX idx_res_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 5. ORDERS TABLE (Fulfillment Orders)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(64) PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(150),
    customer_mobile VARCHAR(20),
    customer_address TEXT,
    pharmacy_name VARCHAR(200),
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'Processing',
    payment_method VARCHAR(50) DEFAULT 'COD',
    items_json TEXT,
    order_date VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_order_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 6. PAYMENTS TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(64) PRIMARY KEY,
    reservation_id VARCHAR(64),
    order_id VARCHAR(64),
    customer_name VARCHAR(150) NOT NULL,
    pharmacy_name VARCHAR(200) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    method VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Success',
    transaction_ref VARCHAR(100),
    payment_date VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_payment_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 7. INVENTORY TRANSACTIONS TABLE (Sales & Purchases)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inventory_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    pharmacy_id BIGINT,
    medicine_id BIGINT,
    medicine_name VARCHAR(200) NOT NULL,
    transaction_type ENUM('SALE', 'PURCHASE') NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    customer_name VARCHAR(150),
    supplier_name VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_inv_pharmacy (pharmacy_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 8. COMPLAINTS TABLE (Support Tickets)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS complaints (
    id VARCHAR(64) PRIMARY KEY,
    user_type ENUM('Customer', 'Pharmacy', 'General') NOT NULL DEFAULT 'Customer',
    user_name VARCHAR(150) NOT NULL,
    user_email VARCHAR(150),
    subject VARCHAR(255) NOT NULL,
    message TEXT,
    priority ENUM('High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
    status ENUM('Open', 'In Progress', 'Resolved', 'Closed') NOT NULL DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_complaint_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 9. BROADCAST NOTIFICATIONS TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS broadcasts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    audience ENUM('ALL', 'CUSTOMERS', 'PHARMACIES') NOT NULL DEFAULT 'ALL',
    status ENUM('Active', 'Archived') NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 10. ACTIVITY LOGS TABLE (Audit & Security)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activity_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_email VARCHAR(150),
    action VARCHAR(100) NOT NULL,
    details TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 11. PLATFORM SETTINGS TABLE
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS platform_settings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
