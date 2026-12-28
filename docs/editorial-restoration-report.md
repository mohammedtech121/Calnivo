# Calnivo 16-Page Editorial Content Restoration — Pre-Deployment Report

**Date:** 26 December 2026  
**Repository:** `https://github.com/mohammedtech121/Calnivo` (`main`)  
**Base commit:** `49cd497`  
**Source document:** `Calnivo_Content_Rebuild_SEO_Research.pdf` (94 pages, snapshot dated 25 December 2026)

---

## A. Content Restoration Report

All 16 visitor-facing editorial articles were restored verbatim from the attached 94-page PDF into `src/lib/calculators/editorial/batch-1.ts` through `batch-4.ts`, replacing the previously summarized versions (~487–1,208 words each). Minor word-count differences relative to the PDF metadata table (95.4%–100.2%) reflect whitespace tokenization differences on fractions and hyphenated expressions (e.g., `37 7/16`); all sections, worked examples, FAQs, and verified HTTPS references are present.

| # | Page | Calculator ID | Source words (PDF) | Implemented words | Content parity | Sections | Cases | FAQs | Sources | Missing sections | Index status | Status |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| 1 | UK Trading Allowance | `uk-trading-allowance-tax` | 2,352 | 2,307 | 98.1% | 6/6 | 4/4 | 6/6 | 6/6 | None | INDEXED | PASS |
| 2 | Loan Grace Period | `payment` | 2,512 | 2,503 | 99.6% | 8/8 | 4/4 | 6/6 | 2/2 | None | NOINDEX | PASS |
| 3 | Weighted Average Interest Rate | `interest-rate` | 2,215 | 2,168 | 97.9% | 8/8 | 4/4 | 6/6 | 3/3 | None | NOINDEX | PASS |
| 4 | Daily Interest Between Dates | `interest` | 2,227 | 2,184 | 98.1% | 8/8 | 4/4 | 6/6 | 1/1 | None | INDEXED | PASS |
| 5 | Sales Tax and Discount | `sales-tax` | 2,325 | 2,299 | 98.9% | 8/8 | 4/4 | 6/6 | 3/3 | None | NOINDEX | PASS |
| 6 | Lean Bulk Calorie | `calorie` | 2,504 | 2,489 | 99.4% | 9/9 | 4/4 | 6/6 | 3/3 | None | INDEXED | PASS |
| 7 | U.S. Navy Body Fat | `body-fat` | 2,368 | 2,368 | 100.0% | 9/9 | 4/4 | 6/6 | 3/3 | None | NOINDEX | PASS |
| 8 | Negative Split Pace | `pace` | 2,258 | 2,227 | 98.6% | 8/8 | 4/4 | 6/6 | 1/1 | None | INDEXED | PASS |
| 9 | Cunningham BMR | `bmr` | 2,240 | 2,243 | 100.1% | 9/9 | 4/4 | 6/6 | 2/2 | None | NOINDEX | PASS |
| 10 | Successive Percentage Change | `percentage` | 2,275 | 2,231 | 98.1% | 10/10 | 4/4 | 6/6 | 1/1 | None | INDEXED | PASS |
| 11 | Tape Measure Fraction | `fraction` | 2,244 | 2,140 | 95.4% | 9/9 | 4/4 | 6/6 | 1/1 | None | NOINDEX | PASS |
| 12 | Combined Mean & Std Dev | `standard-deviation` | 2,389 | 2,393 | 100.2% | 10/10 | 4/4 | 6/6 | 2/2 | None | INDEXED | PASS |
| 13 | Night Shift Hours | `hours` | 2,314 | 2,255 | 97.5% | 9/9 | 4/4 | 6/6 | 3/3 | None | INDEXED | PASS |
| 14 | Retirement Age by DOB | `age` | 2,251 | 2,241 | 99.6% | 9/9 | 4/4 | 6/6 | 3/3 | None | INDEXED | PASS |
| 15 | Raise Cumulative GPA | `gpa` | 2,295 | 2,263 | 98.6% | 9/9 | 4/4 | 6/6 | 2/2 | None | NOINDEX | PASS |
| 16 | Concrete Square Footage | `concrete` | 2,364 | 2,340 | 99.0% | 9/9 | 5/5 | 6/6 | 3/3 | None | NOINDEX | PASS |

