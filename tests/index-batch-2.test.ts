import { test, expect } from "bun:test";
import { parseISO } from "date-fns";
import sitemap from "@/app/sitemap";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { calendarSpan } from "@/components/calculator/other/date";
import { computeRaiseGpa } from "@/components/calculator/other/gpa";
import { toTotalInches } from "@/components/calculator/math/fraction";
import { solveTriangle } from "@/components/calculator/math/triangle";
import { solveTVM } from "@/components/calculator/financial/finance";

const sources = {
  gpa: ["www.elon.edu", "onestop.fiu.edu"],
  fraction: ["www.fhwa.dot.gov", "openstax.org"],
  triangle: Array(3).fill("mathworld.wolfram.com"),
  date: Array(2).fill("aa.usno.navy.mil"),
  finance: Array(3).fill("support.microsoft.com"),
};

test("batch 2 has distinct concise metadata, sources and one canonical sitemap entry each", () => {
  for (const [id, hosts] of Object.entries(sources)) {
    const meta = CALCULATOR_MAP[id];
    const guide = EDITORIAL_GUIDES[id];
    expect((meta.seoTitle + " | Calnivo").length).toBeLessThan(60);
    expect(meta.description.length).toBeLessThan(155);
    if (guide) {
      expect(guide.seoTitle).toBe(meta.seoTitle);
      expect(guide.metaDescription).toBe(meta.description);
    } else {
      expect(meta.seo?.resultGuide).toHaveLength(2);
      expect(meta.seo?.limits).toHaveLength(3);
      expect(meta.seo?.method?.formula).toBeTruthy();
    }
    const refs = (guide ?? meta.seo)!.sources!;
    expect(refs.map(ref => new URL(ref.url).hostname)).toEqual(hosts);
    expect(new Set(refs.map(ref => ref.url)).size).toBe(refs.length);
    const entries = sitemap().filter(e => e.url === "https://calnivocalc.com/calculators/" + id);
    expect(entries).toHaveLength(1);
    expect(entries[0].lastModified).toEqual(new Date("2026-12-29"));
  }
});

test("month-end spans agree with adding months and never borrow negative days", () => {
  const span = (a: string, b: string) => calendarSpan(parseISO(a), parseISO(b));
  expect(span("2024-01-31", "2024-02-28")).toEqual({ years: 0, months: 0, remMonths: 0, extraDays: 28 });
  expect(span("2024-01-31", "2024-02-29").months).toBe(1);
  expect(span("2025-01-31", "2025-02-28").months).toBe(1);
  expect(span("2024-02-29", "2025-02-28")).toEqual({ years: 1, months: 12, remMonths: 0, extraDays: 0 });
  expect(span("2025-03-14", "2026-11-17")).toEqual({ years: 1, months: 20, remMonths: 8, extraDays: 3 });
  expect(span("2024-03-08", "2024-03-11").extraDays).toBe(3);
  expect(CALCULATOR_MAP.date.seo?.resultGuide?.[0]).toContain("Hours shows 96");
});

test("planner handles missing or out-of-range GPAs and maintenance targets", () => {
  for (const target of ["", "bad", -1, 4.1]) expect(computeRaiseGpa(3, 30, target, 30, 4)).toBeNull();
  expect(computeRaiseGpa(3.5, 30, 3.2, 15, 4)?.requiredGpa).toBeCloseTo(2.6);
  expect(computeRaiseGpa(0, 0, 4, 15, 4)?.feasible).toBe(true);
  expect(computeRaiseGpa(2, 30, 3, 30, 4)?.requiredGpa).toBe(4);
  expect(computeRaiseGpa(2, 60, 3, 30, 4)?.maxAchievable.toFixed(2)).toBe("2.67");
  expect(JSON.stringify(EDITORIAL_GUIDES.gpa)).toContain("give about 2.67");
  for (const scale of [4, 5, 10]) {
    expect(computeRaiseGpa(scale / 2, 30, scale * 0.75, 30, scale)?.requiredGpa).toBe(scale);
  }
});

test("tape inputs reject invalid fractions and distinguish a halfway mark", () => {
  expect(toTotalInches("0", "1", "1", "0")).toBeNull();
  expect(toTotalInches("0", "1", "1", "")).toBeNull();
  expect(toTotalInches("0", "-1", "0", "1")).toBeNull();
  expect(toTotalInches("1", "2", "1", "4")).toBe(14.25);
  const v = toTotalInches("0", "0.03125", "0", "1")!;
  expect([16, 32].map(q => Math.round(v * q) / q)).toEqual([1/16, 1/32]);
  const copy = JSON.stringify(EDITORIAL_GUIDES.fraction);
  expect(copy).toContain("0.03125");
  expect(copy).toContain("Allow separately for the width");
});

test("a right triangle has the same area in SSS and SAS, with different labels", () => {
  const sss = { a: "3", b: "4", c: "5", A: "", B: "" };
  expect(solveTriangle("SSS", sss).triangle?.C).toBeCloseTo(90);
  const t = solveTriangle("SAS", { ...sss, b: "3", c: "4", A: "90" }).triangle!;
  expect(t.a).toBeCloseTo(5);
  expect(t.area).toBeCloseTo(6);
  expect(t.perimeter).toBeCloseTo(12);
  expect(solveTriangle("SSS", { ...sss, c: "7" }).error).toBeTruthy();
  expect(solveTriangle("SSS", { ...sss, c: "6.999" }).triangle!.area).toBeGreaterThan(0);
  expect(CALCULATOR_MAP.triangle.seo?.resultGuide?.[0]).toContain("6 square feet");
});

test("TVM checks all five modes, explicit zero, positive periods and signs", () => {
  expect(solveTVM("PMT", "0", "1200", "", "0", "12").value).toBe(-100);
  expect(solveTVM("FV", "0", "", "-100", "1", "12").value.toFixed(2)).toBe("1268.25");
  expect(solveTVM("PV", "", "1200", "-100", "0", "12").value).toBeCloseTo(0);
  expect(solveTVM("Rate", "0", "1200", "-100", "", "12").value).toBe(0);
  expect(solveTVM("Rate", "0", "100", "-100", "", "1").value).toBeNaN();
  expect(solveTVM("N", "0", "1200", "-100", "0", "").value).toBe(12);
  expect(solveTVM("N", "0", "1200", "100", "0", "").value).toBeNaN();
  for (const r of ["", "abc", "-100"]) expect(solveTVM("PMT", "0", "1200", "", r, "12").value).toBeNaN();
  expect(solveTVM("PMT", "0", "50,000", "", "0.5833333333", "120").value.toFixed(2)).toBe("-288.88");
  expect(CALCULATOR_MAP.finance.seo?.resultGuide?.[1]).toContain("$1,268.25");
});
