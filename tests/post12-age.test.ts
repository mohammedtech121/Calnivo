import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CalculatorSeoContent } from "@/components/calculator/CalculatorSeoContent";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

const html = renderToStaticMarkup(createElement(CalculatorSeoContent, { meta: CALCULATOR_MAP.age }));

test("Age visibly cites the Observatory alongside the pension sources", () => {
  const link = 'href="https://aa.usno.navy.mil/faq/leap_years"';
  expect(html.split(link)).toHaveLength(2);
  expect(html).toContain("U.S. Naval Observatory — Leap Years");
  expect(html).toContain("https://www.ssa.gov/benefits/retirement/planner/ageincrease.html");
});

test("Age distinguishes the target date from official pension eligibility", () => {
  expect(html).not.toContain("When a user selects a country-specific");
  expect(html).toContain("The Retirement Age tab shows the date you reach your chosen age. To check when you can claim a pension, find the rule for your birth year on the pension authority’s website. Compare the earliest claim date with the date you qualify for full benefits. Your employer’s plan may use a different date.");
  expect(html).toContain("Yes. Enter 62 or 65 as your target age in the Retirement Age tab. The result is a personal milestone. Your pension scheme determines when you qualify for benefits.");
});
