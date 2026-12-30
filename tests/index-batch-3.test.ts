import { test, expect } from "bun:test";
import sitemap from "@/app/sitemap";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { isNoindexed } from "@/lib/calculators/indexability";
import { investmentProjection, inflationProjection } from "@/lib/calculators/projections";
import { pickUnique, validateDraw } from "@/components/calculator/math/random-number";
import { subnetDetails } from "@/components/calculator/other/subnet";

const batch = {
  subnet: ["rfc4632.txt", "rfc3021.txt", "rfc1918.txt"],
  "random-number": ["getRandomValues", "isSafeInteger"],
  inflation: ["inflation_calculator.htm", "questions-and-answers.htm"],
  investment: ["compound-interest-calculator", "fv-function", "stocks"],
};

test("batch 3 metadata, source links and sitemap rules agree", () => {
  const urls = sitemap();
  expect(urls).toHaveLength(62);
  for (const [id, refs] of Object.entries(batch)) {
    const page = CALCULATOR_MAP[id];
    expect(isNoindexed(id)).toBe(false);
    expect((page.seoTitle + " | Calnivo").length).toBeLessThan(60);
    expect(page.description.length).toBeLessThan(155);
    expect(page.seo?.resultGuide).toHaveLength(2);
    expect(page.seo?.limits).toHaveLength(3);
    expect(page.seo?.method?.formula).toBeTruthy();
    expect(page.seo?.sources).toHaveLength(refs.length);
    refs.forEach((slug, i) => expect(page.seo!.sources![i].url).toContain(slug));
    const records = urls.filter(r => r.url === "https://calnivocalc.com/calculators/" + id);
    expect(records).toHaveLength(1);
    expect(records[0].lastModified).toEqual(new Date("2026-12-29"));
  }
});

test("end-of-month deposits agree with the investment examples", () => {
  const two = investmentProjection("$1,000", "100", "0.16666667", "12%")!;
  expect(two.chart[1]).toBeCloseTo(1110);
  expect(two.fv).toBeCloseTo(1221.1);
  expect(two.invested).toBe(1200);
  expect(two.earnings).toBeCloseTo(21.1);
  expect(investmentProjection("10000", "300", "25", "8")!.fv).toBeCloseTo(358709.68);
  expect(investmentProjection("10000", "0", "20", "7")!.fv).toBeCloseTo(40387.39);
  expect(investmentProjection("10000", "300", "20", "7")!.fv).toBeCloseTo(196665.39);
  const guide = JSON.stringify(CALCULATOR_MAP.investment.seo);
  for (const phrase of ["$1,221.10", "$21.10", "$40,387.39", "$196,665.39", "FV(8%/12", "taxable gains"]) {
    expect(guide).toContain(phrase);
  }
  expect(guide).not.toContain("Historically, the U.S.");
});

test("chart and investment summary use one horizon including partial years and terms over 100 years", () => {
  const flat = investmentProjection("1000", "100", "1.5", "0")!;
  expect(flat.durationLabel).toBe("18 months");
  expect(flat.fv).toBe(2800);
  expect(flat.chart.at(-1)).toBe(flat.fv);
  const long = investmentProjection("1000", "100", "101", "0")!;
  expect(long.chart.at(-1)).toBe(122200);
  expect(long.chart).toHaveLength(101);
  expect(investmentProjection("100", "0", "0", "8")!.chart).toEqual([100]);
  expect(investmentProjection("100", "0", "1", "-5")!.earnings).toBeLessThan(0);
  for (const term of ["-1", "", "0.1", "oops", "99999999"]) {
    expect(investmentProjection("100", "0", term, "10")).toBeNull();
  }
  expect(investmentProjection("100", "", "1", "10")).toBeNull();
  expect(investmentProjection("100", "0", "1", "-1200")).toBeNull();
});

