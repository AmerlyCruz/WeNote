create extension if not exists pgcrypto;

create table if not exists public.categories (
  id text primary key,
  name text not null,
  icon text,
  created_at timestamptz not null default now()
);

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  subcategory text,
  title text not null,
  description text,
  date date,
  location text,
  image_url text,
  status text,
  favorite boolean not null default false,
  form_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references public.entries(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.profile_stats (
  id uuid primary key default gen_random_uuid(),
  experiences_shared integer not null default 0,
  investment_in_us numeric(12, 2) not null default 0,
  movies integer not null default 0,
  restaurants integer not null default 0,
  travels integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists entries_category_subcategory_idx
  on public.entries (category, subcategory);

create index if not exists entries_created_at_idx
  on public.entries (created_at desc);

create index if not exists entries_favorite_idx
  on public.entries (favorite);

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.categories to anon, authenticated;
grant select, insert, update, delete on public.entries to anon, authenticated;
grant select, insert, update, delete on public.favorites to anon, authenticated;
grant select, insert, update, delete on public.profile_stats to anon, authenticated;

alter table public.categories disable row level security;
alter table public.entries disable row level security;
alter table public.favorites disable row level security;
alter table public.profile_stats disable row level security;

notify pgrst, 'reload schema';