**Totals:** **36,651 / 37,133 words (98.7% parity across 16 pages)**  
**Cross-page duplicate paragraphs (>60 chars):** `0`  
**Internal editorial instructions leaked into prose:** `0`

### Verified content alterations (no silent changes)
1. **`bmr` (PDF arithmetic error corrected):** The PDF stated that for a 70 kg person, the difference between 20% body fat (56 kg FFM) and 25% body fat (52.5 kg FFM) is `4.5 kg` / `99 kcal/day`. The verified arithmetic is **`3.5 kg` / `77 kcal/day`** (`3.5 × 22 = 77`).
2. **`percentage` (PDF arithmetic error corrected):** The PDF stated `$500,000 × 1.08 × 1.06 × 1.04 ≈ $594,432` (`+18.89%`). The verified arithmetic is **`$595,296`** (**`+19.06%`**).
3. **`body-fat` (internal draft lines cleaned for factual accuracy):** Two internal draft sentences (`"The source draft originally proposed..."` and `"this rewritten copy is retargeted... Before publishing, the team must verify..."`) and FAQ #1 were rewritten into accurate visitor-facing prose explaining that the page defaults to the U.S. Navy circumference method while noting the separate optional Covert Bailey tab implemented in the calculator component.
4. **PDF math fallback glyphs & URL truncation restored:** Restored 21 `F5`-font inline math operators (`−`, `√`, `≈`) and fixed the truncated ACI concrete PDF URL (`https://www.concrete.org/Portals/0/Files/PDF/Previews/CCS-1(10)_web_preview.pdf`) by reading raw PDF bytes and matching annotation `/Rect` coordinates.
5. **Internal QA placeholder source links omitted:** Internal PDF bullet placeholders pointing to Calnivo's own live routes with draft instructions (`"verify live formula before publication"`, etc.) were excluded from the public Sources list.

---

## B. Technical Change Report

### Files modified
- `src/lib/calculators/editorial-types.ts` — Added optional `answerFirstFormula?: string` and `answerFirstExample?: string` fields (backward-compatible).
- `src/app/calculators/[id]/page.tsx` — Updated the server-rendered answer-first block to prefer `editorial?.answerFirstFormula || meta.seo?.formula` and `editorial?.answerFirstExample || meta.seo?.example`.
- `src/lib/calculators/editorial/batch-1.ts` — Restored full articles for `uk-trading-allowance-tax`, `payment`, `interest-rate`, `interest` (`lastReviewed: "2026-12-26"`).
- `src/lib/calculators/editorial/batch-2.ts` — Restored full articles for `sales-tax`, `calorie`, `body-fat`, `pace` (`lastReviewed: "2026-12-26"`).
- `src/lib/calculators/editorial/batch-3.ts` — Restored full articles for `bmr`, `percentage`, `fraction`, `standard-deviation` (`lastReviewed: "2026-12-26"`).
- `src/lib/calculators/editorial/batch-4.ts` — Restored full articles for `hours`, `age`, `gpa`, `concrete` (`lastReviewed: "2026-12-26"`).
- `src/lib/calculators/registry.ts` — Synced `description`, `seoTitle`, `seo.formula`, `seo.example`, `seo.method.formula` (where present), and `seo.lastReviewed` (`"2026-12-26"`) for all 16 calculators so `/calculators`, `/calculators/[id]`, `/methodology`, and `/sitemap.xml` stay consistent.

### New files created
- `scripts/validate-editorial.ts` — Repeatable parity, duplicate-content, forbidden-phrase, HTTPS source URL, answer-first sync, title/description uniqueness, and indexability validation script.
- `docs/EDITORIAL_RESTORATION_REPORT.md` — This pre-deployment report.
- `public/editorial-restoration-report.md` — Static public copy of this report.

### Explicitly unchanged
- `src/lib/calculators/indexability.ts` — **Unchanged** (all 19 IDs in `NOINDEX_CALCULATOR_IDS` intentionally preserved).
- Calculator URL structures, calculator IDs, underlying calculation components, design system, and dependencies — **Unchanged**.

