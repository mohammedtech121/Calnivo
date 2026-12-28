import { describe, expect, test } from "bun:test";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

describe("Ticket 15: Verified Gregorian leap-year citation", () => {
  test("replaces dead NIST time URL with U.S. Naval Observatory Leap Years FAQ", () => {
    const sources = CALCULATOR_MAP.age.seo!.sources!;
    expect(sources).toContainEqual({
      title: "U.S. Naval Observatory — Leap Years",
      url: "https://aa.usno.navy.mil/faq/leap_years",
    });
    expect(
      sources.some((s) => s.url === "https://www.nist.gov/pml/owm/metric-si/time"),
    ).toBe(false);
  });
});
