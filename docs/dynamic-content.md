# Dynamic portfolio content (MongoDB + Cloudflare R2)

The public site prefers MongoDB content when the dedicated `portfolio_*` collections are populated. If `MONGO_URI` is missing, the connection fails, or those collections are empty / not yet seeded, the site falls back to the built-in static content so builds and previews stay green.

## Environment variables

| Variable | Required for | Notes |
| --- | --- | --- |
| `MONGO_URI` | Mongo reads/writes, seed | Connection string already used by the Vercel portfolio project |
| `MONGODB_DB` | optional | Override DB name; otherwise uses the DB from `MONGO_URI` |
| `R2_ACCOUNT_ID` | media uploads / seed media | Cloudflare account id |
| `R2_ACCESS_KEY_ID` | media | R2 API token access key |
| `R2_SECRET_ACCESS_KEY` | media | R2 API token secret |
| `R2_BUCKET` | media | Bucket name |
| `R2_PUBLIC_BASE_URL` | media | Public URL prefix (custom domain or `https://pub-….r2.dev`), no trailing slash |
| `ADMIN_PASSWORD` | `/admin` | Password gate for the CMS |
| `ADMIN_SESSION_SECRET` | `/admin` | HMAC secret for the httpOnly session cookie |

Never commit real secrets. Copy `.env.example` to `.env.local` for local work.

## Collections

Only these collections are read/written by this app (prefixed to coexist safely in a shared cluster):

- `portfolio_site` — singleton `_id: "main"` (hero, Trace/now, about, contact, artists)
- `portfolio_experience` — job rows keyed by `id`
- `portfolio_projects` — project cards keyed by `id` / `slug`

Unrelated collections are left alone. Stack marks stay in code (`StackBin`) because they are large inline SVGs.

## Cloudflare R2 setup

1. Create an R2 bucket and an API token with object read/write on that bucket.
2. Enable a public bucket URL or attach a custom domain; set `R2_PUBLIC_BASE_URL` to that origin.
3. Set the R2 env vars on Vercel (Production + Preview as needed).
4. Rebuild so `next.config.mjs` can allow the public hostname for `next/image` in admin.

Large videos use **presigned PUT** URLs from `/api/admin/upload` so the browser uploads straight to R2 and never hits the hosting platform request body limit. Smaller images can go through the same API as multipart.

## Admin auth

Firebase was removed entirely. Firestore/Storage backed the old unprotected admin; Firebase Auth was never wired up. Admin is now protected by `ADMIN_PASSWORD` + a signed httpOnly cookie (`ADMIN_SESSION_SECRET`) via middleware on `/admin` and `/api/admin/*`.

## Caching / speed

Homepage uses Next.js ISR (`revalidate = 3600`) plus `unstable_cache` tagged `portfolio-content`. Admin writes call `revalidateTag` / `revalidatePath` so edits refresh the prerendered output without waiting for the visitor’s browser to hit MongoDB.

## Seed script

Idempotent upsert of the current static site content + optional R2 media upload:

```bash
# Safe: prints planned writes, touches nothing
npm run seed:portfolio -- --dry-run

# Write to the DB named by MONGO_URI (and upload media to R2)
npm run seed:portfolio

# Upsert Mongo docs but keep local /assets/… URLs
npm run seed:portfolio -- --skip-media
```

**Do not run the write modes against production until you are ready.** Prefer a scratch database URI locally. Re-running upserts by `id` / `_id` and skips R2 keys that already exist, so it will not duplicate documents or objects.
