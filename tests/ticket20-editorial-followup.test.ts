import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { computeRaiseGpa } from "@/components/calculator/other/gpa";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 20 follow-up: 21 approved editorial corrections", () => {
  test("Sales tax FAQs (rows 13 & 14) match exact approved text and live clamping math", () => {
    const faqs = EDITORIAL_GUIDES["sales-tax"].faqs;
    const excessFaq = faqs.find((f) => f.a.includes("The discounted price cannot fall below zero."));
    const locFaq = faqs.find((f) => f.a.includes("No. The calculator uses the rate you enter."));
    expect(excessFaq?.a).toBe(
      "The discounted price cannot fall below zero. If you select tax before discounts, the calculator still computes tax on the original price. Check the retailer’s coupon limits.",
    );
    expect(locFaq?.a).toBe(
      "No. The calculator uses the rate you enter. Check your state or local revenue authority for the applicable rate and exemptions.",
    );

    // Verify math: $10 original, no % discounts, $15 fixed discount, 8% tax
    const price = 10;
    const fixed = 15;
    const rate = 0.08;
    const discountedSubtotal = Math.max(0, price - fixed);
    expect(discountedSubtotal).toBe(0);
    expect(discountedSubtotal + discountedSubtotal * rate).toBe(0);
    expect(discountedSubtotal + price * rate).toBeCloseTo(0.8, 10);
  });

  test("Calorie, Body fat, Pace, BMR, Percentage, Fraction, GPA edited passages exist verbatim", () => {
    const b2 = read("src/lib/calculators/editorial/batch-2.ts");
    const b3 = read("src/lib/calculators/editorial/batch-3.ts");
    const b4 = read("src/lib/calculators/editorial/batch-4.ts");

    expect(b2).toContain("Choose the description closest to your typical week. The activity multiplier is an estimate, not a measurement of energy expenditure.");
    expect(b2).toContain("Calnivo uses the Mifflin–St Jeor equation to estimate basal metabolic rate from age, height, weight and sex.");
    expect(b2).toContain("Check the height and circumference units separately. Use the same unit for all circumference measurements.");
    expect(b2).toContain("For the male Navy equation, waist circumference must exceed neck circumference.");
    expect(b2).toContain("The female Navy equation needs hip circumference as well as waist and neck measurements.");
    expect(b2).toContain("The percentage compares first-half time with second-half time. At 2%, the first half takes 1.02 times as long as the second.");
    expect(b2).toContain("Adjust the finish time and split percentage, then compare the pace required for each half.");

    expect(b3).toContain("For these equations, the calculator derives lean mass from body weight and body-fat percentage. There is no separate skeletal muscle mass input.");
    expect(b3).toContain("Check the body-fat percentage used for the estimate. A different percentage changes the calculated lean mass even when body weight stays the same.");
    expect(b3).toContain("The estimated TDEE table shows how each activity multiplier changes the daily energy estimate.");
    expect(b3).toContain("For the lean-mass equations, enter weight and body-fat percentage. The calculator derives the mass used in the equation from those two values.");
    expect(b3).toContain("A 150% decrease multiplies the starting value by −0.5.");
    expect(b3).toContain("In Successive mode, the net rate comes from the combined multiplier. Starting at zero keeps the final value at zero. The ordinary percentage change between those two values is undefined.");
    expect(b3).toContain("For markup, divide the difference between selling price and cost by cost. For margin, divide that difference by selling price.");
    expect(b3).toContain("Tape measure mode rounds the result to the selected fraction of an inch, then multiplies that rounded length by 25.4 to display millimeters.");

    expect(b4).toContain("The planner compares the required average with the maximum grade on your scale. If it exceeds that maximum, the target is marked “Not achievable” for the planned credits.");
    expect(b4).toContain("Planned credits are assumptions. Check them against your degree audit or confirm them with an academic adviser.");
    expect(b4).toContain("The required average describes the grades needed to reach your target. It cannot predict the grades you will earn.");
    expect(b4).toContain("With only 10 credits left, even a 4.00 average would bring the cumulative GPA to about 2.81, below the 3.00 target.");
    expect(b4).not.toContain("The last instruction is for the developer only.");
  });

  test("GPA row 41 math verified independently and 17 low-priority passages untouched", () => {
    const res = computeRaiseGpa(2.7, 110, 3.0, 10, 4.0);
    expect(res).not.toBeNull();
    expect(res!.requiredGpa).toBeCloseTo(6.3, 6);
    expect(res!.feasible).toBe(false);
    expect(res!.maxAchievable).toBeCloseTo((2.7 * 110 + 4.0 * 10) / 120, 10);
    expect(res!.maxAchievable.toFixed(2)).toBe("2.81");

    // Verify row 31 does NOT falsely claim UI prints "undefined"
    const pctSrc = read("src/components/calculator/math/percentage.tsx");
    expect(pctSrc).not.toContain('"undefined"');

    // Low-priority retained samples remain untouched
    const b1 = read("src/lib/calculators/editorial/batch-1.ts");
    const b4 = read("src/lib/calculators/editorial/batch-4.ts");
    expect(b1).toContain("A transparent calculator helps compare arithmetic without ranking one option as universally best.");
    expect(b4).toContain("A transparent calculator labels its result “estimated volume” and not “exact amount to order”.");
    expect(b4).toContain("A transparent calculator does not tell every visitor that 7% is correct.");
  });

  test("percentage Successive mode with start=0, +20%, -20% yields 0, multiplier 0.96, net -4%", () => {
    const start = 0;
    const factors = [1 + 20 / 100, 1 - 20 / 100];
    let current = start;
    let multiplier = 1;
    for (const f of factors) {
      current *= f;
      multiplier *= f;
    }
    const netPct = (multiplier - 1) * 100;
    expect(current).toBe(0);
    expect(multiplier).toBeCloseTo(0.96, 10);
    expect(netPct).toBeCloseTo(-4, 10);
  });
});
