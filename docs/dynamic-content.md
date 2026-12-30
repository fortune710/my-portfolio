# Dynamic portfolio content (MongoDB + Cloudflare R2)

The public site prefers MongoDB content when the dedicated `portfolio_*` collections are populated. If Mongo is missing, the connection fails, or those collections are empty / not yet seeded, the site falls back to the built-in static content so builds and previews stay green.

## Environment variables

| Variable | Required for | Notes |
| --- | --- | --- |
| `MONGO_URI` or `MONGODB_URI` | Mongo reads/writes, seed | Either works. Prefer `MONGO_URI` if both are set. The Vercel MongoDB Atlas integration installs `MONGODB_URI`. |
| `MONGODB_DB` | optional | Override DB name; otherwise uses the DB from the connection URI |
| `R2_ACCOUNT_ID` | media uploads / seed media | Cloudflare account id |
| `R2_ACCESS_KEY_ID` | media | R2 API token access key |
| `R2_SECRET_ACCESS_KEY` | media | R2 API token secret |
| `R2_BUCKET` | media | Bucket name |
| `R2_PUBLIC_BASE_URL` | media (recommended) | Browser-facing origin for objects. Use a **public** custom domain (e.g. `https://www.fortunealebiosu.dev`) or `https://pub-….r2.dev`. **Never** `*.r2.cloudflarestorage.com` (private S3 API). If unset/invalid, the app serves objects via `/media/*` on this site. |
| `ADMIN_PASSWORD` | `/admin` | Password gate for the CMS |
| `ADMIN_SESSION_SECRET` | `/admin` | HMAC secret for the httpOnly session cookie |

Never commit real secrets. Copy `.env.example` to `.env.local` for local work.

## Collections

Only these collections are read/written by this app (prefixed to coexist safely in a shared cluster):

- `portfolio_site` — singleton `_id: "main"` (hero, Trace/now, about, contact, artists)
- `portfolio_experience` — job rows keyed by `id`
- `portfolio_projects` — project cards keyed by `id` / `slug`
- `portfolio_meta` — operational markers (e.g. `_id: "bootstrap_seed"` for the one-time production auto-seed)

Unrelated collections are left alone. Stack marks stay in code (`StackBin`) because they are large inline SVGs.

## Cloudflare R2 setup

1. Create an R2 bucket and an API token with object read/write on that bucket.
2. Set `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and `R2_BUCKET` on Vercel.
3. Set `R2_PUBLIC_BASE_URL` to a **public** origin — preferably your site (`https://www.fortunealebiosu.dev`) so objects are fetched as `/media/...` through the Next.js media route, or a dedicated R2 custom domain / `pub-*.r2.dev` subdomain. Do **not** paste the S3 API endpoint (`https://<accountid>.r2.cloudflarestorage.com`); browsers cannot load that without signed requests.
4. Rebuild after changing the public base so configs pick it up.
5. Apply a **CORS policy** on the bucket (required for browser presigned PUTs — see below).

Production builds also run `scripts/repair-media-urls.ts`, which rewrites any `*.r2.cloudflarestorage.com` URLs already stored in `portfolio_*` to the public form (no Atlas UI needed).

Large videos use **presigned PUT** URLs from `/api/admin/upload` so the browser uploads straight to R2 and never hits the hosting platform request body limit. Smaller images can go through the same API as multipart.

The S3 client is configured with `requestChecksumCalculation` / `responseChecksumValidation` set to `WHEN_REQUIRED` so AWS SDK v3 flexible checksums do not break R2 presigned uploads.

### R2 bucket CORS (presigned browser uploads)

Browser `PUT`s to the R2 S3 API origin are cross-origin. Without CORS, the upload fails in the browser (often as a generic network error). In the Cloudflare dashboard: **R2 → your bucket → Settings → CORS policy**, or via Wrangler / the R2 API, set a policy like:

```json
[
  {
    "AllowedOrigins": [
      "http://localhost:3000",
      "https://fortunealebiosu.dev",
      "https://www.fortunealebiosu.dev",
      "https://*.vercel.app"
    ],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["Content-Type", "Content-Length"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

Notes:

- Include every origin that hosts `/admin` (local, production, and Vercel preview URLs). If your dashboard does not accept wildcards for `*.vercel.app`, add specific preview hostnames or temporarily use your production origin only while testing uploads locally.
- `PUT` and `Content-Type` are required for our presigned uploads; `GET`/`HEAD` help when verifying objects from the browser.
- CORS is separate from the bucket’s public access / custom domain settings used for reading media on the public site.

## Admin auth

Firebase was removed entirely. Firestore/Storage backed the old unprotected admin; Firebase Auth was never wired up. Admin is now protected by `ADMIN_PASSWORD` + a signed httpOnly cookie (`ADMIN_SESSION_SECRET`) via middleware on `/admin` and `/api/admin/*`. Mutating server actions (`create-project`, `edit-project`) and the CMS layout also check the session themselves, because server actions can be invoked outside middleware-matched paths on older Next.js releases.

## Caching / speed

Homepage uses Next.js ISR (`revalidate = 3600`) plus `unstable_cache` tagged `portfolio-content`. Admin writes call `revalidateTag` / `revalidatePath` so edits refresh the prerendered output without waiting for the visitor’s browser to hit MongoDB.

## Production auto-seed (once after merge)

`npm run build` runs `scripts/auto-seed-once.ts` **before** `next build`. That script is the only automatic seed path.

| Guard | Behavior |
| --- | --- |
| `VERCEL_ENV=production` | Required. Preview deploys, local `npm run build`, and non-Vercel builds skip entirely. |
| `MONGO_URI` or `MONGODB_URI` + full R2 set | If either is missing, the script logs and exits 0 **without** marking done, so a later production deploy can still seed. |
| Durable lock | `portfolio_meta` / `_id: bootstrap_seed`. Status `completed` → never re-seed (admin edits stay intact). Concurrent deploys see `running` and skip. Failed / stale locks can be retried. |
| Failures | Seed errors are logged and the lock is marked `failed`; the build always continues so the site still deploys (static fallback if collections are empty). |
| Homepage | Because seed runs **before** `next build`, the production SSG pass reads Mongo and prerenders seeded content instead of the static fallback. |
| Escape hatch | Set `SKIP_AUTO_SEED=1` on the Vercel project to disable auto-seed without code changes. |

**Before merging this PR**, ensure Production env on the Vercel project already has:

- `MONGO_URI` or `MONGODB_URI` (and optionally `MONGODB_DB`)
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL`
- `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (for `/admin` after go-live)

Those variables are reused as-is at build time — no need to copy secrets into GitHub Actions or elsewhere. Mark them available for **Production** builds (Vercel’s default). Preview can keep the same vars for admin testing; auto-seed still will not run there.

After a successful production seed, later deploys skip seeding and leave `portfolio_*` data alone. Use the manual CLI only for local/scratch databases or intentional re-upserts.

## Manual seed script

Idempotent upsert of the current static site content + optional R2 media upload (does **not** write the production `bootstrap_seed` lock):

```bash
# Safe: prints planned writes, touches nothing
npm run seed:portfolio -- --dry-run

# Write to the DB named by MONGO_URI / MONGODB_URI (and upload media to R2)
npm run seed:portfolio

# Upsert Mongo docs but keep local /assets/… URLs
npm run seed:portfolio -- --skip-media
```

Prefer a scratch database URI locally. Re-running upserts by `id` / `_id` and skips R2 keys that already exist, so it will not duplicate documents or objects.
