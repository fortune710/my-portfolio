# Fortune Alebiosu — Portfolio

Next.js (App Router) portfolio for [fortunealebiosu.dev](https://fortunealebiosu.dev).

The public UI lives under `src/components/portfolio/`. Content is loaded from MongoDB (`portfolio_*` collections) when available, with a static fallback so builds work without credentials. Media uploads use Cloudflare R2. See [docs/dynamic-content.md](docs/dynamic-content.md) for env vars, R2 setup, admin auth, and the seed script.

```bash
npm install
cp .env.example .env.local   # fill MONGO_URI / R2 / admin secrets as needed
npm run dev
```

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Seed (idempotent; use `--dry-run` first — do not aim write mode at production casually):

```bash
npm run seed:portfolio -- --dry-run
```