test("future cost and purchasing power move in opposite directions", () => {
  const result = inflationProjection("100", "10", "3")!;
  expect(result.futureCost).toBeCloseTo(134.39);
  expect(result.purchasingPower).toBeCloseTo(74.41);
  expect(result.realValueLoss).toBeCloseTo(25.59);
  expect(inflationProjection("$100,000", "20", "3%")!.purchasingPower).toBeCloseTo(55367.58);
  const falling = inflationProjection("100", "1", "-2")!;
  expect(falling.futureCost).toBe(98);
  expect(falling.purchasingPower).toBeCloseTo(102.04);
  expect(falling.realValueLoss).toBeCloseTo(-2.04);
  expect(inflationProjection("100", "10", "0")!.realValueLoss).toBe(0);
  for (const rate of ["", "-100", "-101", "oops"]) expect(inflationProjection("100", "1", rate)).toBeNull();
  expect(inflationProjection("100", "-1", "3")).toBeNull();
  const guide = JSON.stringify(CALCULATOR_MAP.inflation.seo);
  for (const phrase of ["$55,367.58", "$34.39", "$25.59", "$102.04", "2.04%", "one assumed annual rate"]) {
    expect(guide).toContain(phrase);
  }
  expect(guide).not.toContain("last 30 years");
});

test("draw limits reject invalid requests instead of rounding or silently shortening", () => {
  expect(validateDraw(0, 2 ** 32 - 1, 10000, true)).toBeNull();
  expect(validateDraw(0, 2 ** 32, 1, false)).toContain("4,294,967,296");
  expect(validateDraw(1, 5, 10, true)).toContain("Cannot generate 10 unique numbers");
  expect(validateDraw(1, 5, 10, false)).toBeNull();
  for (const count of [0, -5, 1.5, 10001]) expect(validateDraw(1, 10, count, false)).toContain("10,000");
  for (const min of [0.5, NaN, Number.MIN_SAFE_INTEGER - 1]) expect(validateDraw(min, 5, 1, false)).toContain("whole numbers");
  expect(validateDraw(10, 1, 1, false)).toContain("Minimum");
});

test("unique samples contain the requested number of eligible values", () => {
  expect(pickUnique(4, 6, 3).sort()).toEqual([4, 5, 6]);
  expect(pickUnique(-2, 2, 5).sort((a,b) => a-b)).toEqual([-2, -1, 0, 1, 2]);
  expect(pickUnique(1, 5, 6)).toEqual([]);
  for (const max of [10000, 10001, 2 ** 32 - 1]) {
    const sample = pickUnique(0, max, 10000);
    expect(sample).toHaveLength(10000);
    expect(new Set(sample).size).toBe(10000);
    expect(sample.every(x => x >= 0 && x <= max)).toBe(true);
  }
  const copy = JSON.stringify(CALCULATOR_MAP["random-number"].seo);
  for (const text of ["4, 5, 6", "5.00", "4,294,967,296", "10,000", "Changing a setting clears"]) expect(copy).toContain(text);
});

test("subnet guide differentiates a conventional subnet, a /31 link and a single host", () => {
  const ip = "203.0.113.7";
  const ordinary = subnetDetails(ip, "28");
  expect(ordinary).toMatchObject({broadcast:"203.0.113.15", usableHosts:14, totalHosts:16, scope:"Outside RFC 1918"});
  const link = subnetDetails(ip, "31");
  expect(link).toMatchObject({broadcast:"Not applicable", usableHosts:2, firstHost:0xcb007106, lastHost:0xcb007107});
  expect(subnetDetails(ip, "32")).toMatchObject({broadcast:"Not applicable", usableHosts:1, firstHost:0xcb007107, lastHost:0xcb007107});
  expect(subnetDetails("192.168.1.1", "24")).toMatchObject({scope:"RFC 1918 private", usableHosts:254});
  expect(subnetDetails("127.0.0.1", "32")).toMatchObject({scope:"Outside RFC 1918"});
  expect(subnetDetails("invalid", "24")).toHaveProperty("error");
  expect(subnetDetails(ip, "33")).toHaveProperty("error");
  const copy = JSON.stringify(CALCULATOR_MAP.subnet.seo);
  for (const text of ["203.0.113.6", "255.255.255.240", "203.0.113.14", "Not applicable", "Outside RFC 1918"]) expect(copy).toContain(text);
});
