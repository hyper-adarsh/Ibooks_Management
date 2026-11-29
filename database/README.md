# 🗄️ Database Setup — IBooks Management System

## Overview

- **Database Engine:** Microsoft SQL Server
- **Instance:** `ADARSH\SQLEXPRESS` (default local dev instance)
- **Database Name:** `Acadamicpro`
- **Authentication:** Windows Integrated Security

---

## Prerequisites

- SQL Server Express (or higher) installed
- SQL Server Management Studio (SSMS) — [Download here](https://learn.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms)

---

## Setup Steps

### Step 1 — Connect to SQL Server

Open SSMS and connect to:
- **Server Name:** `ADARSH\SQLEXPRESS` (or your machine name + `\SQLEXPRESS`)
- **Authentication:** Windows Authentication

### Step 2 — Create the Database

```sql
CREATE DATABASE Acadamicpro;
GO
USE Acadamicpro;
GO
```

### Step 3 — Run Schema Script

Run the full schema: [`schema.sql`](schema.sql)

### Step 4 — Run Migration Script (Stock Management)

Run: [`stock_migration.sql`](../stock_migration.sql)

This adds the `stock_quantity` column to the `books` table and `book_id` + `quantity` to the `orders` table.

---

## Database Schema

### Table: `users`

Stores registered user accounts.

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `user_id` | INT | NOT NULL | Primary Key, Identity |
| `name` | VARCHAR(100) | NOT NULL | Full name |
| `email` | VARCHAR(150) | NOT NULL | Unique |
| `password` | VARCHAR(255) | NOT NULL | BCrypt hashed |
| `phone` | VARCHAR(20) | YES | Phone number |
| `address` | VARCHAR(MAX) | YES | Address |
| `role` | VARCHAR(20) | NOT NULL | `'User'` or `'Admin'` |

**Suggested CREATE script:**
```sql
CREATE TABLE users (
    user_id  INT IDENTITY(1,1) PRIMARY KEY,
    name     VARCHAR(100)  NOT NULL,
    email    VARCHAR(150)  NOT NULL UNIQUE,
    password VARCHAR(255)  NOT NULL,
    phone    VARCHAR(20)   NULL,
    address  VARCHAR(MAX)  NULL,
    role     VARCHAR(20)   NOT NULL DEFAULT 'User'
);
```

---

### Table: `books`

Stores all book records.

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `book_id` | INT | NOT NULL | Primary Key, Identity |
| `title` | VARCHAR(200) | NOT NULL | Book title |
| `author` | VARCHAR(150) | YES | Author name |
| `description` | VARCHAR(MAX) | YES | Book description |
| `price` | DECIMAL(10,2) | YES | Price |
| `image` | VARBINARY(MAX) | YES | Cover image (binary) |
| `stock_quantity` | INT | NOT NULL | Default: 50 |

**Suggested CREATE script:**
```sql
CREATE TABLE books (
    book_id        INT IDENTITY(1,1) PRIMARY KEY,
    title          VARCHAR(200)     NOT NULL,
    author         VARCHAR(150)     NULL,
    description    VARCHAR(MAX)     NULL,
    price          DECIMAL(10,2)    NULL,
    image          VARBINARY(MAX)   NULL,
    stock_quantity INT              NOT NULL DEFAULT 50
);
```

---

### Table: `favorites`

Stores user's favorite/wishlist books.

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `favorite_id` | INT | NOT NULL | Primary Key, Identity |
| `email` | VARCHAR(150) | NOT NULL | User email |
| `book_title` | VARCHAR(200) | NOT NULL | Book title |
| `description` | VARCHAR(MAX) | YES | Book description |
| `price` | DECIMAL(10,2) | YES | Price at time of add |
| `image` | VARCHAR(MAX) | YES | Image URL or base64 |
| `added_on` | DATETIME | YES | Timestamp (default: GETDATE()) |

**Suggested CREATE script:**
```sql
CREATE TABLE favorites (
    favorite_id INT IDENTITY(1,1) PRIMARY KEY,
    email       VARCHAR(150)  NOT NULL,
    book_title  VARCHAR(200)  NOT NULL,
    description VARCHAR(MAX)  NULL,
    price       DECIMAL(10,2) NULL,
    image       VARCHAR(MAX)  NULL,
    added_on    DATETIME      DEFAULT GETDATE()
);
```

---

### Table: `orders`

Stores customer book orders.

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `order_id` | INT | NOT NULL | Primary Key, Identity |
| `email` | VARCHAR(150) | NOT NULL | User email |
| `book_title` | VARCHAR(200) | NOT NULL | Book title |
| `price` | DECIMAL(10,2) | YES | Price at order time |
| `status` | VARCHAR(50) | YES | e.g. `'Order Confirmed'`, `'Shipped'` |
| `order_date` | DATETIME | YES | Order timestamp |
| `book_id` | INT | YES | FK reference to books |
| `quantity` | INT | NOT NULL | Default: 1 |

**Suggested CREATE script:**
```sql
CREATE TABLE orders (
    order_id   INT IDENTITY(1,1) PRIMARY KEY,
    email      VARCHAR(150)  NOT NULL,
    book_title VARCHAR(200)  NOT NULL,
    price      DECIMAL(10,2) NULL,
    status     VARCHAR(50)   NULL DEFAULT 'Order Confirmed',
    order_date DATETIME      DEFAULT GETDATE(),
    book_id    INT           NULL,
    quantity   INT           NOT NULL DEFAULT 1
);
```

---

### Legacy Table: `rigester` *(legacy)*

An older registration table still referenced in `database/user.cs`. May be safely ignored if using the `users` table for all new registrations.

```sql
CREATE TABLE rigester (
    id       INT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    Email    VARCHAR(150) NOT NULL,
    Password VARCHAR(255) NOT NULL
);
```

---

## Connection String

**Windows Authentication (Integrated Security):**
```
Data Source=ADARSH\SQLEXPRESS;Initial Catalog=Acadamicpro;Integrated Security=True;TrustServerCertificate=True
```

**SQL Server Authentication:**
```
Data Source=YOUR_SERVER;Initial Catalog=Acadamicpro;User Id=YOUR_USER;Password=YOUR_PASSWORD;TrustServerCertificate=True
```

Update the connection string in:
- `backend/backend/backend/appsettings.json` → `ConnectionStrings.Connection`
- `backend/backend/backend/database/user.cs` → hardcoded `SqlConnection`
- `backend/backend/backend/Controllers/FavoritesController.cs` → `GetConnectionString()` method
- `backend/backend/backend/Controllers/OrdersController.cs` → `GetConnectionString()` method

---

## ⚠️ Important Notes

- Do **NOT** run DROP, DELETE, or TRUNCATE commands on a production database.
- Do **NOT** commit `.bak` database backup files — they may contain private user data.
- Always use parameterized queries (already implemented in this project) to prevent SQL injection.
- For production, consider migrating to **SQL Server Authentication** with a dedicated service account.
