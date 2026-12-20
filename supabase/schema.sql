-- ============================================================
-- SotejKhaddo (সতেজ খাদ্য) — Supabase Database Schema
-- Run this in: Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

-- 1. Products Table
create table if not exists public.products (
  id text primary key,
  title text not null,
  subtitle text not null,
  price integer not null check (price >= 0),
  original_price integer check (original_price is null or original_price >= 0),
  weight text not null,
  category text not null check (category in ('jaggery', 'homemade', 'mango')),
  image text not null,
  description text not null,
  in_stock boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);

-- 2. Orders Table (Cash on Delivery)
create table if not exists public.orders (
  id bigint generated always as identity primary key,
  order_number text not null unique default ('SK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  customer_name text not null,
  phone text not null,
  address text not null,
  district text not null,
  thana text not null,
  items jsonb not null,
  subtotal integer not null check (subtotal >= 0),
  delivery_charge integer not null check (delivery_charge >= 0),
  total integer not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

-- 3. Expose tables carefully & enable Row Level Security (RLS)
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- Grant explicit access (required when Data API restricts default table grants)
grant select on public.products to anon, authenticated;
grant insert on public.orders to anon, authenticated;

-- Products: anyone can view in-stock products
drop policy if exists "Public can view products" on public.products;
create policy "Public can view products"
  on public.products
  for select
  to anon, authenticated
  using (in_stock = true);

-- Orders: anyone can place a new order (INSERT only — customer phone/address stays private)
-- Manage & view orders from Supabase Dashboard -> Table Editor -> orders
drop policy if exists "Public can place orders" on public.orders;
create policy "Public can place orders"
  on public.orders
  for insert
  to anon, authenticated
  with check (status = 'pending' and total >= 0);

-- 4. Seed Initial SotejKhaddo Products
insert into public.products (id, title, subtitle, price, original_price, weight, category, image, description, sort_order)
values
  ('jhola-combo', 'ঝোলা গুড় কম্বো', 'LIQUID DATE JAGGERY COMBO', 1090, null, '৩ কেজি', 'jaggery', '/images/jaggery-combo.jpg', 'পরিবারের সবার জন্য ৩ কেজির সাশ্রয়ী ঝোলা গুড় ও পাটালি কম্বো।', 1),
  ('jaggery-25-combo', 'গুড়ের ২.৫ কেজি কম্বো', '2.5 KG JAGGERY COMBO', 990, null, '২.৫ কেজি', 'jaggery', '/images/jaggery-combo.jpg', '৫ রকমের ৫০০ গ্রাম করে গুড়ের দারুণ কম্বো প্যাকেজ।', 2),
  ('foil-patali', 'ফয়েল পাটালি', 'FOIL-WRAPPED PATALI JAGGERY', 410, 650, '১ কেজি', 'jaggery', '/images/jaggery-foil-patali.jpg', 'স্বাস্থ্যসম্মত ফয়েল ট্রেতে সংরক্ষিত নরম-মুচমুচে খেজুরের পাটালি গুড়।', 3),
  ('gol-patali', 'গোল পাটালি', 'ROUND PATALI JAGGERY', 400, 650, '১ কেজি', 'jaggery', '/images/jaggery-round-patali.jpg', 'ঐতিহ্যবাহী মাটির ছাঁচে তৈরি খাঁটি গোল পাটালি।', 4),
  ('chocolate-beej-gur', 'চকলেট বীজ গুড়', 'CHOCOLATE SEED JAGGERY', 500, 750, '১ কেজি', 'jaggery', '/images/jaggery-seed.jpg', 'দানা দানা ও চকলেটের মতো ঘন রঙের বিশেষ বীজ গুড়।', 5),
  ('danadar-gur', 'দানাদার গুড়', 'GRANULATED JAGGERY', 410, null, '১ কেজি', 'jaggery', '/images/jaggery-seed.jpg', 'হাতে ঝরানো সোনালী দানাদার গুড়।', 6),
  ('jhola-gur', 'ঝোলা গুড়', 'LIQUID DATE JAGGERY', 400, null, '১ কেজি', 'jaggery', '/images/jaggery-liquid.jpg', 'ফুড-গ্রেড কাঁচের বয়ামে প্যাক করা সতেজ তরল ঝোলা গুড়।', 7),
  ('lomba-patali-gur', 'লম্বা পাটালি গুড়', 'LONG PATALI JAGGERY', 400, null, '১ কেজি', 'jaggery', '/images/jaggery-patali.jpg', 'গাঢ় লালচে-বাদামী রঙের খাঁটি লম্বা পাটালি গুড়।', 8),
  ('kumro-bori', 'হোমমেড কুমড়ো বড়ি', 'HOMEMADE PUMPKIN BORI', 700, null, '১ কেজি', 'homemade', '/images/pumpkin-bori.jpg', 'ঘরে তৈরি চালকুমড়া ও মাসকলাই ডালের রোদে শুকানো কুমড়ো বড়ি।', 9),
  ('amsotto-achar', 'আমসত্ত্ব আচার', 'MANGO LEATHER PICKLE', 700, 800, '১ কেজি', 'homemade', '/images/mango-pickle.jpg', 'খাঁটি আমসত্ত্ব দিয়ে তৈরি সুস্বাদু আচার।', 10)
on conflict (id) do nothing;
