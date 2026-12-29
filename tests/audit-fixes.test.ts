import { describe, expect, test } from "bun:test";
import { computeConcrete } from "../src/components/calculator/other/concrete";
import { computeRaiseGpa, computeCourseGpa } from "../src/components/calculator/other/gpa";
import { computeCalorieMacros } from "../src/components/calculator/health/calorie";
import { CALCULATOR_MAP } from "../src/lib/calculators/registry";
import { readFileSync } from "node:fs";
import { EDITORIAL_GUIDES } from "../src/lib/calculators/editorial";
import { NOINDEX_CALCULATOR_IDS } from "../src/lib/calculators/indexability";

describe("C01 Concrete area mode", () => {
  const base = {
    shape: "area" as const,
    length: "1000",
    width: "0",
    depth: "4",
    diameter: "0",
    height: "0",
    quantity: "1",
    unit: "in",
    bagIdx: 2, // 80 lb bag = 0.60 ft³
    waste: "7",
  };

  test("1,000 ft² at 4 in with 7% waste and 80 lb bags", () => {
    const r = computeConcrete(base);
    expect(r.depthLabel).toBe("Thickness (inches)");
    expect(r.cubicFeet).toBeCloseTo(333.3333, 3);
    expect(r.cubicYards).toBeCloseTo(12.3457, 3);
    expect(Number(r.cubicYards.toFixed(2))).toBe(12.35);
    expect(r.cubicYardsWithWaste).toBeCloseTo(13.2099, 3);
    expect(Number(r.cubicYardsWithWaste.toFixed(2))).toBe(13.21);
    expect(r.bagsRounded).toBe(595);
  });

  test("1,000 ft² at 6 in matches 0.5 ft and 15.24 cm", () => {
    const rIn = computeConcrete({ ...base, depth: "6", unit: "in" });
    const rFt = computeConcrete({ ...base, depth: "0.5", unit: "ft" });
    const rCm = computeConcrete({ ...base, depth: "15.24", unit: "cm" });
    expect(rIn.depthLabel).toBe("Thickness (inches)");
    expect(rFt.depthLabel).toBe("Thickness (feet)");
    expect(rCm.depthLabel).toBe("Thickness (centimeters)");
    for (const r of [rIn, rFt, rCm]) {
      expect(r.cubicFeet).toBeCloseTo(500, 5);
      expect(Number(r.cubicYards.toFixed(2))).toBe(18.52);
      expect(Number(r.cubicYardsWithWaste.toFixed(2))).toBe(19.81);
      expect(r.bagsRounded).toBe(892);
    }
  });

  test("0% waste equals base, qty 2 doubles volume, 12x12x12 in slab stays 1 ft³", () => {
    const r0 = computeConcrete({ ...base, depth: "6", waste: "0" });
    expect(r0.cubicYardsWithWaste).toBeCloseTo(r0.cubicYards, 8);
    const r2 = computeConcrete({ ...base, depth: "6", quantity: "2" });
    expect(r2.cubicFeet).toBeCloseTo(r0.cubicFeet * 2, 8);
    const rSlab = computeConcrete({
      ...base,
      shape: "slab",
      length: "12",
      width: "12",
      depth: "12",
      unit: "in",
      waste: "0",
    });
    expect(rSlab.cubicFeet).toBeCloseTo(1, 8);
  });
});

