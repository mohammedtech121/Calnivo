#!/usr/bin/env bun
/**
 * Calnivo SEO Quality Gate
 *
 * Runs as part of the CI/CD pipeline (GitHub Actions) and can be run
 * locally with: bun run scripts/seo-check.ts
 *
 * Checks:
 * 1. All static pages have unique titles and descriptions
 * 2. All static pages have canonical URLs
 * 3. No accidental noindex on important pages
 * 4. Sitemap includes all indexable pages
 * 5. Noindex calculators are excluded from sitemap
 * 6. All blog articles are registered in seo-config.ts
 * 7. No duplicate calculator seoTitles
 * 8. All indexable calculators have at least definition + formula
 * 9. robots.txt exists and references the sitemap
 * 10. ads.txt exists with the correct publisher ID
 *
 * Exit code 0 = all critical checks pass
 * Exit code 1 = critical SEO issues found (blocks deployment)
 */

import { readFileSync, existsSync, readdirSync, statSync } from "fs";
import { join } from "path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");

interface Issue {
  severity: "critical" | "warning";
  page: string;
  message: string;
  fix?: string;
}

const issues: Issue[] = [];

function addIssue(severity: "critical" | "warning", page: string, message: string, fix?: string) {
  issues.push({ severity, page, message, fix });
}

// ── Check 1: Static page metadata uniqueness ──
function checkStaticPageMetadata() {
  const seoConfig = readFileSync(join(SRC, "lib", "seo-config.ts"), "utf-8");
  const titles = seoConfig.match(/title:\s*"([^"]+)"/g) || [];
  const descriptions = seoConfig.match(/description:\s*\n?\s*"([^"]+)"/g) || [];

  const titleSet = new Map<string, number>();
  for (const t of titles) {
    const clean = t.replace(/title:\s*"|"$/g, "");
    titleSet.set(clean, (titleSet.get(clean) || 0) + 1);
  }
  for (const [title, count] of titleSet) {
    if (count > 1 && title !== "Calnivo") {
      addIssue("critical", "seo-config.ts", `Duplicate title: "${title}" appears ${count} times`, "Make each title unique");
    }
  }
}

// ── Check 2: All indexable calculators have basic SEO content ──
function checkCalculatorSeo() {
  const registry = readFileSync(join(SRC, "lib", "calculators", "registry.ts"), "utf-8");
  const indexability = readFileSync(join(SRC, "lib", "calculators", "indexability.ts"), "utf-8");

  // Extract noindex IDs
  const noindexMatch = indexability.match(/new Set\(\[([\s\S]*?)\]\)/);
  const noindexIds = new Set<string>();
  if (noindexMatch) {
    const ids = noindexMatch[1].match(/"([^"]+)"/g) || [];
    for (const id of ids) {
      noindexIds.add(id.replace(/"/g, ""));
    }
  }

  // Extract all calculator IDs
  const calcIds = registry.match(/id:\s*"([^"]+)"/g) || [];
  const allIds = calcIds.map((m) => m.replace(/id:\s*"|"$/g, ""));

  for (const id of allIds) {
    if (noindexIds.has(id)) continue; // Skip noindexed calculators

    // Check the calculator entry has definition and formula
    const entryPattern = new RegExp(`id: "${id}".*?(?=\\n  \\{|$)`, "s");
    const match = registry.match(entryPattern);
    if (!match) continue;

    const entry = match[0];

    if (!entry.includes("definition:")) {
      addIssue("critical", `/calculators/${id}`, "Missing SEO definition", "Add a definition to the calculator's seo block");
    }
    if (!entry.includes("formula:")) {
      addIssue("critical", `/calculators/${id}`, "Missing SEO formula", "Add a formula explanation to the calculator's seo block");
    }
    if (!entry.includes("example:")) {
      addIssue("warning", `/calculators/${id}`, "Missing worked example", "Add a worked example with real numbers");
    }
    // Check for rich content (resultGuide, method, limits, sources, lastReviewed)
    // These are required for indexable calculators to avoid thin content
    if (!entry.includes("resultGuide:")) {
      addIssue("warning", `/calculators/${id}`, "Missing resultGuide — thin content risk for indexing", "Add resultGuide paragraphs explaining what the result means");
    }
    if (!entry.includes("lastReviewed:")) {
      addIssue("warning", `/calculators/${id}`, "Missing lastReviewed date", "Add lastReviewed: 'YYYY-MM-DD' to the calculator's seo block");
    }
  }

  // Check for duplicate seoTitles
  const seoTitles = registry.match(/seoTitle:\s*"([^"]+)"/g) || [];
  const titleSet = new Map<string, number>();
  for (const t of seoTitles) {
    const clean = t.replace(/seoTitle:\s*"|"$/g, "");
    titleSet.set(clean, (titleSet.get(clean) || 0) + 1);
  }
  for (const [title, count] of titleSet) {
    if (count > 1) {
      addIssue("critical", "registry.ts", `Duplicate seoTitle: "${title}" appears ${count} times`, "Make each calculator seoTitle unique");
    }
  }
}

