# FoodBaz — Full-Stack Restaurant Ordering & Kitchen Operations Platform

A full-stack restaurant web application built with **React 18**, **Vite**, **Redux Toolkit**, **React Router v6**, and **Supabase** (PostgreSQL + Auth + Row Level Security). Customers can browse a live multi-category menu, save favorites, manage a persistent cart, place validated delivery orders, and track order progress in real time, while staff manage incoming kitchen orders and live menu inventory from a protected Admin Dashboard.

---

## Key Features

### Customer Storefront
- **Live Multi-Category Menu:** Fetches dishes from Supabase (`menu_items`) across `BURGERS`, `PIZZA`, `DRINKS`, and `DESSERTS` with URL-synced search & category filtering (`/shop?category=PIZZA&search=...`), `Out of Stock` availability badges, and shimmer loading skeletons.
- **Persistent Cart & Favorites:** Powered by Redux Toolkit with selector-derived totals (preventing counter drift) and automatic `localStorage` persistence.
- **Validated Checkout & Live Order Tracking (`/orders/:orderNumber`):** Collects customer name, phone, Cairo delivery address, and optional notes, inserts the order into Supabase (`orders`) with a generated order number (e.g. `FB-1042`), clears the cart, and redirects to a live tracking stepper (`Pending → Preparing → Out for Delivery → Delivered`).
- **Interactive UX:** Toast notifications for cart, wishlist, checkout, and admin actions; expandable kitchen journal articles; working contact & newsletter forms; and a clean `404` catch-all route.

### Protected Admin & Kitchen Dashboard (`/admin`)
- **Supabase Auth Guard:** Staff sign in at `/admin/login` via `supabase.auth.signInWithPassword`; `/admin` is protected by `<ProtectedRoute />` with session restoration and logout.
- **Live Orders Tab:** Displays incoming orders sorted newest-first with customer info, itemized receipt, total, and an instant status dropdown (`Pending`, `Preparing`, `Out for Delivery`, `Delivered`, `Cancelled`) synced directly to Supabase.
- **Menu Management Tab:** Full CRUD on `menu_items` — add new dishes, inline-edit prices, toggle `in_stock` availability, and delete items with immediate storefront sync.

---

## Architecture Overview

```text
src/
├── lib/
│   └── supabaseClient.js       # Supabase client + configuration guard
├── services/
│   ├── productsApi.js          # menu_items queries & Admin CRUD + offline fallback
│   └── ordersApi.js            # orders creation, tracking, and status updates
├── store/
│   ├── store.js                # Redux store + localStorage subscription
│   ├── cartSlice.js            # Cart reducers & derived quantity/subtotal selectors
│   └── wishlistSlice.js        # Saved favorites state & selectors
├── context/
│   ├── AuthContext.jsx         # Supabase session management (signIn/signOut)
│   ├── ProductsContext.jsx     # Shared menu state & reload hook
│   └── ToastContext.jsx        # Global toast notification provider
├── components/
│   ├── common/                 # Layout, ProtectedRoute, StarRating, MenuSkeleton, Header, Footer
│   └── home/                   # Hero, Menu, Offer, Dishes, Discount, Download, Team, Customer, Blog
└── pages/
    ├── Shop.jsx                # URL-synced category & search catalog
    ├── ProductDetails.jsx      # Dynamic dish detail view (/shop/:id)
    ├── OrderTracking.jsx       # Live order tracking stepper (/orders/:orderNumber)
    ├── admin/
    │   ├── AdminLogin.jsx      # Staff authentication (/admin/login)
    │   └── AdminDashboard.jsx  # Live Orders & Menu CRUD (/admin)
    └── NotFound.jsx            # 404 fallback route
```

---

## Database Schema (Supabase / PostgreSQL)

The full SQL schema and Row Level Security (RLS) policies are included in [`supabase/schema.sql`](./supabase/schema.sql):

- **`menu_items`**: `id (uuid)`, `title`, `description`, `price (numeric)`, `category`, `subcategory`, `image_url`, `rate`, `country`, `in_stock (boolean)`, `created_at`.
- **`orders`**: `id (uuid)`, `order_number (unique)`, `customer_name`, `customer_phone`, `delivery_address`, `notes`, `items (jsonb)`, `total_amount (numeric)`, `status`, `created_at`.

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your Supabase project URL and publishable anon key:
   ```env
   VITE_SUPABASE_URL="https://your-project-ref.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
   ```

3. **Initialize Supabase tables & admin user:**
   - Run `supabase/schema.sql` in the Supabase SQL Editor.
   - Create an admin user in **Supabase Dashboard → Authentication → Users** to sign in at `/admin/login`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```