describe("C02 GPA raise planner & course GPA", () => {
  test("2.85 over 60 -> target 3.20 with 30 planned on 4.0 scale requires 27 whole credits", () => {
    const r = computeRaiseGpa("2.85", "60", "3.20", "30", "4.0");
    expect(r).not.toBeNull();
    expect(r!.requiredGpa).toBeCloseTo(3.9, 8);
    expect(r!.rawExtraCredits).toBeCloseTo(26.25, 8);
    expect(r!.extraCredits).toBe(27);
    expect((2.85 * 60 + 4.0 * 26) / 86).toBeLessThan(3.2);
    expect((2.85 * 60 + 4.0 * 27) / 87).toBeGreaterThanOrEqual(3.2);
  });

  test("exact integer boundary, already met, unreachable, and Course GPA mode", () => {
    const exact = computeRaiseGpa("3.0", "30", "3.5", "30", "4.0");
    expect(exact!.extraCredits).toBe(30);
    const met = computeRaiseGpa("3.5", "30", "3.2", "15", "4.0");
    expect(met!.alreadyMet).toBe(true);
    expect(met!.extraCredits).toBe(0);
    const atMax = computeRaiseGpa("3.5", "30", "4.0", "15", "4.0");
    expect(atMax!.extraCredits).toBe(Infinity);
    expect(atMax!.feasible).toBe(false);
    const course = computeCourseGpa(
      [
        { grade: "A", credits: "7" },
        { grade: "B", credits: "3" },
      ],
      "4.0",
      { A: 4.0, B: 3.0 },
    );
    expect(course.totalCredits).toBe(10);
    expect(course.gpa).toBeCloseTo(3.7, 8);
  });

  test("GpaCalculator component calls computeCourseGpa instead of duplicating math", () => {
    const src = readFileSync("src/components/calculator/other/gpa.tsx", "utf8");
    const fnStart = src.indexOf("export default function GpaCalculator()");
    expect(fnStart).toBeGreaterThan(-1);
    const body = src.slice(fnStart);
    expect(body).toContain("computeCourseGpa(courses, scaleMax, GRADE_POINTS)");
    expect(body).not.toContain("GRADE_POINTS[c.grade]");
    expect(body).toContain("fmtNum(c.creditsNum, 1)");
  });
});

describe("C03 Calorie custom macro split", () => {
  test("custom lean-bulk fixture: age 30, male, 175 cm, 70 kg, 1.55, +200, protein 2.0 g/kg", () => {
    const bmr = 10 * 70 + 6.25 * 175 - 5 * 30 + 5;
    const tdee = bmr * 1.55;
    const daily = tdee + 200;
    expect(daily).toBeCloseTo(2755.5625, 6);
    const m = computeCalorieMacros(daily, 70, "lean-bulk", 2.0);
    expect(m.heading).toBe("Macro split (custom)");
    expect(Number(m.protein.pct.toFixed(1))).toBe(20.3);
    expect(Math.round(m.protein.grams)).toBe(140);
    expect(Math.round(m.protein.kcal)).toBe(560);
    expect(Number(m.carbs.pct.toFixed(1))).toBe(54.7);
    expect(Math.round(m.carbs.grams)).toBe(377);
    expect(Math.round(m.carbs.kcal)).toBe(1507);
    expect(Number(m.fat.pct.toFixed(1))).toBe(25.0);
    expect(Math.round(m.fat.grams)).toBe(77);
    expect(Math.round(m.fat.kcal)).toBe(689);
    expect(Math.round(m.protein.kcal) + Math.round(m.carbs.kcal) + Math.round(m.fat.kcal)).toBe(2756);
  });

  test("protein 1.8 g/kg, preset 30/40/30, and zero/invalid guards", () => {
    const m18 = computeCalorieMacros(2755.5625, 70, "lean-bulk", 1.8);
    expect(Math.round(m18.protein.grams)).toBe(126);
    expect(Math.round(m18.protein.kcal)).toBe(504);

    const preset = computeCalorieMacros(2555.5625, 70, "maintain", 2.0);
    expect(preset.heading).toBe("Macro split (30 / 40 / 30)");
    expect(preset.protein.pct).toBe(30);
    expect(preset.carbs.pct).toBe(40);
    expect(preset.fat.pct).toBe(30);

    for (const [d, w, g, p] of [
      [0, 70, "lean-bulk", 2.0],
      [-500, 70, "lean-bulk", 2.0],
      [NaN, 70, "lean-bulk", 2.0],
      [Infinity, 70, "lean-bulk", 2.0],
      [2500, 0, "lean-bulk", 2.0],
      [2500, -10, "lean-bulk", 2.0],
      [2500, NaN, "lean-bulk", 2.0],
      [0, 70, "maintain", 2.0],
      [-100, 70, "maintain", 2.0],
      [NaN, 70, "maintain", 2.0],
      [Infinity, 70, "maintain", 2.0],
    ] as const) {
      const res = computeCalorieMacros(d, w, g, p);
      for (const row of [res.protein, res.carbs, res.fat]) {
        expect(row.pct).toBe(0);
        expect(row.grams).toBe(0);
        expect(row.kcal).toBe(0);
      }
    }
  });

  test("caps inconsistent low-calorie lean-bulk inputs so totals never exceed daily calories", () => {
    const cappedProtein = computeCalorieMacros(500, 100, "lean-bulk", 2.0);
    expect(cappedProtein.protein.kcal).toBeCloseTo(500, 8);
    expect(cappedProtein.protein.grams).toBeCloseTo(125, 8);
    expect(cappedProtein.protein.pct).toBeCloseTo(100, 8);
    expect(cappedProtein.fat.kcal).toBe(0);
    expect(cappedProtein.fat.grams).toBe(0);
    expect(cappedProtein.carbs.kcal).toBe(0);
    expect(cappedProtein.carbs.grams).toBe(0);
    expect(cappedProtein.protein.kcal + cappedProtein.carbs.kcal + cappedProtein.fat.kcal).toBeCloseTo(500, 8);
    expect(cappedProtein.protein.pct + cappedProtein.carbs.pct + cappedProtein.fat.pct).toBeCloseTo(100, 8);

    const cappedFat = computeCalorieMacros(900, 100, "lean-bulk", 2.0);
    expect(cappedFat.protein.kcal).toBeCloseTo(800, 8);
    expect(cappedFat.protein.grams).toBeCloseTo(200, 8);
    expect(cappedFat.fat.kcal).toBeCloseTo(100, 8);
    expect(cappedFat.fat.grams).toBeCloseTo(100 / 9, 8);
    expect(cappedFat.carbs.kcal).toBe(0);
    expect(cappedFat.carbs.grams).toBe(0);
    expect(cappedFat.protein.kcal + cappedFat.carbs.kcal + cappedFat.fat.kcal).toBeCloseTo(900, 8);
    expect(cappedFat.protein.pct + cappedFat.carbs.pct + cappedFat.fat.pct).toBeCloseTo(100, 8);
  });
});

