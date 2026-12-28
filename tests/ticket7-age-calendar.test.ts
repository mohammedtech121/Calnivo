import { describe, expect, test } from "bun:test";
import {
  addCalendarMonthsClamped,
  computeCalendarAge,
  parseCalendarDateParts,
  type CalendarDateParts,
} from "@/components/calculator/other/age";

const MS_PER_DAY = 86_400_000;

function toUtcMs(p: CalendarDateParts): number {
  return Date.UTC(p.year, p.month - 1, p.day);
}

function reconstructDate(
  startRaw: string,
  years: number,
  months: number,
  days: number,
): string {
  const start = parseCalendarDateParts(startRaw);
  if (!start) throw new Error(`Invalid start date: ${startRaw}`);
  const anchor = addCalendarMonthsClamped(start, years * 12 + months);
  const reconstructed = new Date(toUtcMs(anchor) + days * MS_PER_DAY);
  const y = String(reconstructed.getUTCFullYear()).padStart(4, "0");
  const m = String(reconstructed.getUTCMonth() + 1).padStart(2, "0");
  const d = String(reconstructed.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

describe("Ticket 7: Age Calculator calendar arithmetic", () => {
  test("reproduction case: 2023-01-31 to 2023-03-01 has no negative days", () => {
    const res = computeCalendarAge("2023-01-31", "2023-03-01");
    expect(res).not.toBeNull();
    expect(res && "error" in res).toBe(false);
    expect(res).toEqual({
      years: 0,
      months: 1,
      days: 1,
      totalMonths: 1,
      totalDays: 29,
      totalWeeks: 4,
      totalHours: 696,
      totalMinutes: 41760,
    });
    if (res && !("error" in res)) {
      expect(reconstructDate("2023-01-31", res.years, res.months, res.days)).toBe(
        "2023-03-01",
      );
    }
  });

  test("month-end boundaries match clamped calendar-month convention", () => {
    const cases: Array<[string, string, { years: number; months: number; days: number; totalDays: number }]> = [
      ["2023-01-31", "2023-02-27", { years: 0, months: 0, days: 27, totalDays: 27 }],
      ["2023-01-31", "2023-02-28", { years: 0, months: 1, days: 0, totalDays: 28 }],
      ["2023-01-31", "2023-03-30", { years: 0, months: 1, days: 30, totalDays: 58 }],
      ["2023-01-31", "2023-03-31", { years: 0, months: 2, days: 0, totalDays: 59 }],
      ["2023-03-31", "2023-05-01", { years: 0, months: 1, days: 1, totalDays: 31 }],
      ["2023-05-31", "2023-07-01", { years: 0, months: 1, days: 1, totalDays: 31 }],
      ["2023-08-31", "2023-10-01", { years: 0, months: 1, days: 1, totalDays: 31 }],
      ["2023-10-31", "2023-12-01", { years: 0, months: 1, days: 1, totalDays: 31 }],
      ["2023-12-31", "2024-03-01", { years: 0, months: 2, days: 1, totalDays: 61 }],
      ["2022-12-31", "2023-03-01", { years: 0, months: 2, days: 1, totalDays: 60 }],
    ];

    for (const [birth, ageAt, expected] of cases) {
      const res = computeCalendarAge(birth, ageAt);
      expect(res && !("error" in res)).toBe(true);
      if (res && !("error" in res)) {
        expect({
          years: res.years,
          months: res.months,
          days: res.days,
          totalDays: res.totalDays,
        }).toEqual(expected);
        expect(res.totalMonths).toBe(res.years * 12 + res.months);
        expect(reconstructDate(birth, res.years, res.months, res.days)).toBe(ageAt);
      }
    }
  });

  test("leap years and Feb 29 dates are handled consistently", () => {
    const cases: Array<[string, string, { years: number; months: number; days: number; totalDays: number }]> = [
      ["2024-01-31", "2024-02-29", { years: 0, months: 1, days: 0, totalDays: 29 }],
      ["2024-01-31", "2024-03-01", { years: 0, months: 1, days: 1, totalDays: 30 }],
      ["2024-02-29", "2025-02-28", { years: 0, months: 11, days: 30, totalDays: 365 }],
      ["2024-02-29", "2025-03-01", { years: 1, months: 0, days: 0, totalDays: 366 }],
      ["2024-02-29", "2028-02-29", { years: 4, months: 0, days: 0, totalDays: 1461 }],
      ["2000-02-29", "2001-03-01", { years: 1, months: 0, days: 0, totalDays: 366 }],
      ["1999-02-28", "2000-02-29", { years: 1, months: 0, days: 1, totalDays: 366 }],
    ];

    for (const [birth, ageAt, expected] of cases) {
      const res = computeCalendarAge(birth, ageAt);
      expect(res && !("error" in res)).toBe(true);
      if (res && !("error" in res)) {
        expect({
          years: res.years,
          months: res.months,
          days: res.days,
          totalDays: res.totalDays,
        }).toEqual(expected);
        expect(reconstructDate(birth, res.years, res.months, res.days)).toBe(ageAt);
      }
    }
  });

  test("documented registry worked examples match exactly", () => {
    const ex1 = computeCalendarAge("2023-01-15", "2023-04-14");
    expect(ex1 && !("error" in ex1)).toBe(true);
    if (ex1 && !("error" in ex1)) {
      expect({ years: ex1.years, months: ex1.months, days: ex1.days, totalDays: ex1.totalDays }).toEqual({
        years: 0,
        months: 2,
        days: 30,
        totalDays: 89,
      });
      expect(reconstructDate("2023-01-15", ex1.years, ex1.months, ex1.days)).toBe("2023-04-14");
    }

    const ex2 = computeCalendarAge("2000-01-15", "2026-02-14");
    expect(ex2 && !("error" in ex2)).toBe(true);
    if (ex2 && !("error" in ex2)) {
      expect({ years: ex2.years, months: ex2.months, days: ex2.days }).toEqual({
        years: 26,
        months: 0,
        days: 30,
      });
      expect(reconstructDate("2000-01-15", ex2.years, ex2.months, ex2.days)).toBe("2026-02-14");
    }
  });

  test("identical dates yield zero across all units", () => {
    for (const d of ["2023-01-31", "2024-02-29", "2000-01-01"]) {
      expect(computeCalendarAge(d, d)).toEqual({
        years: 0,
        months: 0,
        days: 0,
        totalMonths: 0,
        totalDays: 0,
        totalWeeks: 0,
        totalHours: 0,
        totalMinutes: 0,
      });
    }
  });

  test("reversed dates return an error and invalid dates return null", () => {
    expect(computeCalendarAge("2023-03-01", "2023-01-31")).toEqual({
      error: "Age-at date must be on or after birth date.",
    });

    const invalidInputs = [
      "",
      "bad",
      "2023-1-1",
      "2023-02-29",
      "1900-02-29",
      "2023-04-31",
      "2023-13-01",
      "2023-00-10",
      "2023-01-00",
    ];
    for (const bad of invalidInputs) {
      expect(parseCalendarDateParts(bad)).toBeNull();
      expect(computeCalendarAge(bad, "2023-03-01")).toBeNull();
      expect(computeCalendarAge("2023-01-01", bad)).toBeNull();
    }
  });

  test("reconstruction invariant holds across month-end, leap, and DST date matrix", () => {
    const starts = [
      "2020-01-31",
      "2020-02-29",
      "2023-01-29",
      "2023-01-30",
      "2023-01-31",
      "2023-03-31",
      "2023-05-31",
      "2024-03-09",
      "2024-11-02",
    ];
    const ends = [
      "2023-02-28",
      "2023-03-01",
      "2023-03-30",
      "2023-03-31",
      "2023-04-01",
      "2024-02-28",
      "2024-02-29",
      "2024-03-01",
      "2024-03-11",
      "2024-11-04",
      "2025-02-28",
      "2025-03-01",
      "2028-02-29",
    ];

    for (const s of starts) {
      for (const e of ends) {
        const res = computeCalendarAge(s, e);
        expect(res).not.toBeNull();
        if (s > e) {
          expect(res && "error" in res).toBe(true);
          continue;
        }
        expect(res && !("error" in res)).toBe(true);
        if (res && !("error" in res)) {
          expect(res.years).toBeGreaterThanOrEqual(0);
          expect(res.months).toBeGreaterThanOrEqual(0);
          expect(res.months).toBeLessThan(12);
          expect(res.days).toBeGreaterThanOrEqual(0);
          expect(res.days).toBeLessThanOrEqual(30);
          expect(reconstructDate(s, res.years, res.months, res.days)).toBe(e);
        }
      }
    }
  });

  test("DST transitions and multiple time zones produce identical UTC-based results", () => {
    const zones = [
      "UTC",
      "America/New_York",
      "Europe/London",
      "Asia/Kolkata",
      "Pacific/Auckland",
    ];
    const script = `
      import { computeCalendarAge } from "./src/components/calculator/other/age.tsx";
      console.log(JSON.stringify({
        janMar: computeCalendarAge("2023-01-31", "2023-03-01"),
        springDst: computeCalendarAge("2024-03-09", "2024-03-11"),
        fallDst: computeCalendarAge("2024-11-02", "2024-11-04"),
        leap: computeCalendarAge("2024-02-29", "2025-03-01"),
      }));
    `;

    for (const tz of zones) {
      const proc = Bun.spawnSync(["bun", "-e", script], {
        cwd: process.cwd(),
        env: { ...process.env, TZ: tz },
      });
      expect(proc.exitCode).toBe(0);
      const out = JSON.parse(new TextDecoder().decode(proc.stdout).trim());
      expect(out.janMar).toMatchObject({ years: 0, months: 1, days: 1, totalDays: 29 });
      expect(out.springDst).toMatchObject({ years: 0, months: 0, days: 2, totalDays: 2 });
      expect(out.fallDst).toMatchObject({ years: 0, months: 0, days: 2, totalDays: 2 });
      expect(out.leap).toMatchObject({ years: 1, months: 0, days: 0, totalDays: 366 });
    }
  });
});
