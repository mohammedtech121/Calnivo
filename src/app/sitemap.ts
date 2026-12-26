import type { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { NOINDEX_CALCULATOR_IDS } from "@/lib/calculators/indexability";
import {
  SEO_CONFIG,
  STATIC_PAGES,
  BLOG_SLUGS,
  BLOG_LASTMOD,
  DEFAULT_BLOG_LASTMOD,
} from "@/lib/seo-config";

const SITE_URL = SEO_CONFIG.siteUrl;
const DEFAULT_LASTMOD = "2026-11-17";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.filter(
    (page) => page.indexable && page.inSitemap,
  ).map((page) => ({
    url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
    lastModified: new Date(page.lastModified || DEFAULT_LASTMOD),
    changeFrequency: page.changeFrequency || "monthly",
    priority: page.priority ?? 0.5,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: new Date(BLOG_LASTMOD[slug] || DEFAULT_BLOG_LASTMOD),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const calculatorEntries: MetadataRoute.Sitemap = CALCULATORS.filter(
    (calc) => !NOINDEX_CALCULATOR_IDS.has(calc.id),
  ).map((calc) => ({
    url: `${SITE_URL}/calculators/${calc.id}`,
    lastModified: new Date(
      EDITORIAL_GUIDES[calc.id]?.lastReviewed ||
        calc.seo?.lastReviewed ||
        DEFAULT_LASTMOD,
    ),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...blogEntries, ...calculatorEntries];
}
