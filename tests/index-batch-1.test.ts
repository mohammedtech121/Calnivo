import { expect, test } from "bun:test";
import sitemap from "@/app/sitemap";
import { NOINDEX_CALCULATOR_IDS } from "@/lib/calculators/indexability";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { formatPaymentMonth } from "@/components/calculator/financial/amortization";
import { computeWeightedRate } from "@/components/calculator/financial/interest-rate";
import { repaymentMonths } from "@/components/calculator/financial/payment";

const batch = ["interest-rate", "payment", "amortization", "conversion"];

test("only eligible calculators are listed, with each batch URL present once", () => {
  const urls = sitemap().map(({ url }) => url);
  expect(urls).toHaveLength(58);
  expect(urls.filter(url => url.includes("/calculators/"))).toHaveLength(35);
  for (const id of NOINDEX_CALCULATOR_IDS) {
    expect(urls).not.toContain(`https://calnivocalc.com/calculators/${id}`);
  }
  for (const id of batch) {
    const meta = CALCULATOR_MAP[id];
    const guide = EDITORIAL_GUIDES[id];
    expect(urls.filter(url => url === `https://calnivocalc.com/calculators/${id}`)).toHaveLength(1);
    expect(meta.seo?.lastReviewed).toBe("2026-12-29");
    expect(meta.description.length).toBeLessThan(155);
    expect(((meta.seoTitle ?? meta.name) + " | Calnivo").length).toBeLessThan(60);
    if (guide) {
      expect(guide.metaDescription).toBe(meta.description);
      expect(guide.seoTitle).toBe(meta.seoTitle);
      expect(guide.lastReviewed).toBe(meta.seo?.lastReviewed);
    }
  }
});

test("a partial loan cannot silently lower the blended rate", () => {
  const loans = [{balance: "$8,000", rate: "6.9%"}, {balance: "12000", rate: "12.4"}];
  expect(computeWeightedRate([...loans, {balance: "", rate: ""}])?.blendedRate).toBeCloseTo(10.2);
  for (const rate of ["", " ", "bad", "1.2.3", "-1"]) {
    expect(computeWeightedRate([...loans, {balance: "5000", rate}])).toBeNull();
  }
  expect(computeWeightedRate([{balance: "", rate: "7"}])).toBeNull();
  expect(computeWeightedRate([...loans, {balance: "5000", rate: "0"}])).toEqual({
    totalBalance: 25000, loanCount: 3, blendedRate: 8.16,
  });
  expect(12000 / 25000 * 12.4).toBeCloseTo(5.952);
  const guide = JSON.stringify(EDITORIAL_GUIDES["interest-rate"]);
  for (const text of ["10.2% on $20,000", "8.16% on $25,000", "5.952 percentage points", "the calculator waits for the rate", "expiry date"]) {
    expect(guide).toContain(text);
  }
});

test("a fixed maturity must have room for regular payments", () => {
  expect(repaymentMonths("60", "6", false)).toBe(54);
  expect(repaymentMonths("60", "6", true)).toBe(60);
  expect(repaymentMonths("60", "0", false)).toBe(60);
  for (const grace of ["60", "61", "-1", "1.5", ""]) expect(repaymentMonths("60", grace, false)).toBeNull();
  expect(repaymentMonths("60.5", "6", true)).toBeNull();
  const payment = JSON.stringify(EDITORIAL_GUIDES.payment);
  expect(payment).toContain("no field for fees");
  expect(payment).toContain("$90 per month, or $270");
  expect(12000 * 0.09 / 12 * 3).toBe(270);
});

test("calendar dates keep the correct payment month across time zones and year ends", () => {
  expect(formatPaymentMonth(new Date("2026-01-01"), 1)).toBe("Feb 2026");
  expect(formatPaymentMonth(new Date("2024-01-31"), 1)).toBe("Feb 2024");
  expect(formatPaymentMonth(new Date("2026-12-31"), 1)).toBe("Jan 2027");
  expect(formatPaymentMonth(null, 3)).toBe("Month 3");
});

test("amortization guide follows the first two rows and distinguishes precomputed interest", () => {
  const seo = CALCULATOR_MAP.amortization.seo!;
  const monthly = 200000 * 0.005 / (1 - 1.005 ** -360);
  const balance = 201000 - monthly;
  const example = seo.resultGuide![0];
  expect(example).toContain(balance.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2}));
  expect(example).toContain((balance * 0.005).toFixed(2));
  expect(example).toContain((monthly - balance * 0.005).toFixed(2));
  expect(seo.faqs.at(-1)?.a).toContain("With precomputed interest");
  expect(seo.faqs.at(-2)?.a).toContain("If your lender applies");
  expect(seo.method?.formula).toContain("1,200");
  expect(seo.limits?.join(" ")).toContain("1,200 monthly payments");
  expect(seo.sources?.map(s => s.url.split("-").at(-1))).toEqual(["1943/", "841/"]);
});

test("conversion guide explains the unchanged swap input, US gallons and display precision", () => {
  const seo = CALCULATOR_MAP.conversion.seo!;
  expect(seo.howToUse?.at(-1)).toContain("keeps the input number");
  expect(seo.resultGuide![0]).toContain((10 * 0.0254 / 0.01).toFixed(1));
  const celsius = (100 - 32) * 5 / 9;
  for (const precision of [6, 8]) expect(seo.resultGuide![1]).toContain(celsius.toFixed(precision));
  expect(seo.faqs.find(f => f.q.includes("gallons"))?.a).toContain("US Gallon only");
  expect(seo.method?.formula).toContain("273.15");
  expect(seo.limits?.[0]).toContain("18 °F");
  expect(seo.limits?.[0]).toContain("50 °F");
  expect(seo.sources?.map(s => new URL(s.url).hostname)).toEqual(["www.fhwa.dot.gov", "www.weather.gov"]);
});
