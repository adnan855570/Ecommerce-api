# E-Commerce REST API

A production-style, modular RESTful API built with **Node.js**, **Express.js**, **PostgreSQL**, and **Prisma ORM**. Features JWT authentication, role-based access control, full shopping flow from cart to payment, and automated Postman tests.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Setup](#database-setup)
  - [Running the Server](#running-the-server)
- [API Reference](#api-reference)
  - [Auth](#auth)
  - [Users](#users)
  - [Categories](#categories)
  - [Products](#products)
  - [Cart](#cart)
  - [Orders](#orders)
  - [Payments](#payments)
  - [Reviews](#reviews)
- [Response Format](#response-format)
- [Error Handling](#error-handling)
- [Role Permissions](#role-permissions)
- [Automated Testing with Postman](#automated-testing-with-postman)
- [Scripts](#scripts)

---

## Features

- JWT-based authentication with role-based access control (`customer` / `admin`)
- Secure password hashing with **bcrypt**
- Full shopping lifecycle: browse → cart → order → payment → review
- Product search, filtering by category and price range, and pagination
- Stock management — stock decreases automatically when an order is placed
- Cart auto-clears after a successful order
- Payment records auto-update order status to `processing`
- Customers can only review products from **delivered** orders
- Global error handling with consistent JSON responses
- Input validation on all write endpoints using **express-validator**
- Security headers via **Helmet**, CORS support, HTTP logging via **Morgan**
- Automated Postman collection with chained variables and assertion scripts

---

## Tech Stack


| Layer            | Technology              |
| ---------------- | ----------------------- |
| Runtime          | Node.js (ESM)           |
| Framework        | Express.js v5           |
| Database         | PostgreSQL              |
| ORM              | Prisma v7               |
| Auth             | JSON Web Tokens (JWT)   |
| Password Hashing | bcryptjs                |
| Validation       | express-validator       |
| DB Driver        | pg + @prisma/adapter-pg |
| Security         | Helmet, CORS            |
| Logging          | Morgan                  |
| Dev Server       | Nodemon                 |


---

## Project Structure

```
ecommerce/
├── prisma/
│   └── schema.prisma          # Database schema and models
├── postman/
│   └── ecommerce-api.collection.json  # Automated Postman tests
├── src/
│   ├── middleware/
│   │   ├── auth.middleware.js  # JWT verification + role guard
│   │   ├── error.middleware.js # Global error handler
│   │   └── validate.middleware.js # express-validator error formatter
│   ├── utils/
│   │   ├── ApiError.js         # Custom error class
│   │   ├── ApiResponse.js      # Uniform success response class
│   │   ├── asyncHandler.js     # Async error wrapper
│   │   └── prisma.js           # Prisma client singleton
│   └── modules/
│       ├── auth/               # Register, login
│       ├── users/              # Profile management, admin user CRUD
│       ├── categories/         # Category CRUD
│       ├── products/           # Product CRUD + search/pagination
│       ├── cart/               # Cart management
│       ├── orders/             # Order lifecycle
│       ├── payments/           # Payment recording
│       └── reviews/            # Product reviews
├── app.js                      # Express app setup and route mounting
├── server.js                   # Entry point — DB connect + server start
├── prisma.config.ts            # Prisma v7 CLI configuration
├── .env                        # Environment variables (not committed)
└── package.json
```

Each module follows a consistent four-file pattern:

```
src/modules/<name>/
├── <name>.routes.js      # Route definitions
├── <name>.controller.js  # Request/response handling
├── <name>.service.js     # Business logic and DB queries
└── <name>.validation.js  # Input validation rules
```

---

## Database Schema

```
User ──< Order ──< OrderItem >── Product
User ──  Cart  ──< CartItem  >── Product
User ──< Review              >── Product
Order ── Payment
Product >── Category
```

**Models:** `User`, `Category`, `Product`, `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`, `Review`

**Enums:**

- `Role`: `customer`, `admin`
- `OrderStatus`: `pending`, `processing`, `shipped`, `delivered`, `cancelled`
- `PaymentStatus`: `pending`, `completed`, `failed`, `refunded`

---

## Getting Started

### Prerequisites

- **Node.js** v20.19.0 or higher
- **PostgreSQL** v14 or higher (running locally or on a cloud provider)
- **npm** v9 or higher

---

### Installation

```bash
# Clone the repository
git clone https://github.com/adnan855570/ecommerce-api.git
cd ecommerce-api

# Install dependencies
npm install
```

---

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://your_user:your_password@localhost:5432/ecommerce_db?schema=public"

JWT_SECRET="your_super_secret_jwt_key_change_in_production"
JWT_EXPIRES_IN="7d"

PORT=5000
NODE_ENV=development
```


| Variable         | Description                                                                |
| ---------------- | -------------------------------------------------------------------------- |
| `DATABASE_URL`   | Full PostgreSQL connection string                                          |
| `JWT_SECRET`     | Secret key for signing JWT tokens — use a long random string in production |
| `JWT_EXPIRES_IN` | Token expiry duration (e.g. `7d`, `24h`, `1h`)                             |
| `PORT`           | Port the server listens on (default: `5000`)                               |
| `NODE_ENV`       | `development` or `production`                                              |


> **Never commit your `.env` file.** It is already listed in `.gitignore`.

---

### Database Setup

**1. Create the database** in PostgreSQL:

```sql
CREATE DATABASE ecommerce_db;
```

**2. Run migrations** to create all tables:

```bash
npx prisma migrate dev --name init
```

**3. (Optional) Open Prisma Studio** to browse your data visually:

```bash
npm run prisma:studio
```

---

### Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:5000`

Health check: `GET http://localhost:5000/health`

---

## API Reference

All endpoints are prefixed with `/api`. Authenticated endpoints require:

```
Authorization: Bearer <your_jwt_token>
```

---

### Auth


| Method | Endpoint             | Access | Description                   |
| ------ | -------------------- | ------ | ----------------------------- |
| `POST` | `/api/auth/register` | Public | Create a new customer account |
| `POST` | `/api/auth/login`    | Public | Login and receive a JWT token |


#### POST `/api/auth/register`

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response `201`:**

```json
{
  "success": true,
  "message": "Account created successfully.",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### POST `/api/auth/login`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response `200`:**

```json
{
  "success": true,
  "message": "Logged in successfully.",
  "data": {
    "user": { "id": 1, "name": "John Doe", "role": "customer" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

> **Note:** New accounts always get the `customer` role. To promote a user to `admin`, update the `role` column directly in the database via Prisma Studio (`npx prisma studio`) or SQL.

---

### Users


| Method   | Endpoint             | Access   | Description        |
| -------- | -------------------- | -------- | ------------------ |
| `GET`    | `/api/users/profile` | Customer | Get own profile    |
| `PUT`    | `/api/users/profile` | Customer | Update own profile |
| `GET`    | `/api/users`         | Admin    | List all users     |
| `GET`    | `/api/users/:id`     | Admin    | Get a user by ID   |
| `DELETE` | `/api/users/:id`     | Admin    | Delete a user      |


#### PUT `/api/users/profile` — Request Body (all fields optional):

```json
{
  "name": "New Name",
  "email": "newemail@example.com",
  "password": "newpassword123"
}
```

---

### Categories


| Method   | Endpoint              | Access | Description         |
| -------- | --------------------- | ------ | ------------------- |
| `GET`    | `/api/categories`     | Public | List all categories |
| `GET`    | `/api/categories/:id` | Public | Get category by ID  |
| `POST`   | `/api/categories`     | Admin  | Create a category   |
| `PUT`    | `/api/categories/:id` | Admin  | Update a category   |
| `DELETE` | `/api/categories/:id` | Admin  | Delete a category   |


#### POST `/api/categories` — Request Body:

```json
{
  "name": "Electronics",
  "description": "Electronic devices and accessories"
}
```

---

### Products


| Method   | Endpoint            | Access | Description                                |
| -------- | ------------------- | ------ | ------------------------------------------ |
| `GET`    | `/api/products`     | Public | List products (search + filter + paginate) |
| `GET`    | `/api/products/:id` | Public | Get product with reviews                   |
| `POST`   | `/api/products`     | Admin  | Create a product                           |
| `PUT`    | `/api/products/:id` | Admin  | Update a product                           |
| `DELETE` | `/api/products/:id` | Admin  | Delete a product                           |


#### Query Parameters for `GET /api/products`:


| Parameter    | Type   | Description                    | Example          |
| ------------ | ------ | ------------------------------ | ---------------- |
| `search`     | string | Search by name or description  | `?search=iPhone` |
| `categoryId` | number | Filter by category             | `?categoryId=1`  |
| `minPrice`   | number | Minimum price filter           | `?minPrice=100`  |
| `maxPrice`   | number | Maximum price filter           | `?maxPrice=1000` |
| `page`       | number | Page number (default: 1)       | `?page=2`        |
| `limit`      | number | Results per page (default: 10) | `?limit=5`       |


**Example:** `GET /api/products?search=phone&categoryId=1&minPrice=200&maxPrice=800&page=1&limit=10`

#### POST `/api/products` — Request Body:

```json
{
  "name": "iPhone 15",
  "description": "Latest Apple smartphone",
  "price": 999.99,
  "stock": 50,
  "categoryId": 1,
  "imageUrl": "https://example.com/iphone15.jpg"
}
```

#### GET `/api/products/:id` — Response includes category and reviews:

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 15",
    "price": "999.99",
    "stock": 50,
    "category": { "id": 1, "name": "Electronics" },
    "reviews": [
      {
        "id": 1,
        "rating": 5,
        "comment": "Great phone!",
        "user": { "name": "John" }
      }
    ]
  }
}
```

---

### Cart

> All cart endpoints require a **customer** token. Admin accounts cannot use the cart.


| Method   | Endpoint                  | Access   | Description           |
| -------- | ------------------------- | -------- | --------------------- |
| `GET`    | `/api/cart`               | Customer | View cart with total  |
| `POST`   | `/api/cart/items`         | Customer | Add item to cart      |
| `PUT`    | `/api/cart/items/:itemId` | Customer | Update item quantity  |
| `DELETE` | `/api/cart/items/:itemId` | Customer | Remove item from cart |


#### POST `/api/cart/items` — Request Body:

```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response `200`:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "items": [
      {
        "id": 1,
        "quantity": 2,
        "product": { "id": 1, "name": "iPhone 15", "price": "999.99" }
      }
    ],
    "total": "1999.98"
  }
}
```

> Adding the same product again **increases the quantity** rather than creating a duplicate entry. Stock is validated on every add/update.

---

### Orders


| Method  | Endpoint                 | Access           | Description           |
| ------- | ------------------------ | ---------------- | --------------------- |
| `POST`  | `/api/orders`            | Customer         | Place order from cart |
| `GET`   | `/api/orders/my`         | Customer         | Get own order history |
| `GET`   | `/api/orders/:id`        | Customer / Admin | Get order by ID       |
| `GET`   | `/api/orders`            | Admin            | Get all orders        |
| `PATCH` | `/api/orders/:id/status` | Admin            | Update order status   |


#### POST `/api/orders`

No request body needed. The order is built from the current cart contents.

- Stock is decremented for each product inside a **database transaction**
- Cart is **automatically cleared** after the order is created

**Response `201`:**

```json
{
  "success": true,
  "message": "Order placed successfully.",
  "data": {
    "id": 1,
    "totalAmount": "1999.98",
    "status": "pending",
    "items": [{ "productId": 1, "quantity": 2, "price": "999.99" }]
  }
}
```

#### PATCH `/api/orders/:id/status` — Request Body:

```json
{
  "status": "shipped"
}
```

**Valid status values:** `pending` → `processing` → `shipped` → `delivered` → `cancelled`

---

### Payments


| Method | Endpoint                       | Access           | Description                   |
| ------ | ------------------------------ | ---------------- | ----------------------------- |
| `POST` | `/api/payments`                | Customer         | Record a payment for an order |
| `GET`  | `/api/payments/order/:orderId` | Customer / Admin | Get payment for an order      |
| `GET`  | `/api/payments`                | Admin            | Get all payments              |


#### POST `/api/payments` — Request Body:

```json
{
  "orderId": 1,
  "method": "credit_card",
  "transactionId": "TXN-ABC-12345"
}
```

**Valid payment methods:** `credit_card`, `debit_card`, `paypal`, `bank_transfer`, `cash_on_delivery`

> After payment is recorded, the order status is **automatically updated to `processing`** inside a database transaction.

**Response `201`:**

```json
{
  "success": true,
  "message": "Payment recorded successfully.",
  "data": {
    "id": 1,
    "orderId": 1,
    "amount": "1999.98",
    "method": "credit_card",
    "status": "completed",
    "transactionId": "TXN-ABC-12345"
  }
}
```

---

### Reviews


| Method   | Endpoint                          | Access           | Description                   |
| -------- | --------------------------------- | ---------------- | ----------------------------- |
| `GET`    | `/api/reviews/product/:productId` | Public           | Get all reviews for a product |
| `POST`   | `/api/reviews`                    | Customer         | Submit a review               |
| `PUT`    | `/api/reviews/:id`                | Customer         | Update own review             |
| `DELETE` | `/api/reviews/:id`                | Customer / Admin | Delete a review               |


#### POST `/api/reviews` — Request Body:

```json
{
  "productId": 1,
  "rating": 5,
  "comment": "Excellent product, highly recommended!"
}
```

**Rules:**

- Customer must have a **delivered** order that contains the product
- Each customer can only leave **one review per product**
- `rating` must be between **1 and 5**

---

## Response Format

All responses follow a consistent structure.

**Success:**

```json
{
  "success": true,
  "message": "Human readable message.",
  "data": {}
}
```

**Error:**

```json
{
  "success": false,
  "message": "Error description.",
  "errors": []
}
```

**Validation Error (422):**

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    { "field": "email", "message": "Please provide a valid email." },
    {
      "field": "password",
      "message": "Password must be at least 6 characters."
    }
  ]
}
```

---

## Error Handling


| HTTP Status | Meaning                                                   |
| ----------- | --------------------------------------------------------- |
| `200`       | OK — request succeeded                                    |
| `201`       | Created — resource created                                |
| `400`       | Bad Request — business logic error (e.g. empty cart)      |
| `401`       | Unauthorized — missing or invalid token                   |
| `403`       | Forbidden — valid token but insufficient role             |
| `404`       | Not Found — resource does not exist                       |
| `409`       | Conflict — duplicate resource (e.g. email already exists) |
| `422`       | Unprocessable Entity — input validation failed            |
| `500`       | Internal Server Error — unexpected server error           |


---

## Role Permissions


| Action                              | Customer | Admin |
| ----------------------------------- | -------- | ----- |
| Register / Login                    | ✅        | ✅     |
| View own profile                    | ✅        | ✅     |
| Update own profile                  | ✅        | ✅     |
| List / manage all users             | ❌        | ✅     |
| Browse products & categories        | ✅        | ✅     |
| Create / update / delete products   | ❌        | ✅     |
| Create / update / delete categories | ❌        | ✅     |
| Manage cart                         | ✅        | ❌     |
| Place orders                        | ✅        | ❌     |
| View own orders                     | ✅        | ✅     |
| View all orders                     | ❌        | ✅     |
| Update order status                 | ❌        | ✅     |
| Record payments                     | ✅        | ❌     |
| View all payments                   | ❌        | ✅     |
| Submit / update reviews             | ✅        | ❌     |
| Delete any review                   | ❌        | ✅     |


---

## Automated Testing with Postman

A complete Postman collection is included at `postman/ecommerce-api.collection.json`. It covers the full happy-path flow, auth guards, validation errors, and business rule checks.

### Import and Run in Postman

1. Open Postman → **Import** → select `postman/ecommerce-api.collection.json`
2. Promote one user to `admin` in the database:
  ```bash
   npx prisma studio
  ```
   Find the admin user → change `role` to `admin` → save. Then log in and copy the token into the collection's `admin_token` variable.
3. Click the **three dots (...)** next to the collection → **Run collection**
4. Set delay to `200ms` → **Run**

### Run from Terminal with Newman

```bash
# Install Newman globally
npm install -g newman

# Run the collection
newman run postman/ecommerce-api.collection.json --delay-request 200

# Generate an HTML report
npm install -g newman-reporter-htmlextra
newman run postman/ecommerce-api.collection.json \
  --reporters htmlextra \
  --reporter-htmlextra-export postman/report.html
```

---

## Scripts


| Command                   | Description                            |
| ------------------------- | -------------------------------------- |
| `npm run dev`             | Start development server with Nodemon  |
| `npm start`               | Start production server                |
| `npm run prisma:migrate`  | Run Prisma migrations                  |
| `npm run prisma:generate` | Regenerate Prisma client               |
| `npm run prisma:studio`   | Open Prisma Studio (visual DB browser) |


---

## License

This project is licensed under the **ISC License**.