describe("C04 Date example", () => {
  test("exact duration between 2025-03-14 and 2026-11-17 excluding start date", () => {
    const startUtc = Date.UTC(2025, 2, 14);
    const endUtc = Date.UTC(2026, 10, 17);
    const daysUtc = (endUtc - startUtc) / 86400000;
    expect(daysUtc).toBe(613);
    expect(Math.floor(daysUtc / 7)).toBe(87);
    expect(daysUtc % 7).toBe(4);
    // America/New_York DST-safe calendar check
    const nyStart = new Date("2025-03-14T12:00:00-04:00");
    const nyEnd = new Date("2026-11-17T12:00:00-05:00");
    expect(Math.round((nyEnd.getTime() - nyStart.getTime()) / 86400000)).toBe(613);
    const add90 = new Date(Date.UTC(2026, 0, 1) + 90 * 86400000).toISOString().slice(0, 10);
    expect(add90).toBe("2026-04-01");
    const ex = CALCULATOR_MAP.date.seo?.example ?? "";
    expect(ex).toBe("Adding 90 days to 2026-01-01 gives 2026-04-01. From 2025-03-14 to 2026-11-17, excluding the start date, the duration is 613 days, or 87 weeks and 4 days. That is 1 year, 8 months and 3 days.");
    expect(ex).not.toContain("617 days");
  });
});

