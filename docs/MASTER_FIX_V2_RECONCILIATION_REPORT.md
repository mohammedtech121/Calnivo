# Calnivo Complete Master Fix Document V2 + V2.1 — Reconciliation Report

Date: 2026-12-26
Base commit: `70b95b6` (branch `main`)
Repository: `https://github.com/mohammedtech121/Calnivo`

> This report separates **repository-verified fixes** from **live GSC / Netlify owner actions** that cannot be confirmed from source code alone.

## 1. Executive Summary of Changes Applied

1. **META-01 / META-02 / META-03 — Repaired all 16 editorial & registry titles/descriptions**:
   - Restored exact, brand-free `seoTitle` and full-sentence `metaDescription` across all 16 records in `src/lib/calculators/editorial/batch-1.ts` .. `batch-4.ts` (eliminating 11 blank titles, 5 garbled/truncated titles including `payment`, `pace`, `percentage`, `fraction`, `standard-deviation`, and 14 lowercase-fragment descriptions).
   - Synced all 16 `seoTitle` values in `src/lib/calculators/registry.ts`.
   - Stripped `" | Calnivo"` from raw `STATIC_PAGES` titles in `src/lib/seo-config.ts` (`/privacy`, `/terms`, `/contact`).
2. **CALC-02 / CALC-03 — Fixed confirmed numerical & tax-bracket errors**:
   - **IRS Rev. Proc. 2025-32 (2026 Federal Brackets) — P0 code fix** in both `src/lib/calculators/finance-math.ts` and `src/components/calculator/financial/income-tax.tsx`:
     - Married Filing Jointly 35% ceiling: `$1,281,300` → `$768,700`
     - Head of Household: 10% `$17,650` → `$17,700`, 24% `$201,775` → `$201,750`, 32% `$256,225` → `$256,200`
   - **Registry prose corrections** (`src/lib/calculators/registry.ts`):
     - `mortgage` (line 214): `"$320,000 home"` → `"$320,000 loan"`, 5.5% 30y interest `~$333,000` → `~$334,093` (`$334,092.93`)
     - `loan` (line 307): 72m payment `$456.33` → `$456.87`, interest `$7,855.76` → `$7,894.44`, diff vs 60m `$1,352.97` → `$1,391.65`
     - `interest` (line 497): `$10k + $250/mo @ 7% 20y` `$150,425` → `$170,619` (end-of-month)
     - `investment` (line 763): lump sum `$40,389.40` → `$40,387.39`, `+$300/mo` `"roughly $191,000"` → `$196,665.39` (end-of-month)
     - `compound-interest` (lines 1036–1037): daily vs monthly `$13` → `$55 ($54.55)`, clarified `$10k + $250/mo @ 7%` 20y (`$170,619`) vs 30y (`$386,158`)
     - `bmi` (lines 1405 & 1419): unified 175 cm healthy range to `56.7–76.3 kg (125–168 lb)`
     - `ideal-weight` (line 1687): Robinson male constant `50 + 1.9×9` → `52 + 1.9×9 = 69.1 kg`
3. **IDX-03 / CONTENT-01 — Methodology truthfulness**:
   - `src/app/methodology/page.tsx` now imports `EDITORIAL_GUIDES`, reads editorial primary source / answer-first formula / `lastReviewed` fallback, renders a 4-stat summary bar (`41 total / 22 indexable by policy / 19 noindexed by policy / 16 long-form guides`), distinguishes site policy from live GSC index status, eliminates blank `—` cells, updates steps 2–3 to describe the real `bun test` + CI pipeline, and records the `2026-12-26` corrections log entry.
