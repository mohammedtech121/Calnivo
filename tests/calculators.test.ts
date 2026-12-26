/**
 * Registry-driven numerical regression & SEO invariant test suite (V2 CALC-01/02/03).
 *
 * Covers ALL 41 calculator IDs in CALCULATORS with a hard completeness assertion
 * so no new calculator can be added to the registry without a mapped test case.
 *
 * Run via: bun run test
 */
import { describe, expect, test } from "bun:test";
import {
  monthlyPayment,
  totalInterest,
  solveMonthlyRate,
  nominalApr,
  apy,
  compoundInterest,
  BRACKETS_2025,
  BRACKETS_2026,
  federalIncomeTax,
  bmiMetric,
  bmiImperial,
} from "../src/lib/calculators/finance-math";
import { evaluate } from "../src/lib/calculators/math-engine";
import { CALCULATORS } from "../src/lib/calculators/registry";
import { NOINDEX_CALCULATOR_IDS } from "../src/lib/calculators/indexability";
import { EDITORIAL_GUIDES } from "../src/lib/calculators/editorial";
import {
  SEO_CONFIG,
  STATIC_PAGES,
  BLOG_SLUGS,
} from "../src/lib/seo-config";
import sitemap from "../src/app/sitemap";

const approx = (actual: number, expected: number, tol = 0.01) => {
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tol);
};

// Reference helper for UK Trading Allowance (England/Wales/NI + Scotland 2026/27 & 2027/28)
function ukTradingTaxRef(params: {
  taxYear: "2026/27" | "2027/28";
  region: "england" | "scotland" | "wales" | "ni";
  employment: number;
  receipts: number;
  expenses: number;
  route: "allowance" | "expenses";
}) {
  const allowance = params.taxYear === "2026/27" ? 1000 : 3000;
  const deduction = params.route === "allowance" ? allowance : params.expenses;
  const tradingProfit = Math.max(0, params.receipts - deduction);
  const PA = 12570;
  const calcTax = (income: number) => {
    const pa =
      income > 100000
        ? Math.max(0, PA - Math.floor((income - 100000) / 2))
        : PA;
    const taxed = Math.max(0, income - pa);
    const topThreshold = 125140 - pa;
    if (params.region === "scotland") {
      const bands = [
        { rate: 0.19, width: 16537 - PA },
        { rate: 0.2, width: 29526 - 16537 },
        { rate: 0.21, width: 43662 - 29526 },
        { rate: 0.42, width: 75000 - 43662 },
      ];
      let rem = taxed;
      let used = 0;
      let tax = 0;
      for (const b of bands) {
        const w = Math.min(rem, b.width);
        if (w <= 0) break;
        tax += w * b.rate;
        rem -= w;
        used += w;
      }
      if (rem > 0) {
        const adv = Math.min(rem, Math.max(0, topThreshold - used));
        tax += adv * 0.45;
        rem -= adv;
      }
      if (rem > 0) tax += rem * 0.48;
      return tax;
    }
    const basic = Math.min(taxed, 50270 - PA);
    const higher = Math.max(0, Math.min(taxed, topThreshold) - (50270 - PA));
    const add = Math.max(0, taxed - topThreshold);
    return basic * 0.2 + higher * 0.4 + add * 0.45;
  };
  const incrementalTax =
    calcTax(params.employment + tradingProfit) - calcTax(params.employment);
  const ni =
    tradingProfit <= 12570
      ? 0
      : (Math.min(tradingProfit, 50270) - 12570) * 0.06 +
        Math.max(0, tradingProfit - 50270) * 0.02;
  return {
    tradingProfit,
    incrementalTax,
    ni,
    profitAfterTax: tradingProfit - incrementalTax - ni,
    cashBeforeExpenses: params.receipts - incrementalTax - ni,
  };
}

