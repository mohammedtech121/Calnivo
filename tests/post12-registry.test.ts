import { expect, test } from "bun:test";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

test("finance guidance matches the available controls", () => {
  const copy = JSON.stringify(CALCULATOR_MAP["finance"].seo);
  expect(copy).not.toContain("Set the periodic interest rate and number");
  expect(copy).toContain("Use the same period for the rate, payments and number of periods. For monthly payments, divide the nominal annual percentage by 12.");
  expect(copy).not.toContain("Optionally toggle beginning");
  expect(copy).toContain("Payments occur at the end of each period. Use a negative amount for cash you pay out.");
  expect(copy).not.toContain("Review the solved variable and the full TVM");
  expect(copy).toContain("Read the result for the selected variable and check the sign of each cash flow.");
  expect(copy).not.toContain("To save $50,000 over 10 years");
  expect(copy).toContain("To save $50,000 in 10 years, solve for PMT with PV = 0, FV = 50,000 and N = 120. For a 7% nominal annual return, enter 0.5833333333 as the monthly percentage. The result is −$288.88 per month. The minus sign represents money you deposit. Using the unrounded payment, deposits total $34,665.09 and growth accounts for $15,334.91.");
});

test("inflation guidance matches the available controls", () => {
  const copy = JSON.stringify(CALCULATOR_MAP["inflation"].seo);
  expect(copy).not.toContain("Enter the annual inflation rate (the long");
  expect(copy).toContain("Enter the amount, the number of years and an assumed annual inflation rate.");
  expect(copy).not.toContain("Choose whether to compute future");
  expect(copy).toContain("Compare Future Cost and Purchasing Power. Both results update as you change the inputs.");
  expect(copy).not.toContain("$100 in 2000");
  expect(copy).toContain("At a constant 3% annual inflation rate, a basket costing $100 today would cost $134.39 in 10 years. After the same 10 years, $100 in cash would buy what $74.41 buys today. These are projections using the rate you entered.");
});

test("ideal-weight guidance matches the available controls", () => {
  const copy = JSON.stringify(CALCULATOR_MAP["ideal-weight"].seo);
  expect(copy).not.toContain("An ideal weight calculator estimates");
  expect(copy).toContain("This calculator compares four adult weight estimates based on height and sex. The Devine, Robinson, Miller and Hamwi formulas use different assumptions. They cannot determine a healthy weight for an individual and are unsuitable for assessing children or teens.");
  expect(copy).not.toContain("Compare the values and use the range");
  expect(copy).toContain("Treat the results as reference values. A clinician can help interpret them in the context of your health.");
});

test("subnet guidance matches the available controls", () => {
  const copy = JSON.stringify(CALCULATOR_MAP["subnet"].seo);
  expect(copy).not.toContain("Subnet mask = 32-bit");
  expect(copy).toContain("The prefix gives the number of leading ones in the IPv4 mask. A /24 mask is 255.255.255.0. The network address is the IP address AND the mask. The last address is the network address OR the inverse mask. The block contains 2^(32 − prefix) addresses. Through /30, subtract two for the network and broadcast addresses. A /31 point-to-point link uses both addresses. A /32 identifies one host.");
  expect(copy).not.toContain("Calculate 2^(32 − prefix)");
  expect(copy).toContain("A /24 has 254 usable addresses, a /26 has 62 and a /30 has 2. For a /31 point-to-point link, both addresses are usable. A /32 represents one address.");
});

test("Savings and inflation examples use the unrounded values", () => {
  const monthlyRate = 0.07 / 12;
  let factor = 0;
  for (let m = 0; m < 120; m++) factor = factor * (1 + monthlyRate) + 1;
  const payment = 50000 / factor;
  expect(payment).toBeCloseTo(288.88, 2);
  expect(payment * 120).toBeCloseTo(34665.09, 2);
  expect(50000 - payment * 120).toBeCloseTo(15334.91, 2);
  expect(100 * 1.03 ** 10).toBeCloseTo(134.39, 2);
  expect(100 / 1.03 ** 10).toBeCloseTo(74.41, 2);
});
