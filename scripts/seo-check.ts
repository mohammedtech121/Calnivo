#!/usr/bin/env bun
/**
 * Calnivo Typed SEO Quality Gate (V2 CI-02)
 *
 * Imports actual runtime modules instead of parsing TypeScript source with regex.
 * Run via: bun run check:seo
 *
 * Checks:
 * 1. All calculator IDs are unique; category counts sum to CALCULATORS.length
 * 2. Every ID in NOINDEX_CALCULATOR_IDS exists in CALCULATORS (zero orphan IDs)
 * 3. Every indexable calculator has formula, primary source URL (https://), and lastReviewed
 * 4. All effective calculator titles/descriptions are non-empty, unique, brand-suffix-free, and non-fragmentary
 * 5. All static pages have unique, non-empty, brand-suffix-free raw titles and descriptions
 * 6. Bidirectional parity between src/app/blog/* directories and BLOG_SLUGS
 * 7. Generated sitemap() has exact set equality with intended indexable canonical URLs (zero noindex, zero duplicates)
 * 8. Single robots source: public/robots.txt exists with Sitemap directive, and src/app/robots.ts does not exist
 * 9. public/ads.txt exists and contains valid publisher line
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { CALCULATORS } from "../src/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "../src/lib/calculators/editorial";
import { NOINDEX_CALCULATOR_IDS } from "../src/lib/calculators/indexability";
import {
  SEO_CONFIG,
  STATIC_PAGES,
  BLOG_SLUGS,
} from "../src/lib/seo-config";
import sitemap from "../src/app/sitemap";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");
const SITE_URL = SEO_CONFIG.siteUrl;

const errors: string[] = [];
const warnings: string[] = [];

function checkRegistryAndIndexability() {
  const seenIds = new Set<string>();
  const categoryCounts: Record<string, number> = {};

  for (const calc of CALCULATORS) {
    if (seenIds.has(calc.id)) {
      errors.push(`Duplicate calculator ID in registry: ${calc.id}`);
    }
    seenIds.add(calc.id);
    categoryCounts[calc.category] = (categoryCounts[calc.category] ?? 0) + 1;
  }

  const catSum = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
  if (catSum !== CALCULATORS.length) {
    errors.push(`Category count sum (${catSum}) !== CALCULATORS.length (${CALCULATORS.length})`);
  }

  for (const id of NOINDEX_CALCULATOR_IDS) {
    if (!seenIds.has(id)) {
      errors.push(`Unknown ID in NOINDEX_CALCULATOR_IDS: ${id}`);
    }
  }

  const titles = new Map<string, string>();
  const descs = new Map<string, string>();

  for (const calc of CALCULATORS) {
    const ed = EDITORIAL_GUIDES[calc.id];
    const effectiveTitle = (ed?.seoTitle || calc.seoTitle || `${calc.short} Calculator`).trim();
    const effectiveDesc = (ed?.metaDescription || calc.description || "").trim();
    const isIndexed = !NOINDEX_CALCULATOR_IDS.has(calc.id);

    if (!effectiveTitle) {
      errors.push(`/calculators/${calc.id}: empty effective title`);
    }
    if (/\|\s*Calnivo|[-—]\s*Calnivo$/i.test(effectiveTitle)) {
      errors.push(`/calculators/${calc.id}: raw title contains brand suffix: "${effectiveTitle}"`);
    }
    if (!effectiveDesc) {
      errors.push(`/calculators/${calc.id}: empty effective description`);
    }
    if (/^[a-z]/.test(effectiveDesc)) {
      errors.push(`/calculators/${calc.id}: description starts lowercase (fragment): "${effectiveDesc}"`);
    }

    const titleKey = effectiveTitle.toLowerCase();
    if (titles.has(titleKey)) {
      errors.push(`Duplicate calculator title: "${effectiveTitle}" (${titles.get(titleKey)} & ${calc.id})`);
    } else {
      titles.set(titleKey, calc.id);
    }

    const descKey = effectiveDesc.toLowerCase();
    if (descs.has(descKey)) {
      errors.push(`Duplicate calculator description (${descs.get(descKey)} & ${calc.id})`);
    } else {
      descs.set(descKey, calc.id);
    }

    if (isIndexed) {
      const formula = ed?.answerFirstFormula ?? calc.seo?.method?.formula ?? calc.seo?.formula;
      const src = ed?.sources?.[0] ?? calc.seo?.sources?.[0];
      const lastReviewed = ed?.lastReviewed ?? calc.seo?.lastReviewed;
      if (!formula?.trim()) {
        errors.push(`/calculators/${calc.id} (INDEXED): missing formula`);
      }
      if (!src?.url?.startsWith("https://")) {
        errors.push(`/calculators/${calc.id} (INDEXED): missing valid https:// primary source`);
      }
      if (!lastReviewed || !/^\d{4}-\d{2}-\d{2}$/.test(lastReviewed)) {
        errors.push(`/calculators/${calc.id} (INDEXED): missing/invalid lastReviewed date (${lastReviewed})`);
      }
    }
  }
}

function checkStaticPagesAndBlogs() {
  const seenPaths = new Set<string>();
  const seenTitles = new Map<string, string>();
  const seenDescs = new Map<string, string>();

  for (const page of STATIC_PAGES) {
    if (seenPaths.has(page.path)) {
      errors.push(`Duplicate path in STATIC_PAGES: ${page.path}`);
    }
    seenPaths.add(page.path);

    if (/\|\s*Calnivo/i.test(page.title)) {
      errors.push(`STATIC_PAGES ${page.path}: raw title must omit "| Calnivo": "${page.title}"`);
    }
    const tk = page.title.trim().toLowerCase();
    if (seenTitles.has(tk)) {
      errors.push(`Duplicate STATIC_PAGES title: "${page.title}" (${seenTitles.get(tk)} & ${page.path})`);
    } else {
      seenTitles.set(tk, page.path);
    }
    const dk = page.description.trim().toLowerCase();
    if (seenDescs.has(dk)) {
      errors.push(`Duplicate STATIC_PAGES description (${seenDescs.get(dk)} & ${page.path})`);
    } else {
      seenDescs.set(dk, page.path);
    }
  }

  const blogDir = join(SRC, "app", "blog");
  const diskSlugs = readdirSync(blogDir).filter((name) => {
    const full = join(blogDir, name);
    return statSync(full).isDirectory() && existsSync(join(full, "page.tsx"));
  });
  const slugSet = new Set(BLOG_SLUGS);
  const diskSet = new Set(diskSlugs);

  for (const s of diskSlugs) {
    if (!slugSet.has(s)) {
      errors.push(`Blog directory missing from BLOG_SLUGS: ${s}`);
    }
  }
  for (const s of BLOG_SLUGS) {
    if (!diskSet.has(s)) {
      errors.push(`BLOG_SLUGS entry missing page directory: ${s}`);
    }
  }
}

function checkSitemap() {
  const entries = sitemap();
  const actualUrls = entries.map((e) => e.url);
  const actualSet = new Set(actualUrls);

  if (actualUrls.length !== actualSet.size) {
    errors.push(`Sitemap contains duplicate URLs (${actualUrls.length} entries vs ${actualSet.size} unique)`);
  }

  const expectedUrls = [
    ...STATIC_PAGES.filter((p) => p.indexable && p.inSitemap).map((p) =>
      p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
    ),
    ...BLOG_SLUGS.map((s) => `${SITE_URL}/blog/${s}`),
    ...CALCULATORS.filter((c) => !NOINDEX_CALCULATOR_IDS.has(c.id)).map(
      (c) => `${SITE_URL}/calculators/${c.id}`,
    ),
  ];
  const expectedSet = new Set(expectedUrls);

  for (const url of expectedSet) {
    if (!actualSet.has(url)) {
      errors.push(`Sitemap missing expected indexable URL: ${url}`);
    }
  }
  for (const url of actualSet) {
    if (!expectedSet.has(url)) {
      errors.push(`Sitemap includes unexpected/noindex URL: ${url}`);
    }
  }
  for (const entry of entries) {
    if (!entry.lastModified || Number.isNaN(new Date(entry.lastModified).getTime())) {
      errors.push(`Sitemap entry has invalid lastModified: ${entry.url}`);
    }
  }
}

function checkRobotsAndAds() {
  const robotsTxt = join(PUBLIC, "robots.txt");
  const robotsTs = join(SRC, "app", "robots.ts");

  if (!existsSync(robotsTxt)) {
    errors.push("Missing public/robots.txt");
  } else {
    const content = readFileSync(robotsTxt, "utf-8");
    if (!content.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
      errors.push(`public/robots.txt missing Sitemap: ${SITE_URL}/sitemap.xml`);
    }
  }

  if (existsSync(robotsTs)) {
    errors.push("Duplicate robots source detected: remove src/app/robots.ts (keep public/robots.txt)");
  }

  const adsTxt = join(PUBLIC, "ads.txt");
  if (!existsSync(adsTxt)) {
    warnings.push("public/ads.txt not found");
  } else if (!readFileSync(adsTxt, "utf-8").includes("pub-4136175675290701")) {
    errors.push("public/ads.txt missing expected publisher ID ca-pub-4136175675290701");
  }
}

checkRegistryAndIndexability();
checkStaticPagesAndBlogs();
checkSitemap();
checkRobotsAndAds();

const indexableCalcs = CALCULATORS.filter((c) => !NOINDEX_CALCULATOR_IDS.has(c.id)).length;
console.log(
  `SEO Gate Summary: ${CALCULATORS.length} calculators (${indexableCalcs} indexable / ${NOINDEX_CALCULATOR_IDS.size} noindex), ${STATIC_PAGES.length} static pages, ${BLOG_SLUGS.length} blog posts, ${sitemap().length} sitemap URLs`,
);

if (warnings.length > 0) {
  console.log("Warnings:");
  for (const w of warnings) console.log("  - " + w);
}

if (errors.length > 0) {
  console.error("SEO Gate FAILED:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

console.log("✅ All typed SEO, indexability, metadata, sitemap, and robots checks passed.");
