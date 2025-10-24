# Ecom Backend (Hono + Zod + Drizzle) — generated

This project is a starter backend that matches the uploaded `shop_pro.sql` schema.
Stack: Hono (HTTP), Zod (validation), Drizzle ORM (mysql2 / MariaDB), JWT auth, bcrypt.

## Quickstart

1. Copy `.env.example` to `.env` and fill values.
2. Install:
   ```bash
   npm install
   ```
3. Run dev:
   ```bash
   npm run dev
   ```
4. Use DBeaver / MySQL client to import `shop_pro.sql` (you uploaded) into MariaDB and point `.env` to that DB.

## Endpoints (examples)

- `POST /api/auth/register` — register (body: email, password, name)
- `POST /api/auth/login` — login (body: email, password) => returns JWT
- `GET /api/products` — list products
- `GET /api/products/:id` — get product
- `POST /api/products` — create product (auth)
- `PUT /api/products/:id` — update (auth)
- `DELETE /api/products/:id` — delete (auth)
- Cart, wishlist, orders endpoints provided as basic routes.

See `src/` for code.

