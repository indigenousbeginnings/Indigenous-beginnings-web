# Indigenous Beginnings

Mobile-first website for **Indigenous Beginnings**, a Tulalip & Nooksack, WA grassroots 501(c)(3) nonprofit founded in 2021 by Stephanie Cultee.

## Stack

- Next.js App Router (TypeScript)
- Tailwind CSS
- Supabase (`@supabase/ssr`) — workshops, RSVPs, gallery, listserv, Auth
- Resend — contact form, RSVP, and listserv notifications
- `browser-image-compression` — admin photo uploads

## Getting started

```bash
npm install
cp .env.example .env.local
# Fill in Supabase, Resend, and Zeffy values
npm run dev
```

Without env vars, the site runs in **demo mode** with sample workshops (including Alder Cone Gathering) and gallery placeholders.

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
| `RESEND_API_KEY` | Contact + RSVP + listserv email |
| `RESEND_FROM_EMAIL` | Verified from address (defaults to `onboarding@resend.dev`) |
| `CONTACT_RECIPIENT_EMAIL` | Defaults to indigenousbeginningswa@gmail.com |
| `NEXT_PUBLIC_SITE_URL` | Absolute links in emails |
| `NEXT_PUBLIC_ZEFFY_URL` | Donate page / embed |

## API routes

| Path | Description |
| --- | --- |
| `POST /api/contact` | Contact form → Supabase + Resend |
| `POST /api/listserv` | Listserv signup → Supabase upsert + Resend |
| `POST /api/rsvp` | Workshop RSVP → Supabase + Resend |

## Routes

| Path | Description |
| --- | --- |
| `/` | Home — mission, pillars, upcoming workshops, listserv |
| `/about` | Story, impact, Tulalip News |
| `/workshops` | Filterable calendar + RSVP + Add to Calendar |
| `/gallery` | Photo archive + lightbox |
| `/donate` | Zeffy donation |
| `/contact` | Inquiry + listserv |
| `/unsubscribe` | One-click listserv unsubscribe |
| `/admin` | Events / Photos / Listserv dashboard |
| `/admin/login` | Supabase Auth login |

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

