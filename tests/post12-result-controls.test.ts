import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

for (const [file, name, counts] of [
  ["other/date", "Stat", 6],
  ["math/triangle", "Stat", 9],
  ["math/random-number", "SummaryStat", 4],
] as const) {
  test(`${file} keeps one set of controls out of repeated result cells`, () => {
    const code = readFileSync(new URL(`../src/components/calculator/${file}.tsx`, import.meta.url), "utf8");
    const [body, stat] = code.split(`function ${name}(`);
    expect(stat).toBeDefined();
    if (file === "math/random-number") {
      expect(body).toContain("Change the range or count, then press Generate to draw a new sample.");
    }
    expect(body.split(`<${name}`).length - 1).toBe(counts);
    for (const component of ["ResultActions", "ExpandableSection", "LocalHistory"]) {
      expect(body.split(`<${component}`).length - 1).toBe(1);
      expect(stat).not.toContain(`<${component}`);
    }
  });
}

test("Date instructions distinguish elapsed time and inclusive calendar counts", () => {
  const seo = CALCULATOR_MAP.date.seo!;
  expect(seo.howToUse).toEqual([
    "In Add / Subtract, choose a start date and direction. Enter a whole number and select days, weeks, months or years.",
    "In Duration between, enter the two dates in either order. The results update automatically.",
    "Total days measures the gap between dates. The weekday, weekend and hour counts include both dates.",
  ]);
  const answers = seo.faqs.map(f => f.a);
  expect(answers).toContain("Select Add / Subtract, enter your start date, choose Add and set the unit to Days. The resulting date updates as you enter a whole number.");
  expect(answers).toContain("Select Duration between and enter both dates. Two identical dates give zero elapsed days. Monday to Tuesday gives one elapsed day.");
  expect(answers).toContain("Yes. Select Subtract and choose Months. Subtracting one month from March 31 gives February 28 or February 29 in a leap year.");
  expect(answers).toContain("In Duration between, Business days counts Monday through Friday, including both dates when they are weekdays. Public holidays are not excluded. The Hours figure counts 24 hours for each included calendar date, regardless of daylight saving changes.");
  expect(JSON.stringify(seo)).not.toContain("click Calculate");
});

test("Random number instructions use the actual field and checkbox labels", () => {
  const seo = CALCULATOR_MAP["random-number"].seo!;
  expect(seo.howToUse).toContain("Select No duplicates if each number must be unique. The count cannot exceed the range size.");
  expect(seo.example).toBe("To pick five different practice questions from a set of 100, enter 1 for Minimum, 100 for Maximum and 5 for How many. Select No duplicates and press Generate. One possible sample is 17, 42, 63, 84 and 91.");
  expect(seo.faqs[0].a).toBe("Yes. Select No duplicates before generating. If you ask for 10 distinct numbers from 1 to 5, the calculator asks you to increase the range or allow duplicates.");
  expect(seo.faqs[1].a).toBe("Enter 1 for Minimum, 100 for Maximum and 1 for How many, then press Generate. Both endpoints are included.");
});
