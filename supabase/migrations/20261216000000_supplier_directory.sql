-- Supplier directory (/suppliers): categories, cities and suppliers.
--
-- Access model: the browser never talks to Supabase. Only the site's own
-- server code (Vercel functions and the build) connects, with DATABASE_URL.
-- Row Level Security is on with no policies, so the public Data API
-- (anon / authenticated keys) can read nothing.
--
-- Contact columns (contact_*, website, internal_notes) are for the team only:
-- the public API never selects them.

create extension if not exists pg_trgm with schema extensions;

-- Arabic-aware normalisation for search: folds alef/hamza forms, alef maqsura,
-- ta marbuta and strips tashkeel, so "مصانع الأثاث" finds "مصانع الاثاث".
create or replace function public.ag_normalize(input text)
returns text
language sql
immutable
parallel safe
set search_path = ''
as $$
  select regexp_replace(
    translate(lower(coalesce(input, '')), 'أإآٱىة', 'ااااي' || 'ه'),
    '[ًٌٍَُِّْـ]', '', 'g'
  );
$$;

create table public.supplier_categories (
  id smallint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_ar text not null,
  name_en text not null,
  name_zh text,
  sort smallint not null default 100
);

create table public.supplier_cities (
  id smallint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_ar text not null,
  name_en text not null,
  name_zh text,
  province_ar text,
  province_en text
);

create type public.supplier_company_type as enum ('manufacturer', 'trading', 'manufacturer_trading', 'other');
create type public.supplier_size as enum ('small', 'medium', 'large');

create table public.suppliers (
  id bigint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name_en text not null,
  name_ar text,
  name_zh text,
  city_id smallint references public.supplier_cities (id) on delete set null,
  category_id smallint references public.supplier_categories (id) on delete set null,
  company_type public.supplier_company_type,
  size public.supplier_size,
  founded_year smallint check (founded_year between 1900 and 2100),
  canton_booth text,
  canton_phase smallint check (canton_phase between 1 and 3),
  products_ar text,
  products_en text,
  about_ar text,
  about_en text,
  photos text[] not null default '{}',
  verified_by_team boolean not null default false,
  verified_on date,
  -- team only, never public
  contact_name text,
  contact_phone text,
  contact_email text,
  website text,
  internal_notes text,
  -- where the record came from: 'team-visit', 'canton-catalogue', 'supplier', ...
  source text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_text text generated always as (
    public.ag_normalize(
      coalesce(name_ar, '') || ' ' || name_en || ' ' || coalesce(name_zh, '') || ' ' ||
      coalesce(products_ar, '') || ' ' || coalesce(products_en, '') || ' ' || coalesce(canton_booth, '')
    )
  ) stored,
  constraint verified_needs_date check (not verified_by_team or verified_on is not null)
);

create index suppliers_search_trgm on public.suppliers using gin (search_text extensions.gin_trgm_ops) where is_published;
create index suppliers_category on public.suppliers (category_id) where is_published;
create index suppliers_city on public.suppliers (city_id) where is_published;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger suppliers_touch before update on public.suppliers
for each row execute function public.touch_updated_at();

alter table public.supplier_categories enable row level security;
alter table public.supplier_cities enable row level security;
alter table public.suppliers enable row level security;

revoke all on public.supplier_categories, public.supplier_cities, public.suppliers from anon, authenticated;
revoke execute on function public.ag_normalize(text), public.touch_updated_at() from anon, authenticated, public;
