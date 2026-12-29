import { expect, test } from "bun:test";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";

const payment = CALCULATOR_MAP.payment;
const guide = EDITORIAL_GUIDES.payment;

test("both payment descriptions and instructions match the available schedules and grace modes", () => {
  const description = "Compare a payment holiday with interest-only payments. See how keeping or extending the loan term changes your monthly payment and total interest.";
  expect(guide.metaDescription).toBe(description);
  expect(payment.description).toBe(description);
  expect(payment.seo!.definition).toBe("The standard calculator uses the same schedule for payments and compounding. The grace period calculator uses monthly payments and lets you keep or extend the original term.");
  expect(payment.seo!.howToUse).toEqual([
    "Enter the loan amount, term in months and annual interest rate.",
    "In Standard Payment Calculator, choose Monthly, Quarterly, Semi-annual or Annual. Use a term that contains a whole number of payment periods.",
    "In Grace Period Calculator, enter the number of grace months. Choose a full payment holiday to add interest to the balance, or make interest-only payments.",
    "Keep the original maturity date or extend the term by the grace period. Compare the later monthly payment and total interest.",
  ]);
  expect(payment.seo!.faqs[1].a).toBe("With flat-rate interest, divide the original principal plus the interest charged on that principal for the entire term by the number of payments. This calculator models an amortizing loan where interest accrues on the outstanding balance. Check which method your lender uses.");
  expect(payment.seo!.faqs[2].a).toBe("The standard calculator sets the payment interval and compounding interval together. Compare total interest over the same term. A plan that includes extra payments also changes how quickly you repay principal.");
  expect(guide.faqs[0].a).toBe("Interest can still accrue. A full payment holiday adds unpaid interest to the balance in this calculator. Interest-only payments cover the interest each month and leave the principal unchanged. If your lender waives interest, neither option models that arrangement.");
});

test("a six-month holiday lowers the extended installment while increasing total interest", () => {
  const rate = 0.072 / 12;
  const balance = 18000 * (1 + rate) ** 6;
  const installment = (n: number) => balance * rate / (1 - (1 + rate) ** -n);
  const interest = (n: number) => n * installment(n) - 18000;
  expect([balance, installment(54), installment(60), interest(54), interest(60), interest(60) - interest(54)]
    .map((n) => n.toFixed(2))).toEqual(["18657.80", "405.53", "371.21", "3898.73", "4272.59", "373.86"]);
  expect(guide.sections.flatMap((section) => section.paragraphs)).toContain("For example, enter $18,000 at 7.2% for 60 months and choose a six-month full payment holiday. The balance grows to $18,657.80. Keeping the original maturity date leaves 54 payments of about $405.53 and $3,898.73 in total interest. Extending the term leaves 60 payments of about $371.21 and $4,272.59 in total interest. The smaller payment costs $373.86 more in interest over the life of the loan. These totals use unrounded payments.");
});