describe("C05 Auto Loan example", () => {
  test("0% sales tax and unrounded-payment total interest $4,319.14", () => {
    const P = 35000 - 5000 - 3000;
    const r = 0.06 / 12;
    const n = 60;
    const pmt = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    const totalInterest = pmt * n - P;
    expect(P).toBe(27000);
    expect(Number(pmt.toFixed(2))).toBe(521.99);
    expect(Number((pmt * n).toFixed(2))).toBe(31319.14);
    expect(Number(totalInterest.toFixed(2))).toBe(4319.14);
    const ex = CALCULATOR_MAP["auto-loan"].seo?.example ?? "";
    expect(ex).toBe("For a $35,000 car with $5,000 down, a $3,000 trade-in and 0% sales tax, the amount financed is $27,000. At 6.0% APR for 60 months, the monthly payment is $521.99 and total interest is $4,319.14. The total uses the unrounded monthly payment.");
    expect(ex).not.toContain("$4,319.40");
  });
});

describe("C06 Mortgage FAQ exact parity", () => {
  test("faqs[2] matches exact approved wording and $334,093 comparison is kept", () => {
    const r = 0.065 / 12;
    const n = 360;
    const pv = (pay: number) => pay * (1 - Math.pow(1 + r, -n)) / r;
    expect(Math.round(pv(4300))).toBe(680307);
    expect(Math.round(pv(4600))).toBe(727770);
    const r55 = 0.055 / 12;
    const pmt55 = 320000 * (r55 * Math.pow(1 + r55, n)) / (Math.pow(1 + r55, n) - 1);
    expect(Math.round(pmt55 * n - 320000)).toBe(334093);
    const faq = CALCULATOR_MAP.mortgage.seo?.faqs?.find(
      (f) => f.q === "How much house can I afford with a $5,000 monthly payment?"
    );
    expect(faq?.a).toBe("At 6.5% for 30 years, $4,300–$4,600 in monthly principal and interest supports about $680,000–$728,000 in loan principal.");
    expect(CALCULATOR_MAP.mortgage.seo?.resultGuide?.join(" ")).toContain("$334,093");
  });
});

describe("C07 Salary copy & checkbox label", () => {
  test("checkbox and seo copy match approved wording and 50/52-week math", () => {
    const w = 25, hpw = 40;
    expect(w * hpw * 50).toBe(50000);
    expect(w * hpw * 52).toBe(52000);
    expect(Math.round((w * hpw * 50) / 12)).toBe(4167);
    expect(Math.round((w * hpw * 52) / 12)).toBe(4333);
    expect(w * hpw * 52 + 5 * w * 1.5 * 52).toBe(61750);
    const salaryUi = readFileSync("src/components/calculator/financial/salary.tsx", "utf8");
    expect(salaryUi).toContain("Subtract 2 unpaid weeks");
    expect(salaryUi).not.toContain("Subtract 2 weeks vacation + 10 holidays");
    const seo = CALCULATOR_MAP.salary.seo!;
    expect(seo.definition).toBe("Enter an hourly wage and weekly hours to estimate gross pay by day, week, two-week pay period, month and year.");
    expect(seo.formula).toBe("Annual pay = hourly wage × hours per week × paid weeks. The default is 50 paid weeks. Clear \"Subtract 2 unpaid weeks\" to use 52. Monthly pay = annual pay ÷ 12.");
    expect(seo.howToUse?.[0]).toBe("Enter your hourly wage.");
    expect(seo.howToUse?.[2]).toBe("Leave \"Subtract 2 unpaid weeks\" checked for 50 paid weeks.");
    expect(seo.howToUse?.[3]).toBe("Clear the checkbox to use 52 paid weeks.");
    expect(seo.example).toBe("At $25 per hour for 40 hours a week, gross pay is $50,000 for 50 paid weeks or $52,000 for 52 paid weeks. Separate overtime example outside the calculator: 5 additional hours a week at 1.5 times the hourly rate for 52 weeks bring annual pay to $61,750.");
    expect(seo.resultGuide?.[0]).toBe("At $25 per hour for 40 hours, gross pay is $200 per workday, $1,000 per paid week and $2,000 per two paid weeks. Monthly pay averages $4,167 over a 50-week year or $4,333 over a 52-week year, rounded to whole dollars.");
    expect(seo.resultGuide?.[1]).toBe("The checkbox removes two paid weeks. At $25 per hour and 40 hours per week, that reduces annual pay by $2,000. There is no separate holiday deduction.");
    expect(seo.resultGuide?.[2]).toBe("Separate overtime illustration only. Five extra hours at $37.50 add $187.50 per week, or $9,750 over 52 weeks. The calculator applies one hourly rate to every hour.");
    expect(seo.method?.formula).toBe("Weekly pay = hourly wage × weekly hours. Daily pay = weekly pay ÷ 5. Biweekly pay = weekly pay × 2. Annual pay = weekly pay × 50 by default, or × 52 with the checkbox cleared. Monthly pay = annual pay ÷ 12.");
    expect(seo.method?.assumptions?.[2]).toBe("The calculator uses a single hourly rate. The separate overtime example assumes eligible hours paid at 1.5 times that rate.");
  });
});