4. **IDX-04 / META-04 / CONTENT-05 — Single source of truth, counts, disclaimer, README**:
   - `src/app/sitemap.ts` now derives all 45 URLs deterministically from `STATIC_PAGES`, `BLOG_SLUGS`, `CALCULATORS`, and `NOINDEX_CALCULATOR_IDS` with content-specific `lastModified` dates.
   - Replaced hardcoded `41` with `CALCULATORS.length` in `src/app/layout.tsx`, `src/app/calculators/page.tsx`, and `src/components/home/HomePage.tsx`.
   - Updated `src/app/disclaimer/page.tsx` to `Last updated: December 2026` with a link to `/methodology`.
   - Rewrote `README.md` to match the actual Next.js 16 App Router architecture, 41 calculators (16 financial, 9 health, 6 math, 10 other), `public/robots.txt`, tests, validators, and CI workflow.
5. **CALC-01 / CI-01 / CI-02 — Automated tests, typed SEO gate & CI workflow**:
   - Created `tests/calculators.test.ts` keyed by all 41 calculator IDs (with completeness assertion), V2 high-risk regression tests, IRS 2025/2026 & UK 2026/27 + Scottish boundary tests, and sitemap/indexability/metadata invariants.
   - Upgraded `scripts/validate-editorial.ts` to enforce non-empty, brand-free `seoTitle` and full-sentence `metaDescription`.
   - Rewrote `scripts/seo-check.ts` with typed runtime imports (no fragile regex source parsing).
   - Added `check:types`, `check:seo`, `check:editorial`, `check:all` to `package.json`.
   - Added `.github/workflows/ci.yml` running lint, typecheck, tests, editorial check, SEO check, and production build.

## 2. V2.1 Reconciliation of All 8 GSC "Excluded by noindex" URLs

| # | GSC URL | Last Crawled (V2.1) | Current Repo Policy | Resolution |
| --- | --- | --- | --- | --- |
| 1 | `/calculators/finance` | Dec 22, 2026 | `NOINDEX` | Intentional — no long-form editorial rewrite yet |
| 2 | `/calculators/subnet` | Dec 21, 2026 | `NOINDEX` | Intentional — no long-form editorial rewrite yet |
| 3 | `/calculators/gpa` | Dec 20, 2026 | `NOINDEX` | Editorial guide complete (2026-12-26) & metadata repaired; kept noindex pending owner readiness review |
| 4 | `/calculators/payment` | Dec 20, 2026 | `NOINDEX` | Editorial guide complete (2026-12-26) & garbled title/lead repaired; kept noindex pending owner readiness review |
| 5 | `/calculators/ideal-weight` | Dec 17, 2026 | `NOINDEX` | Intentional — Robinson constant typo fixed; no long-form editorial rewrite yet |
| 6 | `/calculators/conversion` | Dec 15, 2026 | `NOINDEX` | Intentional — no long-form editorial rewrite yet |
| 7 | `/calculators/interest` | Dec 11, 2026 | **`INDEX`** | **Distinct from `interest-rate`** (Daily Interest Between Two Dates, NOT an alias/redirect). Currently `index,follow`, included in `sitemap.xml`, editorial guide complete (2026-12-26). Request live URL Inspection in GSC after deploy. |
| 8 | `/calculators/bmr` | Dec 9, 2026 | `NOINDEX` | Editorial guide complete (2026-12-26) & metadata repaired; kept noindex pending owner readiness review |

Note: `/calculators/interest-rate` (Weighted Average Interest Rate) is a separate calculator ID and remains `NOINDEX` in `NOINDEX_CALCULATOR_IDS`.

## 3. Complete 41-Calculator Indexability Inventory

