import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  addCalendarDaysIso,
  computeConceptionMetrics,
  computeDueDateMetrics,
  diffCalendarDaysIso,
  formatCalendarDateIso,
  parseIsoDateParts,
} from "@/components/calculator/health/pregnancy-date";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 16: Pregnancy & Due Date calendar arithmetic", () => {
  test("exact fixture: LMP 2026-10-01, cycle 28, ref 2026-12-28", () => {
    const res = computeDueDateMetrics("2026-10-01", "28", "2026-12-28");
    expect(res.status).toBe("ok");
    if (res.status !== "ok") return;
    expect(res.eddIso).toBe("2027-07-08");
    expect(res.gestDays).toBe(88);
    expect(res.daysRemaining).toBe(192);
    expect(res.totalDays).toBe(280);
    expect(res.totalWeeksLabel).toBe("40");
    expect(res.gestWeeks).toBe(12);
    expect(res.gestDayOfWeek).toBe(4);
    expect(res.dueStatus).toBe("upcoming");
    expect(res.progressPct.toFixed(1)).toBe("31.4");
    expect(res.trimester).toBe(1);
    expect(formatCalendarDateIso(res.eddIso)).toBe("Jul 8, 2027");
  });

  test("exact fixture: LMP 2026-10-01, cycle 35, ref 2027-07-08", () => {
    const res = computeDueDateMetrics("2026-10-01", "35", "2027-07-08");
    expect(res.status).toBe("ok");
    if (res.status !== "ok") return;
    expect(res.eddIso).toBe("2027-07-15");
    expect(res.cycleAdj).toBe(7);
    expect(res.totalDays).toBe(287);
    expect(res.totalWeeksLabel).toBe("41");
    expect(res.gestDays).toBe(280);
    expect(res.daysRemaining).toBe(7);
    expect(res.progressPct.toFixed(1)).toBe("97.6");
    expect(res.dueStatus).toBe("upcoming");
    expect(res.t1EndPct).toBeCloseTo((91 / 287) * 100, 6);
    expect(res.t2SpanPct).toBeCloseTo((98 / 287) * 100, 6);
  });

  test("exact fixture: LMP 2026-10-01, cycle 21 (due today & past due)", () => {
    const onDue = computeDueDateMetrics("2026-10-01", "21", "2027-07-01");
    expect(onDue.status).toBe("ok");
    if (onDue.status !== "ok") return;
    expect(onDue.eddIso).toBe("2027-07-01");
    expect(onDue.totalDays).toBe(273);
    expect(onDue.totalWeeksLabel).toBe("39");
    expect(onDue.gestDays).toBe(273);
    expect(onDue.daysRemaining).toBe(0);
    expect(onDue.progressPct).toBe(100);
    expect(onDue.dueStatus).toBe("due_today");

    const dayAfter = computeDueDateMetrics("2026-10-01", "21", "2027-07-02");
    expect(dayAfter.status).toBe("ok");
    if (dayAfter.status !== "ok") return;
    expect(dayAfter.gestDays).toBe(274);
    expect(dayAfter.daysRemaining).toBe(-1);
    expect(dayAfter.weeksRemaining).toBe(0);
    expect(dayAfter.daysRemainder).toBe(1);
    expect(dayAfter.progressPct).toBe(100);
    expect(dayAfter.dueStatus).toBe("past_due");
  });

  test("exact fixture: future LMP shows future_lmp state with no negative age", () => {
    const res = computeDueDateMetrics("2027-01-07", "28", "2026-12-28");
    expect(res.status).toBe("future_lmp");
    if (res.status !== "future_lmp") return;
    expect(res.daysUntilLmp).toBe(10);
    expect(res.eddIso).toBe("2027-10-14");
    expect("gestDays" in res).toBe(false);
    expect("gestWeeks" in res).toBe(false);
  });

  test("handles hydrating, blank, invalid date, and invalid cycle states", () => {
    expect(computeDueDateMetrics("2026-10-01", "28", "").status).toBe("hydrating");
    expect(computeDueDateMetrics("", "28", "2026-12-28").status).toBe("blank");
    expect(computeDueDateMetrics("   ", "28", "2026-12-28").status).toBe("blank");
    expect(computeDueDateMetrics("2026-02-30", "28", "2026-12-28").status).toBe("invalid_lmp");
    expect(computeDueDateMetrics("not-a-date", "28", "2026-12-28").status).toBe("invalid_lmp");
    expect(computeDueDateMetrics("2026-10-01", "", "2026-12-28").status).toBe("invalid_cycle");
    expect(computeDueDateMetrics("2026-10-01", "0", "2026-12-28").status).toBe("invalid_cycle");
    expect(computeDueDateMetrics("2026-10-01", "-10", "2026-12-28").status).toBe("invalid_cycle");
    expect(computeDueDateMetrics("2026-10-01", "abc", "2026-12-28").status).toBe("invalid_cycle");
  });

  test("preserves low years 0001-0099 and leap-day boundaries without 1900 coercion", () => {
    expect(parseIsoDateParts("0050-02-28")).toEqual({ year: 50, month: 2, day: 28 });
    expect(addCalendarDaysIso("0050-02-28", 1)).toBe("0050-03-01");
    expect(formatCalendarDateIso("0050-03-01")).toBe("Mar 1, 50");
    expect(addCalendarDaysIso("2024-02-28", 1)).toBe("2024-02-29");
    expect(addCalendarDaysIso("2024-02-29", 1)).toBe("2024-03-01");
    expect(diffCalendarDaysIso("2024-03-01", "2024-02-28")).toBe(2);
    expect(diffCalendarDaysIso("2025-03-01", "2025-02-28")).toBe(1);
  });

  test("DST transition days remain exact calendar days", () => {
    // US spring forward (2026-03-08) and fall back (2026-11-01)
    expect(diffCalendarDaysIso("2026-03-09", "2026-03-08")).toBe(1);
    expect(diffCalendarDaysIso("2026-11-02", "2026-11-01")).toBe(1);
    expect(addCalendarDaysIso("2026-03-08", 280)).toBe("2026-12-13");
    expect(diffCalendarDaysIso("2026-12-13", "2026-03-08")).toBe(280);
  });

  test("time-of-day and timezone invariance across UTC, America/New_York, Asia/Kolkata", () => {
    const zones = ["UTC", "America/New_York", "Asia/Kolkata"];
    const script = `
      import { computeDueDateMetrics, computeConceptionMetrics, formatCalendarDateIso } from "@/components/calculator/health/pregnancy-date";
      const times = ["00:00:00", "12:00:00", "23:59:59"];
      const out = times.map(() => {
        const d1 = computeDueDateMetrics("2026-10-01", "28", "2026-12-28");
        const d2 = computeDueDateMetrics("2026-10-01", "35", "2027-07-08");
        const d3 = computeDueDateMetrics("2026-03-08", "28", "2026-11-02");
        const c1 = computeConceptionMetrics("2027-07-08", "due", "2026-12-28");
        if (d1.status !== "ok" || d2.status !== "ok" || d3.status !== "ok" || c1.status !== "ok") {
          throw new Error("unexpected status");
        }
        return {
          d1: [d1.eddIso, d1.gestDays, d1.daysRemaining, formatCalendarDateIso(d1.eddIso)],
          d2: [d2.eddIso, d2.gestDays, d2.daysRemaining, d2.totalDays, d2.progressPct.toFixed(1)],
          d3: [d3.eddIso, d3.gestDays, d3.daysRemaining],
          c1: [c1.conceptionIso, c1.lmpIso, c1.daysSinceConception, c1.gestDays],
        };
      });
      console.log(JSON.stringify(out));
    `;

    const expected = {
      d1: ["2027-07-08", 88, 192, "Jul 8, 2027"],
      d2: ["2027-07-15", 280, 7, 287, "97.6"],
      d3: ["2026-12-13", 239, 41],
      c1: ["2026-10-15", "2026-10-01", 74, 88],
    };

    for (const tz of zones) {
      const proc = Bun.spawnSync(["bun", "-e", script], {
        cwd: ROOT,
        env: { ...process.env, TZ: tz },
      });
      expect(proc.exitCode).toBe(0);
      const parsed = JSON.parse(proc.stdout.toString().trim());
      for (const entry of parsed) {
        expect(entry).toEqual(expected);
      }
    }
  });

  test("pregnancy-conception supports both due and birth modes with 266/280 offsets", () => {
    const due = computeConceptionMetrics("2027-07-08", "due", "2026-12-28");
    expect(due.status).toBe("ok");
    if (due.status !== "ok") return;
    expect(due.mode).toBe("due");
    expect(due.conceptionIso).toBe("2026-10-15");
    expect(due.lmpIso).toBe("2026-10-01");
    expect(due.fertileStartIso).toBe("2026-10-10");
    expect(due.fertileEndIso).toBe("2026-10-15");
    expect(due.ovulationStartIso).toBe("2026-10-13");
    expect(due.ovulationEndIso).toBe("2026-10-17");
    expect(due.daysSinceConception).toBe(74);
    expect(due.gestDays).toBe(88);
    expect(due.gestWeeks).toBe(12);
    expect(due.gestDayOfWeek).toBe(4);

    const birth = computeConceptionMetrics("2026-11-15", "birth", "2026-12-28");
    expect(birth.status).toBe("ok");
    if (birth.status !== "ok") return;
    expect(birth.mode).toBe("birth");
    expect(birth.conceptionIso).toBe("2026-02-22");
    expect(birth.lmpIso).toBe("2026-02-08");
    expect(birth.daysSinceConception).toBe(309);
    expect(birth.gestDays).toBe(323);
    expect(birth.progressPct).toBe(100);

    expect(computeConceptionMetrics("", "due", "2026-12-28").status).toBe("blank");
    expect(computeConceptionMetrics("2026-02-31", "birth", "2026-12-28").status).toBe("invalid_date");
    expect(computeConceptionMetrics("2027-07-08", "due", "").status).toBe("hydrating");
  });

  test("components use hydration-safe useToday, no wall-clock math, and accessible alerts", () => {
    const dueSrc = read("src/components/calculator/health/due-date.tsx");
    const pregSrc = read("src/components/calculator/health/pregnancy.tsx");
    const concSrc = read("src/components/calculator/health/pregnancy-conception.tsx");

    for (const [name, src] of [
      ["due-date.tsx", dueSrc],
      ["pregnancy.tsx", pregSrc],
      ["pregnancy-conception.tsx", concSrc],
    ] as const) {
      expect(src, `${name} should use useToday`).toContain("useToday()");
      expect(src, `${name} should not call new Date()`).not.toContain("new Date(");
      expect(src, `${name} should not call differenceInDays`).not.toContain("differenceInDays");
      expect(src, `${name} should not call parseISO`).not.toContain("parseISO");
      expect(src, `${name} should not hardcode disabled={false}`).not.toContain("disabled={false}");
      expect(src, `${name} should expose role="alert"`).toContain('role="alert"');
      expect(src, `${name} should not overwrite user input`).toContain("useState<string | null>(null)");
    }

    for (const [name, src] of [
      ["due-date.tsx", dueSrc],
      ["pregnancy.tsx", pregSrc],
    ] as const) {
      expect(src, `${name} should not hardcode / 280`).not.toContain("/ 280");
      expect(src, `${name} should not hardcode of 280`).not.toContain("of 280");
      expect(src, `${name} should not hardcode of 40`).not.toContain("of 40");
      expect(src, `${name} should not attribute cycle formula to ACOG`).not.toContain("ACOG");
    }

    // pregnancy-conception must keep cycle adjustment out and drop duplicate ternary
    expect(concSrc).not.toContain("cycleAdj");
    expect(concSrc).not.toContain("computeDueDateMetrics");
    expect(concSrc).not.toMatch(/mode === "birth"\s*\?\s*differenceInDays/);
    // Also verify third trimester status in due-date.tsx uses result.totalDays
    expect(dueSrc).toContain("result.gestDays < result.totalDays");
  });
});
