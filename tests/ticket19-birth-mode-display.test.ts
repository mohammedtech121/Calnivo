import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { computeConceptionMetrics } from "@/components/calculator/health/pregnancy-date";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 19: Historical birth-date mode display", () => {
  test("hides current gestational age and pregnancy progress bar in birth mode", () => {
    const src = read("src/components/calculator/health/pregnancy-conception.tsx");
    expect(src).toContain('showProgress ? "sm:grid-cols-3" : "sm:grid-cols-2"');
    expect(src).toContain('const showProgress = mode === "due" && result.status === "ok"');
    expect(src).toContain("result.gestDays >= 0 && result.gestDays <= 280");
    const gestIdx = src.indexOf("Current gestational age");
    const progIdx = src.indexOf("Pregnancy progress");
    expect(gestIdx).toBeGreaterThan(-1);
    expect(progIdx).toBeGreaterThan(-1);

    const beforeGest = src.slice(Math.max(0, gestIdx - 250), gestIdx);
    const beforeProg = src.slice(Math.max(0, progIdx - 250), progIdx);
    expect(beforeGest).toContain('{showProgress && (');
    expect(beforeProg).toContain('{showProgress && (');

    // Does not invent an actual gestational age at delivery label
    expect(src.toLowerCase()).not.toContain("gestational age at delivery");
    expect(src.toLowerCase()).not.toContain("gestational age at birth");
  });

  test("retains historical conception estimates and existing 266/280 offsets", () => {
    const historical = computeConceptionMetrics("2018-06-15", "birth", "2026-12-28");
    expect(historical.status).toBe("ok");
    if (historical.status !== "ok") return;
    expect(historical.mode).toBe("birth");
    expect(historical.conceptionIso).toBe("2017-09-22");
    expect(historical.lmpIso).toBe("2017-09-08");
    expect(historical.fertileStartIso).toBe("2017-09-17");
    expect(historical.fertileEndIso).toBe("2017-09-22");
    expect(historical.ovulationStartIso).toBe("2017-09-20");
    expect(historical.ovulationEndIso).toBe("2017-09-24");

    const due = computeConceptionMetrics("2027-07-08", "due", "2026-12-28");
    expect(due.status).toBe("ok");
    if (due.status !== "ok") return;
    expect(due.mode).toBe("due");
    expect(due.conceptionIso).toBe("2026-10-15");
    expect(due.lmpIso).toBe("2026-10-01");
    expect(due.gestDays).toBe(88);
  });

  test("preserves disclaimers, hydration safety, and invalid-date handling", () => {
    const src = read("src/components/calculator/health/pregnancy-conception.tsx");
    expect(src).toContain("useToday()");
    expect(src).toContain("due date − 266 days");
    expect(src).toContain("Estimates are");
    expect(src).toContain('role="alert"');
    expect(computeConceptionMetrics("2025-02-29", "birth", "2026-12-28").status).toBe("invalid_date");
    expect(computeConceptionMetrics("", "birth", "2026-12-28").status).toBe("blank");
    expect(computeConceptionMetrics("2018-06-15", "birth", "").status).toBe("hydrating");
  });
});