| ID | URL | Category | Policy | Editorial | Last Reviewed | Primary Source | GSC V2.1 | Rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `mortgage` | `/calculators/mortgage` | financial | INDEX | No | 2026-11-17 | CFPB — Owning a home: mortgage basics | — | Meets policy gate (formula, primary source, lastReviewed) |
| `loan` | `/calculators/loan` | financial | INDEX | No | 2026-11-17 | CFPB — What is the difference between interest rate and APR? | — | Meets policy gate (formula, primary source, lastReviewed) |
| `auto-loan` | `/calculators/auto-loan` | financial | INDEX | No | 2026-11-17 | FTC — Understanding how auto loans work | — | Meets policy gate (formula, primary source, lastReviewed) |
| `interest` | `/calculators/interest` | financial | INDEX | YES (long-form) | 2026-12-26 | Consumer Financial Protection Bureau - Student loan interest accrual and capitalization overview | Excluded by noindex (Dec 11, 2026) — now INDEXED by policy | Meets policy gate (formula, primary source, lastReviewed) |
| `payment` | `/calculators/payment` | financial | NOINDEX | YES (long-form) | 2026-12-26 | Consumer Financial Protection Bureau - Tips for paying off student loans more easily | Excluded by noindex (Dec 20, 2026) | Editorial guide present; held pending owner readiness review & release gate |
| `retirement` | `/calculators/retirement` | financial | INDEX | No | 2026-11-17 | CFPB — Retirement planning | — | Meets policy gate (formula, primary source, lastReviewed) |
| `amortization` | `/calculators/amortization` | financial | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `investment` | `/calculators/investment` | financial | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `inflation` | `/calculators/inflation` | financial | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `finance` | `/calculators/finance` | financial | NOINDEX | No | — | — | Excluded by noindex (Dec 22, 2026) | No long-form editorial rewrite yet; intentionally noindexed |
| `income-tax` | `/calculators/income-tax` | financial | INDEX | No | 2026-11-17 | IRS — Rev. Proc. 2025-32 (2026 inflation adjustments) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `compound-interest` | `/calculators/compound-interest` | financial | INDEX | No | 2026-11-17 | SEC — Compound interest calculator | — | Meets policy gate (formula, primary source, lastReviewed) |
| `uk-trading-allowance-tax` | `/calculators/uk-trading-allowance-tax` | financial | INDEX | YES (long-form) | 2026-12-26 | HMRC - Tax-free allowances on property and trading income | — | Meets policy gate (formula, primary source, lastReviewed) |
| `salary` | `/calculators/salary` | financial | INDEX | No | 2026-12-23 | U.S. Department of Labor — Overtime Pay (FLSA) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `interest-rate` | `/calculators/interest-rate` | financial | NOINDEX | YES (long-form) | 2026-12-26 | Federal Student Aid - 5 Things to Know Before Consolidating Federal Student Loans | — | Editorial guide present; held pending owner readiness review & release gate |
| `sales-tax` | `/calculators/sales-tax` | financial | NOINDEX | YES (long-form) | 2026-12-26 | California Department of Tax and Fee Administration - Publication 113, Coupons, Discounts, and Rebates | — | Editorial guide present; held pending owner readiness review & release gate |
| `bmi` | `/calculators/bmi` | health | INDEX | No | 2026-11-17 | CDC — About adult BMI | — | Meets policy gate (formula, primary source, lastReviewed) |
| `calorie` | `/calculators/calorie` | health | INDEX | YES (long-form) | 2026-12-26 | International Society of Sports Nutrition - Position Stand: Protein and Exercise | — | Meets policy gate (formula, primary source, lastReviewed) |
| `body-fat` | `/calculators/body-fat` | health | NOINDEX | YES (long-form) | 2026-12-26 | Human Performance Resources by CHAMP - How the Military Measures Body Composition | — | Editorial guide present; held pending owner readiness review & release gate |
| `bmr` | `/calculators/bmr` | health | NOINDEX | YES (long-form) | 2026-12-26 | Cunningham JJ - A reanalysis of the factors influencing basal metabolic rate in normal adults (1980) | Excluded by noindex (Dec 9, 2026) | Editorial guide present; held pending owner readiness review & release gate |
| `ideal-weight` | `/calculators/ideal-weight` | health | NOINDEX | No | — | — | Excluded by noindex (Dec 17, 2026) | No long-form editorial rewrite yet; intentionally noindexed |
| `pace` | `/calculators/pace` | health | INDEX | YES (long-form) | 2026-12-26 | USA Track & Field - Running resources and athlete education | — | Meets policy gate (formula, primary source, lastReviewed) |
| `pregnancy` | `/calculators/pregnancy` | health | INDEX | No | 2026-11-17 | ACOG — Methods for estimating the due date (Committee Opinion 700) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `pregnancy-conception` | `/calculators/pregnancy-conception` | health | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `due-date` | `/calculators/due-date` | health | INDEX | No | 2026-12-23 | ACOG — Methods for Estimating the Due Date (Committee Opinion No. 700) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `scientific` | `/calculators/scientific` | math | INDEX | No | 2026-12-23 | NIST — Digital Library of Mathematical Functions (Elementary Functions) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `fraction` | `/calculators/fraction` | math | NOINDEX | YES (long-form) | 2026-12-26 | NIST - The International System of Units (SI), exact inch-to-millimetre conversion context | — | Editorial guide present; held pending owner readiness review & release gate |
| `percentage` | `/calculators/percentage` | math | INDEX | YES (long-form) | 2026-12-26 | Khan Academy - Key ideas: Percent increase and decrease | — | Meets policy gate (formula, primary source, lastReviewed) |
| `random-number` | `/calculators/random-number` | math | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `triangle` | `/calculators/triangle` | math | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `standard-deviation` | `/calculators/standard-deviation` | math | INDEX | YES (long-form) | 2026-12-26 | University of Queensland - Statistics lecture, pooling standard deviations (for the distinct pooled-SD concept) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `age` | `/calculators/age` | other | INDEX | YES (long-form) | 2026-12-26 | U.S. Social Security Administration - Retirement Age Calculator | — | Meets policy gate (formula, primary source, lastReviewed) |
| `date` | `/calculators/date` | other | NOINDEX | No | — | — | — | No long-form editorial rewrite yet; intentionally noindexed |
| `time` | `/calculators/time` | other | INDEX | No | 2026-12-23 | NIST — SI Units: Time (Second, Minute, Hour Definitions) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `hours` | `/calculators/hours` | other | INDEX | YES (long-form) | 2026-12-26 | U.S. Department of Labor - Fact Sheet #22: Hours Worked Under the FLSA | — | Meets policy gate (formula, primary source, lastReviewed) |
| `gpa` | `/calculators/gpa` | other | NOINDEX | YES (long-form) | 2026-12-26 | Elon University Office of the Registrar - GPA Calculation Formula | Excluded by noindex (Dec 20, 2026) | Editorial guide present; held pending owner readiness review & release gate |
| `grade` | `/calculators/grade` | other | INDEX | No | 2026-11-17 | U.S. Department of Education — Grading and Reporting | — | Meets policy gate (formula, primary source, lastReviewed) |
| `concrete` | `/calculators/concrete` | other | NOINDEX | YES (long-form) | 2026-12-26 | American Concrete Institute - ACI 360R Guide to Design of Slabs-on-Ground | — | Editorial guide present; held pending owner readiness review & release gate |
| `subnet` | `/calculators/subnet` | other | NOINDEX | No | — | — | Excluded by noindex (Dec 21, 2026) | No long-form editorial rewrite yet; intentionally noindexed |
| `password-generator` | `/calculators/password-generator` | other | INDEX | No | 2026-12-23 | NIST SP 800-63B — Digital Identity Guidelines (Authentication & Passwords) | — | Meets policy gate (formula, primary source, lastReviewed) |
| `conversion` | `/calculators/conversion` | other | NOINDEX | No | — | — | Excluded by noindex (Dec 15, 2026) | No long-form editorial rewrite yet; intentionally noindexed |

