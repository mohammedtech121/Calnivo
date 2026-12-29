import { expect, test } from "bun:test";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";

const passages = {
  "uk-trading-allowance-tax": [
    "Before preparing your return, reconcile each platform statement against your invoices and bank records. A deposit alone may not tell you which amounts relate to trading income.",
    "Keep each expense receipt with a note of the purchase date, its business purpose and any private use. This helps you check the total against your records.",
    "To see which assumption changed your estimate, keep the receipts figure fixed and vary only the expenses."
  ],
  "payment": [
    "Compare how much cash you need during the pause with the interest you would pay over the full term.",
    "Even if nothing is due this month, interest may still accrue."
  ],
  "interest-rate": [
    "Use balances from the same date and update them after any repayments have posted."
  ],
  "interest": [
    "Check the day-count basis in your contract. Choose the matching convention in the daily interest tab before comparing the amount with a statement.",
    "Calnivo uses the unrounded amount for the full interval. Multiplying the displayed daily amount by the day count can give a different total.",
    "The Actual/Actual ISDA option splits this interval at January 1. It divides each segment’s day count by the number of days in that calendar year and adds the fractions.",
    "Compare the dates on the statement with the period you entered, particularly if the balance changed on the first or last day.",
    "When reconciling the amount, use the date the lender applied your payment.",
    "Check that the start date comes first. If the end date falls before the start date, the daily interest tab shows no amount. Correct the dates before comparing the result with a credit or a payment on your statement.",
    "For Actual/365 and Actual/360, compare the elapsed day count with the dates on your statement. Matching start and end dates give zero elapsed days. An agreement that counts both endpoints can produce a different amount. Check whether the lender included a leap day or shifted a posting date before attributing a discrepancy to the interest rate.",
    "From January 20 to February 10, subtracting the start date from the end date gives 21 elapsed days. Counting both dates would give 22 days. Use the elapsed count for Actual/365 and Actual/360 in this calculator, then check the lender’s date convention if your statement shows an extra day.",
    "If your agreement names a different Actual/Actual variant, confirm how it handles coupon periods and leap years before using this comparison."
  ],
  "sales-tax": [
    "Compare the original price, discounted subtotal and sales tax with the matching lines on your receipt.",
    "Check the total by adding the tax to the price you pay after discounts.",
    "Read the offer terms to see whether the retailer allows both discounts on the same purchase."
  ],
  "calorie": [
    "A calculated surplus cannot predict how much of a change in body weight will be lean tissue.",
    "A higher protein estimate alone cannot predict muscle gain.",
    "A percentage chart also leaves out food variety and the nutrients supplied by individual foods.",
    "A change in work hours or a break from training can make a previous estimate less relevant.",
    "If this applies to you, discuss your circumstances with a qualified health professional.",
    "Nutrition labels and database entries can use different serving sizes. Check that the units match before comparing them.",
    "The displayed digits reflect the arithmetic. They do not measure your individual energy needs."
  ],
  "pace": [
    "In this planner, the percentage tells you how much longer the first half takes relative to the second. Check that the two displayed times add up to your goal, allowing for rounding.",
    "If conditions change, ease back instead of forcing a late surge to hit a planned time.",
    "An uphill second half may take longer at the same effort, even when your original plan called for a quicker finish.",
    "This planner places the split halfway through the distance.",
    "Compare the elevation of each half before interpreting a slower split as a drop in effort."
  ],
  "percentage": [
    "Check whether the next discount applies to the reduced price and whether a minimum spend still applies.",
    "Multiply the starting price by the combined multiplier to check the final price in one step.",
    "For a fixed coupon, subtract its dollar value at the point the retailer applies it, then calculate any remaining percentage changes.",
    "In a report, give the old and new rates alongside the change so readers can check the comparison."
  ],
  "fraction": [
    "Choose a fraction that matches the smallest marks you can read on your tape and the tolerance your project requires.",
    "Check the subtraction by adding the difference to the shorter length. You should recover the original measurement before any rounding to the tape marks.",
    "When a length falls exactly halfway between marks, the tape calculator rounds up to the higher mark.",
    "The decimal inches shown here already reflect the selected precision. Keep the original measurement if you need to check which side of a mark it fell on."
  ],
  "standard-deviation": [
    "Enter the original values whenever possible. Early rounding can hide small differences between groups.",
    "A point close to its own group mean can still be far from the overall mean."
  ],
  "age": [
    "Before using the retirement date, check the birth date and target age you entered. Changing either input can also change the countdown."
  ],
  "gpa": [
    "Look up the grading scale in your transcript legend and check the registrar’s rules for transferred or repeated courses.",
    "Check whether the transcript rounds or truncates grades before comparing the last decimal place with your result.",
    "You can check the result by adding the quality points and dividing by the total graded credits.",
    "Ask the registrar whether your program replaces the original grade or counts both attempts before adding a repeated course."
  ],
  "concrete": [
    "Compare the volume before waste with the adjusted volume to see how much extra concrete the allowance adds.",
    "Treat the calculated volume as an estimate and confirm the order quantity with your supplier.",
    "The volume alone cannot tell you which mix to order.",
    "Compare the adjusted estimate with the site measurements and the supplier’s order increments before booking delivery.",
    "The 7% allowance here is an example you can change.",
    "Use the estimate for quantities. Check the engineered plans or consult a qualified professional for structural requirements."
  ]
};

for (const [slug, text] of Object.entries(passages)) {
  test(slug + " gives readers guidance instead of editorial prompts", () => {
    const guide = EDITORIAL_GUIDES[slug];
    const copy = [...guide.sections.flatMap((s) => s.paragraphs), ...guide.cases.map((c) => c.body)].join(" ");
    for (const sentence of text) expect(copy).toContain(sentence);
    expect(copy).not.toMatch(/a (transparent calculator|useful explanation|complete explanation)|tell the user which date/i);
  });
}

test("January 20 to February 10 includes 21 elapsed days or 22 calendar dates", () => {
  const elapsed = (Date.UTC(2026, 1, 10) - Date.UTC(2026, 0, 20)) / 86400000;
  expect([elapsed, elapsed + 1]).toEqual([21, 22]);
});
