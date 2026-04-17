-- ============================================
-- MySQL Database Setup for Internship Project
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS internship_db;

-- Use Database
USE internship_db;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Verify Table Creation
SELECT 'Users table created successfully!' as status;

-- Show Table Structure
DESCRIBE users;
