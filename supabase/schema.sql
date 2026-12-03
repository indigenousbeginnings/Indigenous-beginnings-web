-- Indigenous Beginnings — Supabase schema
-- Run in the Supabase SQL editor, then create a public storage bucket named "workshop-photos".
-- Idempotent: safe to re-run.

create extension if not exists "pgcrypto";

-- Workshops / events
create table if not exists public.workshops (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Weaving', 'Plant Medicine', 'Traditional Foods', 'Community')),
  description text not null default '',
  event_date timestamptz not null,
  location text not null default '',
  status_badge text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  -- Admin / capacity helpers
  ends_at timestamptz,
  -- null or 0 = Unlimited / Open Gathering (no spot limit, no waitlist)
  max_spots integer null default null check (max_spots is null or max_spots >= 0),
  updated_at timestamptz not null default now()
);

-- Workshop RSVPs (writes via service role from API routes)
create table if not exists public.workshop_rsvps (
  id uuid primary key default gen_random_uuid(),
  workshop_id uuid references public.workshops(id) on delete set null,
  workshop_title text,
  full_name text not null,
  email text not null,
  phone text,
  guests_count integer not null default 1 check (guests_count between 1 and 4),
  notes text,
  status text not null default 'confirmed' check (status in ('confirmed', 'waitlist', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists workshop_rsvps_workshop_id_idx on public.workshop_rsvps (workshop_id);
create index if not exists workshop_rsvps_status_idx on public.workshop_rsvps (status);

-- Listserv subscribers (writes via service role from API routes)
create table if not exists public.listserv_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text default 'website',
  created_at timestamptz not null default now(),
  -- Admin / unsubscribe helpers
  full_name text,
  is_active boolean not null default true,
  unsubscribe_token uuid not null default gen_random_uuid() unique
);

create index if not exists listserv_subscribers_active_idx on public.listserv_subscribers (is_active);

-- Contact form submissions (writes via service role from API routes)
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Gallery (admin uploads)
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

-- RLS: public can read published workshops; direct public writes are denied.
-- Server API routes insert via SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).
alter table public.workshops enable row level security;
alter table public.workshop_rsvps enable row level security;
alter table public.listserv_subscribers enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.gallery_items enable row level security;

drop policy if exists "Public can read published workshops" on public.workshops;
create policy "Public can read published workshops"
  on public.workshops for select
  using (is_published = true);

drop policy if exists "Public can read gallery" on public.gallery_items;
create policy "Public can read gallery"
  on public.gallery_items for select
  using (true);

-- Authenticated admins manage content
drop policy if exists "Admins manage workshops" on public.workshops;
create policy "Admins manage workshops"
  on public.workshops for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admins read RSVPs" on public.workshop_rsvps;
create policy "Admins read RSVPs"
  on public.workshop_rsvps for select
  using (auth.role() = 'authenticated');

drop policy if exists "Admins manage RSVPs" on public.workshop_rsvps;
create policy "Admins manage RSVPs"
  on public.workshop_rsvps for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admins manage gallery" on public.gallery_items;
create policy "Admins manage gallery"
  on public.gallery_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admins manage subscribers" on public.listserv_subscribers;
create policy "Admins manage subscribers"
  on public.listserv_subscribers for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admins read contact submissions" on public.contact_submissions;
create policy "Admins read contact submissions"
  on public.contact_submissions for select
  using (auth.role() = 'authenticated');

-- Seed: Alder Cone Gathering (Dec 11, 2026 · 12:30 PM Pacific · Nooksack Market Center)
insert into public.workshops (
  title,
  category,
  description,
  event_date,
  location,
  status_badge,
  is_published,
  max_spots
)
select
  'Alder Cone Gathering',
  'Plant Medicine',
  'Join Indigenous Beginnings for a community gathering to harvest alder cones for traditional natural dyeing and plant stewardship. Open gathering — all are welcome. RSVP helps us plan headcount and send updates.',
  '2026-12-11 12:30:00-08'::timestamptz,
  'Nooksack Market Center',
  'Open Gathering — All Welcome',
  true,
  null
where not exists (
  select 1 from public.workshops
  where title = 'Alder Cone Gathering'
    and event_date = '2026-12-11 12:30:00-08'::timestamptz
);

-- Storage bucket: create "workshop-photos" as public in the dashboard.
-- Suggested policies (Storage → Policies):
--   SELECT: public
--   INSERT/UPDATE/DELETE: authenticated
