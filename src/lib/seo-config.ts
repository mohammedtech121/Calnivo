/**
 * Centralized SEO configuration for Calnivo.
 *
 * Single source of truth for SEO metadata across the site. Used by:
 * - The SEO quality gate script (scripts/seo-check.ts)
 * - The sitemap generator (src/app/sitemap.ts)
 * - The calculator page template (src/app/calculators/[id]/page.tsx)
 *
 * This file prevents the recurring problems listed in the audit:
 * - Duplicate titles/descriptions across pages
 * - Missing canonical URLs
 * - Accidental noindex on important pages
 * - Missing sitemap entries
 * - Orphan pages (not linked from navigation)
 *
 * Usage: import { STATIC_PAGES, SEO_CONFIG } from "@/lib/seo-config"
 */

export interface SeoPageConfig {
  /** The URL path (relative, starting with /) */
  path: string;
  /** Unique SEO title (without brand suffix — the system adds " | Calnivo") */
  title: string;
  /** Unique meta description (140-155 characters recommended) */
  description: string;
  /** Whether the page should be indexed */
  indexable: boolean;
  /** Whether the page is included in the sitemap */
  inSitemap: boolean;
  /** Whether the page is linked from the main navigation or footer */
  inNavigation: boolean;
  /** OG type for the page */
  ogType: "website" | "article";
  /** Meaningful last-modified date (ISO YYYY-MM-DD) for sitemap generation */
  lastModified?: string;
  /** Sitemap changeFrequency hint */
  changeFrequency?: "weekly" | "monthly" | "yearly";
  /** Sitemap priority hint (0.0 to 1.0) */
  priority?: number;
}

export const SEO_CONFIG = {
  siteUrl: "https://calnivocalc.com",
  siteName: "Calnivo",
  defaultLocale: "en_US",
  brandSuffix: " | Calnivo",
  twitterHandle: undefined, // Set when available
  ogImage: "/og-image.png",
} as const;

/**
 * All static (non-calculator) pages with their SEO configuration.
 * Calculator pages are dynamically configured via the registry.
 */
export const STATIC_PAGES: SeoPageConfig[] = [
  {
    path: "/",
    title: "Free Online Calculators: Mortgage, BMI, Loan & More",
    description:
      "Free online calculators for mortgage, BMI, loan, compound interest, retirement and more. Browse free tools with formulas, examples, and step-by-step guides. No sign-up required.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "website",
    lastModified: "2026-12-26",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/calculators",
    title: "All Calculators — Free Online Tools by Category",
    description:
      "Browse all free online calculators on Calnivo. Finance, fitness, health, math, and everyday utilities — all 100% client-side, no sign-up required.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "website",
    lastModified: "2026-12-26",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/blog",
    title: "Blog — Financial & Health Calculator Guides",
    description:
      "In-depth guides on mortgage payments, BMI, compound interest, retirement planning, and more. Written by Calnivo's founders and reviewed for accuracy.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "website",
    lastModified: "2026-11-17",
    changeFrequency: "weekly",
    priority: 0.7,
  },
  {
    path: "/about",
    title: "About Calnivo — Founders Mohammed Khan & Hammad Khan",
    description:
      "Calnivo was founded by Mohammed Khan and Hammad Khan. Learn about our mission to build accurate, understandable and useful online calculators.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-11-17",
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/methodology",
    title: "Methodology & Corrections — How Calnivo Calculators Are Built",
    description:
      "How every Calnivo calculator is built: formula, source, last review date and known limits, plus a dated corrections log.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-12-26",
    changeFrequency: "monthly",
    priority: 0.5,
  },
  {
    path: "/disclaimer",
    title: "Disclaimer — Financial, Health & General Use",
    description:
      "Calnivo's disclaimer: calculator results are estimates for informational purposes only. Not financial, medical, or legal advice.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-12-26",
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "Calnivo's privacy policy. Calculator inputs run in your browser. We use Google Analytics 4 with consent. Read the full details here.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-11-17",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/terms",
    title: "Terms of Use",
    description:
      "Calnivo's terms of use. Calculators are provided for informational purposes only and are not financial, medical, or legal advice.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-11-17",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Get in touch with the Calnivo team. Report a bug, request a calculator, or send feedback.",
    indexable: true,
    inSitemap: true,
    inNavigation: true,
    ogType: "article",
    lastModified: "2026-11-17",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

/**
 * Blog articles — each has its own metadata in the page file.
 * This list is used by the SEO checker to verify they exist and have
 * unique titles. Update this list when adding a new blog article.
 */
export const DEFAULT_BLOG_LASTMOD = "2026-11-17";

export const BLOG_LASTMOD: Record<string, string> = {};

export const BLOG_SLUGS: string[] = [
  "how-to-calculate-mortgage-payment",
  "understanding-bmi",
  "compound-interest-explained",
  "retirement-planning-guide",
  "how-many-calories-should-you-eat",
  "15-year-vs-30-year-mortgage",
  "what-extra-200-a-month-does",
  "nominal-vs-effective-interest-rate",
  "how-federal-tax-brackets-work",
  "does-compounding-frequency-matter",
  "password-length-vs-complexity",
  "how-concrete-bag-counts-work",
  "how-due-dates-are-calculated",
  "longer-loan-lower-rate-which-costs-less",
];

/**
 * Get all indexable page paths (static + blog + indexable calculators).
 * Used by the SEO checker and sitemap validator.
 */
export function getAllIndexablePaths(): string[] {
  const staticPaths = STATIC_PAGES.filter((p) => p.indexable).map((p) => p.path);
  const blogPaths = BLOG_SLUGS.map((slug) => `/blog/${slug}`);
  return [...staticPaths, ...blogPaths];
}

/**
 * Check if a path is in the navigation (not an orphan page).
 */
export function isInNavigation(path: string): boolean {
  const page = STATIC_PAGES.find((p) => p.path === path);
  return page?.inNavigation ?? false;
}
