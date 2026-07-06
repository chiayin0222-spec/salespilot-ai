PRAGMA foreign_keys = ON;

-- =====================================================
-- SalesPilot AI Database Schema
-- Version: v0.7
-- Database: SQLite
-- =====================================================

-- 01. users 系統使用者
CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE,
    role TEXT NOT NULL DEFAULT 'sales',
    is_active INTEGER NOT NULL DEFAULT 1,
    is_deleted INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 02. customers 客戶主檔
CREATE TABLE IF NOT EXISTS customers (
    customer_id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    tax_id TEXT UNIQUE,
    address TEXT,
    industry_type TEXT,
    customer_products TEXT,
    capital_amount INTEGER,
    market_type TEXT,
    customer_level TEXT DEFAULT 'C',
    customer_status TEXT DEFAULT '潛在',
    owner_user_id INTEGER,
    notes TEXT,
    is_deleted INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_user_id) REFERENCES users(user_id)
);

-- 03. contacts 聯絡人
CREATE TABLE IF NOT EXISTS contacts (
    contact_id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    contact_name TEXT NOT NULL,
    job_title TEXT,
    department TEXT,
    phone TEXT,
    mobile TEXT,
    email TEXT,
    line_id TEXT,
    decision_role TEXT,
    importance_level TEXT DEFAULT '中',
    preferred_contact_method TEXT,
    notes TEXT,
    is_deleted INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- Index
CREATE INDEX IF NOT EXISTS idx_customers_company_name
ON customers(company_name);

CREATE INDEX IF NOT EXISTS idx_customers_tax_id
ON customers(tax_id);

CREATE INDEX IF NOT EXISTS idx_contacts_customer_id
ON contacts(customer_id);
