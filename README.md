# Muktadir Tech — E-Commerce Platform

Custom Laravel + Inertia + React e-commerce storefront and operations dashboard powering **Muktadir Tech** (*"Your everyday online marketplace"*). Built for high Lighthouse / PageSpeed performance, hierarchical catalog browsing, automated courier dispatch, multi-provider fraud protection, and fast Cash-on-Delivery checkout.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | PHP 8.3+, Laravel 13, Inertia Laravel v3 |
| **Frontend** | React 19, Inertia React v3, Vite 8, Tailwind CSS v4 |
| **Database** | MySQL 8.0+ / MariaDB 10.3+ or SQLite |
| **Testing** | PHPUnit 12 |

---

## Branding & Storefront Customizations

- **Muktadir Tech Storefront & Layout (`StorefrontLayout.jsx`, `Home.jsx`):**
  - Tight-cropped horizontal header/footer logo assets served from optimized WebP variants (`logo_url()`), paired with a dedicated `1:1` square WebP favicon (`favicon_url()`) and mtime-aware cache busting (`branding_cache_buster()`).
  - Balanced `justify-between` header flex layout across brand logo, global search (`Ctrl+K` / `Cmd+K`), and quick-action navigation, plus mobile drawer and sticky mobile navigation bar.
  - **Toggleable Announcement Bar:** Seller-controlled top promo banner (`header_promo_enabled`, `header_promo_text`, `header_promo_link`) editable under **Admin → Settings → Homepage Config**; hides completely when disabled or left blank.
- **Performance & Core Web Vitals Optimization:**
  - Pre-optimized local WebP derivatives under `public/uploads/_opt/` resolved transparently via `optimized_upload_path()` and `optimized_image_url()`, plus responsive CDN sizing rules.
  - Preloaded LCP hero/product images (`fetchpriority="high"`), Vite manifest `modulepreload` hints, non-blocking web font loading, explicit image dimensions, and zero-CLS layouts.
- **Hierarchical Categories & Automated Emoji Icons (`CategoryIconResolver`, `Category.php`):**
  - Cached two-query storefront tree builder (`Category::storefrontIndex()`) handling multi-level category trees while surfacing only active, populated branches in navigation menus, Featured Categories, and Shop filters.
  - Keyword + parent-inheritance emoji icon resolver (`App\Support\CategoryIconResolver`) wired into category creation (`CategoryController`), category sync (`sync:mongo-categories`), seeding, and idempotent migration backfill (`2026_12_05_000001_populate_category_icons`).
  - Paginated Admin Category Manager with search, parent filter, status filter, sort controls, inline visibility toggle, and bulk actions.
- **Fraud Guard & Courier Integrations (`FakeOrderGuard`, `SteadfastFraudGuardService`):**
  - Multi-provider checkout screening via **Steadfast Native Fraud API** and **BD Courier**, plus IP/device/phone blocklists, order cooldowns, configurable risk-level blocks, and an Admin Manual Phone Checker.
  - Order dispatch integrations for Steadfast Courier, Pathao Courier, and RedX Logistics, alongside printable invoices.
- **Admin UX & Store Operations (`AdminLayout.jsx`, `Settings.jsx`):**
  - Persistent admin sidebar scroll and collapsible group states across reloads and saves, auto-focusing active routes such as **Fraud Guard** and **Settings**.
  - URL-synced Settings tabs (`?tab=...`), Storefront CTA & button customizer, Abandoned Checkouts CRM, Flash Sale & Coupons manager, Rich Text Product Editor, Landing Pages builder, Telegram Order Alerts, and analytics tracking (GTM, GA4, Meta Pixel & CAPI, Google Ads, TikTok Pixel).

---

## System Requirements

- **PHP:** `8.3+` with `bcmath`, `ctype`, `curl`, `dom`, `fileinfo`, `filter`, `gd` (or `imagick`), `json`, `mbstring`, `openssl`, `pcre`, `pdo`, `pdo_mysql` / `pdo_sqlite`, `tokenizer`, `xml`
- **Database:** MySQL 8.0+ / MariaDB 10.3+ / SQLite
- **Node.js & Tooling:** Node.js `18+` (or `20+`), npm, Composer `2.x`

---

## Local Setup

1. **Install dependencies:**
   ```bash
   composer install
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Update database and application settings in `.env` (`APP_URL`, `DB_CONNECTION`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, and `APP_NAME="Muktadir Tech"`).

3. **Run migrations (and optional seeders):**
   ```bash
   php artisan migrate
   # Or, on a fresh database with sample data:
   php artisan migrate --seed
   ```

4. **Link public storage & build frontend assets:**
   ```bash
   php artisan storage:link
   npm run build
   ```

5. **Start local development servers:**
   ```bash
   # Terminal 1: Laravel server
   php artisan serve --port=8000

   # Terminal 2 (optional HMR while editing React/CSS):
   npm run dev
   ```
   Visit `http://127.0.0.1:8000` (storefront) or `http://127.0.0.1:8000/admin/login` (admin panel).

---

## Artisan Commands & Maintenance

- **Sync Categories & Populate Emoji Icons:**
  ```bash
  php artisan sync:mongo-categories
  ```
- **Sync Products Catalog:**
  ```bash
  php artisan sync:mongo-products
  ```
- **Run Automated Test Suite:**
  ```bash
  php artisan test
  ```

---

## Production Deployment (cPanel / Apache / VPS)

1. Run `npm run build` locally so `public/build/` contains compiled assets (and ensure no `public/hot` dev flag file is present).
2. Configure `.env` with `APP_ENV=production`, `APP_DEBUG=false`, production `APP_URL`, database credentials, and mail settings.
3. Point the web server document root to `public/` (or keep root `.htaccess` routing to `public/`).
4. Execute database migrations and cache warmers on the server:
   ```bash
   php artisan migrate --force
   php artisan storage:link
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
5. Ensure `storage/`, `bootstrap/cache/`, and `public/uploads/` are writable (`755` / `775`).
