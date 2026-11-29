-- CatalogOps initial schema.
-- Apply through Supabase migrations after reviewing the target project.
create extension if not exists pgcrypto;

create type public.app_role as enum ('admin', 'operator', 'viewer');
create type public.product_status as enum ('active', 'archived');
create type public.movement_type as enum ('in', 'out', 'adjustment');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.app_role not null default 'viewer',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  unit text not null default 'unit',
  selling_price numeric(14,2) not null default 0 check (selling_price >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  minimum_stock integer not null default 0 check (minimum_stock >= 0),
  image_url text,
  status public.product_status not null default 'active',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  actor_id uuid not null references public.profiles(id),
  movement_type public.movement_type not null,
  quantity_delta integer not null check (quantity_delta <> 0),
  quantity_before integer not null check (quantity_before >= 0),
  quantity_after integer not null check (quantity_after >= 0),
  note text,
  created_at timestamptz not null default now(),
  constraint movement_math_check check (quantity_after = quantity_before + quantity_delta)
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index products_name_search_idx on public.products using gin (to_tsvector('simple', name));
create index products_category_idx on public.products(category_id);
create index products_status_idx on public.products(status);
create index movements_product_created_idx on public.inventory_movements(product_id, created_at desc);
create index activity_created_idx on public.activity_logs(created_at desc);

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.activity_logs enable row level security;

-- Deliberately no permissive policies are added here.
-- Add policies only after defining and testing the workspace authorization model.
-- Do not expose tables to browser users until policies and grants are reviewed.