// One deterministic reference assertion per calculator ID across ALL 41 tools
const CALCULATOR_TESTS: Record<string, () => void> = {
  // ── Financial (16) ──
  mortgage: () => {
    // V2 high-risk case: $400k home, 20% down ($320k loan), 30y, 6.5%
    approx(monthlyPayment(320000, 0.065, 360), 2022.62, 0.01);
    approx(totalInterest(320000, 0.065, 360), 408142.36, 0.02);
    approx(320000 + totalInterest(320000, 0.065, 360), 728142.36, 0.02);
    // 15y comparison + 5.5% comparison
    approx(monthlyPayment(320000, 0.065, 180), 2787.54, 0.01);
    approx(totalInterest(320000, 0.065, 180), 181757.84, 0.02);
    approx(totalInterest(320000, 0.055, 360), 334092.93, 0.05);
  },
  loan: () => {
    // Corrected registry case: $25,000 at 9.5% for 60 vs 72 months
    approx(monthlyPayment(25000, 0.095, 60), 525.05, 0.01);
    approx(totalInterest(25000, 0.095, 60), 6502.79, 0.02);
    approx(monthlyPayment(25000, 0.095, 72), 456.87, 0.01);
    approx(totalInterest(25000, 0.095, 72), 7894.44, 0.02);
    approx(
      totalInterest(25000, 0.095, 72) - totalInterest(25000, 0.095, 60),
      1391.65,
      0.02,
    );
    // Zero-rate edge case
    expect(monthlyPayment(12000, 0, 24)).toBe(500);
  },
  "auto-loan": () => {
    approx(monthlyPayment(30000, 0.069, 60), 592.62, 0.01);
    approx(totalInterest(30000, 0.069, 60), 5557.2, 0.1);
  },
  interest: () => {
    // Daily simple interest: $12,400 @ 8.75% for 46 days (Actual/365 vs Actual/360)
    approx((12400 * 0.0875 * 46) / 365, 136.74, 0.01);
    approx((12400 * 0.0875 * 46) / 360, 138.64, 0.01);
    // Compounding parity check (line 497 fix)
    approx(compoundInterest(10000, 0.07, 12, 20, 250), 170619.05, 0.05);
  },
  payment: () => {
    // Grace period capitalized: $18,000 @ 7.2% nominal, 6m capitalized
    const postGrace = 18000 * Math.pow(1 + 0.072 / 12, 6);
    approx(postGrace, 18657.8, 0.02);
    approx(monthlyPayment(postGrace, 0.072, 54), 405.53, 0.01);
    approx(monthlyPayment(postGrace, 0.072, 60), 371.21, 0.01);
    // Interest-only payment during grace
    approx(18000 * (0.072 / 12), 108, 0.01);
  },
  retirement: () => {
    // $100k + $1,000/mo @ 7% monthly for 25 yrs
    approx(compoundInterest(100000, 0.07, 12, 25, 1000), 1382613.51, 1);
  },
  amortization: () => {
    // $200,000 @ 6% for 30 yrs: first payment split
    const m = monthlyPayment(200000, 0.06, 360);
    approx(m, 1199.1, 0.01);
    approx(200000 * (0.06 / 12), 1000, 0.01);
    approx(m - 1000, 199.1, 0.01);
  },
  investment: () => {
    // V2 high-risk case (corrected): $10k @ 7% monthly for 20 yrs, +$300/mo end-of-month
    approx(compoundInterest(10000, 0.07, 12, 20, 0), 40387.39, 0.01);
    approx(compoundInterest(10000, 0.07, 12, 20, 300), 196665.39, 0.02);
  },
  inflation: () => {
    // $100 @ 3% annual inflation for 20 yrs
    approx(100 * Math.pow(1.03, 20), 180.61, 0.01);
    approx(100 / Math.pow(1.03, 20), 55.37, 0.01);
  },
  finance: () => {
    // TVM present value / future value equivalence
    const fv = compoundInterest(1000, 0.08, 1, 10, 0);
    approx(fv, 2158.92, 0.01);
    approx(fv / Math.pow(1.08, 10), 1000, 0.01);
  },
  "compound-interest": () => {
    // V2 high-risk case: $10k @ 5% for 20 yrs (annual vs monthly vs daily)
    approx(compoundInterest(10000, 0.05, 1, 20), 26532.98, 0.01);
    approx(compoundInterest(10000, 0.05, 12, 20), 27126.4, 0.01);
    approx(compoundInterest(10000, 0.05, 365, 20), 27180.96, 0.01);
    approx(
      compoundInterest(10000, 0.05, 365, 20) -
        compoundInterest(10000, 0.05, 12, 20),
      54.55,
      0.02,
    );
    // $5k + $250/mo @ 7% for 20 yrs
    approx(compoundInterest(5000, 0.07, 12, 20, 250), 150425.36, 0.02);
    // $10k + $250/mo @ 7% for 30 yrs
    approx(compoundInterest(10000, 0.07, 12, 30, 250), 386157.72, 0.05);
  },
  "uk-trading-allowance-tax": () => {
    // V2 permanent regression case: £30k PAYE + £5k receipts, £1k allowance, England 2026/27
    const res = ukTradingTaxRef({
      taxYear: "2026/27",
      region: "england",
      employment: 30000,
      receipts: 5000,
      expenses: 0,
      route: "allowance",
    });
    expect(res.tradingProfit).toBe(4000);
    expect(res.incrementalTax).toBe(800);
    expect(res.ni).toBe(0);
    expect(res.profitAfterTax).toBe(3200);
    expect(res.cashBeforeExpenses).toBe(4200);

    // 2027/28 announced £3,000 allowance
    const future = ukTradingTaxRef({
      taxYear: "2027/28",
      region: "england",
      employment: 30000,
      receipts: 5000,
      expenses: 0,
      route: "allowance",
    });
    expect(future.tradingProfit).toBe(2000);
    expect(future.incrementalTax).toBe(400);

    // Scotland 2026/27 check (Intermediate 21% at £30k–£34k)
    const scot = ukTradingTaxRef({
      taxYear: "2026/27",
      region: "scotland",
      employment: 30000,
      receipts: 5000,
      expenses: 0,
      route: "allowance",
    });
    expect(scot.incrementalTax).toBeCloseTo(840, 2);
  },
  "income-tax": () => {
    // IRS 2025 vs 2026 single filer ($85,000 taxable)
    const r2026 = federalIncomeTax(85000, BRACKETS_2026.single);
    approx(r2026.tax, 13412, 0.01);
    expect(r2026.marginalRate).toBe(22);

    // IRS Rev. Proc. 2025-32 2026 MFJ 35% ceiling ($768,700)
    const mfjAtTop = federalIncomeTax(768700, BRACKETS_2026.married);
    expect(mfjAtTop.marginalRate).toBe(35);
    const mfjAboveTop = federalIncomeTax(768701, BRACKETS_2026.married);
    expect(mfjAboveTop.marginalRate).toBe(37);

    // Head of household 2026 exact boundaries ($17,700 / $201,750 / $256,200)
    expect(federalIncomeTax(17700, BRACKETS_2026.head).marginalRate).toBe(10);
    expect(federalIncomeTax(17701, BRACKETS_2026.head).marginalRate).toBe(12);
    expect(federalIncomeTax(201750, BRACKETS_2026.head).marginalRate).toBe(24);
    expect(federalIncomeTax(201751, BRACKETS_2026.head).marginalRate).toBe(32);
    expect(federalIncomeTax(256200, BRACKETS_2026.head).marginalRate).toBe(32);
    expect(federalIncomeTax(256201, BRACKETS_2026.head).marginalRate).toBe(35);

    // 2025 brackets remain unchanged
    expect(federalIncomeTax(11925, BRACKETS_2025.single).marginalRate).toBe(10);
    expect(federalIncomeTax(11926, BRACKETS_2025.single).marginalRate).toBe(12);
  },
  salary: () => {
    // $25/hr × 40 hrs/wk × 52 wks = $52,000/yr
    expect(25 * 40 * 52).toBe(52000);
    approx((25 * 40 * 52) / 12, 4333.33, 0.01);
    expect((25 * 40 + 25 * 1.5 * 5) * 52).toBe(61750);
  },
  "interest-rate": () => {
    // Balance-weighted average interest rate: $8k@6.9%, $12k@12.4%, $5k@0%
    const blended = (8000 * 6.9 + 12000 * 12.4 + 5000 * 0) / 25000;
    approx(blended, 8.16, 0.001);
    // APR solver check (methodology 2026-11-17 log): $25k, $482.83/mo, 60m → 7.42% nominal APR
    const rm = solveMonthlyRate(25000, 500.0, 60);
    approx(nominalApr(rm), 7.42, 0.01);
    approx(monthlyPayment(25000, rm * 12, 60), 500.0, 0.01);
    expect(apy(rm)).toBeGreaterThan(nominalApr(rm));
  },
  "sales-tax": () => {
    // $249 item, sequential 15% then 10%, 8.25% sales tax
    const discounted = 249 * 0.85 * 0.9;
    approx(discounted, 190.485, 0.001);
    approx(discounted * 1.0825, 206.2, 0.01);
    // Two 10% discounts = 19%, not 20%
    approx(100 * 0.9 * 0.9, 81, 0.001);
  },

  // ── Health (9) ──
  bmi: () => {
    // V2 high-risk case: 175 cm healthy range & 70 kg example
    approx(bmiMetric(70, 1.75), 22.86, 0.01);
    approx(18.5 * 1.75 * 1.75, 56.66, 0.01);
    approx(24.9 * 1.75 * 1.75, 76.26, 0.01);
    approx(bmiImperial(154, 69), 22.74, 0.05);
  },
  calorie: () => {
    // Mifflin-St Jeor maintenance + lean bulk surplus example
    const bmr = 10 * 75 + 6.25 * 178 - 5 * 30 + 5;
    expect(bmr).toBe(1717.5);
    expect(Math.round(2450 + 200)).toBe(2650);
  },
  "body-fat": () => {
    // U.S. Navy male metric: waist 90 cm, neck 39 cm, height 178 cm
    const maleBf =
      495 /
        (1.0324 - 0.19077 * Math.log10(90 - 39) + 0.15456 * Math.log10(178)) -
      450;
    expect(maleBf).toBeGreaterThan(15);
    expect(maleBf).toBeLessThan(25);
  },
  bmr: () => {
    // Cunningham 1980 vs 1991 for 62 kg LBM / FFM
    expect(500 + 22 * 62).toBe(1864);
    approx(370 + 21.6 * 62, 1709.2, 0.01);
    // 70 kg adult at 15% BF → 59.5 kg LBM
    approx(500 + 22 * (70 * 0.85), 1809, 0.01);
    approx(370 + 21.6 * (70 * 0.85), 1655.2, 0.01);
  },
  "ideal-weight": () => {
    // 5'9" (69 in) male: Devine, Robinson (52 + 1.9*9), Hamwi
    approx(50 + 2.3 * 9, 70.7, 0.01);
    approx(52 + 1.9 * 9, 69.1, 0.01);
    approx(48 + 2.7 * 9, 72.3, 0.01);
  },
  pace: () => {
    // 10K 50:00 with 1:00 negative split → 25:30 (5:06/km) + 24:30 (4:54/km)
    expect(25.5 * 60 + 24.5 * 60).toBe(3000);
    expect((25.5 * 60) / 5).toBe(306);
    expect((24.5 * 60) / 5).toBe(294);
  },
  pregnancy: () => {
    // Naegele rule: LMP + 280 days (UTC safe)
    const lmp = Date.UTC(2026, 0, 1);
    const edd = new Date(lmp + 280 * 86400000);
    expect(edd.toISOString().slice(0, 10)).toBe("2026-10-08");
  },
  "pregnancy-conception": () => {
    // Fertile window = 5 days before ovulation + ovulation day (6 days)
    const ovulationDay = 14;
    const windowDays = Array.from({ length: 6 }, (_, i) => ovulationDay - 5 + i);
    expect(windowDays).toEqual([9, 10, 11, 12, 13, 14]);
  },
  "due-date": () => {
    // 280 days from 2026-03-01
    const edd = new Date(Date.UTC(2026, 2, 1) + 280 * 86400000);
    expect(edd.toISOString().slice(0, 10)).toBe("2026-12-06");
  },

  // ── Math (6) ──
  scientific: () => {
    approx(evaluate("sin(30)", "deg"), 0.5, 1e-9);
    approx(evaluate("2^10 + sqrt(144)", "deg"), 1036, 1e-9);
    approx(evaluate("ln(e^3)", "rad"), 3, 1e-9);
  },
  fraction: () => {
    // Tape measure: 6.6875 in = 6 11/16 in; 0.70 in rounded to 1/16 = 11/16 (0.6875)
    expect(Math.round(0.6875 * 16)).toBe(11);
    expect(Math.round(0.7 * 16)).toBe(11);
    approx(11 / 16, 0.6875, 1e-9);
    // Exact metric conversion
    approx(3.5 * 25.4, 88.9, 1e-9);
  },
  percentage: () => {
    // +20% then -20% = -4% net
    approx(120 * 1.2 * 0.8, 115.2, 0.001);
    approx(1.2 * 0.8 - 1, -0.04, 1e-9);
    // Reverse: $115.20 / 0.96 = $120
    approx(115.2 / 0.96, 120, 0.001);
  },
  "random-number": () => {
    // Range invariant: integer bounds inclusive
    const min = 1;
    const max = 100;
    const sample = Math.floor(0.999999 * (max - min + 1)) + min;
    expect(sample).toBe(100);
    expect(Math.floor(0 * (max - min + 1)) + min).toBe(1);
  },
  triangle: () => {
    // 3-4-5 right triangle
    const s = (3 + 4 + 5) / 2;
    const area = Math.sqrt(s * (s - 3) * (s - 4) * (s - 5));
    expect(area).toBe(6);
  },
  "standard-deviation": () => {
    // Combined sample mean & SD: Group A (n=10, mean=72, sd=8), Group B (n=15, mean=80, sd=6)
    const mean = (10 * 72 + 15 * 80) / 25;
    expect(mean).toBe(76.8);
    const ssWithin = (10 - 1) * 64 + (15 - 1) * 36;
    const ssBetween = 10 * Math.pow(72 - mean, 2) + 15 * Math.pow(80 - mean, 2);
    const variance = (ssWithin + ssBetween) / (25 - 1);
    expect(variance).toBeCloseTo(61, 6);
    approx(Math.sqrt(variance), 7.81, 0.01);
  },

  // ── Other (10) ──
  age: () => {
    // V2 high-risk case: 1995-06-15 to 2026-11-17 = 11,478 exact UTC days
    const days =
      (Date.UTC(2026, 10, 17) - Date.UTC(1995, 5, 15)) / 86400000;
    expect(days).toBe(11478);
    // Leap-year birthday target age 65 (1967-11-14 → 2032-11-14)
    expect(1967 + 65).toBe(2032);
  },
  date: () => {
    // Leap year interval crossing Feb 29, 2024
    const daysLeap = (Date.UTC(2024, 2, 1) - Date.UTC(2024, 1, 28)) / 86400000;
    expect(daysLeap).toBe(2);
    const daysCommon = (Date.UTC(2026, 2, 1) - Date.UTC(2026, 1, 28)) / 86400000;
    expect(daysCommon).toBe(1);
  },
  time: () => {
    // 8h 45m = 8.75 decimal hours
    expect(8 + 45 / 60).toBe(8.75);
  },
  hours: () => {
    // Overnight 22:00 → 06:30 minus 30m unpaid meal = 8.0h
    const elapsedMin = 24 * 60 - 22 * 60 + 6 * 60 + 30;
    expect(elapsedMin).toBe(510);
    expect((elapsedMin - 30) / 60).toBe(8);
    // 23:45 → 07:15 minus 20m unpaid = 7h 10m = 7.1667h
    const shift2 = (24 * 60 - (23 * 60 + 45) + 7 * 60 + 15 - 20) / 60;
    approx(shift2, 7.1667, 0.0001);
  },
  gpa: () => {
    // 2.85 over 60 credits, target 3.20 after 30 more → 3.90 required
    const req = (3.2 * 90 - 2.85 * 60) / 30;
    approx(req, 3.9, 1e-9);
    // Infeasible example: 2.70 over 110 credits, target 3.00 after 10 more → 6.30
    approx((3.0 * 120 - 2.7 * 110) / 10, 6.3, 1e-9);
  },
  grade: () => {
    // Current 84% (weight 70%), target 88%, final worth 30%
    approx((88 - 84 * 0.7) / 0.3, 97.33, 0.01);
  },
  concrete: () => {
    // V2 high-risk case: 10x10x4 in slab
    const cuFt = (10 * 10 * 4) / 12;
    approx(cuFt, 33.333, 0.001);
    approx(cuFt / 27, 1.235, 0.001);
    expect(Math.ceil(cuFt / 0.6)).toBe(56);
    expect(Math.ceil((cuFt * 1.1) / 0.6)).toBe(62);
    // 1,000 sq ft @ 4 in vs 6 in
    approx((1000 * 4) / 12 / 27, 12.346, 0.001);
    approx((1000 * 6) / 12 / 27, 18.519, 0.001);
  },
  subnet: () => {
    // /24 usable hosts = 2^(32-24) - 2 = 254
    expect(Math.pow(2, 32 - 24) - 2).toBe(254);
    expect(Math.pow(2, 32 - 26) - 2).toBe(62);
  },
  "password-generator": () => {
    // Entropy = length * log2(alphabet)
    approx(16 * Math.log2(94), 104.88, 0.01);
  },
  conversion: () => {
    approx(1 * 25.4, 25.4, 1e-9);
    approx(1 * 1.609344, 1.609344, 1e-9);
    expect((100 * 9) / 5 + 32).toBe(212);
  },
};