## 4. V2 Status Matrix

| ID | Status | Notes |
| --- | --- | --- |
| IDX-01 | RECONCILED (owner GSC check pending) | All 8 V2.1 URLs mapped above; `/calculators/interest` vs `interest-rate` resolved |
| IDX-02 | VERIFIED | All 41 IDs inventoried; 19 intentional `NOINDEX_CALCULATOR_IDS` kept unchanged |
| IDX-03 | FIXED | `methodology/page.tsx` uses runtime counts, `EDITORIAL_GUIDES`, zero `—` placeholders |
| IDX-04 | FIXED | `sitemap.ts` derived from `STATIC_PAGES` + `BLOG_SLUGS` + `CALCULATORS` + `NOINDEX_CALCULATOR_IDS` |
| IDX-05 | VERIFIED (build HTML) | All 64 rendered static HTML routes verified self-canonical & matching `robots` |
| IDX-06 | OWNER ACTION (GSC/Netlify) | Export the 3 redirect URLs from GSC and test live HTTP/www/path redirect chains |
| META-01 | FIXED | Zero duplicated `| Calnivo | Calnivo` across all 64 rendered HTML pages |
| META-02 | FIXED | All 16 editorial `seoTitle` & `metaDescription` entries restored verbatim |
| META-03 | FIXED | `payment` title & lead restored and verified in rendered HTML |
| META-04 | FIXED | `CALCULATORS.length` used in `layout.tsx`, `calculators/page.tsx`, `HomePage.tsx`; `README.md` updated |
| META-05 | VERIFIED | Canonical, title, description, robots verified across static/blog/calculator routes |
| CONTENT-01 | FIXED | Policy vs GSC counts distinguished; real test/CI workflow described |
| CONTENT-02 | VERIFIED | 16/16 pass `bun run check:editorial` (36,651 / 37,133 words, 98.7% parity, 0 duplicate paragraphs) |
| CONTENT-03 | VERIFIED (22 indexed) | All 22 indexable calculators have formula, https:// source, and `lastReviewed` |
| CONTENT-04 | UNCHANGED / CONSISTENT | Existing founder attribution kept intact |
| CONTENT-05 | FIXED | Disclaimer updated to December 2026 + `/methodology` link; IRS 2026 brackets fixed |
| CONTENT-06 | DEFERRED / LOW | No duplicate cross-page paragraphs >60 chars; template-level duplication audit optional |
| CALC-01 | FIXED | `tests/calculators.test.ts` covers all 41 IDs with completeness assertion |
| CALC-02 | FIXED | All 9 registry prose discrepancies corrected & verified against Bun math |
| CALC-03 | FIXED | IRS 2025/2026 (including Rev. Proc. 2025-32 fixes) & UK 2026/27 + Scottish bands tested |
| UX-01 / UX-02 | OWNER / BROWSER QA | Recommend live browser keyboard/accessibility/mobile audit on production deploy |
| TECH-01..04 | OWNER / PROD | Live CWV, Netlify deploy SHA check, live response headers/CSP, and consent network trace require live access |
| LINK-01..03 | VERIFIED (dirs/sitemap) | Bidirectional parity between 14 `src/app/blog/*` dirs and `BLOG_SLUGS` verified |
| CI-01 | FIXED | `package.json` scripts + `.github/workflows/ci.yml` added |
| CI-02 | FIXED | `scripts/seo-check.ts` rewritten using typed runtime imports |
| CI-03 | OWNER ACTION | Configure branch protection requiring CI workflow checks & record Netlify rollback deploy IDs |

## 5. Verification Command Results (Executed 2026-12-26)

- `bun run check:types` (`tsc --noEmit`): **PASS** (exit 0)
- `bun run test`: **PASS** — 46 pass, 0 fail, 235 `expect()` calls
- `bun run check:editorial`: **PASS** — 16/16 pages PASS, 36,651 / 37,133 words (98.7% parity), 0 duplicate paragraphs
- `bun run check:seo`: **PASS** — 41 calculators (22 indexable / 19 noindex), 9 static pages, 14 blog posts, 45 sitemap URLs
- `bun run lint`: **PASS** (exit 0)
- `NODE_ENV=production bun run build`: **PASS** — 67/67 static pages generated
- Rendered HTML audit (`.next/server/app/`): **PASS** — 64/64 routes self-canonical, zero duplicate brand suffix, exact `robots` parity, 45 `sitemap.xml` URLs, zero `—` placeholders in `methodology.html`
