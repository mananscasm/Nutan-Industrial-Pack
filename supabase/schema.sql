create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  price numeric not null default 0,
  stock integer not null default 0,
  images text[] not null default '{}',
  category text not null,
  featured boolean not null default false,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  company text,
  message text not null,
  product text,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id text primary key default 'main',
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_category_idx on public.products (category);
create index if not exists products_featured_idx on public.products (featured);
create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

alter table public.products enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;

create policy "Visible products are readable"
  on public.products for select
  using (visible = true);

create policy "Inquiries can be inserted"
  on public.inquiries for insert
  with check (true);

create policy "Site settings are readable"
  on public.site_settings for select
  using (id = 'main');

-- Admin writes should use SUPABASE_SERVICE_ROLE_KEY from server actions.
-- Create a public storage bucket named product-images for product and homepage photos.
