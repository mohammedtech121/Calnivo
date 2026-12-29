import { expect, test } from "bun:test";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";

test("interest guidance matches the available controls", () => {
  const copy = JSON.stringify(EDITORIAL_GUIDES["interest"].sections);
  expect(copy).not.toContain("Keep the result breakdown simple");
  expect(copy).toContain("If your estimate differs from a statement, start with the opening principal and the exact accrual dates. Check the rate, the number of days counted and the denominator used for the year. For a loan with a changing balance, compare each interval between payments separately. A single calculation on the starting balance cannot reproduce a statement that includes several payments or fees.");
  expect(copy).not.toContain("The user’s next action");
  expect(copy).toContain("Look for the day-count convention in the loan agreement. If you cannot find it, ask the lender for the daily interest amount and the dates it covers. Compare those details with your estimate before drawing conclusions. A payoff quote can include fees and interest through a future settlement date.");
});

test("body-fat guidance matches the available controls", () => {
  const copy = JSON.stringify(EDITORIAL_GUIDES["body-fat"].sections);
  expect(copy).not.toContain("The method is not Covert Bailey");
  expect(copy).toContain("The U.S. Navy and Covert Bailey tabs use different measurements and equations. The Navy example above applies to the U.S. Navy Method tab. A result from the Covert Bailey Method tab can differ even when you measure on the same day. For a meaningful comparison over time, record the method alongside each estimate and follow the same measurement routine.");
});

test("bmr guidance matches the available controls", () => {
  const copy = JSON.stringify(EDITORIAL_GUIDES["bmr"].sections);
  expect(copy).not.toContain("If lean mass is not known");
  expect(copy).toContain("The Cunningham and Katch-McArdle options use body weight and body fat percentage to estimate lean mass. If you do not have a reliable body fat measurement, choose Mifflin-St Jeor or revised Harris-Benedict. Both use age, sex, height and weight. Guessing a body fat percentage adds uncertainty to the lean mass estimate and to any result based on it.");
});

test("fraction guidance matches the available controls", () => {
  const copy = JSON.stringify(EDITORIAL_GUIDES["fraction"].sections);
  expect(copy).not.toContain("Negative differences need");
  expect(copy).toContain("Tape Measure Fractions subtracts the second length from the first and stops at zero. For example, if you have a 10-inch board and need a piece 11 1/4 inches long, the calculator shows zero remaining. To find how much you are short, reverse the measurements and subtract 10 inches from 11 1/4 inches. The difference is 1 1/4 inches.");
});

test("gpa guidance matches the available controls", () => {
  const copy = JSON.stringify(EDITORIAL_GUIDES["gpa"].sections);
  expect(copy).not.toContain("If the calculator supports several numerical scales");
  expect(copy).toContain("In the Raise GPA Planner, choose the maximum used by your school, such as 4.0, 5.0 or 10.0. Enter your current and target GPAs on that same scale. For instance, if your transcript reports grade points out of 10, select 10.0. Ask the receiving school how it converts grades before comparing the result with an admissions cutoff on another scale.");
});
