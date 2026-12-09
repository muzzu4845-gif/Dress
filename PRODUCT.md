# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary evaluators and visitors:** Hiring managers, technical reviewers, and prospective clients evaluating a live full-stack fashion e-commerce portfolio project across desktop and mobile web.
- **Simulated shoppers:** Visitors browsing minimalist everyday essentials, filtering by category/price, saving items to a wishlist, managing a shopping bag, and testing checkout and order tracking.
- **Store administrators (demo):** Reviewers testing the `/admin` dashboard to inspect revenue/order metrics, low-stock alerts, order statuses, and product catalog CRUD operations.

## Product Purpose

STYLEHUB is a portfolio and demo full-stack e-commerce web application built on the MERN stack. It demonstrates a complete clothing storefront—catalog browsing, product details, persistent cart and wishlist synchronization, demo checkout, order tracking, and an admin management dashboard—in a realistic minimalist apparel setting.

## Positioning

Positioned around **minimalist organic everyday essentials** (combed heavyweight cotton tees, French terry hoodies, and clean everyday silhouettes), combining a cohesive brand storefront with working backend persistence, role-based admin controls, and demo checkout rather than a static frontend template.

## Operating Context

- **Deployment & runtime:** Web SPA (React 18 + Vite) deployed on Vercel, communicating with an Express/MongoDB REST API (`backend/`), with local development scripts (`npm run dev:frontend`, `npm run dev:backend`).
- **Storefront rules:** Currency in Indian Rupees (`₹` / INR), complimentary shipping threshold above `₹1,999`, and `STYLE10` promotional discount code.
- **Checkout mode:** Supports Cash on Delivery (COD) and Razorpay test/demo order flow; no live financial transactions or physical fulfillment occur.

## Capabilities and Constraints

- **Core storefront flows:** Home showcase, `/shop` catalog with category (`Men`, `Women`, `T-Shirts`, `Hoodies`), price, keyword search, and sort filters; `/product/:id` detail view with size selection and stock count; slide-out cart drawer and `/cart` checkout; `/wishlist`; `/orders` customer history; `/contact` inquiry form and FAQs.
- **Auth & persistence:** JWT authentication with `user` and `admin` roles; guest cart/wishlist in `localStorage` synced with MongoDB on login.
- **Admin suite:** `/admin` dashboard with overview stats, product create/edit/delete, order status updates, and user listing.
- **Constraint:** Preserve existing React Router routes, Express API contracts, and demo workflows; keep all claims strictly grounded as a demo storefront.

## Brand Commitments

- **Brand name:** `STYLEHUB`.
- **Category focus:** Minimalist organic everyday essentials.
- **Placeholder content boundary:** Existing storefront details such as the Bengaluru Indiranagar street address, contact phone number, `"25,000+ style enthusiasts"` rating claim, and Unsplash imagery are demo placeholder data—do not treat them as real business proof or invent additional metrics/testimonials.

## Evidence on Hand

- **Seeded catalog & demo credentials:** Static fallback and seeded product dataset in `frontend/src/data/products.js` and `backend/seeder.js`; demo credentials for testing (`user@stylehub.com`, `admin@stylehub.com`).
- **Placeholder assets & copy (flagged):** Unsplash stock photography in `frontend/src/data/products.js`, `frontend/src/components/Hero.jsx`, and `frontend/src/pages/Home.jsx`; placeholder contact details and unverified review counts in `Hero.jsx`, `Footer.jsx`, and `Contact.jsx`. No real customer reviews, press features, or store locations exist.

## Product Principles

- **Authentic demo restraint:** Present a credible minimalist essentials storefront while flagging and avoiding fabricated metrics, testimonials, or real-world store claims.
- **Complete end-to-end flows:** Keep discovery, cart, checkout, order history, and admin workflows clear, responsive, and free of dead ends.
- **Essentials-first clarity:** Prioritize readable product details, sizing, pricing, and effortless navigation over decorative clutter.