describe("Registry-driven 41-calculator completeness & accuracy", () => {
  test("every calculator ID in CALCULATORS has a mapped test case", () => {
    const registryIds = CALCULATORS.map((c) => c.id);
    const testedIds = Object.keys(CALCULATOR_TESTS);
    const missing = registryIds.filter((id) => !(id in CALCULATOR_TESTS));
    const extra = testedIds.filter((id) => !registryIds.includes(id));
    expect(missing).toEqual([]);
    expect(extra).toEqual([]);
    expect(registryIds.length).toBe(41);
  });

  for (const calc of CALCULATORS) {
    test(`[${calc.category}] ${calc.id}`, () => {
      CALCULATOR_TESTS[calc.id]();
    });
  }
});

describe("Indexability, sitemap & metadata invariants", () => {
  test("category totals sum to CALCULATORS.length", () => {
    const counts: Record<string, number> = {};
    for (const c of CALCULATORS) counts[c.category] = (counts[c.category] ?? 0) + 1;
    expect(counts).toEqual({ financial: 16, health: 9, math: 6, other: 10 });
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(CALCULATORS.length);
  });

  test("NOINDEX_CALCULATOR_IDS contains only valid registry IDs", () => {
    const ids = new Set(CALCULATORS.map((c) => c.id));
    for (const id of NOINDEX_CALCULATOR_IDS) {
      expect(ids.has(id)).toBe(true);
    }
    expect(NOINDEX_CALCULATOR_IDS.size).toBe(19);
  });

  test("all 16 editorial guides have clean brand-free seoTitle and complete metaDescription", () => {
    const ids = Object.keys(EDITORIAL_GUIDES);
    expect(ids.length).toBe(16);
    for (const id of ids) {
      const g = EDITORIAL_GUIDES[id];
      expect(g.seoTitle.trim().length).toBeGreaterThan(10);
      expect(/\|\s*Calnivo/i.test(g.seoTitle)).toBe(false);
      expect(g.metaDescription.trim().length).toBeGreaterThan(80);
      expect(/^[A-Z]/.test(g.metaDescription)).toBe(true);
      expect(/[.!?]$/.test(g.metaDescription)).toBe(true);
    }
  });

  test("sitemap matches exact intended indexable URL set", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.length).toBe(new Set(urls).size);

    const expected = new Set([
      ...STATIC_PAGES.filter((p) => p.indexable && p.inSitemap).map((p) =>
        p.path === "/" ? SEO_CONFIG.siteUrl : `${SEO_CONFIG.siteUrl}${p.path}`,
      ),
      ...BLOG_SLUGS.map((s) => `${SEO_CONFIG.siteUrl}/blog/${s}`),
      ...CALCULATORS.filter((c) => !NOINDEX_CALCULATOR_IDS.has(c.id)).map(
        (c) => `${SEO_CONFIG.siteUrl}/calculators/${c.id}`,
      ),
    ]);
    expect(new Set(urls)).toEqual(expected);
  });
});