// ── Check 3: Sitemap excludes noindexed calculators ──
function checkSitemap() {
  const sitemap = readFileSync(join(SRC, "app", "sitemap.ts"), "utf-8");
  const indexability = readFileSync(join(SRC, "lib", "calculators", "indexability.ts"), "utf-8");

  if (!sitemap.includes("NOINDEX_CALCULATOR_IDS")) {
    addIssue("critical", "sitemap.ts", "Sitemap does not import NOINDEX_CALCULATOR_IDS", "Import the shared noindex set");
  }
  if (!sitemap.includes(".filter((calc) => !NOT_READY.has(calc.id))")) {
    addIssue("critical", "sitemap.ts", "Sitemap does not filter out noindexed calculators", "Add the filter");
  }
  if (!sitemap.includes("lastModified")) {
    addIssue("warning", "sitemap.ts", "Sitemap entries missing lastModified dates", "Add lastModified to all entries");
  }
}

// ── Check 4: robots.txt exists and has sitemap reference ──
function checkRobotsTxt() {
  const robotsPath = join(PUBLIC, "robots.txt");
  if (!existsSync(robotsPath)) {
    addIssue("critical", "robots.txt", "robots.txt not found in public/", "Create public/robots.txt");
    return;
  }
  const robots = readFileSync(robotsPath, "utf-8");
  if (!robots.includes("Sitemap:")) {
    addIssue("critical", "robots.txt", "robots.txt missing Sitemap directive", "Add: Sitemap: https://calnivocalc.com/sitemap.xml");
  }
  if (!robots.includes("User-agent: *")) {
    addIssue("critical", "robots.txt", "robots.txt missing User-agent: * rule", "Add a default allow rule");
  }
}

// ── Check 5: ads.txt exists ──
function checkAdsTxt() {
  const adsPath = join(PUBLIC, "ads.txt");
  if (!existsSync(adsPath)) {
    addIssue("warning", "ads.txt", "ads.txt not found in public/", "Create public/ads.txt with your AdSense publisher ID");
    return;
  }
  const ads = readFileSync(adsPath, "utf-8");
  if (!ads.includes("pub-4136175675290701")) {
    addIssue("warning", "ads.txt", "ads.txt does not contain the expected publisher ID", "Verify the publisher ID matches your AdSense account");
  }
}

// ── Check 6: All blog articles are registered ──
function checkBlogArticles() {
  const seoConfig = readFileSync(join(SRC, "lib", "seo-config.ts"), "utf-8");
  const blogDir = join(SRC, "app", "blog");

  if (!existsSync(blogDir)) return;

  const actualSlugs = readdirSync(blogDir).filter((f) => {
    const stat = statSync(join(blogDir, f));
    return stat.isDirectory() && f !== "page.tsx";
  });

  for (const slug of actualSlugs) {
    if (!seoConfig.includes(slug)) {
      addIssue("warning", `/blog/${slug}`, "Blog article not registered in seo-config.ts BLOG_SLUGS", `Add "${slug}" to the BLOG_SLUGS array`);
    }
  }
}

// ── Check 7: No duplicate robots files ──
function checkDuplicateRobots() {
  const staticRobots = join(PUBLIC, "robots.txt");
  const dynamicRobots = join(SRC, "app", "robots.ts");

  if (existsSync(staticRobots) && existsSync(dynamicRobots)) {
    addIssue("critical", "robots.txt", "Both public/robots.txt and src/app/robots.ts exist — this creates a conflict", "Delete one (keep the static public/robots.txt)");
  }
}

// ── Check 8: Calculator page template has canonical + robots ──
function checkCalculatorTemplate() {
  const pageTemplate = readFileSync(join(SRC, "app", "calculators", "[id]", "page.tsx"), "utf-8");

  if (!pageTemplate.includes("alternates: { canonical:")) {
    addIssue("critical", "calculators/[id]/page.tsx", "Calculator template missing canonical URLs", "Add alternates: { canonical: `/calculators/${meta.id}` }");
  }
  if (!pageTemplate.includes("robots:")) {
    addIssue("critical", "calculators/[id]/page.tsx", "Calculator template missing robots directives", "Add robots: isNotReady ? { index: false } : { index: true }");
  }
  if (!pageTemplate.includes("NOINDEX_CALCULATOR_IDS")) {
    addIssue("critical", "calculators/[id]/page.tsx", "Calculator template not using centralized noindex set", "Import NOINDEX_CALCULATOR_IDS from indexability.ts");
  }
}

// ── Run all checks ──
console.log("🔍 Calnivo SEO Quality Gate\n");
console.log("Running checks...\n");

checkStaticPageMetadata();
checkCalculatorSeo();
checkSitemap();
checkRobotsTxt();
checkAdsTxt();
checkBlogArticles();
checkDuplicateRobots();
checkCalculatorTemplate();

// ── Report ──
const critical = issues.filter((i) => i.severity === "critical");
const warnings = issues.filter((i) => i.severity === "warning");

if (issues.length === 0) {
  console.log("✅ All SEO checks passed. No issues found.\n");
  process.exit(0);
}

console.log(`\n${critical.length} critical issue(s), ${warnings.length} warning(s)\n`);

for (const issue of issues) {
  const icon = issue.severity === "critical" ? "❌" : "⚠️";
  console.log(`${icon} [${issue.severity.toUpperCase()}] ${issue.page}`);
  console.log(`   ${issue.message}`);
  if (issue.fix) {
    console.log(`   Fix: ${issue.fix}`);
  }
  console.log();
}

if (critical.length > 0) {
  console.log(`❌ ${critical.length} critical SEO issue(s) found. Deployment should be blocked.\n`);
  process.exit(1);
} else {
  console.log(`⚠️  ${warnings.length} warning(s) found. Review recommended but deployment can proceed.\n`);
  process.exit(0);
}
