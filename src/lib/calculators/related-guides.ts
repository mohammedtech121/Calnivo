/**
 * Calculator -> Blog hub-and-spoke internal link mapping.
 *
 * Every blog article already links to 2-3 calculators; this map completes the
 * reverse direction so high-authority calculator pages pass topical context
 * and crawl discovery to matching in-depth guides.
 */
export interface RelatedGuide {
  slug: string;
  title: string;
  summary: string;
}

const GUIDES = {
  mortgagePayment: {
    slug: "how-to-calculate-mortgage-payment",
    title: "How to Calculate Your Mortgage Payment",
    summary: "Step-by-step walkthrough of principal, interest, taxes, and insurance.",
  },
  mortgage15v30: {
    slug: "15-year-vs-30-year-mortgage",
    title: "15-Year vs 30-Year Mortgage: Which Costs Less?",
    summary: "Compare monthly payments and lifetime interest on the same loan.",
  },
  extra200: {
    slug: "what-extra-200-a-month-does",
    title: "What an Extra $200 a Month Does to Your Mortgage",
    summary: "See how modest extra principal payments cut years off your payoff.",
  },
  longerLoan: {
    slug: "longer-loan-lower-rate-which-costs-less",
    title: "Longer Loan, Lower Rate: Which Actually Costs Less?",
    summary: "Why total interest often beats a lower advertised APR.",
  },
  aprVsApy: {
    slug: "nominal-vs-effective-interest-rate",
    title: "Nominal vs Effective Interest Rate: APR vs APY",
    summary: "Understand how compounding changes the true cost or yield.",
  },
  compoundInterest: {
    slug: "compound-interest-explained",
    title: "Compound Interest Explained",
    summary: "How principal, rate, time, and contributions grow over decades.",
  },
  compoundingFreq: {
    slug: "does-compounding-frequency-matter",
    title: "Does Compounding Frequency Matter?",
    summary: "Daily vs monthly vs annual compounding compared with real numbers.",
  },
  retirement: {
    slug: "retirement-planning-guide",
    title: "Retirement Planning: How Much Do You Really Need?",
    summary: "Build a savings target using compounding and withdrawal rates.",
  },
  taxBrackets: {
    slug: "how-federal-tax-brackets-work",
    title: "How Federal Tax Brackets Work in 2026",
    summary: "Marginal vs effective tax rates explained with a worked example.",
  },
  bmi: {
    slug: "understanding-bmi",
    title: "Understanding BMI: What It Means and Its Limits",
    summary: "How BMI categories work and when to look beyond height and weight.",
  },
  calories: {
    slug: "how-many-calories-should-you-eat",
    title: "How Many Calories Should You Eat? A Guide to TDEE",
    summary: "Estimate maintenance, fat-loss, and lean-gain targets with Mifflin-St Jeor.",
  },
  dueDates: {
    slug: "how-due-dates-are-calculated",
    title: "How Due Dates Are Calculated",
    summary: "Naegele's rule, conception dates, and IVF transfer offsets explained.",
  },
  concrete: {
    slug: "how-concrete-bag-counts-work",
    title: "How Concrete Bag Counts Really Work",
    summary: "Convert slab dimensions to cubic yards and bag counts with waste margin.",
  },
  passwords: {
    slug: "password-length-vs-complexity",
    title: "Password Length vs Complexity: Which Matters More?",
    summary: "Real entropy math showing why extra characters beat symbol tricks.",
  },
} as const satisfies Record<string, RelatedGuide>;

export const RELATED_GUIDES_BY_CALCULATOR: Record<string, RelatedGuide[]> = {
  mortgage: [GUIDES.mortgagePayment, GUIDES.mortgage15v30, GUIDES.extra200],
  amortization: [GUIDES.mortgagePayment, GUIDES.extra200, GUIDES.mortgage15v30],
  loan: [GUIDES.longerLoan, GUIDES.aprVsApy],
  "auto-loan": [GUIDES.longerLoan, GUIDES.aprVsApy],
  payment: [GUIDES.longerLoan, GUIDES.mortgagePayment],
  interest: [GUIDES.compoundInterest, GUIDES.aprVsApy],
  "interest-rate": [GUIDES.aprVsApy, GUIDES.compoundingFreq],
  "compound-interest": [GUIDES.compoundInterest, GUIDES.compoundingFreq],
  investment: [GUIDES.compoundInterest, GUIDES.retirement],
  retirement: [GUIDES.retirement, GUIDES.compoundInterest],
  "income-tax": [GUIDES.taxBrackets],
  salary: [GUIDES.taxBrackets, GUIDES.retirement],
  bmi: [GUIDES.bmi, GUIDES.calories],
  "ideal-weight": [GUIDES.bmi],
  "body-fat": [GUIDES.bmi, GUIDES.calories],
  calorie: [GUIDES.calories, GUIDES.bmi],
  bmr: [GUIDES.calories],
  "due-date": [GUIDES.dueDates],
  pregnancy: [GUIDES.dueDates],
  "pregnancy-conception": [GUIDES.dueDates],
  concrete: [GUIDES.concrete],
  "password-generator": [GUIDES.passwords],
};
