# Indigenous Beginnings

Mobile-first website for **Indigenous Beginnings**, a Native-led nonprofit established in 2021.

## Stack

- Next.js App Router (TypeScript)
- Tailwind CSS
- Supabase (`@supabase/ssr`) — gatherings, RSVPs, gallery uploads, mailing list, Auth
- Resend — contact form, RSVP, and mailing-list notifications
- `browser-image-compression` — admin photo uploads

## Getting started

```bash
npm install
cp .env.example .env.local
# Fill in Supabase and Resend values
npm run dev
```

Without env vars, the site runs in **demo mode**. The December 11, 2026 gathering appears in the past archive once that date has passed.

Unconfirmed public content is controlled by flags in [`src/lib/site-config.ts`](./src/lib/site-config.ts). All flags default to off.

## Supabase setup

1. Create a project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL editor.
2. Create a **public** Storage bucket named `workshop-photos`.
3. Create an Auth user for `/admin` (email/password).
4. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side writes / admin |
| `RESEND_API_KEY` | Contact + RSVP + mailing-list email |
| `RESEND_FROM_EMAIL` | Verified from address (defaults to `onboarding@resend.dev`) |
| `CONTACT_RECIPIENT_EMAIL` | Defaults to indigenousbeginnings@hotmail.com |
| `NEXT_PUBLIC_SITE_URL` | Absolute links in emails |

## API routes

| Path | Description |
| --- | --- |
| `POST /api/contact` | Contact form → Supabase + Resend |
| `POST /api/listserv` | Mailing-list signup → Supabase upsert + Resend |
| `POST /api/rsvp` | Gathering RSVP → Supabase + Resend |

## Routes

| Path | Description |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/our-work` | Our Work |
| `/gatherings` | Upcoming gatherings, registration, and past archive |
| `/stories` | Community Impact & Stories |
| `/resources` | Resources |
| `/get-involved` | Get Involved and Salmon Circle |
| `/contact` | Contact form and optional mailing list |
| `/gallery` | Redirects to `/our-work` |
| `/workshops` | Redirects to `/gatherings` |
| `/donate` | Redirects to `/get-involved#salmon-circle` |
| `/unsubscribe` | One-click mailing-list unsubscribe |
| `/admin` | Events / Photos / Listserv dashboard |
| `/admin/login` | Supabase Auth login |

Local gallery image files remain in `public/gallery` for approved page photos. The standalone public gallery page is redirected.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