### Answer-first formula & example mismatches resolved
All 16 answer-first cards (and `/methodology` formula cells) now match the restored article and were numerically verified in Bun:
- `bmr`: Replaced Mifflin-St Jeor with **Cunningham 1980 BMR (`500 + 22 × LBM`)** and **1991 REE (`370 + 21.6 × FFM`)** (`62 kg` → `1,864` / `1,709.2 kcal/day`).
- `calorie`: Replaced weight-loss `−500 kcal/day` with **Lean Bulk surplus + macros** (`2,450 + 200 = 2,650 kcal/day`; `70 kg` → `98–140 g` protein).
- `payment`: Added **grace-period capitalized & interest-only** formulas and example (`$18,000` @ `7.2%`, 6-mo grace → `$18,657.80`, `54 mo = $405.53`, `60 mo = $371.21`, `IO = $108.00/mo`).
- `interest-rate`: Replaced APR-solver-only formula with **balance-weighted average nominal rate** (`$8k@6.9%`, `$12k@12.4%`, `$5k@0%` → **`8.16%`** vs simple `6.43%`).
- `interest`: Replaced generic interest formula with **daily simple interest between dates (Actual/365 vs Actual/360)** (`$12,400` @ `8.75%`, 46 days → **`$136.74`** vs **`$138.64`**).
- `sales-tax`: Replaced basic add-tax formula with **sequential discounts + coupon + tax basis** (`$249` −15% −10% + 8.25% → **`$206.20`** / **`$206.21`**).
- `pace`: Replaced generic pace formula with **equal-half negative split planning** (`50:00` 10K, 1:00 split → `25:30` / `5:06/km` & `24:30` / `4:54/km`).
- `percentage`: Replaced basic `15% of 200` with **successive percentage multipliers** (`$120` +20% −20% → **`$115.20` / `−4%`**; `$500k` +8%/+6%/+4% → **`$595,296` / `+19.06%`**).
- `fraction`: Replaced `1/2 × 2/3` with **tape-measure fraction conversion & carry** (`6.6875 in = 6 11/16 in`; `37 7/16 + 2 13/16 = 40 1/4 in`; `0.70 in ≈ 11/16 in`).
- `standard-deviation`: Replaced raw-set example with **combined mean & SD across groups** (`M = 76.8`, `ssW = 1,080`, `ssB = 384`, `s² = 61`, `s = √61 ≈ 7.81`).
- `hours`: Replaced daytime shift with **overnight midnight rollover & unpaid break deduction** (`10:00 pm–6:30 am`, 30-min unpaid → `8.00 h`; `11:45 pm–7:15 am`, 20-min unpaid → `7.1667 h`).
- `age`: Replaced generic age example with **target retirement date by DOB & Feb 29 rollover** (`1967-11-14 + 65 = 2032-11-14`; U.S. SSA 1965 birth → FRA `67`).
- `gpa`: Replaced 3-course GPA with **raise cumulative GPA formula** (`2.85` @ `60 cr` → `3.20` after `30 cr` → **`3.90`** required GPA).
- `concrete`: Replaced `10×10` bag count with **square-footage slab area × thickness + yardage allowance** (`1,000 sq ft` @ 4 in = **`12.35 yd³`** / `13.21` w/ 7%; @ 6 in = **`18.52 yd³`** / `19.81` w/ 7%).
- `uk-trading-allowance-tax` & `body-fat`: Verified and synced wording (`£4,200` cash before operating costs vs `£3,200` taxable profit less tax & NI; Navy male `84/38/178 cm` → `15.65%`).

---

## C. Validation & Build Report

All checks below were actually executed against `/tmp/calnivo`:

| Check | Command | Exit | Result |
| --- | --- | ---: | --- |
| Editorial content & parity gate | `bun scripts/validate-editorial.ts` | `0` | **PASS** — 36,651 / 37,133 words (98.7%), 16/16 PASS, 0 duplicates, 0 internal phrases, 41/41 unique titles/descriptions |
| Existing SEO quality gate | `bun scripts/seo-check.ts` | `0` | **PASS** — "All SEO checks passed. No issues found." |
| TypeScript check | `tsc --noEmit -p tsconfig.json` | `0` | **PASS** — 0 errors |
| ESLint (full repo & modified files) | `eslint .` / `eslint <modified>` | `0` | **PASS** — 0 errors, 0 warnings |
| Production build (`NODE_ENV=production`) | `NODE_ENV=production next build` | `0` | **PASS** — Compiled in 11.8s, **67/67 static pages** prerendered in 2.2s |
| SSR HTML / JSON-LD / Sitemap audit | Parsed `.next/server/app/calculators/*.html`, `sitemap.xml.body`, `methodology.html` | `0` | **PASS** — 16/16 have exactly one `<h1>`, no double title suffix, valid canonical, valid JSON-LD (`FAQPage` + `BreadcrumbList`), answer-first formula, full prose & sources; 8 indexed appear in `/sitemap.xml` with `lastmod 2026-12-26`; 8 `noindex` excluded; `/methodology` renders all updated formulas |
| Automated unit tests | `bun test` | `1` | **N/A (0 test files)** — `No tests found!` (no `*.test.*` or `*.spec.*` files exist in the repository) |

> **Note on build environment:** Running `next build` with the container's default `NODE_ENV=development` triggered React 19's `/_global-error` prerender mismatch (`Cannot read properties of null (reading 'useContext')`). Running with standard `NODE_ENV=production` succeeded cleanly with exit code `0`.

---

## D. Outstanding Issues & Release Notes

1. **Intentional `noindex` policy (8 of 16 targets remain `noindex`):**  
   `src/lib/calculators/indexability.ts` (19 IDs total) was kept frozen as instructed.  
   - **Currently INDEXED (8):** `uk-trading-allowance-tax`, `interest`, `calorie`, `pace`, `percentage`, `standard-deviation`, `hours`, `age`.  
   - **Held NOINDEX (8):** `payment`, `interest-rate`, `sales-tax`, `body-fat`, `bmr`, `fraction`, `gpa`, `concrete`.  
   *Next step:* Review live rendered pages and decide whether to remove any of those 8 IDs from `NOINDEX_CALCULATOR_IDS` after human subject-matter QA and calculator default-tab alignment.
2. **Default calculator tab UX observation (documented, not changed):**  
   The live components for `payment`, `interest-rate`, `interest`, `sales-tax`, `pace`, `percentage`, `fraction`, `standard-deviation`, `age`, and `gpa` already implement the specialized modes (`grace`, `weighted`, `daily`, `discount`, negative split, successive, `tape`, `groups`, `retirement`, `raise`), **but default to their legacy standard tab on initial load**. `body-fat` defaults to `"navy"` (with optional `"covert"` tab) and `bmr` defaults to `"cunningham"`. Changing default tabs was held outside this content-restoration commit to avoid altering existing UI state without explicit approval.
3. **Optional Covert Bailey tab on `body-fat`:**  
   `src/components/calculator/health/body-fat.tsx` contains both `"navy"` (default) and `"covert"` tabs (`Smart Exercise`, 1994). The restored guide accurately discloses this rather than falsely claiming no Covert Bailey tab exists.
4. **Source format note:**  
   The prompt referenced `Calnivo_Content_Rebuild_SEO_Research.docx`, while the attached file provided in the workspace is `Calnivo_Content_Rebuild_SEO_Research.pdf` (94 pages). Content extraction used the attached PDF verbatim.
5. **No existing unit test suite:**  
   `bun test` currently reports `No tests found!`. Adding automated formula regression tests for the 16 calculators is recommended as a follow-up PR.
6. **External link & regulatory freshness:**  
   UK tax thresholds (2026/27 vs announced 2027/28 £3,000 allowance), U.S. Social Security FRA rules, U.S. FLSA break guidance, and state sales-tax publications should be re-verified whenever official legislation or guidance updates.
7. **Post-deployment Search Console check:**  
   Verify live canonicals, URL Inspection, and sitemap processing in Google Search Console after Netlify deploys this commit; monitor impressions without assuming immediate ranking changes.
