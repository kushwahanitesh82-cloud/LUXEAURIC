# MAISON AURELIA — Luxury Perfume E-Commerce Platform

An original luxury haute parfumerie storefront, customer portal, and full-stack admin suite built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Prisma ORM, and Razorpay.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Typography:** Playfair Display, Cormorant Garamond, Inter, DM Sans (`next/font/google`)
- **Backend & ORM:** Next.js Route Handlers, Prisma ORM
- **Database:** SQLite (`prisma/dev.db`) out-of-the-box for zero-config local execution; switchable to PostgreSQL in 1 line for production
- **Authentication:** `bcryptjs` password hashing + `jose` signed HTTP-only JWT cookies with RBAC (`CUSTOMER` / `ADMIN`)
- **Payments:** Razorpay Server-Side Orders + HMAC SHA-256 Signature Verification (UPI, Cards, Net Banking) + Cash on Delivery (COD)

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` (already pre-configured for local dev):
   ```env
   DATABASE_URL="file:./dev.db"
   AUTH_SECRET="replace-with-32-plus-char-random-secret"
   NEXT_PUBLIC_SITE_URL="http://localhost:3000"
   RAZORPAY_KEY_ID=""
   RAZORPAY_KEY_SECRET=""
   NEXT_PUBLIC_RAZORPAY_KEY_ID=""
   ```

3. **Initialize & Seed Database (54 Luxury Fragrances, 5 Collections, Coupons, Demo Users):**
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Seeded Accounts & Coupon Codes

- **Admin Account (`/admin`):**
  - Email: `admin@maisonaurelia.com`
  - Password: `AureliaAdmin@2026`
- **Demo Customer Account (`/account`):**
  - Email: `arjun@maisonaurelia.com`
  - Password: `AureliaDemo@2026`
- **Coupon Codes:**
  - `AURELIA10` — 10% off orders ₹1,500+ (up to ₹1,500)
  - `WELCOME500` — Flat ₹500 off orders ₹2,999+
  - `SIGNATURE15` — 15% off orders ₹4,999+ (up to ₹2,500)
- **UPI Privilege:** Selecting UPI at checkout automatically applies an extra **5% instant discount**.

---

## Switching to PostgreSQL for Production Deployment (Vercel / Neon / Supabase / RDS)

1. In `prisma/schema.prisma`, update the datasource block:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Set `DATABASE_URL` in your deployment environment variables to your PostgreSQL connection string (`postgresql://...`).
3. Set `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `NEXT_PUBLIC_RAZORPAY_KEY_ID`.
4. Run `npx prisma db push && npm run db:seed` against your production database, then `npm run build && npm start`.
