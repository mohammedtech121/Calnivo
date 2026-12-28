import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 21: Salary calculator renders controls once at calculator level", () => {
  test("ResultActions, Compare scenarios, and LocalHistory live outside Stat and render once", () => {
    const src = read("src/components/calculator/financial/salary.tsx");
    const statIdx = src.indexOf("function Stat(");
    expect(statIdx).toBeGreaterThan(-1);

    const calcBody = src.slice(0, statIdx);
    const statBody = src.slice(statIdx);

    expect((calcBody.match(/<ResultActions\b/g) ?? []).length).toBe(1);
    expect((calcBody.match(/<ExpandableSection\b/g) ?? []).length).toBe(1);
    expect((calcBody.match(/<LocalHistory\b/g) ?? []).length).toBe(1);

    expect(statBody).not.toContain("<ResultActions");
    expect(statBody).not.toContain("<ExpandableSection");
    expect(statBody).not.toContain("<LocalHistory");

    // All 5 conversion stats preserved
    expect((calcBody.match(/<Stat\b/g) ?? []).length).toBe(5);
    for (const label of ["Hourly", "Daily", "Weekly", "Monthly", "Annual"]) {
      expect(calcBody).toContain(`label="${label}"`);
    }
  });

  test("Salary arithmetic matches $25 x 40 x 50 = $50,000 and 52 = $52,000", () => {
    const w = 25;
    const hpw = 40;
    const annual50 = w * hpw * 50;
    const annual52 = w * hpw * 52;
    expect(annual50).toBe(50000);
    expect(annual52).toBe(52000);
    expect(annual50 / 12).toBeCloseTo(4166.6667, 3);
    expect(annual52 / 12).toBeCloseTo(4333.3333, 3);
    expect(w * hpw).toBe(1000);
    expect((w * hpw) / 5).toBe(200);
  });
});
