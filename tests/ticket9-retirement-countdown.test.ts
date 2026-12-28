import { describe, expect, test } from "bun:test";
import { computeRetirementCountdown } from "@/components/calculator/other/age";

describe("Ticket 9: Retirement countdown arithmetic", () => {
  test("reproduction case: 2023-03-31 to 2023-05-01 returns 0y 1m 1d and 31 days", () => {
    // DOB 1958-05-01 + 65 years = 2023-05-01
    const res = computeRetirementCountdown("1958-05-01", 65, "2023-03-31");
    expect(res).not.toBeNull();
    expect(res).toMatchObject({
      retireDateIso: "2023-05-01",
      retireDate: "May 1, 2023",
      retireDow: "Monday",
      rYears: 0,
      rMonths: 1,
      rDays: 1,
      totalDaysRemaining: 31,
      alreadyReached: false,
      isLeapDayDob: false,
    });
  });

  test("month-end countdown cases have no wrong-month borrow or clamping", () => {
    const cases: Array<[string, number, string, { rYears: number; rMonths: number; rDays: number; totalDaysRemaining: number }]> = [
      // 2023-01-31 -> 2023-03-01 (29 days)
      ["1958-03-01", 65, "2023-01-31", { rYears: 0, rMonths: 1, rDays: 1, totalDaysRemaining: 29 }],
      // 2023-05-31 -> 2023-07-01 (31 days)
      ["1958-07-01", 65, "2023-05-31", { rYears: 0, rMonths: 1, rDays: 1, totalDaysRemaining: 31 }],
      // 2023-08-31 -> 2023-10-01 (31 days)
      ["1958-10-01", 65, "2023-08-31", { rYears: 0, rMonths: 1, rDays: 1, totalDaysRemaining: 31 }],
      // 2023-10-31 -> 2023-12-01 (31 days)
      ["1958-12-01", 65, "2023-10-31", { rYears: 0, rMonths: 1, rDays: 1, totalDaysRemaining: 31 }],
      // 2024-01-31 -> 2024-03-01 leap year (30 days)
      ["1959-03-01", 65, "2024-01-31", { rYears: 0, rMonths: 1, rDays: 1, totalDaysRemaining: 30 }],
      // Multi-year future countdown
      ["1967-11-14", 65, "2026-12-28", { rYears: 5, rMonths: 10, rDays: 17, totalDaysRemaining: 2148 }],
    ];

    for (const [dob, age, ref, expected] of cases) {
      const res = computeRetirementCountdown(dob, age, ref);
      expect(res).not.toBeNull();
      expect(res).toMatchObject({ ...expected, alreadyReached: false });
    }
  });

  test("present and past retirement dates report alreadyReached cleanly", () => {
    const exact = computeRetirementCountdown("1960-05-01", 65, "2025-05-01");
    expect(exact).toMatchObject({
      retireDateIso: "2025-05-01",
      rYears: 0,
      rMonths: 0,
      rDays: 0,
      totalDaysRemaining: 0,
      alreadyReached: true,
    });

    const past = computeRetirementCountdown("1955-05-01", 65, "2025-05-01");
    expect(past).toMatchObject({
      retireDateIso: "2020-05-01",
      rYears: 0,
      rMonths: 0,
      rDays: 0,
      totalDaysRemaining: -1826,
      alreadyReached: true,
    });
  });

  test("leap-day DOB rolls to March 1 in non-leap target year and stays Feb 29 in leap year", () => {
    const nonLeap = computeRetirementCountdown("1964-02-29", 65, "2029-02-28");
    expect(nonLeap).toMatchObject({
      retireDateIso: "2029-03-01",
      rYears: 0,
      rMonths: 0,
      rDays: 1,
      totalDaysRemaining: 1,
      alreadyReached: false,
      isLeapDayDob: true,
    });

    const onDay = computeRetirementCountdown("1964-02-29", 65, "2029-03-01");
    expect(onDay).toMatchObject({
      retireDateIso: "2029-03-01",
      totalDaysRemaining: 0,
      alreadyReached: true,
      isLeapDayDob: true,
    });

    const leapTarget = computeRetirementCountdown("1964-02-29", 64, "2028-02-28");
    expect(leapTarget).toMatchObject({
      retireDateIso: "2028-02-29",
      rYears: 0,
      rMonths: 0,
      rDays: 1,
      totalDaysRemaining: 1,
      alreadyReached: false,
      isLeapDayDob: true,
    });
  });

  test("invalid dates or non-positive/fractional target ages return null", () => {
    expect(computeRetirementCountdown("bad", 65, "2025-01-01")).toBeNull();
    expect(computeRetirementCountdown("1960-05-01", 65, "2023-02-29")).toBeNull();
    expect(computeRetirementCountdown("1960-05-01", 65.5, "2025-01-01")).toBeNull();
    expect(computeRetirementCountdown("1960-05-01", 0, "2025-01-01")).toBeNull();
    expect(computeRetirementCountdown("1960-05-01", -5, "2025-01-01")).toBeNull();
  });
});
