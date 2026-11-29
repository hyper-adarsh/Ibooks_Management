-- ============================================================
-- IBooks Management System - Database Schema
-- Database: Acadamicpro
-- SQL Server Instance: ADARSH\SQLEXPRESS (adjust for your machine)
-- Run this script in SQL Server Management Studio (SSMS)
-- ============================================================

-- Step 1: Create and select the database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'Acadamicpro')
BEGIN
    CREATE DATABASE Acadamicpro;
    PRINT 'Database Acadamicpro created.';
END
ELSE
BEGIN
    PRINT 'Database Acadamicpro already exists.';
END
GO

USE Acadamicpro;
GO

-- ============================================================
-- Table: users
-- Stores all registered user accounts
-- ============================================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[users]') AND type = 'U')
BEGIN
    CREATE TABLE users (
        user_id  INT IDENTITY(1,1) PRIMARY KEY,
        name     VARCHAR(100)  NOT NULL,
        email    VARCHAR(150)  NOT NULL UNIQUE,
        password VARCHAR(255)  NOT NULL,       -- BCrypt hashed
        phone    VARCHAR(20)   NULL,
        address  VARCHAR(MAX)  NULL,
        role     VARCHAR(20)   NOT NULL DEFAULT 'User'  -- 'User' or 'Admin'
    );
    PRINT 'Table users created.';
END
ELSE
    PRINT 'Table users already exists.';
GO

-- ============================================================
-- Table: books
-- Stores all book records
-- ============================================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[books]') AND type = 'U')
BEGIN
    CREATE TABLE books (
        book_id        INT IDENTITY(1,1) PRIMARY KEY,
        title          VARCHAR(200)     NOT NULL,
        author         VARCHAR(150)     NULL,
        description    VARCHAR(MAX)     NULL,
        price          DECIMAL(10,2)    NULL,
        image          VARBINARY(MAX)   NULL,   -- Stored as binary, returned as Base64
        stock_quantity INT              NOT NULL DEFAULT 50
    );
    PRINT 'Table books created.';
END
ELSE
    PRINT 'Table books already exists.';
GO

-- ============================================================
-- Table: favorites
-- Stores user wishlist / favorite books
-- ============================================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[favorites]') AND type = 'U')
BEGIN
    CREATE TABLE favorites (
        favorite_id INT IDENTITY(1,1) PRIMARY KEY,
        email       VARCHAR(150)  NOT NULL,
        book_title  VARCHAR(200)  NOT NULL,
        description VARCHAR(MAX)  NULL,
        price       DECIMAL(10,2) NULL,
        image       VARCHAR(MAX)  NULL,         -- Image URL or Base64 string
        added_on    DATETIME      DEFAULT GETDATE()
    );
    PRINT 'Table favorites created.';
END
ELSE
    PRINT 'Table favorites already exists.';
GO

-- ============================================================
-- Table: orders
-- Stores customer book orders
-- ============================================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[orders]') AND type = 'U')
BEGIN
    CREATE TABLE orders (
        order_id   INT IDENTITY(1,1) PRIMARY KEY,
        email      VARCHAR(150)  NOT NULL,
        book_title VARCHAR(200)  NOT NULL,
        price      DECIMAL(10,2) NULL,
        status     VARCHAR(50)   NULL DEFAULT 'Order Confirmed',
        order_date DATETIME      DEFAULT GETDATE(),
        book_id    INT           NULL,          -- References books.book_id
        quantity   INT           NOT NULL DEFAULT 1
    );
    PRINT 'Table orders created.';
END
ELSE
    PRINT 'Table orders already exists.';
GO

-- ============================================================
-- Table: rigester (Legacy - early registration table)
-- Kept for backward compatibility
-- ============================================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[rigester]') AND type = 'U')
BEGIN
    CREATE TABLE rigester (
        id       INT IDENTITY(1,1) PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        Email    VARCHAR(150) NOT NULL,
        Password VARCHAR(255) NOT NULL
    );
    PRINT 'Table rigester created (legacy).';
END
ELSE
    PRINT 'Table rigester already exists (legacy).';
GO

-- ============================================================
-- Create a default Admin account
-- Password below is BCrypt-hashed 'Admin@123'
-- Change it immediately after first login!
-- ============================================================
IF NOT EXISTS (SELECT 1 FROM users WHERE role = 'Admin')
BEGIN
    INSERT INTO users (name, email, password, phone, address, role)
    VALUES (
        'Admin',
        'admin@ibooks.com',
        '$2a$11$examplehashchangethisimmediately',  -- Replace with actual BCrypt hash
        '0000000000',
        'Admin Office',
        'Admin'
    );
    PRINT 'Default admin placeholder inserted. Update the password hash!';
END
GO

PRINT '✅ Schema setup complete for database: Acadamicpro';
GO
