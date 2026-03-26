-- SQL Script for Manual Database Setup
-- Run this script in your MySQL database if needed

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Note: Passwords below are BCrypt encoded
-- admin123 -> $2a$10$N9qo8uLOickgx2ZMRZoMy.MqrqE7v0YCN7jHh0jWdQNwVqLQEP0Hy
-- user123 -> $2a$10$EQqFtZjYPBr7lSqYqBqGGeWHCqM.VqYPRPLJQ8qLVjQ7j5J5hFjii

-- Insert Admin User (password: admin123)
INSERT INTO users (name, email, password, role, created_at)
SELECT 'Admin User', 'admin@gmail.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.MqrqE7v0YCN7jHh0jWdQNwVqLQEP0Hy', 'ADMIN', NOW()
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@gmail.com');

-- Insert Regular User (password: user123)
INSERT INTO users (name, email, password, role, created_at)
SELECT 'Regular User', 'user@gmail.com', '$2a$10$EQqFtZjYPBr7lSqYqBqGGeWHCqM.VqYPRPLJQ8qLVjQ7j5J5hFjii', 'USER', NOW()
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'user@gmail.com');
