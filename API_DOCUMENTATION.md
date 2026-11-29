# 📡 IBooks Management System — API Documentation

> **Base URL:** `https://localhost:PORT/api` (replace PORT with your backend port)
>
> **Note:** This API uses Windows Authentication for the database. No JWT token is required for the current implementation — authentication is handled via email-based session storage on the frontend.

---

## 📋 Table of Contents

1. [Authentication APIs](#1-authentication-apis)
2. [Books APIs](#2-books-apis)
3. [Favorites APIs](#3-favorites-apis)
4. [Orders APIs](#4-orders-apis)
5. [User / Profile APIs](#5-user--profile-apis)

---

## 1. Authentication APIs

**Controller:** `AuthController`
**Base Route:** `/api/Auth`

---

### POST `/api/Auth/register`

**Purpose:** Register a new user account.

**Request Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "phone": "9876543210",
  "address": "123 Main Street, City"
}
```

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | `{ "message": "User registered successfully" }` | Registration successful |
| 400 Bad Request | `{ "message": "Invalid data" }` | Missing email or password |
| 400 Bad Request | `{ "message": "Email already registered" }` | Duplicate email |

**Notes:**
- Password is hashed using **BCrypt** before storage.
- Role is automatically set to `"User"` on registration.

---

### POST `/api/Auth/login`

**Purpose:** Authenticate an existing user and retrieve user details + role.

**Request Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | See below | Login successful |
| 400 Bad Request | `{ "message": "Email and password are required" }` | Missing fields |
| 401 Unauthorized | `{ "message": "User not registered. Please sign up." }` | Email not found |
| 401 Unauthorized | `{ "message": "Invalid email or password" }` | Wrong password |

**Success Response (200):**
```json
{
  "message": "login successful",
  "user": {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User",
    "phone": "9876543210",
    "address": "123 Main Street"
  },
  "role": "User"
}
```

**Notes:**
- Role can be `"User"` or `"Admin"`.
- Admin accounts must be inserted directly in the database.

---

## 2. Books APIs

**Controller:** `BooksController`
**Base Route:** `/api/Books`

---

### GET `/api/Books`

**Purpose:** Retrieve all books in the system.

**Authentication:** None required.

**Response (200 OK):**
```json
[
  {
    "book_id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "description": "A classic American novel...",
    "price": 299.99,
    "image": "<base64-encoded-image-string>",
    "stock_quantity": 50
  }
]
```

**Notes:**
- `image` is returned as a **Base64-encoded string** (originally stored as `VARBINARY` in the database).
- Use `data:image/jpeg;base64,<image>` to render in `<img>` tags.

---

### POST `/api/Books`

**Purpose:** Add a new book. *(Admin use)*

**Request:** `multipart/form-data`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `title` | string | ✅ | Book title |
| `author` | string | ✅ | Author name |
| `description` | string | ✅ | Book description |
| `price` | decimal | ✅ | Book price |
| `image` | file (IFormFile) | ❌ | Book cover image |
| `stock_quantity` | int | ❌ | Stock count (default: 50) |

**Response (200 OK):**
```json
{ "message": "Book added successfully" }
```

---

### PUT `/api/Books/{id}`

**Purpose:** Update an existing book's details. *(Admin use)*

**URL Parameter:** `id` — Book ID (integer)

**Request:** `multipart/form-data` or query params

| Parameter | Type | Required | Description |
|---|---|---|---|
| `title` | string | ✅ | Updated title |
| `author` | string | ✅ | Updated author |
| `description` | string | ✅ | Updated description |
| `price` | decimal | ✅ | Updated price |
| `stock_quantity` | int | ❌ | Updated stock (default: 50) |

**Response (200 OK):**
```json
{ "message": "Book updated successfully" }
```

---

### DELETE `/api/Books/{id}`

**Purpose:** Delete a book by ID. *(Admin use)*

**URL Parameter:** `id` — Book ID (integer)

**Response (200 OK):**
```json
{ "message": "Book deleted successfully" }
```

---

## 3. Favorites APIs

**Controller:** `FavoritesController`
**Base Route:** `/api/Favorites`

---

### GET `/api/Favorites/user/{email}`

**Purpose:** Get all favorite books for a specific user.

**URL Parameter:** `email` — User's email address

**Response (200 OK):**
```json
[
  {
    "favoriteId": 1,
    "email": "john@example.com",
    "bookTitle": "The Great Gatsby",
    "description": "A classic American novel...",
    "price": 299.99,
    "image": "https://example.com/image.jpg"
  }
]
```

---

### POST `/api/Favorites`

**Purpose:** Add a book to a user's favorites.

**Request Body (JSON):**
```json
{
  "email": "john@example.com",
  "bookTitle": "The Great Gatsby",
  "description": "A classic American novel...",
  "price": 299.99,
  "image": "https://example.com/image.jpg"
}
```

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | `{ "message": "Added to favorites" }` | Successfully added |
| 200 OK | `{ "message": "Already in favorites" }` | Duplicate prevention |

---

### DELETE `/api/Favorites/{id}`

**Purpose:** Remove a favorite by its ID.

**URL Parameter:** `id` — Favorite record ID (integer)

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | `{ "message": "Removed from favorites" }` | Removed successfully |
| 404 Not Found | `{ "message": "Favorite not found" }` | ID not found |

---

### DELETE `/api/Favorites/user/{email}/book/{title}`

**Purpose:** Remove a specific book from a user's favorites by email + title (used by toggle).

**URL Parameters:**
- `email` — User's email
- `title` — Book title

**Response (200 OK):**
```json
{ "message": "Removed from favorites" }
```

---

## 4. Orders APIs

**Controller:** `OrdersController`
**Base Route:** `/api/Orders`

---

### POST `/api/Orders`

**Purpose:** Place a new order for a book.

**Request Body (JSON):**
```json
{
  "email": "john@example.com",
  "bookTitle": "The Great Gatsby",
  "price": 299.99,
  "bookId": 1,
  "quantity": 1
}
```

**Notes:**
- If `bookId` is provided and valid, **stock is decremented** atomically.
- Initial order status is set to `"Order Confirmed"`.

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | `{ "message": "Order placed successfully" }` | Order placed |
| 400 Bad Request | `{ "message": "Invalid order data" }` | Missing email or bookTitle |
| 500 Internal Server Error | `{ "message": "Order failed: <error>" }` | Server error |

---

### GET `/api/Orders`

**Purpose:** Get all orders across all users. *(Admin use)*

**Response (200 OK):**
```json
[
  {
    "orderId": 1,
    "email": "john@example.com",
    "bookTitle": "The Great Gatsby",
    "price": 299.99,
    "status": "Order Confirmed",
    "orderDate": "2026-11-29T12:00:00"
  }
]
```

---

### GET `/api/Orders/user/{email}`

**Purpose:** Get all orders for a specific user.

**URL Parameter:** `email` — User's email address

**Response (200 OK):**
```json
[
  {
    "orderId": 1,
    "email": "john@example.com",
    "bookTitle": "The Great Gatsby",
    "price": 299.99,
    "status": "Order Confirmed",
    "orderDate": "2026-11-29T12:00:00"
  }
]
```

---

### PUT `/api/Orders/{id}/status`

**Purpose:** Update the status of an order. *(Admin use)*

**URL Parameter:** `id` — Order ID (integer)

**Request Body (JSON):**
```json
{
  "status": "Shipped"
}
```

**Responses:**
| Status | Body | Description |
|---|---|---|
| 200 OK | `{ "message": "Order status updated successfully" }` | Updated |
| 404 Not Found | `{ "message": "Order not found" }` | Invalid order ID |

---

## 5. User / Profile APIs

> **Note:** Profile updates (name, phone, address) are handled through the **Auth** flow. Currently, the application stores user session data in `localStorage` on the frontend after login. Direct profile update endpoints may be extended in future versions.

---

## 🔧 Swagger UI

When running in **Development** mode, Swagger UI is available at:

```
https://localhost:PORT/swagger
```

This provides an interactive interface to test all endpoints directly.

---

## 📝 Notes

- **CORS:** The backend allows all origins (`*`) for local development. Restrict this in production.
- **Image Storage:** Book images are stored as `VARBINARY(MAX)` in the database and returned as Base64 strings.
- **Stock Management:** Stock is decremented atomically when an order is placed.
- **Authentication:** Currently session-based using `localStorage`. No JWT is enforced at the endpoint level (JWT config exists in `appsettings.json` for future use).
