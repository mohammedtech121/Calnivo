import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { AnalyticsLoader } from "@/components/layout/AnalyticsLoader";
import { CALCULATORS } from "@/lib/calculators/registry";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://calnivocalc.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free Online Calculators: Mortgage, BMI, Loan & More | Calnivo",
    template: "%s | Calnivo",
  },
  description:
    `Free online calculators for mortgage, BMI, loan, compound interest, retirement and more. ${CALCULATORS.length} tools with formulas, examples, and step-by-step guides. No sign-up required.`,
  applicationName: "Calnivo",
  authors: [{ name: "Mohammed Khan" }, { name: "Hammad Khan" }],
  creator: "Calnivo",
  publisher: "Calnivo",
  alternates: {
    canonical: "/",
  },
  // Brand favicon + app icons (transparent PNG)
  // Includes legacy favicon.ico (root) + 48x48 (Google minimum) + 16x16
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Calnivo — Free Online Calculators",
    description:
      `Fast, comprehensive, free online calculators across finance, fitness, health, math and everyday utilities. ${CALCULATORS.length} tools, all client-side, no sign-up required.`,
    url: SITE_URL,
    siteName: "Calnivo",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 1200,
        alt: "Calnivo — Free Online Calculators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calnivo — Free Online Calculators",
    description:
      `${CALCULATORS.length} free online calculators for finance, fitness, health, math and everyday utilities.`,
    images: ["/og-image.png"],
  },
  other: {
    "google-adsense-account": "ca-pub-4136175675290701",
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF6A00",
};

const LOGO_URL = `${SITE_URL}/calnivo-logo.png`;
const INSTAGRAM_URL = "https://www.instagram.com/calnivocalc/";

// WebApplication schema — describes the Calnivo calculator platform.
// Publisher references the Organization by @id so all schemas are linked.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Calnivo",
  url: SITE_URL,
  description:
    `Free online calculators for finance, fitness, health, math and everyday utilities. ${CALCULATORS.length} tools, all client-side, no sign-up required.`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires a modern web browser with JavaScript enabled.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Mortgage Calculator",
    "Loan Calculator",
    "Auto Loan Calculator",
    "Compound Interest Calculator",
    "Retirement Calculator",
    "Income Tax Calculator",
    "UK Trading Allowance Tax Calculator",
    "BMI Calculator",
    "Calorie Calculator",
    "Body Fat Calculator",
    "BMR Calculator",
    "Scientific Calculator",
    "Percentage Calculator",
    "Fraction Calculator",
    "Triangle Calculator",
    "Age Calculator",
    "Date Calculator",
    "Subnet Calculator",
    "Password Generator",
    "Unit Conversion Calculator",
  ],
  publisher: { "@id": `${SITE_URL}/#organization` },
};

// WebSite schema — enables Google Sitelinks search box + brand entity.
// Includes alternateName for brand variations and potentialSearchAction
// for sitelinks search box eligibility.
const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Calnivo",
  alternateName: ["Calnivo Calc", "Calnivo Calculator", "Calnivo Free Calculators"],
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/calculators?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// Organization schema — the canonical brand entity for Calnivo.
// sameAs links to official social profiles so Google can verify the brand.
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Calnivo",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  description:
    `Free online calculators for finance, fitness, health, math and everyday utilities. ${CALCULATORS.length} tools, all client-side, no sign-up required.`,
  sameAs: [INSTAGRAM_URL],
  founder: [
    {
      "@type": "Person",
      name: "Mohammed Khan",
      jobTitle: "Founder",
    },
    {
      "@type": "Person",
      name: "Hammad Khan",
      jobTitle: "Founder",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-accent-gradient focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-accent"
        >
          Skip to content
        </a>
        {children}
        <Toaster />
        <ConsentBanner />
        <AnalyticsLoader />
      </body>
    </html>
  );
}
