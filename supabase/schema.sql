-- FoodBaz Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor to bootstrap the menu_items and orders tables.

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  price numeric(10, 2) not null check (price >= 0),
  category text not null check (category in ('BURGERS', 'PIZZA', 'DRINKS', 'DESSERTS')),
  subcategory text not null default 'FoodBaz Kitchen',
  image_url text not null default '/images/dishes/d1.png',
  rate integer not null default 5 check (rate between 0 and 5),
  country text not null default 'Cairo, EG',
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text not null default '',
  items jsonb not null default '[]'::jsonb,
  total_amount numeric(10, 2) not null check (total_amount >= 0),
  status text not null default 'Pending'
    check (status in ('Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;

-- Public storefront can read menu items
create policy "Public can view menu items"
  on public.menu_items for select
  using (true);

-- Authenticated admin users can manage menu items
create policy "Admins can insert menu items"
  on public.menu_items for insert
  to authenticated
  with check (true);

create policy "Admins can update menu items"
  on public.menu_items for update
  to authenticated
  using (true)
  with check (true);

create policy "Admins can delete menu items"
  on public.menu_items for delete
  to authenticated
  using (true);

-- Customers can place orders and track orders by order_number
create policy "Public can create orders"
  on public.orders for insert
  with check (true);

create policy "Public can view orders for tracking"
  on public.orders for select
  using (true);

-- Authenticated admin users can update order status
create policy "Admins can update orders"
  on public.orders for update
  to authenticated
  using (true)
  with check (true);
