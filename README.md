# The Accompanist Guidebook

A video course for musical theatre performers: choose and cut your songs,
prepare your music, deliver your tempo, and collaborate with the audition
pianist and panel with confidence. Taught from the accompanist's bench by
Daniele Buatti.

Live site: https://theauditionguidebook.vercel.app (see `NEXT_PUBLIC_APP_URL`)

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS (brand tokens in `src/globals.css`: navy · periwinkle · mauve)
- Neon (Postgres + Drizzle ORM) and Neon Auth
- Stripe (one-time course purchase, webhook unlocks access)
- Vitest + Testing Library, ESLint

## Develop

```bash
pnpm install
cp .env.local.example .env.local   # if present; otherwise copy keys from Vercel
pnpm dev
```

Requires Node `>=22.19.0` (see `.nvmrc` / `engines`).

## Health checks

```bash
pnpm typecheck   # tsc --noEmit
pnpm lint        # eslint .
pnpm test        # vitest run (82 tests)
pnpm build       # next build
```

All four must pass before committing. `scripts/smoke-test.sh` exercises the
running app end to end.

## Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Sales page: hero, what you'll master, live curriculum preview, journey (3 levels), fit check, instructor, guarantee, FAQ, email capture, pricing CTA |
| `/guides` + `/guides/<slug>` | Free SEO audition guides (public, indexed in `sitemap.ts`) |
| `/preview/<module>/<lesson>` | Free preview lessons linked from the sales page |
| `/auth/*`, `/account/*` | Sign-in/up and account settings (Neon Auth) |
| `/welcome` | Post-purchase welcome letter + continue-learning CTA (also the paywall landing for unpaid signed-in users) |
| `/modules` | Course curriculum hub: overall progress, continue-learning card, levels → modules → lessons |
| `/modules/<module>` | Module overview |
| `/modules/<module>/<lesson>` | Lesson player + notes + resources, prev/next, mark-complete |
| `/modules/resources` | Tools & resources page |
| `/admin/*` | Admin only: dashboard, content/modules, users, leads, assistant, strategy, health |
| `/privacy`, `/terms` | Legal |

Course chrome: `CourseHeader` (curriculum hub pages) and the reading layout
in `src/app/modules/[moduleSlug]/layout.tsx` (lesson pages, with the
`CurriculumNav` sidebar/sheet). Unpaid, non-admin users are gated by
`PaywallGate` / `CourseShell` and redirected to `/welcome`.

## Content notes

- Course content lives in the database and is managed in `/admin`; the sales
  page curriculum preview and stats (`getPublicCourseStats`) read live
  published content, so unpublished modules never appear publicly.
- Prices come from Stripe at runtime (`getCoursePrice`); nothing about price
  is hardcoded in copy except via that helper.

## Ship

Push to `main`; Vercel deploys from there. Keep typecheck, lint, tests, and
build green.
