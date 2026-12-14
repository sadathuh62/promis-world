-- Promi's World database schema
-- Run in Supabase SQL Editor. Review RLS policies before production use.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  price numeric(12,2) not null check (price >= 0),
  compare_at_price numeric(12,2),
  category text not null default 'Clothing',
  image_url text not null,
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  stock integer not null default 0 check (stock >= 0),
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  shipping_address text not null,
  city text not null,
  note text,
  items jsonb not null,
  subtotal numeric(12,2) not null,
  discount numeric(12,2) not null default 0,
  total numeric(12,2) not null,
  payment_method text not null check (payment_method in ('cod','bkash','nagad')),
  payment_status text not null default 'unpaid',
  status text not null default 'pending' check (status in ('pending','confirmed','processing','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_percent numeric(5,2) not null check (discount_percent > 0 and discount_percent <= 100),
  active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.coupons enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

create policy "Profiles can be read by owner or admin" on public.profiles
for select using (auth.uid() = id or public.is_admin());
create policy "Users can create own profile" on public.profiles
for insert with check (auth.uid() = id);
create policy "Users can update own profile basics" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id and role = 'customer');

create policy "Public can read active products" on public.products
for select using (active = true or public.is_admin());
create policy "Admins manage products" on public.products
for all using (public.is_admin()) with check (public.is_admin());

create policy "Customers read own orders; admins read all" on public.orders
for select using (auth.uid() = user_id or public.is_admin());
create policy "Customers create own orders" on public.orders
for insert with check (auth.uid() = user_id);
create policy "Admins update orders" on public.orders
for update using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active coupons" on public.coupons
for select using (active = true and (expires_at is null or expires_at > now()) or public.is_admin());
create policy "Admins manage coupons" on public.coupons
for all using (public.is_admin()) with check (public.is_admin());

-- Create a profile row for each newly registered auth user.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- IMPORTANT: Promote your own account to admin manually after signing up:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
-- Do not expose service-role keys in the browser.
