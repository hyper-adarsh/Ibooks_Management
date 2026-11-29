-- ============================================================
-- Stock Management Migration Script
-- Database: Acadamicpro
-- Run this ONCE in SQL Server Management Studio
-- ============================================================

USE Acadamicpro;
GO

-- ── 1. Add stock_quantity to books table ─────────────────────
-- Default 50 for all existing books
IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'books' AND COLUMN_NAME = 'stock_quantity'
)
BEGIN
    ALTER TABLE books
    ADD stock_quantity INT NOT NULL DEFAULT 50;
    PRINT 'stock_quantity column added to books table with default value 50.';
END
ELSE
BEGIN
    PRINT 'stock_quantity column already exists in books table.';
END
GO

-- ── 2. Add book_id column to orders table ────────────────────
IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'orders' AND COLUMN_NAME = 'book_id'
)
BEGIN
    ALTER TABLE orders
    ADD book_id INT NULL;
    PRINT 'book_id column added to orders table.';
END
ELSE
BEGIN
    PRINT 'book_id column already exists in orders table.';
END
GO

-- ── 3. Add quantity column to orders table ───────────────────
IF NOT EXISTS (
    SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_NAME = 'orders' AND COLUMN_NAME = 'quantity'
)
BEGIN
    ALTER TABLE orders
    ADD quantity INT NOT NULL DEFAULT 1;
    PRINT 'quantity column added to orders table with default value 1.';
END
ELSE
BEGIN
    PRINT 'quantity column already exists in orders table.';
END
GO

-- ── 4. Verify the changes ────────────────────────────────────
SELECT COLUMN_NAME, DATA_TYPE, COLUMN_DEFAULT, IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME IN ('books', 'orders')
  AND COLUMN_NAME IN ('stock_quantity', 'book_id', 'quantity')
ORDER BY TABLE_NAME, COLUMN_NAME;
GO

PRINT '✅ Migration complete. All existing books have stock_quantity = 50.';
