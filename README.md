# Calnivo

Free online calculators across finance, health, math, and everyday utilities — built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5**, **Tailwind CSS 4**, and **Bun**.

Production site: [https://calnivocalc.com](https://calnivocalc.com)

## Calculator Inventory (41 tools)

All counts are derived from `src/lib/calculators/registry.ts`:

- **Financial (16)**: mortgage, loan, auto-loan, interest, payment, retirement, amortization, investment, inflation, finance, compound-interest, uk-trading-allowance-tax, income-tax, salary, interest-rate, sales-tax
- **Health (9)**: bmi, calorie, body-fat, bmr, ideal-weight, pace, pregnancy, pregnancy-conception, due-date
- **Math (6)**: scientific, fraction, percentage, random-number, triangle, standard-deviation
- **Other (10)**: age, date, time, hours, gpa, grade, concrete, subnet, password-generator, conversion

## Architecture

- `src/app/` — Next.js 16 App Router pages (`/`, `/calculators`, `/calculators/[id]`, `/blog`, `/blog/[slug]`, `/methodology`, `/about`, `/disclaimer`, `/privacy`, `/terms`, `/contact`, and `sitemap.ts`).
- `src/lib/calculators/registry.ts` — Single source of truth for all 41 calculator definitions, categories, SEO metadata, formulas, and worked examples.
- `src/lib/calculators/indexability.ts` — Centralized `NOINDEX_CALCULATOR_IDS` policy (currently 22 indexable by site policy / 19 intentionally noindexed pending review).
- `src/lib/calculators/editorial/` — Long-form editorial guides (`batch-1.ts` through `batch-4.ts`, 16 guides) with `answerFirstFormula` and `answerFirstExample` overrides.
- `src/lib/calculators/math-engine.ts` & `finance-math.ts` — Pure TypeScript calculation functions.
- `src/lib/seo-config.ts` — Shared static page metadata, `BLOG_SLUGS`, and last-modified dates used by `src/app/sitemap.ts` and SEO checks.
- `public/robots.txt` — Single canonical robots file (with `Sitemap: https://calnivocalc.com/sitemap.xml`). There is intentionally no `src/app/robots.ts`.
- `tests/calculators.test.ts` — Registry-driven regression test suite covering all 41 calculator IDs, tax/date boundaries, and indexability/sitemap invariants.
- `scripts/validate-editorial.ts` — Content parity, metadata completeness, duplicate paragraph, and answer-first sync validator for all 16 editorial guides.
- `scripts/seo-check.ts` — Typed runtime SEO quality gate checking metadata uniqueness, brand suffix hygiene, indexability policy, sitemap set equality, blog directory parity, and `robots.txt` / `ads.txt`.
- `.github/workflows/ci.yml` — Automated CI pipeline running lint, typecheck, tests, editorial check, SEO check, and production build.
- `netlify.toml` — Netlify deployment config using `bun run build`, `@netlify/plugin-nextjs`, and 301 HTTP/`www` redirects.

## Commands

```bash
bun install --frozen-lockfile
bun run dev              # Start local dev server
bun run lint             # ESLint
bun run check:types      # TypeScript typecheck (tsc --noEmit)
bun run test             # Bun test suite (all 41 calculator IDs)
bun run check:editorial  # Editorial parity & metadata check (16 guides)
bun run check:seo        # Typed SEO, sitemap, robots & registry gate
bun run build            # Production Next.js build (use NODE_ENV=production)
bun run check:all        # Run lint, typecheck, tests, editorial, SEO & build
```
