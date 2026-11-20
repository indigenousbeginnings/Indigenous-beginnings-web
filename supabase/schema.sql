-- Indigenous Beginnings — Supabase schema
-- Run in the Supabase SQL editor, then create a public storage bucket named "workshop-photos".

create extension if not exists "pgcrypto";

-- Workshops / events
create table if not exists public.workshops (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null check (category in ('Weaving', 'Plant Medicine', 'Traditional Foods', 'Community')),
  location text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  -- null or 0 = Unlimited / Open Gathering (no spot limit, no waitlist)
  max_spots integer null default 12 check (max_spots is null or max_spots >= 0),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RSVPs
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  workshop_id uuid not null references public.workshops(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  guests_count integer not null default 1 check (guests_count between 1 and 4),
  status text not null check (status in ('confirmed', 'waitlist', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists rsvps_workshop_id_idx on public.rsvps (workshop_id);
create index if not exists rsvps_status_idx on public.rsvps (status);

-- Gallery
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  category text not null check (category in ('Weaving', 'Plant Medicine', 'Traditional Foods', 'Community')),
  year integer not null check (year >= 2021),
  image_path text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists gallery_items_year_idx on public.gallery_items (year);
create index if not exists gallery_items_category_idx on public.gallery_items (category);

-- Listserv
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  is_active boolean not null default true,
  unsubscribe_token uuid not null default gen_random_uuid() unique,
  created_at timestamptz not null default now()
);

create index if not exists subscribers_active_idx on public.subscribers (is_active);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists workshops_set_updated_at on public.workshops;
create trigger workshops_set_updated_at
before update on public.workshops
for each row execute function public.set_updated_at();

-- RLS
alter table public.workshops enable row level security;
alter table public.rsvps enable row level security;
alter table public.gallery_items enable row level security;
alter table public.subscribers enable row level security;

-- Public read for published workshops & gallery
create policy "Public can read published workshops"
  on public.workshops for select
  using (is_published = true);

create policy "Public can read gallery"
  on public.gallery_items for select
  using (true);

-- Public insert RSVPs & subscribers (anon key); server actions also use service role
create policy "Anyone can create RSVPs"
  on public.rsvps for insert
  with check (true);

create policy "Anyone can subscribe"
  on public.subscribers for insert
  with check (true);

create policy "Anyone can unsubscribe via token update"
  on public.subscribers for update
  using (true)
  with check (true);

-- Authenticated admins manage everything
create policy "Admins manage workshops"
  on public.workshops for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins read RSVPs"
  on public.rsvps for select
  using (auth.role() = 'authenticated');

create policy "Admins manage RSVPs"
  on public.rsvps for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins manage gallery"
  on public.gallery_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admins manage subscribers"
  on public.subscribers for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage bucket: create "workshop-photos" as public in the dashboard.
-- Suggested policies (Storage → Policies):
--   SELECT: public
--   INSERT/UPDATE/DELETE: authenticated

-- Migration (existing DBs): allow Open Gatherings with nullable/zero max_spots
-- alter table public.workshops drop constraint if exists workshops_max_spots_check;
-- alter table public.workshops alter column max_spots drop not null;
-- alter table public.workshops add constraint workshops_max_spots_check
--   check (max_spots is null or max_spots >= 0);
