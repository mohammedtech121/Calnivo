import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

// A month-by-month balance is independent of the calculator's annuity formula.
function project(startAge: number) {
  const months = (65 - startAge) * 12;
  const paid = 50000 + 500 * months;
  let balance = 50000;
  for (let m = 0; m < months; m++) balance += balance * 0.07 / 12 + 500;
  const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  return { total: money(balance), growth: money(balance - paid), paid, months };
}

test("Retirement instructions and 30-year example use the calculator's five inputs", () => {
  const seo = CALCULATOR_MAP.retirement.seo!;
  const result = project(35);
  expect(result.paid).toBe(230000);
  expect(seo.howToUse).toEqual([
    "Enter your current age and the age when you plan to retire.",
    "Enter your current savings and monthly contribution, including any employer match.",
    "Enter the annual return you want to model. The calculator divides this rate by 12.",
    "Compare the projected balance with your total contributions and investment growth.",
  ]);
  expect(seo.example).toBe(`At age 35, you have $50,000 saved and add $500 at the end of each month. At a constant 7% annual rate compounded monthly, the projected balance at age 65 is ${result.total}. Over 30 years, you deposit $180,000. Including your starting balance, that’s $230,000 in contributions and ${result.growth} in projected growth.`);
});

test("The guide starts five years earlier and uses 420 monthly deposits", () => {
  const page = readFileSync(new URL("../src/app/blog/retirement-planning-guide/page.tsx", import.meta.url), "utf8");
  const r = project(30);
  expect(page).toContain("Example: Starting at Age 30");
  expect(page).toContain(`35 years (${r.months} months)`);
  expect(page).toContain("$50,000 + ($500 × 420) = $260,000");
  expect(r.paid).toBe(260000);
  expect(page).toContain(`Projected future value: ${r.total}`);
  expect(page).toContain(`With deposits at the end of each month, the projection includes ${r.growth} in growth.`);
  expect(page).toContain("It assumes a constant return and excludes fees, taxes and inflation.");
  expect(page).not.toMatch(/1,015,776|755,776/);
});
