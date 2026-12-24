# PILLPOINT — Full-Stack Medical Store & Healthcare E-Commerce Platform

**Tagline:** *“Your Health, Just a Click Away.”*

PILLPOINT is an original, full-stack, production-style online pharmacy and healthcare e-commerce web application built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + SQLite** on the backend.

> **Medical & Prototype Notice:** PILLPOINT is an e-commerce/demo healthcare platform, not a diagnostic tool. It does not diagnose diseases, recommend prescription medications by symptoms, or replace professional medical advice. Checkout payments are simulated for demonstration, and prescription-required (`Rx`) products strictly enforce pharmacist verification (`Verified` prescription) prior to checkout.

---

## Project Structure

```
pillpoint-fullstack/
├── package.json                 # Root scripts (install:all, dev, build, start, seed)
├── .env.example                 # Environment variable template
├── README.md
├── client/                      # React + Vite + Tailwind CSS frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js           # Dev proxy (/api -> http://localhost:5000)
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── context/             # AuthContext, CartContext, ToastContext
│       ├── services/            # api.js (fetch client with JWT auth)
│       ├── layouts/             # MainLayout
│       ├── components/          # Navbar, Footer, Logo, ProductCard, HeroIllustration, Breadcrumbs, Skeleton
│       └── pages/               # Home, Products, ProductDetails, Offers, Cart, Wishlist, Checkout,
│                                # OrderConfirmation, OrderTracking, Account, Login, Register,
│                                # Prescriptions, LabTests, Articles, StoreLocator, Contact, About/Legal, AdminDashboard
└── server/                      # Node.js + Express + SQLite backend
    ├── package.json
    ├── .env.example
    ├── index.js                 # Express server, API routes, static SPA serving in production
    ├── database/
    │   ├── db.js                # SQLite connection (node:sqlite DatabaseSync) & schema init
    │   ├── schema.sql           # 16 relational tables
    │   └── seed.js              # Seeds 36 demo products, 14 categories, 8 lab tests, 9 articles, 8 stores, demo users
    ├── middleware/
    │   ├── auth.js              # JWT authentication & admin role guard
    │   └── upload.js            # Multer file validation (PNG/JPG/WEBP/PDF, max 5 MB)
    ├── controllers/             # Auth, Products, Cart, Wishlist, Orders, Prescriptions, Labs, Account, Public, Admin, Assets
    └── routes/                  # Modular Express routers
```

---

## Prerequisites

- **Node.js >= 22.5.0** (uses Node's built-in `node:sqlite` driver — zero native C++ build tools required)
- **npm**

---

## Installation & Local Setup

1. Install all dependencies (root, server, and client):
   ```bash
   npm run install:all
   ```
2. (Optional) Create `.env` from `.env.example` and customize `JWT_SECRET` for production:
   ```bash
   cp .env.example .env
   ```
3. (Optional) Explicitly seed/reset the SQLite database (also runs automatically on first server start):
   ```bash
   npm run seed
   ```
4. Start both backend API (`:5000`) and frontend Vite dev server (`:5173`):
   ```bash
   npm run dev
   ```

---

## Production Build & Single-Service Deployment

When deploying to Render, Railway, Fly.io, a VPS, or any Node.js host:

1. Install dependencies & build the React production bundle:
   ```bash
   npm run install:all
   npm run build
   ```
2. Set environment variables (`PORT`, `NODE_ENV=production`, `JWT_SECRET`).
3. Start the production server:
   ```bash
   npm start
   ```
   Express automatically initializes & seeds the SQLite database on first boot, serves `/api/*`, and serves the built `client/dist` SPA for all frontend routes.

---

## Demo Login Credentials (Development / Testing Only)

### Demo Customer
- **Email:** `aarav.sharma@pillpoint.demo`
- **Mobile:** `9876543210`
- **Password:** `DemoUser@123`

### Demo Admin
- **Email:** `admin@pillpoint.demo`
- **Password:** `Admin@1234`

---

## Key API Endpoints

| Area | Endpoints |
| --- | --- |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PUT /api/auth/profile` |
| Catalog | `GET /api/products`, `GET /api/products/categories`, `GET /api/products/search/suggestions`, `GET /api/products/:idOrSlug`, `POST /api/products/:id/reviews` |
| Cart | `GET /api/cart`, `POST /api/cart/add`, `POST /api/cart/sync`, `PUT /api/cart/item/:id`, `PATCH /api/cart/item/:id/save-for-later`, `DELETE /api/cart/item/:id`, `DELETE /api/cart/clear` |
| Wishlist | `GET /api/wishlist`, `POST /api/wishlist/toggle`, `POST /api/wishlist/move-to-cart/:productId`, `DELETE /api/wishlist/:productId` |
| Orders | `POST /api/orders`, `GET /api/orders/mine`, `GET /api/orders/:codeOrId` |
| Prescriptions | `GET /api/prescriptions`, `POST /api/prescriptions/upload`, `POST /api/prescriptions/:id/submit`, `DELETE /api/prescriptions/:id` |
| Lab Tests | `GET /api/lab/tests`, `POST /api/lab/bookings`, `GET /api/lab/bookings/mine`, `PATCH /api/lab/bookings/:id/cancel` |
| Account & Public | `GET/POST/DELETE /api/account/addresses`, `GET/PATCH /api/account/notifications`, `GET /api/articles`, `GET /api/stores`, `POST /api/support/tickets` |
| Admin (JWT + Admin Role) | `GET /api/admin/stats`, `POST/PUT/DELETE /api/admin/products`, `GET/PATCH /api/admin/orders`, `GET/PATCH /api/admin/users`, `GET/PATCH /api/admin/prescriptions`, `POST/PUT/DELETE /api/admin/lab-tests`, `GET/PATCH /api/admin/lab-bookings`, `GET/PATCH /api/admin/tickets` |
