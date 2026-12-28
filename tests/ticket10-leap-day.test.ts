import { describe, expect, test } from "bun:test";
import {
  addCalendarMonthsClamped,
  computeCalendarAge,
  computeNextBirthday,
  computeRetirementCountdown,
  computeRetirementDate,
  parseCalendarDateParts,
} from "@/components/calculator/other/age";

const MS_PER_DAY = 86_400_000;

function toUtcMsNoShift(year: number, month: number, day: number): number {
  const d = new Date(0);
  d.setUTCFullYear(year, month - 1, day);
  return d.getTime();
}

function reconstruct(startRaw: string, years: number, months: number, days: number): string {
  const start = parseCalendarDateParts(startRaw);
  if (!start) throw new Error(`Invalid start date: ${startRaw}`);
  const anchor = addCalendarMonthsClamped(start, years * 12 + months);
  const d = new Date(toUtcMsNoShift(anchor.year, anchor.month, anchor.day) + days * MS_PER_DAY);
  return `${String(d.getUTCFullYear()).padStart(4, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

describe("Ticket 10: March 1 leap-day rule and years 0001-0099", () => {
  test("DOB 1964-02-29 obeys March 1 convention consistently", () => {
    const onLeap64 = computeCalendarAge("1964-02-29", "2028-02-29");
    expect(onLeap64).toMatchObject({
      years: 64,
      months: 0,
      days: 0,
      totalMonths: 768,
      totalDays: 23376,
    });
    expect(reconstruct("1964-02-29", 64, 0, 0)).toBe("2028-02-29");

    const dayBefore65 = computeCalendarAge("1964-02-29", "2029-02-28");
    expect(dayBefore65).toMatchObject({
      years: 64,
      months: 11,
      days: 30,
      totalMonths: 779,
      totalDays: 23741,
    });
    expect(reconstruct("1964-02-29", 64, 11, 30)).toBe("2029-02-28");

    const exact65 = computeCalendarAge("1964-02-29", "2029-03-01");
    expect(exact65).toMatchObject({
      years: 65,
      months: 0,
      days: 0,
      totalMonths: 780,
      totalDays: 23742,
    });
    expect(reconstruct("1964-02-29", 65, 0, 0)).toBe("2029-03-01");

    const nextBday = computeNextBirthday("1964-02-29", "2029-02-28");
    expect(nextBday).toMatchObject({
      nextBdayIso: "2029-03-01",
      nextBday: "Mar 1, 2029",
      daysToBday: 1,
    });

    const retire65 = computeRetirementCountdown("1964-02-29", 65, "2029-02-28");
    expect(retire65).toMatchObject({
      retireDateIso: "2029-03-01",
      rYears: 0,
      rMonths: 0,
      rDays: 1,
      totalDaysRemaining: 1,
      alreadyReached: false,
      isLeapDayDob: true,
    });

    const retire65Reached = computeRetirementCountdown("1964-02-29", 65, "2029-03-01");
    expect(retire65Reached).toMatchObject({
      retireDateIso: "2029-03-01",
      totalDaysRemaining: 0,
      alreadyReached: true,
    });
  });

  test("preserves Ticket 7 non-Feb-29 month-end behavior", () => {
    expect(computeCalendarAge("2023-01-31", "2023-03-01")).toMatchObject({
      years: 0,
      months: 1,
      days: 1,
      totalDays: 29,
    });
    expect(reconstruct("2023-01-31", 0, 1, 1)).toBe("2023-03-01");
  });

  test("years 0001-0099 are NOT silently shifted to 1901-1999", () => {
    // Year 0001 is not a leap year; 0004 is a leap year.
    expect(parseCalendarDateParts("0001-02-29")).toBeNull();
    expect(parseCalendarDateParts("0004-02-29")).toEqual({ year: 4, month: 2, day: 29 });

    const ancient = computeCalendarAge("0004-02-29", "0005-03-01");
    expect(ancient).toMatchObject({
      years: 1,
      months: 0,
      days: 0,
      totalDays: 366,
    });

    const span = computeCalendarAge("0050-01-01", "0050-01-02");
    expect(span).toMatchObject({
      years: 0,
      months: 0,
      days: 1,
      totalDays: 1,
    });

    const next = computeNextBirthday("0050-06-15", "0055-06-14");
    expect(next).toMatchObject({
      nextBdayIso: "0055-06-15",
      nextBday: "Jun 15, 55",
      daysToBday: 1,
    });

    const retire = computeRetirementCountdown("0010-03-10", 65, "0075-03-09");
    expect(retire).toMatchObject({
      retireDateIso: "0075-03-10",
      totalDaysRemaining: 1,
      alreadyReached: false,
    });

    const d = new Date(0);
    d.setFullYear(50, 0, 15);
    d.setHours(0, 0, 0, 0);
    const rDate = computeRetirementDate(d, 10);
    expect(rDate?.getFullYear()).toBe(60);
  });

  test("Feb 29 reconstruction invariant holds across leap and non-leap years", () => {
    const ends = [
      "2024-03-01", "2024-03-29", "2025-01-29", "2025-02-28",
      "2025-03-01", "2025-03-15", "2025-03-29", "2026-02-28",
      "2026-03-01", "2028-02-28", "2028-02-29", "2028-03-01",
      "2029-02-28", "2029-03-01",
    ];
    for (const end of ends) {
      const res = computeCalendarAge("2024-02-29", end);
      expect(res && !("error" in res)).toBe(true);
      if (res && !("error" in res)) {
        expect(res.years).toBeGreaterThanOrEqual(0);
        expect(res.months).toBeGreaterThanOrEqual(0);
        expect(res.months).toBeLessThan(12);
        expect(res.days).toBeGreaterThanOrEqual(0);
        expect(reconstruct("2024-02-29", res.years, res.months, res.days)).toBe(end);
      }
    }
  });
});
