import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators/registry";
import { NOINDEX_CALCULATOR_IDS } from "@/lib/calculators/indexability";

const SITE_URL = "https://calnivocalc.com";

// Centralized noindex list — see src/lib/calculators/indexability.ts (Issue 24).
const NOT_READY = NOINDEX_CALCULATOR_IDS;

// Valid lastModified dates (ISO 8601). These reflect the actual date each
// page's content was last meaningfully reviewed or updated.
const LASTMOD = "2026-11-17";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(LASTMOD),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/calculators`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog/how-to-calculate-mortgage-payment`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/understanding-bmi`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/compound-interest-explained`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/retirement-planning-guide`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/how-many-calories-should-you-eat`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/15-year-vs-30-year-mortgage`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/what-extra-200-a-month-does`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/nominal-vs-effective-interest-rate`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/how-federal-tax-brackets-work`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/does-compounding-frequency-matter`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/password-length-vs-complexity`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/how-concrete-bag-counts-work`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/how-due-dates-are-calculated`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/longer-loan-lower-rate-which-costs-less`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/methodology`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(LASTMOD),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // Only include calculators that are NOT noindexed.
    // lastModified uses each calculator's lastReviewed date from the registry,
    // or falls back to LASTMOD if not set.
    ...CALCULATORS
      .filter((calc) => !NOT_READY.has(calc.id))
      .map((calc) => ({
        url: `${SITE_URL}/calculators/${calc.id}`,
        lastModified: new Date(
          calc.seo?.lastReviewed || LASTMOD,
        ),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