describe("C08 Investment copy", () => {
  test("monthly-only end-of-month example matches $358,709.68", () => {
    let bal = 10000;
    for (let m = 0; m < 300; m++) {
      bal = bal * (1 + 0.08 / 12) + 300;
    }
    expect(Number(bal.toFixed(2))).toBe(358709.68);
    expect(Number((bal - 100000).toFixed(2))).toBe(258709.68);
    const seo = CALCULATOR_MAP.investment.seo!;
    expect(seo.howToUse?.[1]).toBe("Enter your monthly contribution. Deposits are made at the end of each month.");
    expect(seo.example).toBe("Investing $10,000 today and $300 at the end of each month for 25 years at an 8% annual return compounded monthly gives $358,709.68. The initial deposit and monthly contributions total $100,000. Investment growth accounts for $258,709.68.");
  });
});

describe("C09 Amortization copy", () => {
  test("extra-payment scenario separated and matches 252 payments / $79,800.51 saved", () => {
    const P = 200000, r = 0.06 / 12, n = 360;
    const pmt = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    expect(Number(pmt.toFixed(2))).toBe(1199.1);
    const baseInterest = pmt * n - P;
    let bal = P, months = 0, extraInterest = 0;
    while (bal > 1e-8 && months < 500) {
      const interest = bal * r;
      extraInterest += interest;
      const payment = Math.min(bal + interest, pmt + 200);
      bal = bal + interest - payment;
      months++;
    }
    expect(months).toBe(252);
    expect(Number((baseInterest - extraInterest).toFixed(2))).toBe(79800.51);
    const seo = CALCULATOR_MAP.amortization.seo!;
    expect(seo.definition).toBe("An amortization calculator shows how each scheduled payment splits between principal and interest and how the remaining loan balance changes each month.");
    expect(seo.formula).toEndWith("This schedule assumes regular monthly payments only.");
    expect(seo.howToUse?.[2]).toBe("Enter the loan term in years.");
    expect(seo.howToUse?.[3]).toBe("Optionally enter the start date.");
    expect(seo.howToUse?.[4]).toBe("Review the monthly principal, interest and remaining balance.");
    expect(seo.example).toBe("For a $200,000 loan at 6% over 30 years, the monthly payment is $1,199.10. The first payment covers $1,000 in interest and $199.10 in principal. In a separate calculation outside this tool, adding $200 to principal each month pays off the loan in 252 payments and saves $79,800.51 in interest.");
  });
});

describe("C10 Pregnancy Conception copy", () => {
  test("due date or birth date modes only, preserving existing example", () => {
    const seo = CALCULATOR_MAP["pregnancy-conception"].seo!;
    expect(seo.definition).toBe("This calculator estimates a possible conception date from a due date or birth date. The actual date can vary.");
    expect(seo.formula).toBe("Estimated conception date ≈ due date or birth date minus 266 days (38 weeks). A birth date can give a less precise estimate because pregnancy length varies.");
    expect(seo.howToUse?.[0]).toBe("Choose Due date or Birth date.");
    expect(seo.howToUse?.[1]).toBe("Enter the selected date. If you know your last period and cycle length, use the Due Date Calculator first.");
    expect(seo.example).toContain("January 17, 2026");
  });
});

describe("C11 Conversion copy", () => {
  test("five categories and automatic read-only result", () => {
    const seo = CALCULATOR_MAP.conversion.seo!;
    expect(seo.definition).toBe("Convert units of length, weight, temperature, volume and speed, including metric and imperial units.");
    expect(seo.howToUse?.[0]).toBe("Pick a category from Length, Weight, Temperature, Volume and Speed.");
    expect(seo.howToUse?.[3]).toBe("Read the result in To value (read-only). It updates automatically.");
    expect(seo.example).toContain("25.4 cm");
  });
});


describe("Approved L-ticket link replacements and held citation checks", () => {
  const fileChecks: Array<[string, string, string, string, string]> = [
    ["L09a", "src/app/blog/15-year-vs-30-year-mortgage/page.tsx", "CFPB — Owning a home", "https://www.consumerfinance.gov/owning-a-home/", "https://www.consumerfinance.gov/owning-a-home/mortgage-basics/"],
    ["L13a", "src/app/blog/15-year-vs-30-year-mortgage/page.tsx", "CFPB — How loan term affects mortgage costs", "https://www.consumerfinance.gov/owning-a-home/explore/understand-the-different-kinds-of-loans-available/", "https://www.freddiemac.com/education/homeownership/understanding-mortgages/15-vs-30-year-mortgage"],
    ["L09b", "src/app/blog/how-to-calculate-mortgage-payment/page.tsx", "CFPB — Owning a home", "https://www.consumerfinance.gov/owning-a-home/", "https://www.consumerfinance.gov/owning-a-home/mortgage-basics/"],
    ["L06a", "src/app/blog/longer-loan-lower-rate-which-costs-less/page.tsx", "FTC — Financing or Leasing a Car", "https://consumer.ftc.gov/articles/financing-or-leasing-car", "https://www.consumer.ftc.gov/articles/understanding-how-auto-loans-work"],
    ["L04a", "src/app/blog/understanding-bmi/page.tsx", "CDC — Adult BMI Categories", "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html", "https://www.cdc.gov/healthyweight/assessing/bmi/adult_bmi/index.html"],
    ["L18a", "src/app/blog/understanding-bmi/page.tsx", "WHO — Obesity and overweight", "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight", "https://www.who.int/europe/news-room/fact-sheets/item/a-healthy-lifestyle-body-mass-index-bmi"],
    ["L10a", "src/app/blog/nominal-vs-effective-interest-rate/page.tsx", "eCFR — Truth in Lending (Regulation Z)", "https://www.ecfr.gov/current/title-12/chapter-X/part-1026", "https://www.federalreserve.gov/boarddocs/supmanual/cch/tila.htm"],
    ["L11a", "src/app/blog/does-compounding-frequency-matter/page.tsx", "eCFR — Truth in Savings (Regulation DD)", "https://www.ecfr.gov/current/title-12/chapter-X/part-1030", "https://www.federalreserve.gov/boarddocs/supmanual/cch/tsa.pdf"],
    ["L15a", "src/app/blog/retirement-planning-guide/page.tsx", "IRS Publication 590-B — Distributions from IRAs", "https://www.irs.gov/publications/p590b", "https://www.irs.gov/forms-pubs/about-publication-590"],
    ["L16a", "src/app/privacy/page.tsx", "Netlify&apos;s privacy policy", "https://www.netlify.com/privacy/", "https://www.netlify.com/privacy-policy/"],
  ];

  test("blog and privacy pages contain approved anchor/href and remove old href", () => {
    for (const [id, rel, anchor, newHref, oldHref] of fileChecks) {
      const content = readFileSync(rel, "utf8");
      expect(content, `${id} anchor missing in ${rel}`).toContain(anchor);
      expect(content, `${id} new href missing in ${rel}`).toContain(newHref);
      expect(content, `${id} old href still present in ${rel}`).not.toContain(oldHref);
    }
  });

  test("calculator registry & editorial sources match approved anchors/URLs (feeding /methodology)", () => {
    const mortgageSources = CALCULATOR_MAP.mortgage.seo!.sources!;
    expect(mortgageSources).toContainEqual({
      title: "CFPB — Owning a home",
      url: "https://www.consumerfinance.gov/owning-a-home/",
    });
    expect(mortgageSources.some((s) => s.url.includes("mortgage-basics"))).toBe(false);

    const autoSources = CALCULATOR_MAP["auto-loan"].seo!.sources!;
    expect(autoSources).toContainEqual({
      title: "FTC — Financing or Leasing a Car",
      url: "https://consumer.ftc.gov/articles/financing-or-leasing-car",
    });
    expect(autoSources.some((s) => s.url.includes("understanding-how-auto-loans-work"))).toBe(false);

    const bmiSources = CALCULATOR_MAP.bmi.seo!.sources!;
    expect(bmiSources).toContainEqual({
      title: "CDC — Adult BMI Categories",
      url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
    });
    expect(bmiSources).toContainEqual({
      title: "CDC — Child and Teen BMI Categories",
      url: "https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html",
    });
    expect(bmiSources.some((s) => s.url.includes("adult-bmi/about/index.html"))).toBe(false);
    expect(bmiSources.some((s) => s.url.includes("child-bmi/about/index.html"))).toBe(false);

    const sdSources = EDITORIAL_GUIDES["standard-deviation"].sources;
    expect(sdSources).toContainEqual({
      title: "NIST — Pooled standard deviation for two samples",
      url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm",
    });
    expect(sdSources.some((s) => s.url.includes("STAT1201-Lectures.pdf"))).toBe(false);

    const loanSources = CALCULATOR_MAP.loan.seo!.sources!;
    expect(loanSources).toContainEqual({
      title: "CFPB — What is a personal installment loan?",
      url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-installment-loan-en-2114/",
    });
    expect(loanSources).toContainEqual({
      title: "CFPB — Personal installment loan fees",
      url: "https://www.consumerfinance.gov/ask-cfpb/do-personal-installment-loans-have-fees-en-2120/",
    });
    expect(loanSources.some((s) => s.url.includes("what-is-a-personal-loan-en-857"))).toBe(false);
    expect(loanSources.some((s) => s.url.includes("what-know-personal-loans"))).toBe(false);

    const ciSources = CALCULATOR_MAP["compound-interest"].seo!.sources!;
    expect(ciSources).toContainEqual({
      title: "Investor.gov — Compound Interest",
      url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest",
    });
    expect(ciSources.some((s) => s.url.includes("interest_1447.htm"))).toBe(false);

    const retSources = CALCULATOR_MAP.retirement.seo!.sources!;
    expect(retSources).toContainEqual({
      title: "Investor.gov — Save and Invest",
      url: "https://www.investor.gov/introduction-investing/investing-basics/save-and-invest",
    });
    expect(retSources.some((s) => s.url === "https://www.investor.gov/introduction-investing/investing-basics")).toBe(false);
  });

  test("L05a cites product-specific yields and keeps the extra allowance separate", () => {
    const blog = readFileSync("src/app/blog/how-concrete-bag-counts-work/page.tsx", "utf8").replace(/\s+/g, " ");
    expect(blog).not.toContain("https://www.concrete.org/topics/concretetopics/topicdetail/concrete%20basics");
    expect(blog).toContain("https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf");
    expect(blog).toContain("QUIKRETE Concrete Mix No. 1101 — approximate bag yields (PDF)");
    expect(blog).not.toContain("is the industry standard");
    expect(blog).toContain("when mixed with water. These approximate yields are for QUIKRETE Concrete Mix No. 1101. Check the label if you use a different mix.");
    expect(blog).toContain("For this slab, the volume divided by the yield gives about 55.6 bags of 80 lb mix. Without an allowance, round up to 56 bags. We chose 10% to illustrate how uneven ground and spillage affect the order. Apply the allowance to the unrounded quantity, then round up once to get 62 bags.");
    expect(blog).toContain("Before ordering, compare the price of those 62 bags plus any mixer rental with a ready-mix quote for the same volume. Ask the supplier about delivery and minimum-load fees. A small order can cost more per cubic yard than a full truckload.");
    expect(blog).toContain("Use the mixing directions on the bag for your exact product and bag size. Measure the water for each batch. If your estimate comes up short, recalculate the volume and bag count. Adding extra water to stretch the mix can weaken the concrete.");
    expect(blog).toContain("lets you reproduce the table. Choose Area, use inches as the measurement unit and enter 100 square feet with a thickness of 4 inches. Set Extra waste % to 10. Choose the 80 lb bag for a total of 62 bags or the 60 lb bag for 82. For a cylindrical pour, use Hole / Round column and enter the diameter and height in the same unit.");
    const slab = { shape: "area" as const, length: "100", depth: "4", unit: "in",
      quantity: "1", width: "", diameter: "", height: "", waste: "10" };
    for (const [bagIdx, yieldFt, without, withWaste] of [[2, 0.60, 56, 62], [1, 0.45, 75, 82]]) {
      const result = computeConcrete({ ...slab, bagIdx });
      expect(result.bagYield).toBe(yieldFt);
      expect(result.bagsRounded).toBe(withWaste);
      expect(computeConcrete({ ...slab, bagIdx, waste: "0" }).bagsRounded).toBe(without);
    }
  });

  test("L17a compares tax bases under the Minnesota guidance with a hypothetical rate", () => {
    const guide = EDITORIAL_GUIDES["sales-tax"];
    expect(guide.sources.some((s) => s.url.endsWith("/FS167.pdf"))).toBe(false);
    expect(guide.sources).toContainEqual({
      title: "Minnesota Department of Revenue — Coupons and Other Discounts",
      url: "https://www.revenue.state.mn.us/guide/coupons-and-other-discounts",
    });
    const paragraphs = guide.sections.flatMap((section) => section.paragraphs);
    expect(paragraphs).toContain("Look for who issued and funded the coupon. A store discount and a manufacturer coupon can leave you paying the same price before tax but different amounts at checkout. The California and Kansas guides below explain how those states treat discounts. For another state, check its revenue department before choosing the tax setting.");
    expect(paragraphs).toContain("Minnesota provides a useful example. On a taxable item, Minnesota charges tax before applying a manufacturer coupon. A store coupon specific to the retailer and not reimbursed by a third party reduces the price first. To compare the two cases, enter $100 as the original price, a $10 fixed discount, zero percentage discounts and an illustrative 8% tax rate. The rate is hypothetical. Use the rate that applies at the place of sale for your own estimate.");
    expect(paragraphs).toContain("Under Tax applies to, choose Original price for the manufacturer coupon. The tax is $8 and the checkout total is $98. Choose Discounted subtotal for the qualifying store coupon. Tax on $90 is $7.20, so the total is $97.20. If your receipt includes multiple tax rates, calculate each group separately. This example compares one coupon at a time. Other states can apply different rules.");
    expect([100, 90].map((basis) => (100 - 10 + basis * 0.08).toFixed(2))).toEqual(["98.00", "97.20"]);
  });

  test("the held interest registry citation remains untouched", () => {
    const interestSources = CALCULATOR_MAP.interest.seo!.sources!;
    expect(interestSources).toContainEqual({
      title: "Federal Reserve — Saving and compound interest",
      url: "https://www.federalreserve.gov/faqs/interest_1447.htm",
    });
  });

  test("NOINDEX_CALCULATOR_IDS preserves all 19 IDs unchanged", () => {
    expect([...NOINDEX_CALCULATOR_IDS].sort()).toEqual([
      "amortization",
      "bmr",
      "body-fat",
      "concrete",
      "conversion",
      "date",
      "finance",
      "fraction",
      "gpa",
      "ideal-weight",
      "inflation",
      "interest-rate",
      "investment",
      "payment",
      "pregnancy-conception",
      "random-number",
      "sales-tax",
      "subnet",
      "triangle",
    ]);
  });
});
