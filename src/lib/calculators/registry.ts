import {
  Home,
  Car,
  Banknote,
  Percent,
  CalendarClock,
  Landmark,
  TrendingUp,
  PiggyBank,
  LineChart,
  Receipt,
  Coins,
  Wallet,
  BadgeDollarSign,
  Scale,
  HeartPulse,
  Flame,
  Activity,
  PersonStanding,
  Target,
  Timer,
  Baby,
  Stethoscope,
  Calculator as CalcIcon,
  Divide,
  Hash,
  Shuffle,
  Triangle,
  Sigma,
  Cake,
  CalendarDays,
  Clock,
  Hourglass,
  GraduationCap,
  ClipboardCheck,
  HardHat,
  Network,
  KeyRound,
  ArrowLeftRight,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";

export type CalculatorCategory =
  | "financial"
  | "health"
  | "math"
  | "other";

export interface CalculatorFaq {
  q: string;
  a: string;
}

export interface CalculatorSource {
  title: string;
  url: string;
}

export interface CalculatorSeo {
  /** 1-2 sentence definition shown as an H2 "What is X?" section — keyword-rich. */
  definition: string;
  /** Plain-language formula explanation (the math itself, not code). */
  formula: string;
  /** Step-by-step how-to-use instructions (3-5 steps). */
  howToUse: string[];
  /** A concrete worked example with real numbers. */
  example: string;
  /** FAQ entries — each becomes a Q/A in FAQ structured data. 3-6 items. */
  faqs: CalculatorFaq[];
  /** Related/LSI search terms people also search for. */
  relatedSearches: string[];
  /**
   * AdSense Fix 1 — real, per-calculator content blocks.
   * These optional fields render above the generic blocks and give each page
   * value the calculator alone does not: what each output means, the exact
   * method and assumptions, when the result misleads, primary sources, and a
   * visible "last reviewed" date. Each field is written separately per
   * calculator (no swap-and-reuse boilerplate).
   */
  /** What each output means, with 2–3 realistic scenarios and what moves the answer most. Uses real numbers, not adjectives. */
  resultGuide?: string[];
  /** The formula, compounding/rounding used, and what is left out (taxes, fees, insurance). Must match the code exactly. */
  method?: {
    formula: string;
    assumptions: string[];
    excludes: string[];
  };
  /** When the result misleads (e.g. BMI for athletes, old tax tables, LMP dating with irregular cycles). At least 3 points. */
  limits?: string[];
  /** 2–3 primary sources (IRS, CFPB, CDC, ACOG, NIST, WHO). Link to the exact page. */
  sources?: CalculatorSource[];
  /** ISO date of the last real recheck, e.g. "2026-11-17". */
  lastReviewed?: string;
}

export interface CalculatorMeta {
  id: string;
  name: string;
  category: CalculatorCategory;
  short: string;
  description: string;
  icon: LucideIcon;
  keywords: string[];
  /** SEO content block — rendered on the calculator page for crawlers + users. */
  seo?: CalculatorSeo;
  /** Optional keyword-targeted SEO title (used in metadata + H1). Falls back to name. */
  seoTitle?: string;
}


export const CATEGORY_META: Record<
  CalculatorCategory,
  {
    label: string;
    blurb: string;
    icon: LucideIcon;
    /** Tailwind gradient classes for the category accent (top border, icon bg). */
    accent: string;
    /** Soft tint background for the icon tile. */
    tint: string;
    /** Foreground color for the icon. */
    fg: string;
  }
> = {
  financial: {
    label: "Financial Calculators",
    blurb: "Plan loans, mortgages, investments and taxes with confidence.",
    icon: Banknote,
    accent: "from-emerald-500 to-emerald-600",
    tint: "bg-emerald-50",
    fg: "text-emerald-600",
  },
  health: {
    label: "Fitness & Health Calculators",
    blurb: "Track BMI, calories, body fat and key wellness metrics.",
    icon: HeartPulse,
    accent: "from-rose-500 to-rose-600",
    tint: "bg-rose-50",
    fg: "text-rose-600",
  },
  math: {
    label: "Math Calculators",
    blurb: "Scientific tools for fractions, percentages and geometry.",
    icon: CalcIcon,
    accent: "from-amber-500 to-amber-600",
    tint: "bg-amber-50",
    fg: "text-amber-600",
  },
  other: {
    label: "Other Calculators",
    blurb: "Everyday utilities for dates, time, grades and conversions.",
    icon: LayoutGrid,
    accent: "from-sky-500 to-sky-600",
    tint: "bg-sky-50",
    fg: "text-sky-600",
  },
};

export const CALCULATORS: CalculatorMeta[] = [
  // ---------------- Financial ----------------
  {
    id: "mortgage",
    name: "Mortgage Calculator",
    category: "financial",
    short: "Mortgage",
    description:
      "Estimate your monthly mortgage payment, including principal, interest, taxes and insurance.",
    icon: Home,
    keywords: ["mortgage", "home loan", "house payment"],
    seo: {
      definition:
        "A mortgage calculator is a free online tool that estimates your monthly mortgage payment, including principal, interest, property taxes, and insurance. Use it to compare loan scenarios and see how down payment, interest rate, and loan term affect your total cost over the life of the loan.",
      formula:
        "The monthly payment formula is M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12), and n is the number of monthly payments (loan term in years × 12). Property taxes, homeowners insurance, and HOA dues can be added on top of the principal-and-interest payment to get your full monthly housing cost. This calculator does not include PMI (private mortgage insurance); if your down payment is under 20%, budget for PMI separately.",
      howToUse: [
        "Enter the home price and your down payment amount or percentage.",
        "Enter the annual interest rate (use a current 30-year fixed rate from a lender).",
        "Choose the loan term — 15, 20, or 30 years.",
        "Add annual property taxes, homeowners insurance, and HOA dues for a true monthly cost.",
      ],
      example:
        "For a $400,000 home with 20% down ($80,000) on a 30-year fixed mortgage at 6.5% interest, the loan principal is $320,000. The monthly principal-and-interest payment is $2,022.62, total interest over the life of the loan is about $408,142.36, and the total amount paid is $728,142.36.",
      faqs: [
        {
          q: "How is a mortgage payment calculated?",
          a: "Mortgage payments are calculated using the amortization formula M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan amount, r is the monthly interest rate, and n is the total number of monthly payments. Property taxes, insurance, and HOA can be added to the principal-and-interest payment. PMI is not included by this calculator; if your down payment is under 20%, ask your lender for the PMI rate and add it to your estimate.",
        },
        {
          q: "What is the difference between APR and interest rate on a mortgage?",
          a: "The interest rate is the cost of borrowing the principal, while the APR includes the interest rate plus lender fees, discount points, and other closing costs expressed as an annual rate. APR is the better number to use when comparing loan offers.",
        },
        {
          q: "How much house can I afford with a $5,000 monthly payment?",
          a: "At 6.5% for 30 years, $4,300–$4,600 in monthly principal and interest supports about $680,000–$728,000 in loan principal.",
        },
        {
          q: "Is it better to put 20% down on a house?",
          a: "Putting 20% down eliminates private mortgage insurance (PMI), lowers your monthly payment, and reduces total interest paid. However, it ties up more cash and may not be optimal if you could invest that money at a higher return than your mortgage rate.",
        },
      ],
      relatedSearches: [
        "mortgage calculator with taxes and insurance",
        "mortgage calculator with HOA",
        "monthly mortgage payment estimator",
        "30 year mortgage calculator",
        "15 year mortgage calculator",
        "mortgage payoff calculator",
        "how much house can I afford calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "The monthly payment shown is principal and interest only unless you add property tax, home insurance and HOA dues, in which case it becomes your full PITI payment. On a $320,000 loan at 6.5% over 30 years, principal and interest is $2,022.62 a month. In the first month $1,733.33 of that is interest and only $289.29 reduces the loan, which is why balances fall slowly at first.",
        "Total interest is every dollar you pay above the amount borrowed. On that same 30-year loan it is $408,142.36, meaning a $320,000 loan ultimately costs $728,142.36 in principal and interest. The rate matters more than the price: dropping the rate from 6.5% to 5.5% on the same loan cuts total interest from $408,142 to about $334,093.",
        "The term trade-off is the single biggest lever. The same $320,000 at 6.5% over 15 years costs $2,787.54 a month — $764.92 more — but total interest falls from $408,142.36 to $181,757.84, a saving of $226,384.52. Choose the shorter term only if the higher payment still leaves a safety margin.",
      ],
      method: {
        formula:
          "Monthly payment M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12) and n is the number of monthly payments (term in years × 12). Property tax, home insurance and HOA are added as monthly amounts to reach PITI. Interest each month is the remaining balance × r; the rest of the payment reduces principal.",
        assumptions: [
          "Fixed interest rate for the whole term (adjustable-rate loans are not modelled).",
          "Payments are made monthly, at the end of each month.",
          "Property tax, insurance and HOA are entered as annual figures and divided by 12.",
          "Rounding follows standard lender practice to the nearest cent per payment.",
        ],
        excludes: [
          "Private mortgage insurance (PMI) when the down payment is under 20%.",
          "Closing costs, origination fees, discount points and prepaid escrow.",
          "Adjustable-rate resets, rate caps and negative amortization.",
          "Property-value changes, refinance costs and early-payoff penalties.",
        ],
      },
      limits: [
        "An estimate only. Your lender's quote can differ because of rounding, fees, mortgage insurance and the exact day payments start.",
        "Adjustable-rate mortgages change over time and are not modelled — a low teaser rate does not reflect what you pay after the first reset.",
        "PMI is not added automatically even when your down payment is under 20%; add it yourself or budget for it.",
        "Property tax and insurance rise most years, so the true lifetime cost is usually higher than the fixed-rate total shown here.",
      ],
      sources: [
        {
          title: "CFPB — Owning a home",
          url: "https://www.consumerfinance.gov/owning-a-home/",
        },
        {
          title: "CFPB — What is the difference between interest rate and APR?",
          url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-an-interest-rate-and-an-apr-en-135/",
        },
        {
          title: "FDIC — Mortgage payment basics",
          url: "https://www.fdic.gov/resources/consumers/consumer-news/2019-10.html",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "loan",
    name: "Loan Calculator",
    category: "financial",
    short: "Loan",
    description:
      "Calculate monthly payments, total interest and payoff for any fixed-rate loan.",
    icon: Banknote,
    keywords: ["loan", "personal loan", "payment"],
    seo: {
      definition:
        "A loan calculator is a free online tool that estimates the monthly payment, total interest, and total cost of any fixed-rate loan — including personal loans, student loans, and debt consolidation loans. Use it to compare offers, and see exactly what a loan will cost you over its full term.",
      formula:
        "The monthly payment uses the standard amortization formula M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12), and n is the total number of monthly payments. Total interest = (M × n) − P.",
      howToUse: [
        "Enter the total loan amount you want to borrow.",
        "Enter the annual interest rate (APR) quoted by the lender.",
        "Enter the loan term in months or years.",
        "Review the monthly payment, total interest, and total cost.",
        "Review the monthly payment, total interest, and total cost.",
      ],
      example:
        "For a $25,000 personal loan at 9.5% APR over 5 years (60 months), the monthly payment is $525.05, total interest paid is $6,502.79, and the total cost is $31,502.79.",
      faqs: [
        {
          q: "What is a good APR for a personal loan?",
          a: "For borrowers with good credit (700+ FICO), personal loan APRs typically range from 7% to 12%. Borrowers with excellent credit may qualify for rates below 7%, while fair-credit borrowers often see 18% or higher.",
        },
        {
          q: "How is interest on a personal loan calculated?",
          a: "Personal loans use amortizing interest: each monthly payment covers interest on the remaining balance first, with the remainder reducing principal. Early payments are mostly interest; later payments are mostly principal.",
        },
        {
          q: "How much would a $10,000 loan cost per month?",
          a: "A $10,000 loan at 10% APR for 3 years costs $322.67 per month, with total interest of about $1,616. The same loan over 5 years drops the payment to $212.47 but raises total interest to $2,748.",
        },
        {
          q: "Does paying extra on a loan reduce the monthly payment?",
          a: "No — extra payments shorten the loan term rather than lowering the monthly payment, unless you recast or refinance the loan. Each extra dollar goes directly against principal, saving future interest.",
        },
      ],
      relatedSearches: [
        "personal loan calculator",
        "monthly payment calculator",
        "loan payoff calculator",
        "simple interest loan calculator",
        "loan interest calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "The monthly payment is the fixed amount that pays off the loan exactly over the term. A $25,000 personal loan at 9.5% APR over 60 months costs $525.05 a month. Lowering the rate from 9.5% to 7.5% on the same loan drops the payment to $501.51 and saves about $1,400 in interest.",
        "Total interest is everything you pay above the amount borrowed — here $6,502.79 on a $25,000 loan, so the loan truly costs $31,502.79. A longer term lowers the monthly payment but raises total interest: the same $25,000 at 9.5% over 72 months costs $456.87 a month but $7,894.44 in interest, $1,391.65 more than the 60-month loan.",
        "Extra payments shorten the term and cut interest — but this calculator does not model extra payments; it assumes level monthly payments. Adding $50 a month to the $25,000 loan above would pay it off in 54 months with interest of $5,764.64 — a saving of $738.15. To model extra payments, use the amortization calculator or your lender's tool.",
      ],
      method: {
        formula:
          "Monthly payment M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan amount, r is the monthly interest rate (annual APR ÷ 12) and n is the number of monthly payments. Total interest = (M × n) − P. Each payment splits into interest (remaining balance × r) and principal (the remainder); the balance therefore falls slowly at first and faster near the end.",
        assumptions: [
          "Fixed APR for the full term (variable-rate loans are not modelled).",
          "Level monthly payments made on time at the end of each month.",
          "Interest is calculated on the declining principal balance (amortizing), not on the original amount.",
        ],
        excludes: [
          "Origination fees, which raise the true cost of borrowing above the stated APR.",
          "Late fees, prepayment penalties and returned-payment fees.",
          "Optional insurance products such as credit life or disability coverage.",
          "The effect of skipping a payment or using a payment holiday.",
        ],
      },
      limits: [
        "An estimate. The lender's truth-in-lending disclosure (which includes fees) is the authoritative figure for your loan.",
        "APR assumes no fees; a loan with a 5% origination fee costs meaningfully more than the APR suggests.",
        "Variable-rate loans can rise at each reset, so a low starting payment does not predict the lifetime cost.",
        "Paying biweekly or rounding up the payment shortens the term and is not reflected unless you model it as an extra payment.",
      ],
      sources: [
        {
          title: "CFPB — What is the difference between interest rate and APR?",
          url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-an-interest-rate-and-an-apr-en-135/",
        },
        {
          title: "CFPB — What is a personal installment loan?",
          url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-installment-loan-en-2114/",
        },
        {
          title: "CFPB — Personal installment loan fees",
          url: "https://www.consumerfinance.gov/ask-cfpb/do-personal-installment-loans-have-fees-en-2120/",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "auto-loan",
    name: "Auto Loan Calculator",
    category: "financial",
    short: "Auto Loan",
    description:
      "Figure out your monthly car payment and total interest over the loan term.",
    icon: Car,
    keywords: ["auto", "car loan", "vehicle"],
    seoTitle: "Auto Loan Calculator — Monthly Car Payment & Total Interest",
    seo: {
      definition:
        "An auto loan calculator is a free online tool that estimates your monthly car payment and total interest based on vehicle price, down payment, trade-in value, APR, and loan term. Use it to compare financing offers from dealers, banks, and credit unions before you walk onto the lot.",
      formula:
        "Monthly payment = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the amount financed (vehicle price − down payment − trade-in value, plus sales tax on the price-minus-trade-in), r is the monthly interest rate (APR ÷ 12), and n is the loan term in months. Documentation, registration, and dealer fees are not included; add them to the vehicle price if you want them financed.",
      howToUse: [
        "Enter the vehicle purchase price.",
        "Add your down payment and the trade-in value of your current car.",
        "Enter the APR (use a pre-approved rate from your bank or credit union).",
        "Choose a loan term — typically 36, 48, 60, 72, or 84 months.",
        "Review the monthly payment, total interest, and total cost of the loan.",
      ],
      example:
        "For a $35,000 car with $5,000 down, a $3,000 trade-in and 0% sales tax, the amount financed is $27,000. At 6.0% APR for 60 months, the monthly payment is $521.99 and total interest is $4,319.14. The total uses the unrounded monthly payment.",
      faqs: [
        {
          q: "What is a good APR for a car loan?",
          a: "For borrowers with good credit (700+), new-car APRs typically range from 5% to 7% and used-car APRs from 6% to 9%. Borrowers with excellent credit can sometimes get 0%–4% promotional financing from manufacturers.",
        },
        {
          q: "Is a 72-month or 84-month car loan a good idea?",
          a: "Longer terms lower your monthly payment but sharply increase total interest and increase the risk of being 'upside down' on the loan — owing more than the car is worth. Most financial advisors recommend keeping auto loans at 60 months or shorter.",
        },
        {
          q: "Should I use dealer financing or a bank loan?",
          a: "Get pre-approved by a bank or credit union first so you know your rate, then ask the dealer to beat it. Dealers sometimes mark up the rate for profit, but manufacturers also offer subsidized 0% or low-APR deals that banks can't match.",
        },
        {
          q: "How does a trade-in affect my car loan?",
          a: "Your trade-in reduces the amount you need to finance, lowering your monthly payment and total interest. In most U.S. states, the trade-in value also reduces the sales-tax basis on the new vehicle.",
        },
      ],
      relatedSearches: [
        "auto loan calculator with trade in",
        "car payment calculator",
        "used car loan calculator",
        "auto loan APR calculator",
        "car loan payoff calculator",
        "84 month auto loan calculator",
        "auto loan estimator with taxes and fees",
      ],

      // ── Rich content for indexing value ──
      resultGuide: [
        "Your monthly payment is driven by three inputs: the amount financed, the APR, and the term. On a $30,000 vehicle at 6.5% APR for 60 months, the monthly payment is $586.98 and total interest is $5,218.78. Doubling the term to 120 months drops the payment to $340.29 but more than doubles total interest to $10,835.28.",
        "Sales tax is calculated on the vehicle price minus trade-in value, then added to the financed amount. In a state with 7% tax on a $30,000 car with a $10,000 trade-in, the taxable amount is $20,000 and tax is $1,400 — added to the loan principal before the payment is computed.",
        "The biggest lever is the APR, not the vehicle price. A $30,000 loan at 4% for 60 months costs $3,149.86 in interest; the same loan at 9% costs $7,365.66 — more than double. A 5-point rate difference costs over $4,200 on a typical 5-year loan.",
      ],
      method: {
        formula:
          "Monthly payment = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the amount financed (vehicle price − down payment − trade-in + sales tax on price-minus-trade-in), r is the monthly rate (APR ÷ 12), and n is the term in months. Total interest = (monthly payment × n) − P. Documentation, registration, and dealer fees are not included; add them to the vehicle price if you want them financed.",
        assumptions: [
          "Fixed APR for the entire loan term (variable-rate loans are not modelled).",
          "Level monthly payments at the end of each month.",
          "Sales tax is computed on (vehicle price − trade-in value), per the most common U.S. convention.",
          "Interest is calculated on the declining principal balance (amortizing).",
        ],
        excludes: [
          "Documentation, registration, title, and dealer preparation fees.",
          "Negative equity on a trade-in (when you owe more than the trade-in is worth).",
          "Gap insurance, extended warranties, and other dealer add-ons.",
          "Variable-rate or balloon-payment auto loans.",
        ],
      },
      limits: [
        "An estimate only — your lender's quote will differ because of fees, exact day-count, and credit-based pricing.",
        "Sales tax treatment varies by state; some states tax the full price before trade-in, others tax only the difference. Verify your state's rule.",
        "APR quotes depend on your credit score, loan-to-value ratio, and the vehicle's age and mileage.",
        "Dealer fees of $300–$1,000 are common and are not included in this calculator.",
      ],
      sources: [
        {
          title: "FTC — Financing or Leasing a Car",
          url: "https://consumer.ftc.gov/articles/financing-or-leasing-car",
        },
        {
          title: "CFPB — Auto loan resources",
          url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "interest",
    name: "Simple Interest Calculator",
    category: "financial",
    short: "Simple Interest",
    description:
      "Estimate daily simple or compound interest between two dates using Actual/365, Actual/360, or Actual/Actual conventions, plus standard multi-year interest modes.",
    icon: Percent,
    seoTitle: "Daily Interest Calculator Between Two Dates: Actual/365 and Actual/360",
    keywords: ["interest", "simple", "earnings"],
    seo: {
      definition:
        "An interest calculator is a free online tool that computes simple and compound interest earned on a principal amount over time. Use it to estimate the growth of a savings deposit, certificate of deposit (CD), bond, or any interest-bearing account.",
      formula:
        "Daily simple interest between two dates: I = P × r × d ÷ denominator, where P is constant principal, r is the annual nominal rate as a decimal, d is the counted number of days in the interval, and the denominator is 365 (Actual/365) or 360 (Actual/360). For daily compounding on a fixed balance, A = P × (1 + r_d)^d.",
      howToUse: [
        "Enter the principal amount you're depositing or investing.",
        "Enter the annual interest rate as a percentage.",
        "Enter the time period in years.",
        "Choose the compounding frequency (annually, quarterly, monthly, or daily).",
        "Compare the simple-interest and compound-interest results side by side.",
      ],
      example:
        "A constant $12,400 principal at an 8.75% simple annual rate over 46 elapsed days earns $136.74 under Actual/365 ($12,400 × 0.0875 × 46 ÷ 365) versus $138.64 under Actual/360 ($12,400 × 0.0875 × 46 ÷ 360) — a $1.90 difference caused solely by the day-count denominator.",
      faqs: [
        {
          q: "What is the difference between simple and compound interest?",
          a: "Simple interest is calculated only on the original principal, while compound interest is calculated on the principal plus any interest already earned. Over time, compounding produces significantly more growth, especially with frequent compounding periods.",
        },
        {
          q: "How much will $10,000 be worth in 20 years at 5%?",
          a: "$10,000 invested at 5% compounded monthly for 20 years grows to $27,126.40 — earning $17,126.40 in interest. Compounded annually, the same deposit grows to $26,532.98.",
        },
        {
          q: "How is savings account interest calculated?",
          a: "Most savings accounts use daily compounding: A = P × (1 + r/365)^(365 × t). The annual percentage yield (APY) accounts for this compounding, so a 4.50% APY already includes the effect of daily compounding on the stated rate.",
        },
        {
          q: "Is interest on a savings account taxable?",
          a: "Yes — interest earned in a savings account, CD, or money market fund is taxed as ordinary income at the federal level, and usually at the state level too. The bank issues a Form 1099-INT for interest over $10 in a calendar year.",
        },
      ],
      relatedSearches: [
        "simple interest calculator",
        "compound interest calculator",
        "savings account interest calculator",
        "CD interest calculator",
        "monthly interest calculator",
        "interest rate calculator",
        "annual interest calculator",
      ],

      // ── Rich content for indexing value ──
      resultGuide: [
        "Simple interest grows linearly: $10,000 at 6% for 5 years earns $3,000 in interest (10,000 × 0.06 × 5), giving $13,000 total. Compound interest grows exponentially: the same $10,000 at 6% compounded monthly for 5 years grows to $13,488.50 — $488.50 more, earned purely by the compounding frequency.",
        "Compounding frequency matters more than people expect. $10,000 at 5% for 20 years grows to $26,532.98 compounded annually, but $27,126.40 compounded monthly — a $593.42 difference from the same nominal rate. Daily compounding adds about another $55.",
        "Time is the biggest lever. $10,000 at 7% compounded monthly with $250/month (end-of-month) for 20 years grows to $170,619. The same setup for 30 years grows to $386,158 — you contributed $100,000 total but earned $286,158 in interest. Starting ten years earlier is usually worth more than contributing twice as much later.",
      ],
      method: {
        formula:
          "Daily simple interest between two dates: I = P × r × d ÷ denominator, where P is constant principal, r is the annual nominal rate as a decimal, d is the counted number of days in the interval, and the denominator is 365 (Actual/365) or 360 (Actual/360). For daily compounding on a fixed balance, A = P × (1 + r_d)^d.",
        assumptions: [
          "The interest rate is the nominal annual rate, held constant for the entire period.",
          "Deposits are made at the end of each compounding period (ordinary annuity).",
          "No taxes or fees are deducted from interest as it is earned.",
          "Compounding occurs at the stated frequency (daily, monthly, quarterly, or annually).",
        ],
        excludes: [
          "Inflation, which erodes the real purchasing power of the balance over time.",
          "Taxes on interest income (taxed as ordinary income in the U.S. at your marginal rate).",
          "Account fees, fund expense ratios, and advisory fees that reduce the effective return.",
          "Variable returns — real investments do not grow at a constant rate.",
        ],
      },
      limits: [
        "A constant rate is a planning assumption, not a forecast — investment returns vary year to year and can be negative.",
        "Inflation of 2-3% per year roughly halves the real value of a fixed amount over 25 years.",
        "Interest earned in a non-retirement account is taxed at your marginal rate, reducing the effective growth.",
        "Deposits made at the beginning of each period (annuity-due) grow slightly more than this end-of-period model.",
      ],
      sources: [
        {
          title: "SEC — Compound interest calculator",
          url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
        },
        {
          title: "Federal Reserve — Saving and compound interest",
          url: "https://www.federalreserve.gov/faqs/interest_1447.htm",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "payment",
    name: "Loan Payment Calculator",
    category: "financial",
    short: "Loan Payment",
    description:
      "Compare a payment holiday with interest-only payments. See how keeping or extending the loan term changes your monthly payment and total interest.",
    icon: Wallet,
    seoTitle: "Loan Payment Calculator with Grace Period",
    keywords: ["payment", "installment"],
    seo: {
      definition:
        "The standard calculator uses the same schedule for payments and compounding. The grace period calculator uses monthly payments and lets you keep or extend the original term.",
      formula:
        "Standard amortizing payment: M = B × i ÷ [1 − (1 + i)^(−n)], where B is the balance when regular repayment starts, i is the periodic interest rate (annual nominal rate ÷ payments per year), and n is the remaining number of payments. During a capitalized-interest grace period of g months with no payments, B = P × (1 + i)^g. During an interest-only grace period, monthly interest is P × i and principal remains P.",
      howToUse: [
        "Enter the loan amount, term in months and annual interest rate.",
        "In Standard Payment Calculator, choose Monthly, Quarterly, Semi-annual or Annual. Use a term that contains a whole number of payment periods.",
        "In Grace Period Calculator, enter the number of grace months. Choose a full payment holiday to add interest to the balance, or make interest-only payments.",
        "Keep the original maturity date or extend the term by the grace period. Compare the later monthly payment and total interest.",
      ],
      example:
        "An $18,000 loan at 7.2% nominal annual rate (i = 0.006/month) with a 6-month capitalized no-payment grace period grows to B = $18,657.80. Repaying over the remaining 54 months gives $405.53/mo; extending maturity so 60 full payments remain gives $371.21/mo. Paying interest-only during grace costs $108.00/mo and keeps principal at $18,000.",
      faqs: [
        {
          q: "How do you calculate monthly payment on a loan?",
          a: "Use the amortization formula M = P × [r(1+r)^n] / [(1+r)^n − 1], with r as the monthly rate (annual ÷ 12) and n as the number of monthly payments. Most spreadsheet apps also have a PMT(rate, nper, pv) function that does the same thing.",
        },
        {
          q: "What is the formula for monthly payment with simple interest?",
          a: "With flat-rate interest, divide the original principal plus the interest charged on that principal for the entire term by the number of payments. This calculator models an amortizing loan where interest accrues on the outstanding balance. Check which method your lender uses.",
        },
        {
          q: "How does payment frequency affect total interest?",
          a: "The standard calculator sets the payment interval and compounding interval together. Compare total interest over the same term. A plan that includes extra payments also changes how quickly you repay principal.",
        },
        {
          q: "What is the difference between APR and interest rate?",
          a: "The interest rate is the cost of borrowing the principal. The APR includes the interest rate plus lender fees and points, expressed as an annualized rate. APR is the better number for comparing loan offers side by side.",
        },
      ],
      relatedSearches: [
        "monthly payment calculator",
        "loan payment calculator",
        "biweekly payment calculator",
        "weekly payment calculator",
        "simple interest payment calculator",
        "PMT calculator",
        "installment loan calculator",
      ],
      lastReviewed: "2026-12-29",
    },
  },
  {
    id: "retirement",
    name: "Retirement Calculator",
    category: "financial",
    short: "Retirement",
    description:
      "Project how much you will have saved by retirement based on contributions and growth.",
    icon: PiggyBank,
    keywords: ["retirement", "401k", "pension", "savings"],
    seoTitle: "Retirement Calculator — Project Your Savings & Investment Growth",
    seo: {
      definition:
        "A retirement calculator is a free online tool that projects how much you'll have saved by retirement age based on your current savings, monthly contributions, expected rate of return, and years to retirement. It uses a standard future-value-of-an-annuity formula and does not model Social Security benefits, a separate employer 401(k) match, or IRA-specific contribution limits — include any employer match in the monthly contribution field.",
      formula:
        "Future value combines a present-value amount and a series of contributions: FV = P × (1+r)^t + PMT × [((1+r)^t − 1) / r], where P is current savings, PMT is the monthly contribution, r is the monthly return (annual return ÷ 12), and t is the number of months until retirement.",
      howToUse: [
        "Enter your current age and the age when you plan to retire.",
        "Enter your current savings and monthly contribution, including any employer match.",
        "Enter the annual return you want to model. The calculator divides this rate by 12.",
        "Compare the projected balance with your total contributions and investment growth.",
      ],
      example:
        "At age 35, you have $50,000 saved and add $500 at the end of each month. At a constant 7% annual rate compounded monthly, the projected balance at age 65 is $1,015,810.37. Over 30 years, you deposit $180,000. Including your starting balance, that’s $230,000 in contributions and $785,810.37 in projected growth.",
      faqs: [
        {
          q: "How much money do I need to retire?",
          a: "A common rule of thumb is 25× your annual expenses — the so-called '4% rule.' If you plan to spend $60,000 per year in retirement, aim for $1.5 million saved. Many retirees also factor in Social Security, pensions, and home equity.",
        },
        {
          q: "How much should I contribute to my 401(k) per month?",
          a: "At minimum, contribute enough to get your full employer match — that's free money. After that, aim for 15% of gross income (including the match) split between a 401(k) and Roth IRA for tax diversification.",
        },
        {
          q: "What is a good rate of return for retirement planning?",
          a: "Most planners use 6–7% real return (after inflation) for a stock-heavy portfolio. Use a more conservative 4–5% if your mix is bond-heavy or if you're within a few years of retirement.",
        },
        {
          q: "How does Social Security factor into retirement income?",
          a: "Social Security replaces about 40% of pre-retirement income for an average earner, with benefits starting as early as age 62 (reduced) or as late as age 70 (increased). Many retirees delay claiming to age 67 or 70 to lock in a higher monthly payment.",
        },
      ],
      relatedSearches: [
        "retirement calculator with social security",
        "401k calculator",
        "retirement savings calculator",
        "FIRE calculator",
        "Roth IRA calculator",
        "retirement income calculator",
        "how much do I need to retire calculator",
      ],

      // ── Rich content for indexing value ──
      resultGuide: [
        "Your projected retirement balance is the future value of your current savings plus the future value of your monthly contributions. If you have $50,000 saved, contribute $500/month, and expect a 7% annual return over 30 years, your projected balance is about $822,000 — of which $230,000 is your contributions and $592,000 is investment growth.",
        "The rate of return is the single most sensitive input. At 5% instead of 7%, the same $50,000 + $500/month over 30 years grows to about $584,000 — $238,000 less. At 9%, it grows to about $1,169,000. A 2-point difference in assumed return changes the projection by hundreds of thousands of dollars.",
        "Starting early matters more than contributing more. $200/month from age 25 to 65 at 7% grows to about $525,000. $400/month from age 40 to 65 at 7% grows to about $254,000 — less than half, despite contributing 60% as much total ($120,000 vs $96,000).",
      ],
      method: {
        formula:
          "Future value = P × (1+r)^t + PMT × [((1+r)^t − 1) / r], where P is current savings, PMT is the monthly contribution, r is the monthly return (annual return ÷ 12), and t is the number of months until retirement. This is a standard future-value-of-an-annuity formula with monthly compounding.",
        assumptions: [
          "Constant annual rate of return for the entire period (real returns vary year to year).",
          "Contributions are made at the end of each month (ordinary annuity).",
          "No taxes or fees are deducted from returns.",
          "The calculator does not model Social Security, pensions, or drawdown in retirement.",
        ],
        excludes: [
          "Social Security benefits, which can add $15,000–$40,000+/year depending on your earnings history.",
          "Inflation, which erodes the real purchasing power of the projected balance.",
          "Taxes on investment gains (in non-retirement accounts) and required minimum distributions.",
          "Drawdown phase (how much you can safely withdraw each year in retirement).",
        ],
      },
      limits: [
        "A projection, not a guarantee — actual investment returns vary significantly year to year.",
        "Does not account for inflation; $1,000,000 in 30 years will have less purchasing power than today.",
        "Does not model the 4% rule or any withdrawal strategy for retirement income.",
        "Assumes consistent monthly contributions; real-life contributions change with job changes, bonuses, and life events.",
      ],
      sources: [
        {
          title: "CFPB — Retirement planning",
          url: "https://www.consumerfinance.gov/consumer-tools/retirement/",
        },
        {
          title: "Investor.gov — Save and Invest",
          url: "https://www.investor.gov/introduction-investing/investing-basics/save-and-invest",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "amortization",
    name: "Amortization Calculator",
    category: "financial",
    short: "Amortization",
    description:
      "Build a monthly amortization schedule for a fixed-rate loan. See how much of each payment goes to interest and how much principal remains.",
    icon: CalendarClock,
    keywords: ["amortization", "schedule", "breakdown"],
    seo: {
      definition:
        "An amortization calculator shows how each scheduled payment splits between principal and interest and how the remaining loan balance changes each month.",
      formula:
        "Each period: interest = remaining balance × periodic rate; principal = payment − interest; new balance = old balance − principal. The fixed payment is M = P × [r(1+r)^n] / [(1+r)^n − 1]. This schedule assumes regular monthly payments only.",
      howToUse: [
        "Enter the loan amount.",
        "Enter the annual interest rate.",
        "Enter the loan term in years.",
        "Optionally enter the start date.",
        "Review the monthly principal, interest and remaining balance.",
      ],
      example:
        "For a $200,000 loan at 6% over 30 years, the monthly payment is $1,199.10. The first payment covers $1,000 in interest and $199.10 in principal. In a separate calculation outside this tool, adding $200 to principal each month pays off the loan in 252 payments and saves $79,800.51 in interest.",
      faqs: [
        {
          q: "How is an amortization schedule calculated?",
          a: "For each period, interest = current balance × periodic rate. The principal portion of the payment = total payment − interest. Subtract the principal from the balance and repeat for the next period. The fixed payment is calculated so the balance hits zero on the last period.",
        },
        {
          q: "Why does interest decrease over the life of a loan?",
          a: "Interest is charged on the remaining balance. As each payment reduces principal, the next period's interest is computed on a smaller balance, so a larger share of each payment goes to principal. This is why early payments are mostly interest and late payments are mostly principal.",
        },
        {
          q: "How do extra payments affect an amortization schedule?",
          a: "If your lender applies extra money to principal, the lower balance reduces future interest on a positive-rate loan. Check how your lender allocates extra payments. This table models regular payments only.",
        },
        {
          q: "What is the difference between amortization and simple interest?",
          a: "Amortization describes how payments reduce a balance over time. Simple interest describes how interest accrues on the outstanding principal. A loan can use both. With precomputed interest, the lender calculates the interest up front.",
        },
      ],
      resultGuide: [
        "Follow the balance column on a $200,000 loan at 6% over 30 years. After the first payment the balance is $199,800.90. Multiply that balance by 0.005 to check the second interest charge of $999.00. The remaining $200.10 of the second payment reduces principal.",
        "To match a statement, use the month before the first scheduled payment as the start month. A January 1 start labels the first row February. Leaving the date blank gives the same amounts with numbered months."
      ],
      method: {
        formula: "For n monthly payments on principal P at monthly rate r, the payment is P × r ÷ [1 − (1 + r)^(−n)]. Divide the annual percentage by 1,200 to get the monthly rate. Multiply it by the opening balance to get interest. Subtract that interest from the monthly payment to find the principal repaid. At 0%, divide the loan amount by the number of months.",
        assumptions: [
          "The rate stays fixed and payments are monthly.",
          "Balances carry full precision between rows. Displayed amounts are rounded to cents."
        ],
        excludes: [
          "Escrow, insurance, taxes and fees.",
          "Extra principal payments and changes to the rate."
        ]
      },
      limits: [
        "For a mortgage, compare the table with the principal and interest portion of your statement. Your total bill may also include escrow.",
        "A lender that accrues interest daily can charge different amounts for months of different lengths.",
        "The table stops at 1,200 monthly payments. A longer term will leave part of the schedule off screen."
      ],
      sources: [
        {
          title: "CFPB — How does paying down a mortgage work?",
          url: "https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/"
        },
        {
          title: "CFPB — Simple and precomputed interest on auto loans",
          url: "https://www.consumerfinance.gov/ask-cfpb/whats-the-difference-between-a-simple-interest-rate-and-precomputed-interest-on-an-auto-loan-en-841/"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "amortization calculator with extra payments",
        "amortization schedule calculator",
        "loan amortization table",
        "monthly amortization schedule",
        "mortgage amortization calculator",
        "amortization schedule with balloon payment",
        "free printable amortization schedule",
      ],
    },
  },
  {
    id: "investment",
    name: "Investment Calculator",
    category: "financial",
    short: "Investment",
    description:
      "Estimate future value, total deposits and earnings from a starting balance and monthly contributions. Compare an assumed return with 0% growth.",
    icon: TrendingUp,
    seoTitle: "Investment Calculator with Monthly Deposits",
    keywords: ["investment", "future value", "growth"],
    seo: {
      definition:
        "This calculator projects a starting balance and monthly deposits at a constant return. It separates what you put in from the change in value so you can compare different savings plans.",
      formula:
        "Future value = P × (1+r)^t + PMT × [((1+r)^t − 1) / r], where P is the initial investment, PMT is the periodic contribution, r is the periodic return, and t is the number of periods. For monthly contributions, divide the annual return by 12 and multiply the years by 12.",
      howToUse: [
        "Enter your initial investment amount.",
        "Enter your monthly contribution. Deposits are made at the end of each month.",
        "Enter an assumed nominal annual return as a percentage. The calculator compounds monthly.",
        "Enter the time in years. Use a duration that gives a whole number of months, such as 1.5 years for 18 months.",
        "Review the future value, total contributions, and total investment growth.",
      ],
      example:
        "Investing $10,000 today and $300 at the end of each month for 25 years at an 8% annual return compounded monthly gives $358,709.68. The initial deposit and monthly contributions total $100,000. Investment growth accounts for $258,709.68.",
      faqs: [
        {
          q: "How can I compare the effect of two return assumptions?",
          a: "Keep the starting balance, monthly deposits and years the same. Try a 0% return first to see the value of your deposits alone. Then enter another rate and compare Total Earnings. Actual market returns can be negative and vary from month to month.",
        },
        {
          q: "How much will $10,000 be worth in 20 years at 7%?",
          a: "With $10,000 initially and no new deposits, a hypothetical 7% nominal annual return compounded monthly gives $40,387.39 after 20 years. Adding $300 at the end of each month gives $196,665.39.",
        },
        {
          q: "How do I calculate investment growth with monthly contributions?",
          a: "Use FV = P × (1+r)^t + PMT × [((1+r)^t − 1) / r], with r as the monthly return (annual ÷ 12) and t as the number of months. Spreadsheet apps also have a FV(rate, nper, pmt, pv) function for this.",
        },
        {
          q: "Does the result include taxes or fees?",
          a: "No. Total Earnings is the projected balance minus your initial investment and monthly deposits. The calculator does not determine taxable gains or deduct account fees, taxes or inflation.",
        },
      ],
      resultGuide: [
        "Check the first two months with $1,000 initially, $100 per month and a 12% nominal annual return. In month one, $10 of growth comes before the deposit, leaving $1,110. In month two, growth is $11.10, so the new balance is $1,221.10. Contributions total $1,200 and earnings are $21.10.",
        "To compare in a spreadsheet, use FV(8%/12, 25*12, -300, -10000, 0) for the 25-year example. The final zero puts each contribution at month end. A spreadsheet set to the beginning of the month gives those contributions one more month of growth."
      ],
      method: {
        formula: "With starting balance P, monthly deposit D, monthly rate r and n months, future value = P × (1 + r)ⁿ + D × [(1 + r)ⁿ − 1] ÷ r. Divide the annual percentage by 1,200 for r. At 0%, the balance is P + n × D.",
        assumptions: [
          "The initial balance earns a return from the start. Each deposit first earns a return in the following month.",
          "The rate stays constant over the projection."
        ],
        excludes: [
          "Withdrawals and changes to the monthly contribution.",
          "Fees, tax, inflation and variations in market returns."
        ]
      },
      limits: [
        "The assumed return is a scenario. The calculator does not fetch historical prices or predict returns.",
        "A negative rate can leave the balance below the total deposited. Total Earnings then shows a loss.",
        "The line chart samples the projection over the entire period. It cannot show the price swings an investment might experience."
      ],
      sources: [
        {
          title: "Investor.gov — Compound interest calculator",
          url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"
        },
        {
          title: "Microsoft — FV and payment timing",
          url: "https://support.microsoft.com/en-us/office/fv-function-2eef9f44-a084-4c61-bdd8-4fe4bb1b71b3"
        },
        {
          title: "Investor.gov — Stocks and investment risk",
          url: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "investment growth calculator",
        "ROI calculator",
        "future value calculator",
        "investment calculator with monthly contributions",
        "compound investment calculator",
        "stock investment calculator",
        "lump sum investment calculator",
      ],
    },
  },
  {
    id: "inflation",
    name: "Inflation Calculator",
    category: "financial",
    short: "Inflation",
    description:
      "Compare the future cost of a basket of goods with the purchasing power of cash. Change the annual rate and years to test different scenarios.",
    icon: LineChart,
    seoTitle: "Inflation Calculator for Purchasing Power",
    keywords: ["inflation", "purchasing power"],
    seo: {
      definition:
        "The inflation calculator applies the annual percentage you enter to a starting amount. Future Cost estimates what the same basket would cost later. Purchasing Power expresses a fixed cash balance in today’s dollars.",
      formula:
        "Future value adjusted for inflation = P × (1 + i)^t, where P is the original amount, i is the annual inflation rate, and t is the number of years. To find today's purchasing power of a future amount, divide by (1 + i)^t.",
      howToUse: [
        "Enter the amount, the number of years and an assumed annual inflation rate.",
        "Compare Future Cost and Purchasing Power. Both results update as you change the inputs.",
        "Read Real Value Loss for rising prices or Real Value Gain for falling prices.",
      ],
      example:
        "At a constant 3% annual inflation rate, a basket costing $100 today would cost $134.39 in 10 years. After the same 10 years, $100 in cash would buy what $74.41 buys today. These are projections using the rate you entered.",
      faqs: [
        {
          q: "How is inflation calculated?",
          a: "The U.S. Bureau of Labor Statistics tracks the Consumer Price Index (CPI), a basket of goods and services. Year-over-year inflation = (CPI this year − CPI last year) ÷ CPI last year × 100%.",
        },
        {
          q: "Can I look up historical US inflation here?",
          a: "This calculator uses one assumed annual rate. For a comparison between two historical years, use the Bureau of Labor Statistics CPI Inflation Calculator linked below. It uses the US city average CPI for All Urban Consumers.",
        },
        {
          q: "How much will $100,000 be worth in 20 years at 3% inflation?",
          a: "If prices rise by 3% a year for 20 years, a fixed $100,000 would buy what $55,367.58 buys today. The cash balance itself stays at $100,000.",
        },
        {
          q: "Why might my own costs change faster than the CPI?",
          a: "The CPI measures price changes across a representative basket. If a larger share of your spending goes to an item whose price rises quickly, your own costs can grow faster. Try separate rates for categories such as rent and groceries.",
        },
      ],
      resultGuide: [
        "For a basket costing $100, set Years to 10 and Inflation Rate to 3%. Future Cost rises by $34.39, but the purchasing power of a fixed $100 falls by $25.59. These changes differ because one calculation multiplies by the price factor and the other divides by it.",
        "To check a falling-price scenario, enter $100, one year and −2%. The basket would cost $98.00. A fixed $100 would buy what $102.04 buys today, a real gain of 2.04%."
      ],
      method: {
        formula: "For an amount A, years n and annual rate i in decimal form, the price factor is (1 + i)ⁿ. Future cost = A × factor. Purchasing power = A ÷ factor. The percentage loss is (1 − 1 ÷ factor) × 100. A negative loss is displayed as a gain.",
        assumptions: [
          "The same price change compounds each year.",
          "The cash balance earns no interest."
        ],
        excludes: [
          "Historical CPI lookups, changes in spending habits and changes in income.",
          "Interest, account charges and taxes."
        ]
      },
      limits: [
        "At 0% inflation, both dollar amounts equal the starting amount, even over many years.",
        "A rate of −100% would make the price factor zero after a year, leaving no divisor for purchasing power. Enter a higher rate.",
        "A single assumed rate can help compare budgets. Actual prices for specific goods may move differently."
      ],
      sources: [
        {
          title: "US Bureau of Labor Statistics — Historical CPI inflation calculator",
          url: "https://www.bls.gov/data/inflation_calculator.htm"
        },
        {
          title: "US Bureau of Labor Statistics — Consumer Price Index questions and answers",
          url: "https://www.bls.gov/cpi/questions-and-answers.htm"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "inflation calculator",
        "historical inflation calculator",
        "purchasing power calculator",
        "CPI inflation calculator",
        "future inflation calculator",
        "cost of living calculator",
        "dollar value over time calculator",
      ],
    },
  },
  {
    id: "finance",
    name: "Time Value of Money Calculator",
    category: "financial",
    short: "TVM",
    description:
      "Solve for present value, future value, payment, rate or periods. Check cash flow signs and see how monthly deposits build toward a savings goal.",
    icon: Landmark,
    seoTitle: "Time Value of Money Calculator",
    keywords: ["finance", "tvm", "time value"],
    seo: {
      definition:
        "Choose one unknown and enter the other four values to compare a lump sum with regular end-of-period payments at a fixed rate.",
      formula:
        "The TVM equation is PV × (1+r)^n + PMT × [((1+r)^n − 1) / r] + FV = 0, where r is the periodic rate and n is the number of periods. Solving for any one variable (when the other four are known) lets you compute loan payments, savings goals, mortgage payoffs, and break-even returns.",
      howToUse: [
        "Choose which variable to solve for: PV, FV, PMT, rate, or number of periods.",
        "Enter the known values for the other four variables.",
        "Use the same period for the rate, payments and number of periods. For monthly payments, divide the nominal annual percentage by 12.",
        "Payments occur at the end of each period. Use a negative amount for cash you pay out.",
        "Read the result for the selected variable and check the sign of each cash flow.",
      ],
      example:
        "To save $50,000 in 10 years, solve for PMT with PV = 0, FV = 50,000 and N = 120. For a 7% nominal annual return, enter 0.5833333333 as the monthly percentage. The result is −$288.88 per month. The minus sign represents money you deposit. Using the unrounded payment, deposits total $34,665.09 and growth accounts for $15,334.91.",
      faqs: [
        {
          q: "What is the time value of money?",
          a: "The time value of money (TVM) is the principle that a dollar today is worth more than a dollar tomorrow because today's dollar can be invested to earn interest. TVM formulas let you compare cash flows that happen at different points in time.",
        },
        {
          q: "What is the difference between present value and future value?",
          a: "With no payments, the magnitude of a lump sum grows by (1 + r) raised to the number of periods. Enter the investment as a negative present value and the amount received later as a positive future value.",
        },
        {
          q: "How do you calculate PMT on a financial calculator?",
          a: "Choose Payment (PMT). Enter present and future values, the number of periods and the rate per period as a percentage. For a loan paid off in full, enter the amount borrowed as positive and the final balance as zero.",
        },
        {
          q: "What is the TVM formula used for in real life?",
          a: "TVM is used for mortgage and auto loan payments, retirement projections, bond pricing, lease-vs-buy decisions, business project valuation (NPV/IRR), and any scenario where money moves across time periods at a known rate.",
        },
      ],
      resultGuide: [
        "Check the payment sign with a simple savings goal. Choose Payment, enter 0 for present value, 1,200 for future value, 12 periods and a 0% rate. The result is −$100.00. Each deposit leaves your checking account, so the payment has a minus sign.",
        "To check the same plan in reverse, select Future Value and enter −100 for Payment. Keep the other values unchanged. The result is $1,200.00. With a 1% rate per month, the same deposits grow to $1,268.25. Only the earlier deposits have time to earn interest."
      ],
      method: {
        formula: "PV × (1 + r)ᴺ + PMT × [(1 + r)ᴺ − 1] ÷ r + FV = 0. Divide the percentage entered in Rate per Period by 100 to get r. At 0%, the equation becomes PV + N × PMT + FV = 0.",
        assumptions: [
          "Payments are equal and occur at the end of each period.",
          "The rate stays constant. A nominal annual rate of 6% compounded monthly gives 0.5% per month."
        ],
        excludes: [
          "Beginning-of-period deposits, skipped installments and irregular cash flows.",
          "Taxes, fees and changes in purchasing power."
        ]
      },
      limits: [
        "If deposits occur at the start of each month, each earns one extra month of interest. Compare the timing with your account statement.",
        "For Rate or Number of Periods, check the signs if you see No solution. Some cash flows have no single rate that fits.",
        "Use the full periodic rate where possible. Entering a rounded monthly payment back into the calculator can leave a small difference at the end."
      ],
      sources: [
        {
          title: "Microsoft — PMT payment timing and rate units",
          url: "https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441"
        },
        {
          title: "Microsoft — FV and cash flow signs",
          url: "https://support.microsoft.com/en-us/office/fv-function-2eef9f44-a084-4c61-bdd8-4fe4bb1b71b3"
        },
        {
          title: "Microsoft — Present value and annuity equations",
          url: "https://support.microsoft.com/en-us/office/pv-function-23879d31-0e02-4321-be01-da16e8168cbd"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "time value of money calculator",
        "TVM calculator",
        "present value calculator",
        "future value calculator",
        "PMT calculator",
        "NPV calculator",
        "financial calculator online",
      ],
    },
  },
  {
    id: "income-tax",
    name: "U.S. Federal Income Tax Calculator",
    category: "financial",
    short: "U.S. Income Tax",
    description:
      "Estimate federal income tax owed for the 2025 or 2026 tax year based on taxable income and IRS brackets.",
    icon: Receipt,
    keywords: ["tax", "income tax", "irs", "2026 tax brackets"],
    seo: {
      definition:
        "An income tax calculator is a free online tool that estimates your federal income tax owed based on taxable income, filing status, and the IRS tax brackets for 2025 (returns filed in 2026) or 2026 (returns filed in 2027). Use it to estimate your tax liability, marginal tax rate, and effective tax rate for the current tax year.",
      formula:
        "The U.S. uses progressive tax brackets: each portion of taxable income is taxed at the rate for the bracket it falls into. Tax = Σ (income portion in bracket × bracket rate). Your marginal rate is the rate on your last dollar earned; your effective rate = total tax ÷ taxable income.",
      howToUse: [
        "Enter your taxable income (after deductions and pre-tax contributions).",
        "Choose your filing status: single, married filing jointly, or head of household.",
        "Choose the tax year — 2026 (filed in 2027) or 2025 (filed in 2026).",
        "Review the federal tax owed, marginal rate, and effective rate. State tax, credits, and other deductions are not included.",
      ],
      example:
        "A single filer with $85,000 of taxable income for 2026 owes about $13,412 in federal income tax — an effective rate of 15.8% and a marginal rate of 22%. For 2025 the same income owes about $13,614.",
      faqs: [
        {
          q: "How are federal income tax brackets calculated?",
          a: "The U.S. uses a progressive system: each chunk of your taxable income is taxed at the rate for its bracket. A single filer at $85,000 in 2026 pays 10% on the first $12,400, 12% on income from $12,401 to $50,400, and 22% on income from $50,401 to $85,000 — a total of about $13,412.",
        },
        {
          q: "What is the difference between marginal and effective tax rate?",
          a: "Marginal rate is the rate on your next dollar of income (the bracket your top dollar falls in). Effective rate is your total tax divided by total taxable income — it's always lower than your marginal rate because lower brackets are taxed less.",
        },
        {
          q: "What is the standard deduction for 2025 and 2026?",
          a: "For 2025 the standard deduction is $15,750 for single filers and married filing separately, $31,500 for married filing jointly, and $23,625 for head of household. For 2026 it rises to $16,100 single, $32,200 married jointly, and $24,150 head of household. Most taxpayers take the standard deduction rather than itemizing.",
        },
        {
          q: "How much tax do I owe on $100,000 of income?",
          a: "A single filer with $100,000 of taxable income for 2026 owes about $16,712 in federal income tax — an effective rate of 16.7%. For 2025 the same income owes about $16,914. If $100,000 is your gross income and you take the $16,100 (2026) standard deduction, your taxable income drops to $83,900 and your federal tax falls to about $13,170.",
        },
      ],
      relatedSearches: [
        "income tax calculator 2026",
        "federal income tax calculator",
        "tax bracket calculator",
        "marginal tax rate calculator",
        "take home pay calculator",
        "state income tax calculator",
        "self employment tax calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Federal tax owed is the progressive sum across your brackets. A single filer with $85,000 of taxable income for 2026 owes $13,412: 10% on the first $12,400 ($1,240), 12% on $12,401–$50,400 ($4,560), and 22% on $50,401–$85,000 ($7,612). Switching to married filing jointly on the same income drops the tax to about $9,704 because the brackets are roughly twice as wide.",
        "Your marginal rate is the rate on your last dollar earned, not on your whole income. For a single filer at $85,000 in 2026 the marginal rate is 22%, meaning any extra dollar of income is taxed at 22¢ until you cross into the 24% bracket at $105,700. This is why a small raise can sometimes feel worthless after tax.",
        "Effective rate is your average rate — total tax ÷ taxable income. At $85,000 single in 2026 it is 15.8% ($13,412 ÷ $85,000), well below the 22% marginal rate. Your take-home (after federal tax) is $71,588. This excludes state tax, FICA, and any pre-tax deductions you may have.",
      ],
      method: {
        formula:
          "Federal tax = Σ (income portion in bracket × bracket rate ÷ 100), iterating the IRS published brackets for the selected year and filing status. Marginal rate = the rate of the highest bracket the income touches. Effective rate = (total tax ÷ taxable income) × 100. Take-home = taxable income − tax. The 2026 brackets are from IRS Rev. Proc. 2025-32; the 2025 brackets are from IRS Rev. Proc. 2024-40.",
        assumptions: [
          "The income entered is taxable income (already after the standard or itemized deduction), not gross wages.",
          "The filer uses the single, married filing jointly, or head of household status for the whole year.",
          "All income is ordinary (wages, interest, non-qualified dividends); long-term capital gains and qualified dividends have separate, lower brackets.",
          "Figures use the 2026 and 2025 IRS federal brackets for the seven rates 10%, 12%, 22%, 24%, 32%, 35%, 37%.",
        ],
        excludes: [
          "State and local income tax, which can add 0% to over 13% depending on where you live.",
          "FICA (Social Security 6.2% up to the wage base, Medicare 1.45%, plus 0.9% Additional Medicare above thresholds).",
          "Tax credits (Child Tax Credit, Earned Income Credit, education credits, foreign tax credit) and the additional standard deduction for those 65 and older or blind.",
          "Self-employment tax, estimated payments, and alternative minimum tax.",
        ],
      },
      limits: [
        "Federal income tax only — add a state rate separately for a closer estimate.",
        "Outdated the moment a new Rev. Proc. is published; always confirm the current brackets at irs.gov before filing.",
        "Taxable income ≠ gross income — subtract your standard or itemized deduction first.",
        "A large year-end bonus or irregular income can push you into a higher bracket only on the dollars above the threshold, not on your whole income.",
      ],
      sources: [
        {
          title: "IRS — Rev. Proc. 2025-32 (2026 inflation adjustments)",
          url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf",
        },
        {
          title: "IRS — Rev. Proc. 2024-40 (2025 inflation adjustments)",
          url: "https://www.irs.gov/pub/irs-drop/rp-24-40.pdf",
        },
        {
          title: "IRS — Federal income tax rates and brackets",
          url: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "compound-interest",
    name: "Compound Interest Calculator",
    category: "financial",
    short: "Compound Interest",
    description:
      "See how compound interest grows your savings over time with regular deposits.",
    icon: Coins,
    keywords: ["compound", "interest", "growth"],
    seo: {
      definition:
        "A compound interest calculator is a free online tool that shows how your savings or investment grows when interest is added to the principal and itself earns interest. Use it to see the long-term effect of compounding frequency, regular deposits, and a higher contribution rate.",
      formula:
        "Compound interest uses A = P × (1 + r/n)^(n × t), where P is principal, r is the annual rate, n is compounding periods per year, and t is years. With monthly deposits PMT, add PMT × [((1 + r/n)^(n × t) − 1) / (r/n)]. Total interest earned = A − P − (PMT × n × t).",
      howToUse: [
        "Enter the initial deposit (principal).",
        "Enter the annual interest rate.",
        "Choose the compounding frequency (daily, monthly, quarterly, or annually).",
        "Enter any regular monthly contributions you plan to add.",
        "Enter the time horizon in years, then review the final balance, total contributions, and interest earned.",
      ],
      example:
        "$5,000 invested at 7% compounded monthly, with $250 added each month for 20 years, grows to about $150,428. That breaks down to $65,000 in total contributions ($5,000 initial + $60,000 monthly) and $85,428 in compound interest.",
      faqs: [
        {
          q: "How is compound interest calculated?",
          a: "Use A = P × (1 + r/n)^(n × t), where P is principal, r is the annual rate, n is compounding periods per year, and t is years. For monthly compounding, set n = 12. The total interest earned is A minus the principal.",
        },
        {
          q: "How much will $10,000 be worth in 20 years at 5% compound interest?",
          a: "$10,000 invested at 5% compounded monthly for 20 years grows to $27,126.40 — earning $17,126.40 in interest. Compounded annually, it grows to $26,532.98, showing how compounding frequency matters.",
        },
        {
          q: "What is the difference between simple and compound interest?",
          a: "Simple interest is earned only on the original principal. Compound interest is earned on the principal plus any previously earned interest. Over long periods, compounding produces dramatically more growth than simple interest.",
        },
        {
          q: "What is the Rule of 72?",
          a: "The Rule of 72 estimates how long it takes money to double: divide 72 by the annual interest rate. At 8% annual return, money doubles in about 9 years (72 ÷ 8). At 6%, it takes 12 years.",
        },
      ],
      relatedSearches: [
        "compound interest calculator with monthly contributions",
        "compound interest calculator daily",
        "savings compound interest calculator",
        "compound interest calculator with withdrawals",
        "Rule of 72 calculator",
        "compound growth calculator",
        "investment compound interest calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Final balance is the principal plus all contributions plus every dollar of reinvested interest. $5,000 invested at 7% compounded monthly, with $250 added each month for 20 years, grows to about $150,425. That breaks down to $65,000 in contributions ($5,000 initial + $60,000 monthly) and $85,425 in compound interest — more than you contributed.",
        "Compounding frequency matters more than people expect. $10,000 at 5% for 20 years grows to $27,126.40 compounded monthly, but only $26,532.98 compounded annually — a $593.42 difference from the same nominal rate. Daily compounding adds about another $55 ($54.55) on top of monthly.",
        "Time is the biggest lever. With $10,000 initially and $250/month (end-of-month) at 7% compounded monthly, 20 years grows to $170,619 and 30 years grows to $386,158, of which $286,158 is interest — you contributed $100,000 but earned nearly three times that in interest. Starting ten years earlier is usually worth more than contributing twice as much later.",
      ],
      method: {
        formula:
          "A = P × (1 + r/n)^(n × t) + PMT × [((1 + r/n)^(n × t) − 1) / (r/n)], where P is the principal, r is the annual interest rate (as a decimal), n is the compounding periods per year, t is the number of years, and PMT is the regular contribution per compounding period (made at the end of each period). Total interest earned = A − P − (PMT × n × t).",
        assumptions: [
          "The interest rate is the nominal annual rate, held constant for the whole period.",
          "Contributions are made at the end of each compounding period (an ordinary annuity).",
          "No taxes or fees are deducted from the interest as it is earned.",
          "Compounding happens at the stated frequency (daily, monthly, quarterly, or annually).",
        ],
        excludes: [
          "Inflation, which erodes the real purchasing power of the balance (use a real rate = nominal − inflation for a true-value figure).",
          "Taxes on interest income (ordinary income tax at your marginal rate in the U.S.).",
          "Account fees, fund expense ratios, and advisory fees that reduce the effective rate.",
          "Variable returns (real investments do not grow at a constant rate).",
        ],
      },
      limits: [
        "A constant rate is a planning assumption, not a forecast — investment returns vary year to year and can be negative.",
        "Inflation of 2–3% a year roughly halves the real value of a fixed dollar amount over 25 years.",
        "Taxes on interest (especially in a non-retirement account) can take 22–37% off the stated growth.",
        "Contributions made at the beginning of each period (annuity-due) grow slightly more than this end-of-period model.",
      ],
      sources: [
        {
          title: "SEC — Compound interest calculator",
          url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
        },
        {
          title: "Investor.gov — Compound Interest",
          url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "uk-trading-allowance-tax",
    name: "UK Trading Allowance Tax Calculator",
    category: "financial",
    short: "UK Trading Tax",
    description:
      "Estimate UK side-hustle and sole-trader tax for 2026/27 and 2027/28. Compare the trading allowance with actual expenses and model incremental Income Tax and Class 4 NI.",
    icon: Landmark,
    seoTitle: "UK Trading Allowance Tax Calculator: 2026/27 and 2027/28",
    keywords: ["uk trading allowance", "side hustle tax", "sole trader tax", "uk tax"],
    seo: {
      definition:
        "A UK Trading Allowance Tax Calculator estimates the additional Income Tax and National Insurance on qualifying side-hustle, freelance or sole-trader income alongside employment income. Compare the £1,000 trading allowance (2026/27) or £3,000 (announced for 2027/28) with actual allowable expenses, and see the incremental tax for your UK region.",
      formula:
        "Trading profit (allowance route) = max(0, gross receipts − trading allowance). Trading profit (expense route) = max(0, gross receipts − allowable expenses). Incremental Income Tax = incomeTax(employment + tradingProfit) − incomeTax(employment). Class 4 NI (2026/27) = 6% on profits £12,570–£50,270 + 2% above. Personal Allowance (£12,570) tapers by £1 per £2 above £100,000.",
      howToUse: [
        "Select the tax year (2026/27 or 2027/28) and UK region.",
        "Enter your employment (PAYE) income.",
        "Enter your gross trading receipts (side-hustle or freelance income).",
        "Enter eligible actual expenses if you want to compare routes.",
        "Choose the deduction route (auto picks the lower profit).",
      ],
      example:
        "England, 2026/27: £30,000 PAYE salary plus £5,000 qualifying trading receipts using the £1,000 trading allowance gives £4,000 taxable trading profit. Incremental Income Tax is £800 (20% basic rate) and Class 4 NI is £0 (profit below £12,570), leaving £4,200 cash remaining before actual operating costs (£3,200 taxable profit less tax and NI).",
      faqs: [
        {
          q: "What is the UK trading allowance?",
          a: "The trading allowance is £1,000 for 2026/27 (announced to rise to £3,000 for 2027/28 under the Finance Bill 2026-27). It lets you deduct up to £1,000 from qualifying trading or miscellaneous income without keeping expense records. You cannot deduct both the allowance and actual expenses against the same income.",
        },
        {
          q: "How is tax on trading income calculated alongside a PAYE job?",
          a: "Your trading profit is added to your employment income. The incremental tax is the difference between your total tax with and without the trading income. This uses the same Income Tax bands as your employment income, so the marginal rate depends on which band your total income falls into.",
        },
        {
          q: "How does Scotland differ for income tax?",
          a: "Scotland has six non-savings/non-dividend income-tax bands above the £12,570 Personal Allowance for 2026/27: Starter 19% (£12,571–£16,537), Basic 20% (£16,538–£29,526), Intermediate 21% (£29,527–£43,662), Higher 42% (£43,663–£75,000), Advanced 45% (£75,001–£125,140), and Top 48% (above £125,140). England, Wales and Northern Ireland use three bands above the Personal Allowance: Basic 20%, Higher 40%, and Additional 45%.",
        },
        {
          q: "What is Class 4 National Insurance?",
          a: "Class 4 NI applies to self-employed profits: 6% on profits between £12,570 and £50,270, and 2% on profits above £50,270 (2026/27 rates). It is separate from Income Tax and is calculated on trading profits only.",
        },
      ],
      relatedSearches: [
        "uk trading allowance calculator",
        "side hustle tax calculator uk",
        "sole trader tax calculator",
        "self employed tax calculator uk",
        "class 4 national insurance calculator",
        "uk income tax calculator",
      ],

      // ── HMRC sources + lastReviewed ──
      resultGuide: [
        "Your incremental tax figure shows only the extra Income Tax and Class 4 National Insurance caused by your side income — not the tax already collected on your PAYE salary. With £30,000 employment income and £5,000 gross trading receipts in England (2026/27), claiming the £1,000 trading allowance leaves £4,000 of taxable trading profit. At the 20% basic rate that adds £800 of Income Tax and £0 of Class 4 NI (profits are below the £12,570 lower profits limit): cash left before actual operating costs is £4,200 (£5,000 − £800), while taxable profit less tax and NI is £3,200 (£4,000 − £800).",
        "When your PAYE income already pushes you past £50,270 in England, Wales, or Northern Ireland, every extra pound of side profit is taxed at 40% instead of 20%. On the same £4,000 taxable profit, incremental Income Tax doubles to £1,600 — leaving £3,400 cash before costs or £2,400 taxable profit less tax and NI — even before considering Class 4 NI on profits above £12,570.",
        "Switching to the actual-expenses route only beats the trading allowance when allowable costs exceed £1,000 (2026/27). For example, £1,800 of genuine equipment and travel expenses on £5,000 of receipts cuts taxable profit to £3,200, saving £160 of Income Tax at 20% or £320 at 40% compared with the flat allowance.",
      ],
      method: {
        formula:
          "Trading profit (allowance route) = max(0, gross receipts − trading allowance). Trading profit (expense route) = max(0, gross receipts − allowable expenses). Incremental Income Tax = incomeTax(employment + tradingProfit) − incomeTax(employment). Class 4 NI (2026/27) = 6% on profits £12,570–£50,270 + 2% above. Personal Allowance (£12,570) tapers by £1 per £2 above £100,000.",
        assumptions: [
          "Employment income and trading profits are assessed in the same UK tax year using HMRC 2026/27 rates and Personal Allowance (£12,570).",
          "Both the allowance and actual expenses are deducted in a single code path and never stacked on the same income source.",
          "Scotland mode uses the six non-savings, non-dividend Scottish bands (Starter 19%, Basic 20%, Intermediate 21%, Higher 42%, Advanced 45%, Top 48%).",
        ],
        excludes: [
          "Class 2 voluntary National Insurance contributions and student loan repayments (Plan 1, 2, 4, 5, or Postgraduate).",
          "Payments on account, Self Assessment penalties, VAT registration (£90,000 threshold), and Gift Aid or pension tax relief.",
          "Property allowance claims, partnership income, and losses carried forward from prior tax years.",
        ],
      },
      limits: [
        "The £3,000 trading allowance option for 2027/28 reflects announced policy under Finance Bill 2026-27 and depends on final enacted legislation — verify HMRC guidance before filing.",
        "You cannot claim the trading allowance if you have allowable trading losses you want to offset against other income, or if the income comes from a company or partnership you control.",
        "Crossing £100,000 in combined income triggers the Personal Allowance taper (£1 lost per £2 earned), creating a steep effective marginal rate up to £125,140 that is not always obvious from headline tax bands.",
        "This tool is an educational estimate only and does not replace advice from a qualified UK chartered accountant or HMRC Self Assessment filing.",
      ],
      sources: [
        {
          title: "HMRC — Tax-free allowances on property and trading income",
          url: "https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income",
        },
        {
          title: "HMRC — Increasing the trading allowance (2027/28)",
          url: "https://www.gov.uk/government/publications/income-tax-increasing-the-trading-allowance/increasing-the-trading-allowance",
        },
        {
          title: "HMRC — Income Tax rates and allowances",
          url: "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/income-tax-rates-and-allowances-current-and-past",
        },
        {
          title: "HMRC — National Insurance contributions rates",
          url: "https://www.gov.uk/government/publications/rates-and-allowances-national-insurance-contributions/rates-and-allowances-national-insurance-contributions",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "salary",
    name: "Salary Calculator",
    category: "financial",
    short: "Salary",
    description:
      "Convert between hourly, daily, weekly, monthly and annual salary.",
    icon: BadgeDollarSign,
    keywords: ["salary", "wage", "annual", "hourly"],
    seo: {
      definition:
        "Enter an hourly wage and weekly hours to estimate gross pay by day, week, two-week pay period, month and year.",
      formula:
        'Annual pay = hourly wage × hours per week × paid weeks. The default is 50 paid weeks. Clear "Subtract 2 unpaid weeks" to use 52. Monthly pay = annual pay ÷ 12.',
      howToUse: [
        "Enter your hourly wage.",
        "Enter the number of hours you work per week.",
        'Leave "Subtract 2 unpaid weeks" checked for 50 paid weeks.',
        "Clear the checkbox to use 52 paid weeks.",
        "Review equivalent pay across all time periods.",
      ],
      example:
        "At $25 per hour for 40 hours a week, gross pay is $50,000 for 50 paid weeks or $52,000 for 52 paid weeks. Separate overtime example outside the calculator: 5 additional hours a week at 1.5 times the hourly rate for 52 weeks bring annual pay to $61,750.",
      faqs: [
        {
          q: "How do I calculate my annual salary from an hourly rate?",
          a: "Multiply your hourly rate by the hours you work per week, then by the number of weeks per year. At 40 hours/week for 52 weeks, $25/hour = $25 × 40 × 52 = $52,000 per year.",
        },
        {
          q: "How much is $20 an hour annually?",
          a: "At 40 hours per week for 52 weeks, $20/hour equals $41,600 per year — about $3,466.67 per month. If you take 2 weeks unpaid vacation, annual pay drops to $40,000.",
        },
        {
          q: "How is overtime pay calculated?",
          a: "Under U.S. federal law, non-exempt employees earn 1.5× their regular hourly rate for any hours worked above 40 in a workweek. So a $20/hour worker earns $30/hour for each overtime hour.",
        },
        {
          q: "What is the difference between gross and net salary?",
          a: "Gross salary is your pay before taxes and deductions. Net (take-home) salary is what hits your bank account after federal and state taxes, Social Security, Medicare, health insurance, and retirement contributions are withheld. Net is typically 70–80% of gross.",
        },
      ],
      relatedSearches: [
        "hourly to salary calculator",
        "annual salary calculator",
        "salary to hourly calculator",
        "paycheck calculator",
        "take home pay calculator",
        "overtime calculator",
        "monthly income calculator",
      ],
      resultGuide: [
        "At $25 per hour for 40 hours, gross pay is $200 per workday, $1,000 per paid week and $2,000 per two paid weeks. Monthly pay averages $4,167 over a 50-week year or $4,333 over a 52-week year, rounded to whole dollars.",
        "The checkbox removes two paid weeks. At $25 per hour and 40 hours per week, that reduces annual pay by $2,000. There is no separate holiday deduction.",
        "Separate overtime illustration only. Five extra hours at $37.50 add $187.50 per week, or $9,750 over 52 weeks. The calculator applies one hourly rate to every hour.",
      ],
      method: {
        formula:
          "Weekly pay = hourly wage × weekly hours. Daily pay = weekly pay ÷ 5. Biweekly pay = weekly pay × 2. Annual pay = weekly pay × 50 by default, or × 52 with the checkbox cleared. Monthly pay = annual pay ÷ 12.",
        assumptions: [
          "Inputs represent gross pay before federal, state, or local income taxes and payroll withholdings.",
          "Standard full-time schedules assume 5 workdays per week and 12 equal calendar months for monthly display.",
          "The calculator uses a single hourly rate. The separate overtime example assumes eligible hours paid at 1.5 times that rate.",
        ],
        excludes: [
          "Federal and state income tax, Social Security (6.2%), Medicare (1.45%), and local payroll taxes.",
          "Employer benefits such as 401(k) matching, health insurance premiums, bonuses, or stock compensation.",
          "State-specific daily overtime rules (such as California's 8-hour daily threshold or double-time tiers).",
        ],
      },
      limits: [
        "Hourly-to-salary comparisons overstate contract work value if you ignore unpaid holidays, sick days, self-employment tax, and private health insurance.",
        "Exempt salaried employees generally do not earn 1.5× overtime under FLSA rules, so overtime multipliers should only be applied to eligible non-exempt roles.",
        "Monthly gross figures divide annual pay by 12, which differs from a typical biweekly paycheck cycle where 10 months have two paychecks and 2 months have three.",
      ],
      sources: [
        {
          title: "U.S. Department of Labor — Overtime Pay (FLSA)",
          url: "https://www.dol.gov/agencies/whd/overtime",
        },
        {
          title: "Bureau of Labor Statistics — Occupational Employment & Wage Statistics",
          url: "https://www.bls.gov/oes/",
        },
      ],
      lastReviewed: "2026-12-23",
    },
  },
  {
    id: "interest-rate",
    name: "Interest Rate Calculator",
    category: "financial",
    short: "Interest Rate",
    description:
      "Calculate a weighted average interest rate across loans, including 0% balances, or solve for the rate on one loan using its payment and term.",
    icon: Percent,
    seoTitle: "Weighted Average Interest Rate Calculator",
    keywords: ["rate", "apr", "apy", "interest rate"],
    seo: {
      definition:
        "An interest rate calculator is a free online tool that determines the nominal annual percentage rate (APR) and the annual percentage yield (APY) of a loan from the loan amount, monthly payment, and term. Use it to compare financing offers, evaluate the true cost of credit, and check that a quoted rate matches the actual payments.",
      formula:
        "Balance-weighted average nominal interest rate = Σ(balanceᵢ × rateᵢ) ÷ Σ(balanceᵢ), using current outstanding principal balances and a consistent rate basis across all included loans (including 0% promotional balances when part of the debt portfolio). For solving an implied nominal APR from a single loan amount, payment, and term, use the APR solver tab.",
      howToUse: [
        "Enter the loan amount (principal).",
        "Enter the monthly payment you're making.",
        "Enter the loan term in months.",
        "Review the nominal APR (monthly rate × 12) and the APY (the true annual cost including compounding).",
      ],
      example:
        "Three balances: $8,000 at 6.9% ($552/yr), $12,000 at 12.4% ($1,488/yr), and $5,000 at 0% ($0/yr). Total annualized interest is $2,040 across $25,000 of balances, so the weighted average rate is 8.16% — significantly higher than the misleading simple average of 6.43%.",
      faqs: [
        {
          q: "How do you calculate the interest rate on a loan?",
          a: "If you know the loan amount, monthly payment, and term, solve for r in the amortization formula M = P × [r(1+r)^n] / [(1+r)^n − 1]. There's no algebraic solution — financial calculators use iterative methods like Newton's method or bisection.",
        },
        {
          q: "What is the difference between APR and APY?",
          a: "APR (annual percentage rate) is the simple annual rate charged on a loan, ignoring compounding within the year. APY (annual percentage yield) is the effective annual rate that includes compounding. For a 12% nominal rate compounded monthly, APY = (1 + 0.12/12)^12 − 1 = 12.68%.",
        },
        {
          q: "What is a good APR for a personal loan?",
          a: "Borrowers with good credit typically see personal loan APRs of 7–12%. Borrowers with excellent credit (760+) can sometimes qualify for rates below 7%, while fair-credit borrowers (640–699) often receive 18% or higher.",
        },
        {
          q: "Is a lower APR always better?",
          a: "Usually yes, but check the term. A 36-month loan at 9% APR often costs less total interest than a 72-month loan at 6% APR, because the longer term means more months of interest charges. Always compare total cost, not just the rate.",
        },
      ],
      relatedSearches: [
        "APR calculator",
        "effective interest rate calculator",
        "annual interest rate calculator",
        "APY calculator",
        "loan rate calculator",
        "interest rate converter",
        "nominal vs effective interest rate calculator",
      ],
      lastReviewed: "2026-12-29",
    },
  },
  {
    id: "sales-tax",
    name: "Sales Tax Calculator",
    category: "financial",
    short: "Sales Tax",
    description: "Add or reverse sales tax, apply two discounts and a coupon, and compare tax on the original price with tax on the discounted subtotal.",
    icon: Receipt,
    seoTitle: "Sales Tax Calculator With Discounts and Coupons",
    keywords: ["sales tax", "vat", "purchase"],
    seo: {
      definition: "Estimate a purchase total or recover the price before tax from a receipt with one combined rate. Discount mode compares two possible tax bases.",
      formula: "To add sales tax, multiply the price by (1 + rate ÷ 100). To extract tax from a total, divide by the same factor. In discount mode the subtotal is the larger of zero and price × (1 − discount 1 ÷ 100) × (1 − discount 2 ÷ 100) minus the fixed coupon. Add tax on the selected base to that subtotal.",
      howToUse: [
        "Use Sales Tax Calculator to add tax to a price or extract it from a tax-inclusive total.",
        "For a coupon, choose Sales Tax + Discount Calculator and enter the original price.",
        "Enter percentage discounts in order, then the fixed amount. Blank discount fields count as zero.",
        "Enter the combined tax percentage, using 8.25 for 8.25%. Confirm the applicable rate and coupon rules with the relevant tax authority.",
        "Choose Original price or Discounted subtotal as the tax base. Compare the breakdown with your receipt."
      ],
      example: "Choose Sales Tax + Discount Calculator. Enter $249, 15%, 10%, a $0 fixed discount and 8.25% tax. With Discounted subtotal selected, the price goes from $249 to $211.65 to $190.485. The subtotal displays as $190.49 and tax as $15.72. The total is $206.20 because the calculation keeps fractional cents until the end. Rounding the subtotal first would give $206.21.",
      faqs: [
        {
          q: "Is sales tax calculated before or after a discount?",
          a: "It depends on the jurisdiction and the type of discount or coupon. Many retailer discounts reduce the taxable selling price, while reimbursed manufacturer coupons can be treated differently. Check official state guidance."
        },
        {
          q: "Do two 10% discounts equal 20% off?",
          a: "No. Applied one after the other, $100 becomes $90 and then $81. The combined reduction is 19%, because the second discount applies to the already reduced price."
        },
        {
          q: "Can a fixed-dollar coupon make the item price negative?",
          a: "The discounted price cannot fall below zero. If you select tax before discounts, the calculator still computes tax on the original price. Check the retailer’s coupon limits."
        },
        {
          q: "Is shipping taxable?",
          a: "Taxability depends on the state or local jurisdiction, the type of delivery charge and the transaction. Do not assume shipping is always taxable or always exempt."
        },
        {
          q: "Can this calculate tax for every U.S. location?",
          a: "No. The calculator uses the rate you enter. Check your state or local revenue authority for the applicable rate and exemptions."
        },
        {
          q: "Why is my receipt a few cents different?",
          a: "The retailer may round tax per item, per tax category or at the receipt total. Discounts may also apply in a different sequence, and the taxable base can depend on coupon funding or item category."
        }
      ],
      relatedSearches: [
        "sales tax calculator by state",
        "reverse sales tax calculator",
        "VAT calculator",
        "tax inclusive vs tax exclusive calculator",
        "California sales tax calculator",
        "Texas sales tax calculator",
        "combined state and local sales tax calculator"
      ],
      lastReviewed: "2026-12-30",
    },
  },

  // ---------------- Fitness & Health ----------------
  {
    id: "bmi",
    name: "BMI Calculator",
    category: "health",
    short: "BMI",
    description:
      "Calculate your Body Mass Index and see which weight category you fall into.",
    icon: Scale,
    keywords: ["bmi", "body mass", "weight"],
    seo: {
      definition:
        "A BMI calculator is a free online tool that calculates your Body Mass Index (BMI) from your height and weight. BMI is a widely used screening metric that classifies adults as underweight, normal weight, overweight, or obese.",
      formula:
        "BMI = weight (kg) ÷ height (m)². In imperial units: BMI = 703 × weight (lb) ÷ height (in)². Standard adult categories: underweight < 18.5, normal weight 18.5–24.9, overweight 25–29.9, obese 30+.",
      howToUse: [
        "Choose your preferred units — metric (kg, cm) or imperial (lb, in).",
        "Enter your height in the height field.",
        "Enter your current body weight.",
        "Results update as you type to show your BMI value and the category it falls into.",
        "Use the BMI chart to compare your result to the healthy range for your height.",
      ],
      example:
        "For an adult who is 70 kg and 175 cm tall: BMI = 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625 = 22.9, which falls in the Normal weight range (18.5–24.9).",
      faqs: [
        {
          q: "What is a healthy BMI?",
          a: "A healthy BMI for most adults is between 18.5 and 24.9. Below 18.5 is considered underweight, 25–29.9 is overweight, and 30 or higher falls in the obese range.",
        },
        {
          q: "How accurate is the BMI calculator?",
          a: "BMI is a quick screening tool that works for most adults, but it does not directly measure body fat. Very muscular athletes may register as overweight despite low fat, and older adults can have a normal BMI but high body fat. BMI is a screening metric, not a diagnostic of body fatness or health — consult a doctor for personal advice.",
        },
        {
          q: "Does BMI work for children and teens?",
          a: "For children and teens aged 2–19, BMI is plotted on age- and sex-specific CDC growth charts and reported as a percentile rather than a fixed category.",
        },
        {
          q: "What BMI should a 5'9\" man aim for?",
          a: "For an adult who is 5'9\" (175 cm), a weight between roughly 125–168 lb (56.7–76.3 kg) places BMI in the 18.5–24.9 normal range.",
        },
      ],
      relatedSearches: [
        "BMI chart",
        "healthy BMI range",
        "BMI calculator for men",
        "BMI calculator for women",
        "BMI calculator kg",
        "ideal weight by height",
        "body fat percentage",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Your BMI value is a single screening number, not a body-fat measurement. A 70 kg adult at 175 cm has BMI = 70 ÷ 1.75² = 22.9, which sits in the normal range. The healthy-weight band for 175 cm is roughly 56.7–76.3 kg (125–168 lb); below 56.7 kg is underweight and above 76.3 kg is overweight on the standard adult scale.",
        "The category is what you act on, not the decimal. A BMI of 22.9 and 23.4 mean essentially the same thing — both normal. A change of less than one full point is rarely meaningful, and day-to-day weight can move BMI by half a point from hydration alone.",
        "What moves BMI most is weight, not height — BMI squares height, so small height differences barely shift the score once you are an adult. Losing 5 kg from 80 kg to 75 kg at 175 cm moves BMI from 26.1 (overweight) to 24.5 (normal), the single biggest lever most people have.",
      ],
      method: {
        formula:
          "BMI = weight (kg) ÷ height (m)². In imperial units this is mathematically identical to BMI = 703 × weight (lb) ÷ height (in)². Adult categories used by the CDC and WHO: underweight < 18.5, normal weight 18.5–24.9, overweight 25.0–29.9, obese 30.0 and above. The healthy-weight range for a given height is 18.5 × h² to 24.9 × h².",
        assumptions: [
          "The person is an adult aged 20 or over — children and teens use age- and sex-specific CDC percentile charts, not these fixed cutoffs.",
          "Weight and height are measured, not self-estimated (self-reported height inflates BMI accuracy issues).",
          "The calculation uses metric kg and m, or US lb and in converted through the 703 constant.",
        ],
        excludes: [
          "Body composition — BMI cannot tell muscle from fat, so a muscular athlete can read overweight while carrying little fat.",
          "Fat distribution, which matters for metabolic risk (abdominal fat carries more risk than hip and thigh fat).",
          "Age, sex, ethnicity and bone frame, all of which shift the real health risk at the same BMI.",
          "Pregnancy and lactation, for which BMI does not apply.",
        ],
      },
      limits: [
        "BMI is a screening tool, not a diagnosis — the CDC explicitly says it is not a body-fatness or health measure.",
        "Very muscular people (athletes, bodybuilders) often read overweight or obese on BMI while having low body fat.",
        "Older adults can have a normal BMI but high body fat and low muscle mass (sarcopenia), which BMI cannot detect.",
        "Children and teens must use CDC BMI-for-age percentile charts, not the adult cutoffs shown here.",
      ],
      sources: [
        {
          title: "CDC — Adult BMI Categories",
          url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
        },
        {
          title: "CDC — Child and Teen BMI Categories",
          url: "https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html",
        },
        {
          title: "WHO — BMI classification",
          url: "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/2383",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "calorie",
    name: "Calorie Calculator",
    category: "health",
    short: "Calorie",
    description:
      "Estimate maintenance calories (TDEE), build a cautious lean-bulk surplus and plan macronutrient targets adjusted from multi-week body-weight trends.",
    icon: Flame,
    seoTitle: "Lean Bulk Calorie Calculator: Maintenance, Surplus and Macros",
    keywords: ["calorie", "tdee", "diet", "energy"],
    seo: {
      definition:
        "A calorie calculator estimates how many calories you need each day based on your age, sex, height, weight, and activity level. It uses the Mifflin-St Jeor equation to compute your Total Daily Energy Expenditure (TDEE) for weight maintenance, loss, or gain.",
      formula:
        "Lean bulk target calories = estimated maintenance TDEE + chosen modest calorie surplus. TDEE = BMR × activity factor (using Mifflin-St Jeor: Men = 10×kg + 6.25×cm − 5×age + 5; Women = 10×kg + 6.25×cm − 5×age − 161). Macronutrient energy equivalence: protein = 4 kcal/g, carbohydrate = 4 kcal/g, fat = 9 kcal/g. Treat the starting estimate as a baseline to adjust from multi-week weight trends.",
      howToUse: [
        "Select your sex and enter your age, height, and current weight.",
        "Choose your daily activity level, from sedentary to extra active.",
        "Pick a goal — maintain, lose, or gain weight.",
        "Results update as you type to show your daily calorie target and macronutrient breakdown.",
        "Track your intake against the target using a food diary or app.",
      ],
      example:
        "An adult with an estimated maintenance intake of 2,450 kcal/day choosing a modest 200 kcal/day surplus starts at 2,650 kcal/day. For a 70 kg exercising adult, the ISSN protein reference range of 1.4–2.0 g/kg/day corresponds to 98–140 g of protein per day.",
      faqs: [
        {
          q: "How many calories should I eat a day?",
          a: "Adult women typically need 1,600–2,400 kcal/day and adult men 2,000–3,000 kcal/day, depending on age, size, and activity level. Use the calculator to get a number tailored to your stats and goal.",
        },
        {
          q: "What is TDEE?",
          a: "TDEE (Total Daily Energy Expenditure) is the total calories you burn in a day, including BMR plus activity, digestion, and exercise. Eating below TDEE creates a deficit for weight loss; eating above it creates a surplus for weight gain.",
        },
        {
          q: "How accurate is a calorie calculator?",
          a: "The Mifflin-St Jeor equation used here is within about 10% of measured values for most adults. Calorie calculators are estimates, not exact prescriptions — adjust by 100–200 kcal based on real-world results and talk to a registered dietitian for personalized guidance.",
        },
        {
          q: "How big a deficit do I need to lose 1 lb per week?",
          a: "A deficit of about 500 kcal/day (3,500 kcal/week) is the classic estimate for losing ~1 lb of body fat per week, though real losses vary with water, muscle, and metabolic adaptation.",
        },
      ],
      relatedSearches: [
        "calorie calculator for weight loss",
        "TDEE calculator",
        "Mifflin St Jeor calculator",
        "how many calories to lose weight",
        "macro calculator",
        "maintenance calories",
        "BMR vs TDEE",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Your daily calorie target is built from your BMR (what you would burn in a coma) multiplied by an activity factor. A 30-year-old male at 80 kg and 178 cm has a Mifflin-St Jeor BMR of 1,767.5 kcal; with moderate activity (factor 1.55) his TDEE is 2,740 kcal/day. To lose about 1 lb per week, eat around 2,240 kcal/day — a 500 kcal deficit from maintenance.",
        "The activity factor matters more than the formula. The same 30-year-old male has a TDEE of 2,121 kcal if sedentary (factor 1.2) and 3,387 kcal if very active (factor 1.725) — a 1,266 kcal swing from activity alone. Two people with identical stats can have very different maintenance calories based on how much they move.",
        "Macros are derived from the calorie target, not calculated separately. A common 30/40/30 split (protein/carbs/fat) on a 2,240 kcal cutting target gives 168 g protein, 224 g carbs and 75 g fat. Protein is kept high to preserve muscle in a deficit; carbs fuel training; fat supports hormones. The calculator shows the full macro breakdown for your target.",
      ],
      method: {
        formula:
          "Lean bulk target calories = estimated maintenance TDEE + chosen modest calorie surplus. TDEE = BMR × activity factor (using Mifflin-St Jeor: Men = 10×kg + 6.25×cm − 5×age + 5; Women = 10×kg + 6.25×cm − 5×age − 161). Macronutrient energy equivalence: protein = 4 kcal/g, carbohydrate = 4 kcal/g, fat = 9 kcal/g. Treat the starting estimate as a baseline to adjust from multi-week weight trends.",
        assumptions: [
          "The Mifflin-St Jeor equation (1990) is the most accurate predictive formula for most adults, within about 10% of measured values.",
          "Body composition is average — very muscular or very lean people will be less accurately estimated.",
          "The activity factor is self-reported and is the largest source of error.",
          "One pound of body fat ≈ 3,500 kcal is the classic approximation; actual losses vary with water retention and metabolic adaptation.",
        ],
        excludes: [
          "Medical conditions that affect metabolism (hypothyroidism, PCOS, insulin resistance).",
          "Medications that change appetite or metabolic rate (SSRIs, beta-blockers, steroids).",
          "The thermic effect of food (about 10% of TDEE) is already embedded in the activity factor.",
          "Hormonal differences across the menstrual cycle, which can shift daily energy needs by 100–300 kcal.",
        ],
      },
      limits: [
        "An estimate within ~10% — a measured BMR via indirect calorimetry is more accurate but rarely accessible.",
        "The 500 kcal/day rule for 1 lb/week breaks down as you get leaner; adaptive thermogenesis slows loss over time.",
        "Very low-calorie diets (under 1,200 for women, 1,500 for men) without medical supervision risk muscle loss, gallstones and nutrient deficiencies.",
        "Macro splits are a starting point — adjust based on hunger, training performance and real-world results.",
      ],
      sources: [
        {
          title: "NIH — Mifflin-St Jeor equation (1990) validation",
          url: "https://www.ncbi.nlm.nih.gov/pubmed/2305711",
        },
        {
          title: "CDC — Healthy weight loss",
          url: "https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html",
        },
        {
          title: "NIH — Body weight planner",
          url: "https://www.niddk.nih.gov/bwp",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "body-fat",
    name: "Body Fat Calculator",
    category: "health",
    short: "Body Fat",
    description:
      "Check an adult U.S. Navy circumference estimate, compare the two tape methods and see how units and measurement location affect the result.",
    icon: Activity,
    seoTitle: "Body Fat Calculator – Navy Tape Method",
    keywords: ["body fat", "navy", "composition"],
    seo: {
      definition: "The Navy tab estimates an adult body fat percentage from height and tape measurements. The Covert Bailey tab uses a different set of measurements in inches.",
      formula: "U.S. Navy circumference method (cm): Men %BF = 495 ÷ [1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)] − 450. Women %BF = 495 ÷ [1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)] − 450. Waist is measured at the navel for men, and hip at the widest point for women. All circumference differences inside log10 must be positive.",
      howToUse: [
        "Choose a method, select the equation by sex and enter adult age in whole years.",
        "For the Navy method, check the height and circumference units separately. Measure the neck below the larynx.",
        "Use the abdomen at the navel for the male equation. Use the natural waist and widest hip circumference for the female equation.",
        "For the alternative method, use the four listed measurements in inches and enter weight.",
        "Read the percentage as an estimate. Weight supplies the mass breakdown."
      ],
      example: "In the U.S. Navy tab, select Male and enter an adult age, height 178 cm, waist 84 cm and neck 38 cm. The difference is 46 cm. Substituting log10(46) and log10(178) without rounding gives about 15.6542%. The display rounds once to 15.7%. Weight affects the mass breakdown only. For example, changing the weight with height, waist and neck held constant leaves that percentage unchanged.",
      faqs: [
        {
          q: "Is this a Covert Bailey calculator?",
          a: "The U.S. Navy Method is selected first. Choose Covert Bailey Method for the separate inch-based equations. That tab shows the equation for the selected sex and age group below the output."
        },
        {
          q: "Where should I measure my waist?",
          a: "For the male Navy equation, measure the abdomen at the navel. For the female Navy equation, use the natural waist and measure hips at the widest point. Follow the labels for the alternative method."
        },
        {
          q: "Does the Navy method give an exact body-fat percentage?",
          a: "No. It estimates body fat from circumference measurements and height. Tape placement, body shape and model limitations create uncertainty."
        },
        {
          q: "Can I use this result for military eligibility?",
          a: "No. A consumer calculator is not an official military assessment. Current service procedures and standards may differ and must be checked with the relevant service."
        },
        {
          q: "Why is my estimate different from a smart scale or DEXA?",
          a: "The methods use different measurements and assumptions. Compare trends within the same method rather than expecting every device or assessment to produce the same percentage."
        },
        {
          q: "Should I try to lower the number every week?",
          a: "No. A small change may be measurement noise. Use a consistent protocol and consider health, strength, energy and professional guidance rather than treating one estimate as a weekly score."
        }
      ],
      relatedSearches: [
        "body fat calculator navy method",
        "body fat percentage chart",
        "body fat calculator men",
        "body fat calculator women",
        "how to measure body fat",
        "healthy body fat percentage",
        "army body fat calculator"
      ],
      lastReviewed: "2026-12-30",
    },
  },
  {
    id: "bmr",
    name: "BMR Calculator",
    category: "health",
    short: "BMR",
    description:
      "Compare four adult resting energy estimates. See how the Cunningham equations use lean mass and why different models give different results.",
    icon: HeartPulse,
    seoTitle: "BMR Calculator – Compare Resting Energy Formulas",
    keywords: ["bmr", "metabolism", "resting"],
    seo: {
      definition: "This adult calculator compares basal metabolic rate and resting energy expenditure estimates. Neither value determines an individual food intake.",
      formula: "Cunningham 1980 BMR = 500 + 22 × lean body mass in kg. Cunningham 1991 REE = 370 + 21.6 × fat-free mass in kg. Both results are in kcal/day. The calculator estimates mass for both equations as weight in kg × (1 − body fat percentage ÷ 100). The 1991 row also carries the Katch-McArdle label.",
      howToUse: [
        "Enter a whole age of at least 18, then choose the units for height and weight.",
        "Select an equation. Mifflin-St Jeor and revised Harris-Benedict use age, sex, height and weight.",
        "Enter body fat percentage for the two lean-mass estimates. Clear the example value if it is unknown.",
        "Compare the selected resting estimate with the separate activity examples."
      ],
      example: "Select Cunningham 1980 and enter 77.5 kg and 20% body fat for an adult. Estimated lean mass is 77.5 × 0.80 = 62 kg. The 1980 estimate is 500 + 22 × 62 = 1,864 kcal/day. The 1991 REE row gives 370 + 21.6 × 62 = 1,709.2, displayed as 1,709 kcal/day. The Moderate example uses 1,864 × 1.55 = 2,889.2, displayed as 2,889 kcal/day.",
      faqs: [
        {
          q: "What is the Cunningham BMR formula?",
          a: "The 1980 equation is BMR = 500 + 22 × lean body mass in kilograms. A separate 1991 Cunningham equation predicts resting energy expenditure as 370 + 21.6 × fat-free mass in kilograms."
        },
        {
          q: "Is the 1991 Cunningham formula a BMR equation?",
          a: "The 1991 paper proposes a resting energy expenditure equation. Keep that label distinct from the 1980 BMR equation."
        },
        {
          q: "Do I enter muscle mass or lean body mass?",
          a: "Use the variable defined by the chosen equation. Lean or fat-free mass includes more than skeletal muscle; it is not simply the amount of muscle shown by a fitness app."
        },
        {
          q: "Can I calculate lean mass from body-fat percentage?",
          a: "Yes, as an estimate: body weight multiplied by one minus the body-fat fraction. The result inherits the uncertainty of the body-fat estimate."
        },
        {
          q: "Does BMR equal maintenance calories?",
          a: "No. Maintenance calories are closer to total daily energy expenditure, which includes movement, exercise and other energy costs. A BMR estimate may be multiplied by an activity factor, but that adds uncertainty."
        },
        {
          q: "Which Cunningham equation should I select?",
          a: "Choose Cunningham 1980 to reproduce a basal metabolic rate estimate. For the 1991 resting energy equation, select the Katch-McArdle / Cunningham 1991 REE option. Both use the same weight and body fat inputs."
        }
      ],
      relatedSearches: [
        "BMR calculator Mifflin St Jeor",
        "basal metabolic rate calculator",
        "BMR vs TDEE",
        "how to increase BMR",
        "BMR calculator for women",
        "BMR calculator for men",
        "resting calorie burn"
      ],
      lastReviewed: "2026-12-30",
    },
  },
  {
    id: "ideal-weight",
    name: "Ideal Weight Calculator",
    category: "health",
    short: "Ideal Weight",
    description:
      "Compare Hamwi, Devine, Robinson and Miller estimates for adults. See how the formulas differ, their height limits and why the average is not a target.",
    icon: PersonStanding,
    seoTitle: "Ideal Weight Calculator – Four Adult Formulas",
    keywords: ["ideal weight", "healthy weight"],
    seo: {
      definition: "This calculator compares four adult weight estimates based on height and sex. The Devine, Robinson, Miller and Hamwi formulas use different assumptions. They cannot determine a healthy weight for an individual and are unsuitable for assessing children or teens.",
      formula: "Devine: Men = 50 kg + 2.3 kg per inch over 5 ft. Women = 45.5 kg + 2.3 kg per inch over 5 ft. Robinson: Men = 52 kg + 1.9 kg/in. Women = 49 kg + 1.7 kg/in. Miller: Men = 56.2 kg + 1.41 kg/in. Women = 53.1 kg + 1.36 kg/in. Hamwi: Men = 48 kg + 2.7 kg/in. Women = 45.5 kg + 2.2 kg/in.",
      howToUse: [
        "Choose the sex used by the equation. This comparison is for adults aged 20 and over.",
        "Enter at least 152.4 cm or 5 ft. In ft/in mode enter whole feet and the remaining inches, including zero.",
        "Choose kg or lb. The table gives four estimates and their arithmetic mean.",
        "Treat the results as reference values. A clinician can help interpret them in the context of your health."
      ],
      example: "For the male equation at 5 ft 9 in, the height above the baseline is 9 inches. Hamwi gives 72.3 kg, Devine 70.7 kg, Robinson 69.1 kg and Miller 68.89 kg (shown as 68.9 kg). The mean is 70.2475 kg, displayed as 70.2 kg.",
      faqs: [
        {
          q: "Why can the average differ from a spreadsheet?",
          a: "Keep all four values at full precision before averaging. Using 68.9 instead of 68.89 in the example gives a mean of 70.25 kg, which can change the last displayed digit."
        },
        {
          q: "Does the BMI reference use the four equations?",
          a: "No. The two endpoints come from height squared and two adult BMI values. BMI is a screening measure. It does not distinguish muscle from fat."
        },
        {
          q: "Does switching to pounds change the formula?",
          a: "No. The display converts the unrounded kilogram values to pounds and rounds each result separately."
        }
      ],
      relatedSearches: [
        "adult height formula comparison",
        "Devine and Robinson formulas",
        "Hamwi and Miller estimates"
      ],
      resultGuide: [
        "To check the Devine row, subtract 60 from the height in inches. At 69 inches, the calculation is 50 + 2.3 × 9 = 70.7 kg. At exactly 60 inches, the additional term is zero. All four formulas then return their starting values.",
        "Compare Miller with Hamwi in the same example. Miller starts at 56.2 kg and adds 1.41 kg per inch. Hamwi starts at 48 kg and adds 2.7 kg per inch. The different slopes explain how a formula with a lower starting value can give a higher result at 69 inches."
      ],
      method: {
        formula: "Each formula starts at 5 ft. All increments below apply per inch above 5 ft. Devine: Men = 50 kg + 2.3 kg per inch over 5 ft. Women = 45.5 kg + 2.3 kg per inch over 5 ft. Robinson: Men = 52 kg + 1.9 kg/in. Women = 49 kg + 1.7 kg/in. Miller: Men = 56.2 kg + 1.41 kg/in. Women = 53.1 kg + 1.36 kg/in. Hamwi: Men = 48 kg + 2.7 kg/in. Women = 45.5 kg + 2.2 kg/in.",
        assumptions: [
          "One inch equals 2.54 cm. Computation uses kilograms and rounds the final display to one decimal place.",
          "The average gives each unrounded estimate equal weight. The BMI comparison separately multiplies height in meters squared by 18.5 and 24.9."
        ],
        excludes: [
          "Age, frame size, body composition and medical history are absent from these equations."
        ]
      },
      limits: [
        "These adult equations are unsuitable for children and teens.",
        "Below 5 ft the tool withholds the estimates because these versions specify increments above that baseline.",
        "A height formula cannot diagnose health or set a weight goal, food intake or medication dose."
      ],
      sources: [
        {
          title: "Peterson et al. on the origins and limits of ideal body weight formulas",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4841935/"
        },
        {
          title: "CDC adult BMI categories and screening limits",
          url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html"
        }
      ],
      lastReviewed: "2026-12-30",
    },
  },
  {
    id: "pace",
    name: "Pace Calculator",
    category: "health",
    short: "Pace",
    description: "Plan a negative-split race schedule for 5K, 10K, half marathon or marathon, and compute running pace, finish time or distance in km and miles.",
    icon: Timer,
    seoTitle: "Negative Split Pace Calculator for 5K, 10K, Half Marathon and Marathon",
    keywords: ["pace", "running", "speed"],
    seo: {
      definition:
        "A pace calculator computes your running pace, total time, or distance covered based on the two values you enter. Whether you are training for a 5K, marathon, or simply tracking a jog, it converts between min/mi, min/km, mph, and km/h so you can hit your target splits.",
      formula:
        "Equal-half negative split plan: First-half time + Second-half time = Target finish time, with Second-half time < First-half time. Split pace = Segment time ÷ Segment distance. Because a time difference between halves (e.g., 1:00 faster) differs from a pace-per-unit or percentage difference, keep the split definition and distance unit (km or mi) explicit.",
      howToUse: [
        "Enter any two of distance, time, and pace.",
        "Choose your preferred units (miles or kilometers).",
        "Results update as you type to solve for the third value.",
        "Use the results to plan race splits or training runs.",
      ],
      example:
        "A 10K goal of 50:00 with a 1:00 time-based negative split assigns 25:30 to the first 5K (5:06/km) and 24:30 to the second 5K (4:54/km). Together the two halves sum to 50:00 exactly, with a 12-second-per-kilometre pace drop in the second half.",
      faqs: [
        {
          q: "What is a good running pace?",
          a: "For recreational runners, a pace between 9:00 and 12:00 per mile (5:35–7:27 per km) is typical. Competitive amateur men average 7:00–8:30 min/mi and women 8:00–9:30 min/mi; elite marathoners run under 5:30 per mile.",
        },
        {
          q: "How do I calculate my pace per mile?",
          a: "Divide total time by total distance. For example, 40 minutes over 4 miles = 40 ÷ 4 = 10:00 per mile. This calculator handles the math and unit conversion automatically.",
        },
        {
          q: "How do I convert min/km to min/mi?",
          a: "Multiply min/km by 1.609 to get min/mi. A 5:00/km pace is roughly 8:03/mi. Conversely, divide min/mi by 1.609 to get min/km.",
        },
        {
          q: "What pace do I need to finish a marathon in 4 hours?",
          a: "A 4-hour marathon needs an average pace of 9:09 per mile (5:41 per km) across the 26.2-mile (42.2 km) distance.",
        },
      ],
      relatedSearches: [
        "pace calculator running",
        "running pace calculator km",
        "marathon pace calculator",
        "5k pace calculator",
        "min per mile calculator",
        "race time predictor",
        "running speed calculator",
      ],
      resultGuide: [
        "Your pace output translates total finish time into a repeatable per-mile and per-kilometer rhythm alongside equivalent treadmill speed. Running a 10K (6.21 miles) in 50:00 equals 8:03 min/mi, 5:00 min/km, 7.45 mph, or 12.0 km/h.",
        "Small pace shifts compound quickly over long races: trimming just 15 seconds per mile takes 1 minute 33 seconds off a 10K, 3 minutes 16 seconds off a half marathon (13.11 mi), and 6 minutes 33 seconds off a full marathon (26.22 mi).",
        "In Negative Split Planner mode, entering 2% sets your first-half target pace 2% slower than your second-half target pace while preserving your overall finish-time goal — helping avoid early glycogen depletion on race day.",
      ],
      method: {
        formula:
          "Equal-half negative split plan: First-half time + Second-half time = Target finish time, with Second-half time < First-half time. Split pace = Segment time ÷ Segment distance. Because a time difference between halves (e.g., 1:00 faster) differs from a pace-per-unit or percentage difference, keep the split definition and distance unit (km or mi) explicit.",
        assumptions: [
          "Default pace, time, and distance modes assume even-split pacing with no stops, aid-station delays, or elevation changes.",
          "Race presets use standard road distances: 5K (5.0 km), 10K (10.0 km), half marathon (21.0975 km / 13.1094 mi), and marathon (42.195 km / 26.2188 mi).",
          "Split tables display cumulative elapsed times calculated directly from the exact per-kilometer pace.",
        ],
        excludes: [
          "Elevation gain/loss, wind resistance, heat, humidity, and altitude adjustments.",
          "Heart-rate zones, VO2 max estimation, or individualized marathon training plans.",
          "Aid-station walk breaks or GPS distance drift on winding courses.",
        ],
      },
      limits: [
        "Even-split math does not reflect hilly courses where maintaining constant effort yields slower uphill splits and faster downhill splits.",
        "GPS watches frequently measure 0.5–1.5% longer than certified race courses due to tangents and satellite drift, so watch pace must be slightly faster than official chip pace to hit the same finish time.",
        "Short-race paces (such as a 5K) cannot be extrapolated linearly to marathon distance because aerobic fatigue and fueling limits grow nonlinearly past 90 minutes.",
      ],
      sources: [
        {
          title: "World Athletics — Road Race Measurement & Distances",
          url: "https://worldathletics.org/about-iaaf/documents/book-of-rules",
        },
        {
          title: "NIST — International Mile & Unit Conversion Factors",
          url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "pregnancy",
    name: "Pregnancy Calculator",
    category: "health",
    short: "Pregnancy",
    description:
      "Estimate your pregnancy timeline and key milestones from your last period.",
    icon: Baby,
    keywords: ["pregnancy", "due date", "weeks"],
    seoTitle: "Pregnancy Due Date Calculator — EDD, Gestational Age & Milestones",
    seo: {
      definition:
        "A pregnancy calculator estimates how far along you are by counting weeks from the first day of your last menstrual period (LMP). It shows your current gestational age, trimester, and key milestones such as the end of the first trimester, viability, and full term.",
      formula:
        "Gestational age = (today's date − LMP date) in days ÷ 7, expressed as weeks + days. A full-term pregnancy lasts 40 weeks (280 days). Trimesters: 1st = weeks 1–13, 2nd = weeks 14–27, 3rd = weeks 28–40. Full term is 39–40 weeks; 37–38 weeks is early term.",
      howToUse: [
        "Enter the first day of your last menstrual period.",
        "Optionally enter your average cycle length for a more accurate estimate.",
        "Results update as you type to show your current gestational age in weeks and days.",
        "Review your trimester and upcoming milestone dates.",
      ],
      example:
        "If your LMP was January 1 and today is March 15 (73 days later), you are 73 ÷ 7 = 10 weeks and 3 days pregnant, placing you in week 11 of the first trimester.",
      faqs: [
        {
          q: "How is pregnancy calculated in weeks?",
          a: "Pregnancy is counted from the first day of your last menstrual period, not from conception. So at conception you are technically about 2 weeks pregnant, and a full-term pregnancy lasts about 40 weeks (280 days) from LMP.",
        },
        {
          q: "Which trimester is the hardest?",
          a: "Many find the first trimester (weeks 1–13) the toughest due to nausea, fatigue, and hormone changes. The second trimester (weeks 14–27) is often called the honeymoon phase, and the third (weeks 28–40) brings physical discomfort as the baby grows.",
        },
        {
          q: "How many weeks is full term?",
          a: "Full term is 39 weeks 0 days through 40 weeks 6 days. Births at 37–38 weeks are 'early term,' 41 weeks is 'late term,' and 42+ weeks is 'post term.'",
        },
        {
          q: "Is the pregnancy calculator accurate?",
          a: "Counting from LMP is accurate for women with regular 28-day cycles but can be off by a week or more if cycles are irregular. An early ultrasound (before 12 weeks) gives the most precise dating — discuss results with your OB-GYN.",
        },
      ],
      relatedSearches: [
        "pregnancy week calculator",
        "how many weeks pregnant am I",
        "pregnancy due date calculator",
        "pregnancy trimesters",
        "pregnancy calendar",
        "LMP calculator",
        "pregnancy calculator by weeks",
      ],

      // ── Rich content for indexing value ──
      resultGuide: [
        "Your estimated due date (EDD) is calculated as LMP + 280 days (40 weeks) using Naegele's rule. For an LMP of January 1, 2026, the EDD is October 8, 2026. If your cycle is longer than 28 days, the calculator adjusts: a 32-day cycle adds 4 days, giving an EDD of October 12, 2026.",
        "Gestational age is measured from the LMP, not from conception. At 20 weeks gestational age, the fetus has actually been developing for about 18 weeks (since conception occurs around day 14 of the cycle). This 2-week offset is standard in obstetrics.",
        "Only about 5% of babies arrive on their exact due date. The full-term window is 37–42 weeks. Most babies are born within two weeks of the EDD — your provider may adjust the date after a first-trimester ultrasound.",
      ],
      method: {
        formula:
          "EDD = LMP + 280 days + (cycle length − 28). For a standard 28-day cycle, the adjustment is zero. For a 35-day cycle, the adjustment is +7 days. Gestational age = (today − LMP) in days ÷ 7, rounded to weeks. Trimester: 1st = weeks 1–13, 2nd = weeks 14–27, 3rd = weeks 28–40+.",
        assumptions: [
          "The LMP date is accurate and the cycle is relatively regular.",
          "Ovulation occurs approximately 14 days before the next expected period (day 14 of a 28-day cycle).",
          "Pregnancy lasts an average of 280 days (40 weeks) from LMP to delivery.",
          "The cycle-length adjustment linearly shifts ovulation by (cycle − 28) days.",
        ],
        excludes: [
          "IVF transfer dates, which use a different calculation (transfer + 261 or 263 days per ACOG).",
          "Ultrasound-based dating, which is more accurate in the first trimester and may override the LMP-based date.",
          "Irregular cycles, where the LMP alone is unreliable for dating.",
          "Multiple pregnancies (twins, triplets), which often deliver earlier than 40 weeks.",
        ],
      },
      limits: [
        "Naegele's rule is an estimate based on averages; individual pregnancies vary significantly.",
        "Only about 5% of babies are born on their exact due date — the full-term window is 37–42 weeks.",
        "For irregular cycles, an early first-trimester ultrasound is more accurate than LMP-based dating.",
        "This calculator is for educational purposes and is not a substitute for prenatal care.",
      ],
      sources: [
        {
          title: "ACOG — Methods for estimating the due date (Committee Opinion 700)",
          url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
        },
        {
          title: "CDC — Pregnancy and reproductive health",
          url: "https://www.cdc.gov/pregnancy/index.html",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "pregnancy-conception",
    name: "Pregnancy Conception Calculator",
    category: "health",
    short: "Conception",
    description:
      "Estimate a possible conception date from a due date or birth date. See the calendar calculation and why early or late delivery can shift the estimate.",
    icon: Baby,
    seoTitle: "Conception Calculator by Due Date or Birth Date",
    keywords: ["conception", "pregnancy"],
    seo: {
      definition: "This calculator estimates a possible conception date from a due date or birth date. The actual date can vary.",
      formula: "Estimated conception date ≈ due date or birth date minus 266 days (38 weeks). A birth date can give a less precise estimate because pregnancy length varies.",
      howToUse: [
        "Choose Due date or Birth date.",
        "Enter the selected date. If you know your last period and cycle length, use the Due Date Calculator first.",
        "Results update as you type to show the estimated conception date and fertile window."
      ],
      example: "A due date of October 10, 2026 gives January 17, 2026 after subtracting 266 days. The estimated last menstrual period (LMP) is January 3. The six-day calendar window runs from January 12 through January 17, inclusive.",
      faqs: [
        {
          q: "Does a birth date give an exact conception date?",
          a: "No. The calculator applies a fixed 266-day offset even though delivery can occur before or after the estimated due date."
        },
        {
          q: "Why are the two calendar windows different?",
          a: "The six-day illustration ends on the estimated conception date. The separate range extends two days on either side of that date. Neither measures actual ovulation."
        },
        {
          q: "Why is progress missing for some dates?",
          a: "Only Due date mode shows progress, and only when today falls between the estimated start of the last period and the due date, inclusive."
        },
        {
          q: "Can I use a known last period?",
          a: "Use the Due Date Calculator first if you have a last period date and cycle length. This form accepts only a due date or a birth date."
        }
      ],
      relatedSearches: [
        "conception date estimate by due date",
        "birth date and conception estimate",
        "gestational age and calendar dates"
      ],
      resultGuide: [
        "Suppose the estimated due date was October 10 but the baby arrived on October 3. Entering October 3 in Birth date mode gives January 10 instead of January 17. That seven-day shift reflects the different starting date. It adds no new evidence about ovulation.",
        "When the estimated due date is available, use it to reconstruct the dating assumption. Birth date mode uses the same fixed interval even when delivery occurred early or late. It leaves out current pregnancy progress."
      ],
      method: {
        formula: "Subtract 266 calendar days from the entered date for estimated conception and 280 days for the estimated start of the last period. The two dates are always 14 days apart.",
        assumptions: [
          "The model assumes a 28-day cycle and a due date 40 weeks from the start of the last period.",
          "The example window includes five preceding days and the calculated date. The separate ±2 days illustrate a possible shift."
        ],
        excludes: [
          "The form has no ultrasound, cycle length or fertility treatment inputs. It cannot identify the actual day of ovulation."
        ]
      },
      limits: [
        "A delivery date alone cannot reveal how long a pregnancy lasted.",
        "The displayed ranges are calendar illustrations without assigned probabilities. They cannot establish paternity or guide contraception.",
        "For individual pregnancy dating, consult the clinician who reviewed the pregnancy records and ultrasound findings."
      ],
      sources: [
        {
          title: "Merck Manual on due date calculations and gestational age",
          url: "https://www.merckmanuals.com/professional/pediatrics/perinatal-problems/gestational-age"
        },
        {
          title: "MedlinePlus on gestational age and dating during pregnancy",
          url: "https://medlineplus.gov/ency/article/002367.htm"
        },
        {
          title: "NHS guidance on due dates and dating scans",
          url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/"
        }
      ],
      lastReviewed: "2026-12-30",
    },
  },
  {
    id: "due-date",
    name: "Due Date Calculator",
    category: "health",
    short: "Due Date",
    description:
      "Calculate your baby's estimated due date from your last menstrual period.",
    icon: Stethoscope,
    keywords: ["due date", "delivery", "pregnancy"],
    seo: {
      definition:
        "A due date calculator estimates when your baby will be born using Naegele's rule, based on the first day of your last menstrual period. The result includes your estimated delivery date, current gestational age, and the number of weeks remaining until birth.",
      formula:
        "Naegele's rule: Due Date = LMP + 280 days (equivalently, LMP + 9 months + 7 days). For cycles shorter or longer than 28 days, adjust by (cycle length − 28) days. This calculator is LMP-based only; for IVF, see your provider (ACOG: EDD = transfer date + 261 days for a day-5 embryo, or + 263 days for a day-3 embryo).",
      howToUse: [
        "Enter the first day of your last menstrual period.",
        "Optionally enter your average cycle length (defaults to 28 days).",
        "Results update as you type to show your estimated due date.",
        "Review your current gestational age and remaining weeks.",
      ],
      example:
        "If your LMP was January 1 and your cycle is 28 days, your estimated due date is January 1 + 280 days = October 8. With a 30-day cycle, add 2 days for an October 10 due date.",
      faqs: [
        {
          q: "How is my due date calculated?",
          a: "Most due dates use Naegele's rule: add 280 days (9 months + 7 days) to the first day of your last menstrual period. An early first-trimester ultrasound is even more accurate, especially for irregular cycles.",
        },
        {
          q: "How accurate is a due date calculator?",
          a: "Naegele's rule is right within about a week for women with regular 28-day cycles, but only about 5% of babies arrive on their exact due date. Most are born within two weeks of it — your provider may revise the date after an ultrasound.",
        },
        {
          q: "Can my due date change after an ultrasound?",
          a: "Yes. If an early ultrasound (especially before 12 weeks) shows a size different from your LMP-based date by more than 5–7 days, your OB-GYN may adjust the due date to match the ultrasound measurements.",
        },
        {
          q: "What if I conceived through IVF?",
          a: "This calculator uses the LMP method and does not accept an IVF transfer date. Per ACOG, IVF due dates are: transfer date + 261 days for a day-5 embryo, or + 263 days for a day-3 embryo. Ask your fertility clinic to confirm your exact transfer date and embryo age, then have your OB apply the correct offset.",
        },
      ],
      relatedSearches: [
        "pregnancy due date calculator",
        "due date calculator by LMP",
        "Naegele's rule calculator",
        "IVF due date calculator",
        "due date calculator by conception date",
        "pregnancy week calculator",
        "when am I due",
      ],
      resultGuide: [
        "Your Estimated Due Date (EDD) marks 40 weeks (280 days) from the first day of your last menstrual period (LMP) assuming a 28-day cycle. With an LMP of January 1 and a 28-day cycle, the EDD is October 8; entering a 30-day cycle shifts ovulation later and moves the EDD forward 2 days to October 10.",
        "Current gestational age counts completed weeks and days since LMP, and the progress bar maps where today sits inside the three clinical trimesters (first trimester: weeks 0–12, second trimester: weeks 13–26, third trimester: week 27 through delivery).",
        "Treat the EDD as a planning window rather than a fixed appointment: per clinical obstetrics data, roughly 4–5% of babies arrive on the exact due date, while most spontaneous full-term deliveries occur between 38 and 41 weeks.",
      ],
      method: {
        formula:
          "Estimated Due Date (EDD) = LMP + 280 days + (cycle length − 28) days (Naegele's rule with cycle-length adjustment). Gestational age = days elapsed between LMP and today. Remaining days = EDD − today. Trimester cutoffs follow standard week bands (0–13, 14–27, 28–40).",
        assumptions: [
          "Cycle length reflects your typical regular cycle duration, with ovulation assumed roughly 14 days before the next expected period.",
          "Dates are computed in local calendar days without time-zone shifts.",
          "Only the LMP-based method is computed by this interactive tool.",
        ],
        excludes: [
          "First-trimester crown-rump length (CRL) ultrasound dating, which is more accurate than LMP when cycles are irregular.",
          "IVF embryo-transfer dating (ACOG standard: transfer date + 261 days for a day-5 blastocyst, or + 263 days for a day-3 embryo).",
          "Clinical risk factors, multiple gestations (twins/triplets), or provider-scheduled inductions and cesarean deliveries.",
        ],
      },
      limits: [
        "LMP dating assumes you know the exact first day of a normal period and ovulate predictably; spotting, recent hormonal birth control, PCOS, or irregular cycles can shift the true due date by 1–3 weeks.",
        "ACOG recommends redating a pregnancy when an early ultrasound before 14 weeks differs from the LMP-based date by more than 5–7 days (depending on gestational age).",
        "This calculator provides educational estimates only and is not medical advice — always confirm your official due date and prenatal timeline with your OB-GYN or midwife.",
      ],
      sources: [
        {
          title: "ACOG — Methods for Estimating the Due Date (Committee Opinion No. 700)",
          url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
        },
        {
          title: "MedlinePlus (NIH) — Calculating a Pregnancy Due Date",
          url: "https://medlineplus.gov/ency/article/002367.htm",
        },
      ],
      lastReviewed: "2026-12-23",
    },
  },

  // ---------------- Math ----------------
  {
    id: "scientific",
    name: "Scientific Calculator",
    category: "math",
    short: "Scientific",
    description:
      "A full scientific calculator with trig, logarithms, powers and memory.",
    icon: CalcIcon,
    keywords: ["scientific", "trig", "log", "power"],
    seo: {
      definition:
        "A scientific calculator is a free online tool that evaluates mathematical expressions including trigonometric functions (sin, cos, tan), logarithms (ln, log), powers, roots, factorials, and constants like π and e. Use it for algebra, calculus prep, physics, and engineering calculations — no download or sign-in required.",
      formula:
        "Expressions are evaluated using the standard order of operations (PEMDAS): Parentheses → Exponents → Multiplication/Division (left-to-right) → Addition/Subtraction (left-to-right). Trigonometric functions accept degrees by default (switch to radians for calculus); log is base-10, ln is the natural logarithm (base e); n! = 1·2·3·…·n with 0! = 1; powers use a^b = exp(b·ln(a)); roots via sqrt(x) or x^(1/n).",
      howToUse: [
        "Tap buttons or type to build an expression — the live preview shows the evaluated result as you go.",
        "Use the DEG/RAD toggle to switch trig input between degrees (default) and radians.",
        "Insert constants with the π and e buttons; use ^ for exponents and ! for factorials.",
        "Press = to commit the result, AC to clear, or the back arrow to delete the last token.",
        "If the expression is undefined (e.g., 1/0, log(-1), asin(2)), the display shows 'Error' in red — fix the expression and re-evaluate.",
      ],
      example:
        "Evaluate sin(30) + cos(60) − 2^3 in DEG mode. sin(30) = 0.5, cos(60) = 0.5, 2^3 = 8. Result = 0.5 + 0.5 − 8 = −7. The live preview confirms −7 instantly, including the proper order-of-operations handling of the exponent before the subtraction.",
      faqs: [
        {
          q: "How does the scientific calculator handle degrees vs radians?",
          a: "By default, trig functions (sin, cos, tan) interpret their argument as degrees, which matches most homework problems. Toggle the DEG/RAD switch to radians for calculus work (derivatives and integrals of trig functions are defined in radians). Inverse trig functions (asin, acos, atan) return degrees in DEG mode and radians in RAD mode.",
        },
        {
          q: "What is the order of operations used?",
          a: "The engine follows standard PEMDAS: parentheses first, then exponents (^) and factorials (!), then multiplication and division left-to-right, then addition and subtraction left-to-right. So 10 − 4 × 2 = 2, not 12, because the multiplication is performed before the subtraction.",
        },
        {
          q: "How is −2² evaluated?",
          a: "As −(2²) = −4. The exponent operator binds tighter than unary minus, matching Google Calculator, Wolfram Alpha, and most math libraries. To square a negative number, write (−2)^2 = 4 explicitly.",
        },
        {
          q: "What's the difference between log and ln?",
          a: "log is the common logarithm base 10 (so log(100) = 2), and ln is the natural logarithm base e ≈ 2.71828 (so ln(e) = 1). Use ln for calculus and continuous-growth problems; use log for pH, decibels, and Richter-scale calculations.",
        },
        {
          q: "Does the calculator support keyboard input?",
          a: "Yes — type numbers, operators (+, −, *, /), parentheses, ^ for exponents, and the constants pi and e directly. The live preview re-evaluates on every keystroke so you can confirm the result before pressing =.",
        },
      ],
      relatedSearches: [
        "online scientific calculator with sin cos tan",
        "free scientific calculator no download",
        "scientific calculator with fractions",
        "degree to radian converter",
        "natural logarithm calculator",
        "factorial calculator",
        "exponent calculator with e",
      ],
      resultGuide: [
        "Expressions are evaluated live as you type using standard mathematical precedence rather than left-to-right pocket-calculator order. For example, 10 − 4 × 2 returns 2 (not 12), and sin(30) + cos(60) − 2^3 in DEG mode evaluates to 0.5 + 0.5 − 8 = −7.",
        "Pay close attention to the DEG/RAD toggle before running trigonometry or inverse-trig problems: sin(30) returns 0.5 in DEG mode (homework default), whereas sin(30) in RAD mode returns −0.98803… because 30 is interpreted as 30 radians (~1,719°).",
        "Unary minus binds looser than exponentiation, so −2^2 returns −4 (meaning −(2²)). Wrap negative bases in parentheses — (−2)^2 — whenever you want +4.",
      ],
      method: {
        formula:
          "Input tokens pass through a tokenizer → Dijkstra shunting-yard parser → Reverse Polish Notation (RPN) evaluator obeying PEMDAS: parentheses, exponents (^) and factorials (!), multiplication/division left-to-right, and addition/subtraction left-to-right. Trig functions convert degrees to radians via x × π / 180 when DEG mode is active. log(x) is base 10; ln(x) is base e.",
        assumptions: [
          "All arithmetic uses standard IEEE 754 double-precision (64-bit) floating-point numbers (~15–17 significant decimal digits).",
          "Factorial n! is defined for non-negative integers (0! = 1); exponents are right-associative so 2^3^2 evaluates as 2^(3^2) = 512.",
          "Everything runs locally in your browser with no expressions sent to a server.",
        ],
        excludes: [
          "Symbolic algebra (derivatives, integrals, factoring), arbitrary-precision BigInt/decimal arithmetic, and complex numbers (such as sqrt(-1)).",
          "Matrix operations, graphing, and equation solvers.",
          "Statistical lists (use the dedicated Standard Deviation Calculator for datasets).",
        ],
      },
      limits: [
        "IEEE 754 binary floating point can introduce tiny rounding artifacts such as 0.1 + 0.2 = 0.30000000000000004 or sin(180°) ≈ 1.22×10⁻¹⁶ instead of exact 0; results are formatted for readability, but exact symbolic proofs require a CAS.",
        "Very large factorials (above 170!) exceed the 64-bit floating-point limit (~1.797×10³⁰⁸) and produce overflow/Error.",
        "Forgetting to switch between DEG and RAD is the most common source of wrong answers in calculus, physics, and engineering exams.",
      ],
      sources: [
        {
          title: "NIST — Digital Library of Mathematical Functions (Elementary Functions)",
          url: "https://dlmf.nist.gov/4",
        },
        {
          title: "IEEE 754 / MDN — JavaScript Number (Double-Precision Floating Point)",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number",
        },
      ],
      lastReviewed: "2026-12-23",
    },
  },
  {
    id: "fraction",
    name: "Fraction Calculator",
    category: "math",
    short: "Fraction",
    description:
      "Add, subtract or halve tape measurements. Round to the nearest eighth, sixteenth, 32nd or 64th of an inch, or solve fractions step by step.",
    icon: Divide,
    seoTitle: "Tape Measure and Fraction Calculator",
    keywords: ["fraction", "ratio"],
    seo: {
      definition:
        "A fraction calculator is a free online tool that adds, subtracts, multiplies and divides fractions — including mixed numbers and improper fractions — and shows step-by-step results so you can follow the work. It's ideal for homework, recipes, carpentry, and any problem involving ratios.",
      formula:
        "Tape measure fraction conversion: separate whole inches from the decimal remainder, multiply the remainder by the chosen tape denominator d (e.g., 8, 16, 32, or 64), round to the nearest whole numerator, reduce by GCD, and carry into whole inches when the numerator reaches d. For feet-and-inches normalization, 12 in = 1 ft and 1 in = 25.4 mm exactly.",
      howToUse: [
        "Enter the first fraction's numerator and denominator (use a negative numerator for negative fractions).",
        "Pick an operation: add (+), subtract (−), multiply (×), or divide (÷).",
        "Enter the second fraction's numerator and denominator.",
        "Read the reduced fraction, its decimal equivalent, and the step-by-step breakdown showing the LCD and cross-multiplication.",
        "If you divide by a fraction whose numerator is 0, the calculator shows a clear 'Cannot divide by zero' message.",
      ],
      example:
        "To convert 6.6875 inches to sixteenths: 0.6875 × 16 = 11, giving 6 11/16 in. Adding 37 7/16 in + 2 13/16 in yields 39 20/16 in, which carries and simplifies to 40 1/4 in. Rounding 0.70 in to sixteenths (0.70 × 16 = 11.2) yields 11/16 in (0.6875 in, difference 0.0125 in).",
      faqs: [
        {
          q: "How do I add fractions with unlike denominators?",
          a: "Find the lowest common denominator (LCD) — the least common multiple of the two denominators — then rewrite each fraction with that denominator and add the numerators. For 1/4 + 1/6 the LCD is 12, so 3/12 + 2/12 = 5/12. The calculator does this automatically and shows the LCD in the steps.",
        },
        {
          q: "How are fractions reduced to lowest terms?",
          a: "After computing the result, the calculator divides both the numerator and denominator by their greatest common divisor (gcd). For example, 6/8 → gcd(6,8) = 2 → 3/4. The sign is moved to the numerator so the denominator is always positive.",
        },
        {
          q: "Can I use improper fractions and mixed numbers?",
          a: "Yes. Enter any integer numerator and a non-zero denominator — improper fractions like 7/4 are accepted directly and reduce normally. For mixed numbers, convert first (e.g., 2 1/3 = 7/3) or compute the whole and fractional parts separately and add them.",
        },
        {
          q: "What happens when I divide by zero?",
          a: "Division by a fraction whose numerator is 0 is mathematically undefined, so the calculator displays 'Cannot divide by a zero numerator (the second fraction is 0)' instead of producing Infinity or NaN. A zero denominator in either input is rejected with 'Denominators must be non-zero'.",
        },
        {
          q: "How does the fraction calculator handle negative fractions?",
          a: "The sign is normalized to the numerator — so 1/(−2) is treated internally as −1/2 before any operation. The result is similarly normalized so the denominator is always positive and the sign sits on the numerator.",
        },
      ],
      relatedSearches: [
        "fraction calculator with steps",
        "adding fractions calculator",
        "subtracting fractions calculator",
        "multiply fractions calculator",
        "divide fractions calculator",
        "simplify fractions calculator",
        "mixed number calculator",
        "improper fraction calculator",
      ],
      lastReviewed: "2026-12-29",
    },
  },
  {
    id: "percentage",
    name: "Percentage Calculator",
    category: "math",
    short: "Percentage",
    description:
      "Calculate the combined effect of successive percentage increases and decreases, reverse multipliers to original values, and solve everyday percentage problems.",
    icon: Percent,
    seoTitle: "Successive Percentage Change Calculator: Multiple Increases and Decreases",
    keywords: ["percentage", "percent", "ratio"],
    seo: {
      definition:
        "A percentage calculator is a free online tool that solves the four most common percentage problems: what is X% of Y, X is what percent of Y, the percent change between two values, and increase or decrease a value by X%. Use it for discounts, tips, taxes, grades, and growth rates.",
      formula:
        "Successive percentage change: Final value = Starting value × Π(1 + pᵢ/100), where increases use +pᵢ and decreases use −pᵢ. Combined net % change = (combined multiplier − 1) × 100%. To reverse a sequence of pure percentage changes, Original value = Final value ÷ combined multiplier. (Single-step % of Y and % change modes are also available.)",
      howToUse: [
        "Choose the mode that matches your problem: '% of value', '% of total', '% change', or '± %'.",
        "Enter the two values the mode asks for (e.g., the percentage X and the base value Y).",
        "For 'Increase / decrease', also pick the direction (+ to grow, − to shrink).",
        "Read the result, the worked formula, and the plain-language summary.",
        "If you compute percent change from 0, the calculator shows '—' with a 'Starting value (X) must be non-zero' hint (dividing by zero is undefined).",
      ],
      example:
        "A $120 price increased by 20% rises to $144.00; decreasing that new price by 20% leaves $115.20 (multiplier 1.20 × 0.80 = 0.96, a −4% net change — not 0%). Similarly, $500,000 growing +8%, +6%, and +4% reaches $595,296 (+19.06% cumulative, not +18%).",
      faqs: [
        {
          q: "How do I calculate percentage increase?",
          a: "Use the formula ((new − old) ÷ old) × 100. For example, a price going from $80 to $100 is ((100 − 80) ÷ 80) × 100 = 25% increase. Switch to the '% change' mode, enter X = 80 and Y = 100, and the calculator returns '▲ 25% increase'.",
        },
        {
          q: "What is the percent change formula?",
          a: "Percent change = ((new value − old value) ÷ old value) × 100. A positive result is an increase; a negative result is a decrease. The old value must be non-zero — percent change from 0 is mathematically undefined (infinite).",
        },
        {
          q: "How is percentage difference different from percentage change?",
          a: "Percentage change compares one value to a fixed baseline (old → new) and is directional. Percentage difference compares two values with no clear baseline and uses their average as the denominator: |a − b| ÷ ((a + b)/2) × 100. This calculator computes percentage change; for a difference, average the two values yourself and use the '% of total' mode.",
        },
        {
          q: "Can I calculate a discount or tip percentage?",
          a: "Yes. For a 20% discount on a $50 item, use '± %' mode with Y = 50, X = 20, and direction − → result $40 (the discount is $10). For an 18% tip on a $32 check, use '% of value' with X = 18 and Y = 32 → $5.76.",
        },
        {
          q: "Why does the calculator show '—' for percent change from zero?",
          a: "Percent change divides by the starting value, so starting from 0 means dividing by 0, which is undefined (approaches infinity). Rather than displaying 'Infinity', the calculator shows '—' with the hint 'Starting value (X) must be non-zero'.",
        },
      ],
      relatedSearches: [
        "percentage increase calculator",
        "percentage change calculator",
        "percentage decrease calculator",
        "percent change formula",
        "percentage of a number",
        "percentage difference calculator",
        "tip calculator percentage",
        "discount percentage calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Percent change is not symmetric: going from 80 to 100 is a 25% increase ((100−80)/80 × 100), but going from 100 back down to 80 is only a 20% decrease ((80−100)/100 × 100). The same 20-unit gap produces different percentages depending on which value is the starting point — always divide by the original value, not the new value.",
        "&ldquo;X% of Y&rdquo; and &ldquo;X is what percent of Y&rdquo; are mirror problems. 25% of 80 is 20 (0.25 × 80). And 20 is what percent of 80? 20/80 × 100 = 25%. The first multiplies; the second divides — but they describe the same relationship from opposite directions.",
        "Percentage-point changes are different from percent changes. If an interest rate rises from 5% to 6%, that is a 1 percentage-point increase but a 20% increase in the rate itself ((6−5)/5 × 100). Loan ads often conflate the two; the percentage-point figure is almost always the one that matters for comparing rates.",
      ],
      method: {
        formula:
          "Successive percentage change: Final value = Starting value × Π(1 + pᵢ/100), where increases use +pᵢ and decreases use −pᵢ. Combined net % change = (combined multiplier − 1) × 100%. To reverse a sequence of pure percentage changes, Original value = Final value ÷ combined multiplier. (Single-step % of Y and % change modes are also available.)",
        assumptions: [
          "The starting value is non-zero when computing percent change (division by zero is undefined and returns '—').",
          "Values are real numbers — percentages of negative values are mathematically valid but rarely meaningful in context.",
          "Percentages are expressed as a number out of 100, not as a decimal (50% = 0.50 = 50/100).",
        ],
        excludes: [
          "Compound percentage changes (e.g. two successive 10% increases compound to 21%, not 20%) — use the compound-interest calculator for those.",
          "Percentage-point vs percent-change distinction, which this calculator does not label automatically.",
          "Weighted percentages where each item contributes a different share of the total.",
        ],
      },
      limits: [
        "Percent change from zero is undefined — the calculator returns '—' rather than 'Infinity'.",
        "A 100% increase doubles the value; a 100% decrease zeros it. Many people confuse '100% of' with '100% more than'.",
        "Negative starting values produce counterintuitive results (e.g. going from −10 to 10 is a −200% change, which reads as a decrease despite the value going up).",
        "Percentages compound, not add: three 10% increases give 33.1%, not 30%.",
      ],
      sources: [
        {
          title: "NIST — The International System of Units (SI), percentage notation",
          url: "https://www.nist.gov/pml/special-publication-811",
        },
        {
          title: "Bureau of Labor Statistics — Percent change calculations",
          url: "https://www.bls.gov/cpi/factsheets/percent-change-calculator.htm",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "random-number",
    name: "Random Number Generator",
    category: "math",
    short: "Random Number",
    description:
      "Pick whole numbers between two inclusive limits. Choose how many to generate, prevent repeats and sort the results for a classroom or a sample.",
    icon: Shuffle,
    seoTitle: "Random Number Generator with No Duplicates",
    keywords: ["random", "number", "generator"],
    seo: {
      definition:
        "Generate a list of integers between two inclusive limits. For a practice set, number the questions first and select No duplicates to choose each question at most once in a draw.",
      formula:
        "Range size = maximum − minimum + 1. With No duplicates selected, each draw removes one available value. Otherwise every draw uses the whole range.",
      howToUse: [
        "Enter the minimum and maximum values that bound the range (both inclusive).",
        "Enter a whole number from 1 to 10,000 in How many.",
        "Select No duplicates if each number must be unique. The count cannot exceed the range size.",
        "Optionally choose to sort the results ascending or descending.",
        "Press Generate. Changing a setting clears the previous result. Press Generate again for another sample.",
      ],
      example:
        "To pick five different practice questions from a set of 100, enter 1 for Minimum, 100 for Maximum and 5 for How many. Select No duplicates and press Generate. One possible sample is 17, 42, 63, 84 and 91.",
      faqs: [
        {
          q: "Can the random number generator avoid repeats?",
          a: "Yes. Select No duplicates before generating. If you ask for 10 distinct numbers from 1 to 5, the calculator asks you to increase the range or allow duplicates.",
        },
        {
          q: "How do I generate a random number between 1 and 100?",
          a: "Enter 1 for Minimum, 100 for Maximum and 1 for How many, then press Generate. Both endpoints are included.",
        },
        {
          q: "What source does the generator use?",
          a: "It draws numbers in your browser using crypto.getRandomValues. If the browser cannot provide that source, the tool shows an error. Choosing No duplicates applies within one generated list. Separate lists can overlap.",
        },
        {
          q: "What's the largest range I can use?",
          a: "A range can contain up to 4,294,967,296 integers, including both endpoints. Each endpoint must be a safe whole number in JavaScript. You can request up to 10,000 results at a time.",
        },
        {
          q: "Why can't I generate 10 unique numbers from a range of 1 to 5?",
          a: "A range of 1–5 only contains 5 distinct integers, so it's impossible to draw 10 unique values. The calculator detects this and shows 'Cannot generate 10 unique numbers from a range of only 5 values (1–5)' instead of returning duplicates.",
        },
      ],
      resultGuide: [
        "For a quick check, set Minimum to 4, Maximum to 6 and How many to 3. Select No duplicates and ascending order. The only possible sorted list is 4, 5, 6. The mean is 5.00. Clear No duplicates and the same number can occur more than once.",
        "To assign five different questions from a list of 100, keep the results in draw order if the first number goes to the first student. For a reading list, ascending order makes the page numbers easier to follow. Choose the order before generating."
      ],
      method: {
        formula: "The number of available integers is maximum − minimum + 1. For example, −2 to 2 contains five values including zero. In a unique draw, each selected value leaves the pool. Sorting happens after selection.",
        assumptions: [
          "Minimum and Maximum are both included.",
          "With repeats allowed, a value remains eligible after it is drawn."
        ],
        excludes: [
          "Decimal values, weighted choices and named entries.",
          "A record of numbers used in earlier draws."
        ]
      },
      limits: [
        "A range from 1 to 5 cannot supply six different questions. Reduce How many, expand the range or clear No duplicates.",
        "The largest allowed range contains 4,294,967,296 values. The maximum list length is 10,000.",
        "For a one-number result the summary table is hidden. For a longer list, Count includes repeated values."
      ],
      sources: [
        {
          title: "MDN — Browser random values",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues"
        },
        {
          title: "MDN — Safe integer limits",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "random number generator no repeats",
        "random number generator 1-100",
        "random number picker",
        "random number 1-10",
        "random number 1-1000",
        "lottery number generator",
        "raffle number generator",
        "random sample generator",
      ],
    },
  },
  {
    id: "triangle",
    name: "Triangle Calculator",
    category: "math",
    short: "Triangle",
    description:
      "Enter three sides, two sides and their included angle, or two angles and a side. Find missing lengths, angles, area and perimeter.",
    icon: Triangle,
    seoTitle: "Triangle Calculator for Sides, Angles and Area",
    keywords: ["triangle", "geometry", "angle"],
    seo: {
      definition:
        "Choose SSS, SAS, ASA or AAS to solve a triangle. Each mode needs at least one side. The results include all sides and angles, area, perimeter and classification.",
      formula:
        "SSS uses the Law of Cosines: A = arccos((b² + c² − a²) ÷ (2bc)), and similarly for B and C; angles sum to 180°. SAS uses the Law of Cosines to find the third side: a² = b² + c² − 2bc·cos(A). ASA/AAS use the Law of Sines: a/sin(A) = b/sin(B) = c/sin(C). Area is found with Heron's formula: s = (a+b+c)/2, area = √(s(s−a)(s−b)(s−c)).",
      howToUse: [
        "Select the solve mode that matches what you know: SSS (three sides), SAS (two sides + included angle), ASA (two angles + included side), or AAS (two angles + non-included side).",
        "Enter the three known values in the input fields that appear.",
        "Read the solved triangle: all three sides, all three angles, perimeter, and area.",
        "Check the classification chip to see if the triangle is right, acute, or obtuse by angles and equilateral, isosceles, or scalene by sides.",
        "If an error appears, check that every side is positive and the two shorter sides together exceed the longest.",
      ],
      example:
        "Solve an SSS triangle with sides 3, 4, 5. Law of Cosines: A = arccos((4² + 5² − 3²)/(2·4·5)) = arccos(32/40) = 36.87°; B = arccos((3² + 5² − 4²)/(2·3·5)) = 53.13°; C = 180 − 36.87 − 53.13 = 90°. Heron: s = 6, area = √(6·3·2·1) = √36 = 6. Result: a 3-4-5 right triangle with area 6.",
      faqs: [
        {
          q: "How do I solve a right triangle?",
          a: "If you know the two legs, use SSS after computing the hypotenuse with the Pythagorean theorem c = √(a² + b²), or use SAS with the included 90° angle. If you know one leg and the hypotenuse, use SSS or the Pythagorean theorem to get the other leg. The calculator handles right triangles just like any other — it also labels them 'Right' in the classification chip when one angle is exactly 90°.",
        },
        {
          q: "What is the triangle inequality?",
          a: "The sum of any two sides must be greater than the third (a + b > c, a + c > b, b + c > a). If your three sides violate this — for example 1, 2, 3 or 1, 2, 10 — no triangle exists, and the calculator returns 'Triangle inequality violated' instead of producing nonsensical angles.",
        },
        {
          q: "How does the calculator find angles from three sides?",
          a: "It uses the Law of Cosines: A = arccos((b² + c² − a²)/(2bc)). This is more numerically stable than the Law of Sines for SSS because it avoids the ambiguous 'SSA' case. The third angle is always 180° minus the other two, guaranteeing they sum to exactly 180°.",
        },
        {
          q: "Does the calculator work in degrees or radians?",
          a: "All angles are entered and displayed in degrees — the most natural unit for geometry and trigonometry homework. Internally, the conversion is handled by the standard π/180 factor; you do not need to switch modes.",
        },
        {
          q: "What is Heron's formula for the area?",
          a: "The semiperimeter s is half the perimeter. For sides 3, 4 and 5, s = 6. Heron’s formula gives √(6 × 3 × 2 × 1) = 6 square units.",
        },
      ],
      resultGuide: [
        "To check a rectangular corner with two edges of 3 and 4 feet, choose SAS. Enter b = 3, c = 4 and A = 90°. The opposite side a is 5 feet. The triangle has a perimeter of 12 feet and an area of 6 square feet.",
        "Try SSS with 3, 4 and 5 in that order. The right angle now appears at C because c is the longest side. The area stays the same. This is a useful check when a diagram labels the corners differently."
      ],
      method: {
        formula: "For three sides, find angle A from cos(A) = (b² + c² − a²) ÷ (2bc). For two sides and the included angle, use a² = b² + c² − 2bc cos(A). With two angles, subtract their sum from 180° and use a/sin(A) = b/sin(B) = c/sin(C). With s = (a + b + c) ÷ 2, area = √[s(s − a)(s − b)(s − c)].",
        assumptions: [
          "Use the same length unit for each side and degrees for angles.",
          "Each lowercase side lies opposite the matching uppercase angle."
        ],
        excludes: [
          "Three angles alone, which do not determine the size.",
          "Two sides and a non-included angle (SSA), which can produce two solutions."
        ]
      },
      limits: [
        "Sides 1, 2 and 3 form a straight line. The two shorter lengths must add up to more than the longest.",
        "If two angles total 180° or more, no positive third angle remains.",
        "Near a straight line, small changes in the longest side can change the area sharply. Keep the original measurements until the final step."
      ],
      sources: [
        {
          title: "Wolfram MathWorld — Law of Cosines",
          url: "https://mathworld.wolfram.com/LawofCosines.html"
        },
        {
          title: "Wolfram MathWorld — Law of Sines",
          url: "https://mathworld.wolfram.com/LawofSines.html"
        },
        {
          title: "Wolfram MathWorld — Heron’s Formula",
          url: "https://mathworld.wolfram.com/HeronsFormula.html"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "triangle solver calculator",
        "right triangle calculator",
        "triangle angle calculator",
        "law of cosines calculator",
        "law of sines calculator",
        "heron's formula calculator",
        "pythagorean theorem calculator",
        "sss triangle calculator",
      ],
    },
  },
  {
    id: "standard-deviation",
    name: "Standard Deviation Calculator",
    category: "math",
    short: "Standard Deviation",
    description:
      "Combine group sample sizes, means and standard deviations into overall combined mean and SD without raw data, or compute statistics for raw number sets.",
    icon: Sigma,
    seoTitle: "Combined Mean and Standard Deviation Calculator for Multiple Groups",
    keywords: ["standard deviation", "variance", "statistics"],
    seo: {
      definition:
        "A standard deviation calculator is a free online tool that computes the mean, median, variance, standard deviation, range, and other descriptive statistics for a list of numbers. It reports both population (σ) and sample (s) standard deviation so you can choose the right one for your dataset.",
      formula:
        "Combined mean: M = Σ(nᵢ × meanᵢ) ÷ N, where N = Σnᵢ. Combined sample variance: s² = Σ[(nᵢ − 1)sᵢ² + nᵢ(meanᵢ − M)²] ÷ (N − 1), and combined sample SD = √s². Combined population variance uses nᵢσᵢ² inside the sum and divides by N. Do not simply average group SDs or confuse combined overall SD with pooled within-group SD.",
      howToUse: [
        "Paste or type your data set, separated by spaces, commas, semicolons, or newlines.",
        "The calculator parses every numeric token, ignores non-numeric junk, and shows the count it used.",
        "Read the summary: n, sum, mean, median, min, max, range, population and sample variance, and population and sample standard deviation.",
        "Choose population (σ) when your data is the entire population, or sample (s) when it's a sample of a larger population.",
        "Datasets up to 10,000 values are supported; anything beyond is ignored with a visible notice.",
      ],
      example:
        "Group A (n = 10, mean = 72, s = 8) and Group B (n = 15, mean = 80, s = 6): N = 25, combined mean M = (720 + 1,200) ÷ 25 = 76.8. Within-group SS = 9×64 + 14×36 = 1,080; between-group SS = 10×(72−76.8)² + 15×(80−76.8)² = 384. Sample variance = 1,464 ÷ 24 = 61, so combined sample SD = √61 ≈ 7.81 (not the average 7.0).",
      faqs: [
        {
          q: "What is the difference between sample and population standard deviation?",
          a: "Population standard deviation σ uses divisor n and is correct when your data IS the entire population. Sample standard deviation s uses divisor n − 1 (Bessel's correction) and is the unbiased estimator when your data is a SAMPLE of a larger population. Use s for surveys, experiments, and any data drawn from a bigger group; use σ only when you have every member of the population.",
        },
        {
          q: "When is standard deviation undefined?",
          a: "Sample standard deviation requires at least 2 data points because the formula divides by n − 1; with n = 1 the divisor is 0. The calculator shows '—' for sample variance and sample std dev when there's only one value (population std dev is correctly 0, since a single value has no spread).",
        },
        {
          q: "How do I enter my data?",
          a: "Separate numbers with any of: spaces, commas, semicolons, pipes, tabs, or newlines. Non-numeric tokens are ignored and a count badge shows how many valid numbers were used, so you can safely paste a column from a spreadsheet even if it has headers or blanks.",
        },
        {
          q: "What is the coefficient of variation (CV)?",
          a: "CV = (σ / μ) × 100% — the standard deviation expressed as a percentage of the mean. It's a unitless measure of relative spread that lets you compare variability across datasets with different units or scales. The calculator shows '—' when the mean is 0 or the sample is too small.",
        },
        {
          q: "How is the median computed?",
          a: "The data is sorted ascending. If n is odd, the median is the middle value; if n is even, it's the average of the two middle values. For 2, 4, 4, 4, 5, 5, 7, 9 (n = 8), the two middle values are 4 and 5, so the median is 4.5.",
        },
      ],
      relatedSearches: [
        "sample standard deviation calculator",
        "population standard deviation calculator",
        "variance calculator",
        "mean median mode calculator",
        "standard deviation formula",
        "bessel's correction calculator",
        "descriptive statistics calculator",
        "coefficient of variation calculator",
      ],
      resultGuide: [
        "Standard deviation measures how far your numbers typically sit from the mean in the same units as your data. For the classic set 2, 4, 4, 4, 5, 5, 7, 9 (n = 8, mean = 5), population standard deviation σ is 2.000 while sample standard deviation s is 2.138 — slightly larger because dividing by n − 1 corrects the downward bias of a sample.",
        "Compare the Coefficient of Variation (CV = σ ÷ μ × 100%) when comparing spread across two datasets with different averages or units. For the example above, CV = 2 ÷ 5 = 40%, meaning typical deviations are 40% as large as the mean.",
        "In Combined Groups mode, pooling two groups combines both within-group variance and the difference between group means — so two tight groups with very different averages (for example, mean 10 and mean 30) produce a much larger combined SD than either group alone.",
      ],
      method: {
        formula:
          "Combined mean: M = Σ(nᵢ × meanᵢ) ÷ N, where N = Σnᵢ. Combined sample variance: s² = Σ[(nᵢ − 1)sᵢ² + nᵢ(meanᵢ − M)²] ÷ (N − 1), and combined sample SD = √s². Combined population variance uses nᵢσᵢ² inside the sum and divides by N. Do not simply average group SDs or confuse combined overall SD with pooled within-group SD.",
        assumptions: [
          "Inputs are parsed across spaces, commas, semicolons, pipes, tabs, or newlines; non-numeric tokens (such as spreadsheet column headers) are skipped automatically.",
          "Datasets are capped at 10,000 numeric values to keep browser computation instantaneous.",
          "Sample statistics require n ≥ 2; single-value sets report σ = 0 and leave sample variance/SD undefined (—).",
        ],
        excludes: [
          "Inferential tests such as t-tests, p-values, ANOVA, confidence intervals, or z-score lookup tables.",
          "Automatic outlier removal, skewness, kurtosis, and weighted-observation regression.",
          "Missing-data imputation for blank or corrupted spreadsheet rows.",
        ],
      },
      limits: [
        "Standard deviation assumes deviations are measured symmetrically around the mean — a single extreme outlier inflates both the mean and SD sharply, so pair it with the median and range for skewed data (like income or home prices).",
        "Using population σ when your dataset is only a sample of a larger group systematically underestimates true variability, especially when n < 30.",
        "CV becomes unstable or meaningless when the mean is near zero, negative, or measured on an interval scale (such as Celsius or Fahrenheit).",
      ],
      sources: [
        {
          title: "NIST/SEMATECH — e-Handbook of Statistical Methods (Measures of Scale)",
          url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
        },
        {
          title: "OpenStax — Introductory Statistics: Measures of the Spread of the Data",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },

  // ---------------- Other ----------------
  {
    id: "age",
    name: "Age Calculator",
    category: "other",
    short: "Age",
    description:
      "Calculate your target retirement date from date of birth with explicit leap-day handling, plus exact age in years, months, days and total days lived.",
    icon: Cake,
    seoTitle: "Retirement Age Calculator by Date of Birth: Find Your Target Date",
    keywords: ["age", "birthday", "years"],
    seo: {
      definition:
        "An age calculator is a free online tool that calculates your exact age in years, months, and days from your date of birth. It also shows total days, weeks, and hours lived, plus a countdown to your next birthday.",
      formula:
        "Add the target age in whole years to the date of birth. For a February 29 birthday, this calculator uses March 1 in non-leap years. Keep a personal target age distinct from country-specific statutory pension ages (e.g., U.S. SSA full retirement age is 67 for births in 1960 or later).",
      howToUse: [
        "Enter your date of birth in the 'Birth Date' field.",
        "Optionally change the 'Age At Date' to calculate age as of a past or future date (defaults to today).",
        "Results update as you type to show your age in years, months and days.",
        "Review the totals below: total days, weeks, hours lived, and days until your next birthday.",
      ],
      example:
        "A person born on 14 November 1967 who selects a personal target retirement age of 65 reaches that calendar milestone on 14 November 2032. By contrast, under current U.S. Social Security rules, someone born in 1965 has a statutory full retirement age of 67 (in 2032).",
      faqs: [
        {
          q: "How do I calculate my exact age?",
          a: "Subtract your date of birth from today's date. Years come from full year cycles, months from full calendar-month cycles between the two dates, and days are the leftover remainder. Our calculator does this automatically.",
        },
        {
          q: "How many days old am I?",
          a: "Take the difference in milliseconds between today and your birth date and divide by 86,400,000 (the number of milliseconds in a day). The 'total days lived' field in this calculator shows that number directly.",
        },
        {
          q: "Does the age calculator account for leap years?",
          a: "Yes. We use calendar-aware date arithmetic, so every February 29 is handled correctly. The total-days figure includes all leap days that occurred between your birth date and the age-at date.",
        },
        {
          q: "Can I calculate age at a future date?",
          a: "Yes. Change the 'Age At Date' to any future date and the calculator will tell you how old you will be on that day, plus how many days remain until then.",
        },
        {
          q: "How is age in months calculated?",
          a: "Months are counted as full calendar-month cycles between the two dates. For example, from January 15 to April 14 is 2 months and 30 days, not 3 months, because the 15th of April has not yet been reached.",
        },
      ],
      relatedSearches: [
        "date of birth calculator",
        "age in days calculator",
        "birthday calculator",
        "age difference calculator",
        "how old am I",
        "chronological age calculator",
        "days until my birthday",
        "age in months calculator",
      ],
      // ── AdSense Fix 1: real per-calculator content (verified numbers) ──
      resultGuide: [
        "Your age in years, months and days is calendar-based, not a simple division. Someone born January 15, 2000, checked on January 15, 2026, is exactly 26 years, 0 months, 0 days old — 9,497 total days including 7 leap days (2000, 2004, 2008, 2012, 2016, 2020, 2024). The same birthdate checked on February 14, 2026, is 26 years, 0 months, 30 days — not 26 years 1 month, because the 15th of February has not been reached.",
        "Total days include leap days, which is why a 26-year-old has lived 9,497 days, not 26 × 365 = 9,490. The 7 February 29ths in that span add 7 days. This matters for anything prorated by day (interest, rent, age-based eligibility) — the leap days are real time that has passed.",
        "Your next birthday is measured to the exact calendar date, not rounded. If today is March 10 and your birthday is March 15, your next birthday is in 5 days, not 'this month'. The calculator finds the next occurrence of your birth month and day in the calendar — this year if it has not passed, next year if it has.",
      ],
      method: {
        formula:
          "Add the target age in whole years to the date of birth. For a February 29 birthday, this calculator uses March 1 in non-leap years. Keep a personal target age distinct from country-specific statutory pension ages (e.g., U.S. SSA full retirement age is 67 for births in 1960 or later).",
        assumptions: [
          "The Gregorian calendar is used throughout, including for dates before its 1582 introduction (proleptic Gregorian).",
          "Birth date and age-at date are both valid calendar dates (Feb 29 only exists in leap years).",
          "Time of day is not considered — age changes at midnight, not at the exact hour of birth.",
          "A Feb 29 birthday in a non-leap year rolls over to Mar 1 in both the next-birthday check and the retirement-date calculation (JavaScript Date behavior).",
        ],
        excludes: [
          "Time of birth (some cultures count age from the hour of birth).",
          "Time-zone differences, which can shift the day count by one near the date boundary.",
          "Lunar or non-Gregorian calendars (Hijri, Hebrew, Chinese) used in some cultural contexts.",
          "Gestational age (used in pregnancy), which counts from the last menstrual period, not birth.",
        ],
      },
      limits: [
        "For a Feb 29 birthday, this calculator uses Mar 1 in non-leap years in both tabs; legal and pension rules may use Feb 28 or another date depending on jurisdiction.",
        "The total-days count measures elapsed calendar days (differenceInCalendarDays), excluding the start date, so identical birth and age-at dates read as 0 days, not 1.",
        "Years/months/days breakdown is a human-friendly approximation; the total-days figure is the exact one.",
        "Dates before 1582 use the proleptic Gregorian calendar and may not match historical records kept under the Julian calendar.",
      ],
      sources: [
        {
          title: "U.S. Naval Observatory — Leap Years",
          url: "https://aa.usno.navy.mil/faq/leap_years",
        },
        {
          title: "ISO 8601 — Date and time format standard",
          url: "https://www.iso.org/iso-8601-date-and-time-format.html",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "date",
    name: "Date Calculator",
    category: "other",
    short: "Date",
    description:
      "Add or subtract days, weeks, months and years. Compare elapsed days with inclusive weekday, weekend and hour counts between two dates.",
    icon: CalendarDays,
    seoTitle: "Date Calculator for Days and Calendar Months",
    keywords: ["date", "days", "duration"],
    seo: {
      definition:
        "A date calculator is a free online tool that adds or subtracts days, weeks, months and years from any starting date, and also calculates the exact duration between two dates in days, weeks, months and years.",
      formula:
        "For date arithmetic, full calendar cycles are added or subtracted from the start date. Date difference = end date − start date, expressed in days; weeks = days ÷ 7, and years/months are derived from calendar-aware month-by-month counting so leap years and variable month lengths are handled correctly.",
      howToUse: [
        "In Add / Subtract, choose a start date and direction. Enter a whole number and select days, weeks, months or years.",
        "In Duration between, enter the two dates in either order. The results update automatically.",
        "Total days measures the gap between dates. The weekday, weekend and hour counts include both dates.",
      ],
      example:
        "Adding 90 days to 2026-01-01 gives 2026-04-01. From 2025-03-14 to 2026-11-17, excluding the start date, the duration is 613 days, or 87 weeks and 4 days. That is 1 year, 8 months and 3 days.",
      faqs: [
        {
          q: "How do I add days to a date?",
          a: "Select Add / Subtract, enter your start date, choose Add and set the unit to Days. The resulting date updates as you enter a whole number.",
        },
        {
          q: "How many days are between two dates?",
          a: "Select Duration between and enter both dates. Two identical dates give zero elapsed days. Monday to Tuesday gives one elapsed day.",
        },
        {
          q: "Does the date calculator handle leap years?",
          a: "Yes. We use real calendar arithmetic, so February 29 in leap years is counted correctly. For example, adding 1 year to 2024-02-29 returns 2025-02-28 because 2025 is not a leap year.",
        },
        {
          q: "Can I subtract months from a date?",
          a: "Yes. Select Subtract and choose Months. Subtracting one month from March 31 gives February 28 or February 29 in a leap year.",
        },
        {
          q: "What is a business day calculator?",
          a: "In Duration between, Business days counts Monday through Friday, including both dates when they are weekdays. Public holidays are not excluded. The Hours figure counts 24 hours for each included calendar date, regardless of daylight saving changes.",
        },
      ],
      resultGuide: [
        "From Friday, March 8 to Monday, March 11, 2024, Total days is 3. The inclusive counts cover four dates. Friday and Monday contribute two business days, Saturday and Sunday contribute two weekend days, and Hours shows 96.",
        "Check a month end by switching to Add / Subtract. One month after January 31, 2024 is February 29. Stopping on February 28 leaves 28 elapsed days and no full month. In 2025, January 31 to February 28 counts as one whole month."
      ],
      method: {
        formula: "Count calendar days from the earlier date to the later one. For months, take the largest whole month offset that fits from the original start, using the last day if the destination month is shorter. Count the remaining days from that point. Each 12 whole months makes one year.",
        assumptions: [
          "Reversing the dates gives the same duration.",
          "Weekdays and weekend days together equal Total days plus one."
        ],
        excludes: [
          "Public holidays and workplace schedules.",
          "Clock times and daylight saving adjustments."
        ]
      },
      limits: [
        "For a deadline, check whether the first day counts. Same-day dates have a zero-day gap but one included date.",
        "Adding two months at once can differ from adding one month twice. January 31, 2025 goes directly to March 31. Two single steps go through February 28 and end on March 28.",
        "Hours assigns 24 hours to each included date. For elapsed time across a clock change, use start and end times with their time zones."
      ],
      sources: [
        {
          title: "US Naval Observatory — Leap years",
          url: "https://aa.usno.navy.mil/faq/leap_years"
        },
        {
          title: "US Naval Observatory — Calendar dates and day counts",
          url: "https://aa.usno.navy.mil/data/JulianDate"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "date difference calculator",
        "days between dates",
        "add days to date calculator",
        "date duration calculator",
        "weeks between two dates",
        "subtract days from date",
        "calendar calculator",
        "leap year calculator",
      ],
    },
  },
  {
    id: "time",
    name: "Time Calculator",
    category: "other",
    short: "Time",
    description: "Add and subtract hours, minutes and seconds.",
    icon: Clock,
    keywords: ["time", "hours", "minutes"],
    seo: {
      definition:
        "A time calculator is a free online tool that adds and subtracts hours, minutes and seconds — perfect for totaling timesheets, run splits, video durations or any time-based arithmetic.",
      formula:
        "Times are normalized to a single unit (seconds), summed or subtracted, then converted back to h:mm:ss form. 1 hour = 60 minutes = 3,600 seconds; the calculator carries minutes into hours and seconds into minutes automatically when a value exceeds 60.",
      howToUse: [
        "Pick the operation: Add or Subtract.",
        "Enter the first time as h:mm:ss (e.g. 02:30:15).",
        "Enter the second time the same way.",
        "Results update as you type to show the total in h:mm:ss form plus a decimal-hours equivalent.",
        "Chain multiple times by reusing the result as the new first input.",
      ],
      example:
        "Adding 02:45:30 + 01:20:45 = 04:06:15 (4 hours, 6 minutes, 15 seconds), which equals 4.1042 decimal hours. Subtracting 01:30:00 from 03:15:00 gives 01:45:00.",
      faqs: [
        {
          q: "How do I add hours and minutes?",
          a: "Convert both values to minutes, add them, then convert back: divide total minutes by 60 for hours and use the remainder for minutes. This calculator does that automatically with h:mm:ss inputs.",
        },
        {
          q: "What is decimal time?",
          a: "Decimal time expresses the minutes portion of a duration as a fraction of an hour. 30 minutes = 0.5 hours, 15 minutes = 0.25 hours, so 2:30 becomes 2.5 decimal hours — useful for payroll and billing.",
        },
        {
          q: "How many seconds are in an hour?",
          a: "One hour = 60 minutes × 60 seconds = 3,600 seconds. To convert hours to seconds, multiply by 3,600; to convert seconds to hours, divide by 3,600.",
        },
        {
          q: "Can I subtract a larger time from a smaller one?",
          a: "Yes. The calculator will return the absolute difference in h:mm:ss form. If you need signed results (negative time), subtract smaller-from-larger manually first.",
        },
        {
          q: "How do I total a timesheet with multiple entries?",
          a: "Add the first two times, then use the result as the first input and add the next time. Repeat for each entry. For paid hours, convert the final h:mm:ss to decimal hours and multiply by your hourly rate.",
        },
      ],
      relatedSearches: [
        "time duration calculator",
        "add hours and minutes",
        "decimal hours calculator",
        "time addition calculator",
        "timesheet calculator",
        "h:mm:ss calculator",
        "minutes to hours converter",
        "elapsed time calculator",
      ],
      resultGuide: [
        "The primary output gives your exact combined or remaining duration in h:mm:ss format, paired with decimal hours for payroll, billing, or spreadsheet entry. Adding 02:45:30 and 01:20:45 produces 04:06:15 — equal to 4.1042 decimal hours.",
        "Because every input is normalized to integer seconds before arithmetic runs, carries across the 60-second and 60-minute boundaries happen cleanly without rounding drift — even for durations well above 24 hours such as multi-week project logs or marathon audio files.",
        "Use decimal hours (not h:mm) whenever multiplying duration by an hourly rate: 4:30 × $40/hr is 4.5 × $40 = $180.00, not 4.30 × $40 = $172.00.",
      ],
      method: {
        formula:
          "Convert each duration to total seconds: S = hours × 3,600 + minutes × 60 + seconds. Add (S₁ + S₂) or subtract (S₁ − S₂). Convert back via hours = ⌊|S| / 3,600⌋, minutes = ⌊(|S| mod 3,600) / 60⌋, seconds = |S| mod 60. Decimal hours = S ÷ 3,600.",
        assumptions: [
          "Inputs represent elapsed durations (hours, minutes, seconds), not wall-clock dates tied to a time zone.",
          "1 hour is strictly 60 minutes (3,600 seconds) with no leap seconds.",
          "Negative subtraction results retain their minus sign so you can see how far over or under a target duration you are.",
        ],
        excludes: [
          "Daylight Saving Time (DST) transitions, leap seconds, and calendar date rollovers.",
          "Time-zone conversions between regions (e.g. EST to UTC).",
          "Automatic unpaid-break deductions (use the Hours Calculator for shift-based timesheets).",
        ],
      },
      limits: [
        "Confusing base-60 minutes with base-100 decimals (reading 1:30 as 1.30 hours instead of 1.50 hours) causes an underpayment or billing error on every single non-zero minute value.",
        "Elapsed-duration subtraction does not know whether a real-world span crossed a Daylight Saving Time spring-forward or fall-back boundary, which adds or removes 1 hour on wall clocks.",
        "Very large rounded decimal-hour sums can drift by a few seconds when converted back to h:mm:ss; keep totals in integer seconds or h:mm:ss when precision matters.",
      ],
      sources: [
        {
          title: "NIST — SI Units: Time (Second, Minute, Hour Definitions)",
          url: "https://www.nist.gov/pml/owm/si-units-time",
        },
        {
          title: "ISO 8601 — Date and Time Representation Overview",
          url: "https://www.iso.org/iso-8601-date-and-time-format.html",
        },
      ],
      lastReviewed: "2026-12-23",
    },
  },
  {
    id: "hours",
    name: "Hours Calculator",
    category: "other",
    short: "Hours",
    description:
      "Calculate overnight shift hours across midnight with unpaid break deductions, decimal payroll hours and multi-shift weekly totals.",
    icon: Hourglass,
    seoTitle: "Night Shift Hours Calculator for Overnight Shifts and Breaks",
    keywords: ["hours", "work", "timesheet"],
    seo: {
      definition:
        "An hours calculator is a free work-hours calculator that totals the hours and minutes between a start time and end time, automatically deducting unpaid breaks so you can fill in a timesheet or payroll in seconds.",
      formula:
        "Elapsed overnight shift duration: if end time < start time, add 24 hours to end time before subtracting start time. Net paid hours = elapsed duration − qualifying unpaid breaks (paid short rest breaks are not deducted). Decimal hours = whole hours + (minutes ÷ 60). Clock-only math assumes standard 24-hour wall days without DST shifts.",
      howToUse: [
        "Enter your Start Time (clock-in) and End Time (clock-out) using the 12-hour or 24-hour picker.",
        "Enter unpaid Break Time (lunch or rest) to be deducted from the total.",
        "If you worked an overnight shift, the calculator wraps past midnight automatically.",
        "Results update as you type to show total hours in h:mm format plus decimal hours.",
        "Optionally multiply decimal hours by your hourly rate to get gross pay.",
      ],
      example:
        "A night shift from 10:00 p.m. to 6:30 a.m. spans 8 hours 30 minutes across midnight. Deducting a 30-minute unpaid meal break leaves 8 hours 0 minutes (8.00 decimal hours). An 11:45 p.m. to 7:15 a.m. shift with a 20-minute unpaid break gives 7 hours 10 minutes (≈ 7.1667 decimal hours).",
      faqs: [
        {
          q: "How do I calculate work hours with breaks?",
          a: "Subtract your start time from your end time to get elapsed time, then subtract any unpaid break. This calculator does both in one step — just enter the break minutes and the result is your paid hours.",
        },
        {
          q: "How are overnight shifts calculated?",
          a: "If your end time is earlier than your start time (e.g. 22:00 → 06:00), the calculator adds 24 hours to the end time before subtracting, so the elapsed time comes out correctly as 8 hours.",
        },
        {
          q: "What are decimal hours?",
          a: "Decimal hours convert the minutes portion of a duration into a fraction of an hour. 8 hours 15 minutes = 8.25 decimal hours. Payroll systems use decimal hours because they multiply cleanly by an hourly rate.",
        },
        {
          q: "How do I convert hours and minutes to decimal?",
          a: "Divide the minutes by 60 and add to the hours. For 7 hours 45 minutes: 45 ÷ 60 = 0.75, so 7.75 decimal hours. The calculator shows both formats side by side.",
        },
        {
          q: "Does this calculator track overtime?",
          a: "It calculates total daily hours; overtime depends on your local labor law (typically hours over 40 in a U.S. workweek or over 8 in a California day). Multiply any hours above that threshold by 1.5 (or 2.0) times your regular rate.",
        },
      ],
      relatedSearches: [
        "work hours calculator with breaks",
        "timesheet calculator",
        "time card calculator",
        "hours worked calculator",
        "decimal hours calculator",
        "clock in clock out calculator",
        "overtime calculator",
        "payroll hours calculator",
      ],
      resultGuide: [
        "Your Net Paid Hours total equals elapsed shift duration minus any unpaid breaks, shown in both h:mm and decimal hours. For an 08:30 to 17:15 shift (8:45 elapsed) with a 45-minute unpaid lunch, net paid time is 8:00 (8.00 decimal hours) — worth $176.00 gross at $22/hr.",
        "Flipping a break to Paid keeps that break duration inside net paid hours without changing the elapsed span. On an 09:00 to 17:00 shift with a 30-minute break, toggling unpaid vs paid moves daily paid hours from 7.50 to 8.00.",
        "Overnight shifts wrap cleanly across midnight: clocking in at 22:00 and out at 06:00 adds 24 hours (1,440 minutes) before subtracting, returning 8:00 elapsed rather than a negative number.",
      ],
      method: {
        formula:
          "Elapsed overnight shift duration: if end time < start time, add 24 hours to end time before subtracting start time. Net paid hours = elapsed duration − qualifying unpaid breaks (paid short rest breaks are not deducted). Decimal hours = whole hours + (minutes ÷ 60). Clock-only math assumes standard 24-hour wall days without DST shifts.",
        assumptions: [
          "Every row represents a single shift strictly shorter than 24 hours.",
          "Break minutes are subtracted only when the break toggle is set to Unpaid.",
          "Gross pay estimates multiply net decimal hours by a single flat hourly rate.",
        ],
        excludes: [
          "Federal or state overtime multipliers (such as 1.5× over 40 weekly hours or California daily overtime above 8 hours).",
          "Employer clock-rounding policies (such as 7-minute / quarter-hour rounding rules) and shift differentials.",
          "Income tax, FICA payroll taxes, and benefit deductions.",
        ],
      },
      limits: [
        "Shifts lasting 24 hours or longer cannot be distinguished from shorter shifts using clock time alone because start and end share the same 24-hour clock.",
        "Under U.S. federal labor law (FLSA), short rest breaks (typically 5–20 minutes) are generally compensable and should be marked Paid, whereas bona fide meal periods of 30+ minutes are usually Unpaid only when the employee is completely relieved of duties.",
        "Weekly totals over 40 hours may trigger mandatory overtime pay for non-exempt workers, which flat hourly-rate multiplication understates.",
      ],
      sources: [
        {
          title: "U.S. Department of Labor — Breaks and Meal Periods",
          url: "https://www.dol.gov/general/topic/workhours/breaks",
        },
        {
          title: "U.S. Department of Labor — Hours Worked Under the FLSA",
          url: "https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked",
        },
      ],
      lastReviewed: "2026-12-26",
    },
  },
  {
    id: "gpa",
    name: "GPA Calculator",
    category: "other",
    short: "GPA",
    description:
      "Calculate your course GPA or find the average you need across planned credits to reach a target on a 4.0, 5.0 or 10.0 scale.",
    icon: GraduationCap,
    seoTitle: "GPA Calculator and Target GPA Planner",
    keywords: ["gpa", "grade", "school"],
    seo: {
      definition:
        "A GPA calculator computes your grade point average on a 4.0 scale by weighting each course's grade points by its credit hours and dividing by the total credits attempted, giving you an accurate semester or cumulative GPA.",
      formula:
        "Credit-weighted GPA = total quality points ÷ total GPA credits, where quality points = grade point × credits. Required future average to reach a target cumulative GPA: Required GPA = [(target GPA × (current credits + future credits)) − (current GPA × current credits)] ÷ future credits. If the required average exceeds the maximum scale value (e.g., 4.0), the target is mathematically unreachable without more credits or grade replacement.",
      howToUse: [
        "For each course, enter the letter grade you received (A, A−, B+, etc.).",
        "Enter the credit hours for that course (typically 3 or 4).",
        "Add additional rows for every course in the term.",
        "Results update as you type to show your term GPA, total credits and total grade points.",
        "To find cumulative GPA, combine every course across all terms in one list.",
      ],
      example:
        "A 2.85 GPA over 60 credits gives 171 quality points. To reach 3.20 after 30 more credits, you need 288 points in total. The remaining 117 points require a 3.90 average. At 4.0 throughout, the minimum is 26.25 credits, or 27 whole credits.",
      faqs: [
        {
          q: "How is GPA calculated on a 4.0 scale?",
          a: "Multiply each course's grade point (A=4.0, B=3.0, C=2.0, D=1.0, F=0) by its credit hours, sum these across all courses, then divide by the total credit hours attempted. The result is your GPA on a 4.0 scale.",
        },
        {
          q: "How do I calculate my cumulative GPA?",
          a: "List every course from every term, multiply each grade point by its credits, sum them all, and divide by total credits attempted. Entering all courses at once gives the same cumulative GPA as your transcript.",
        },
        {
          q: "What is a good GPA?",
          a: "A 3.5 GPA (B+ average) is generally considered strong and qualifies for many scholarships and graduate programs. A 3.7+ is competitive for top-tier graduate schools; 3.0 is a common minimum for honor rolls and some programs.",
        },
        {
          q: "How do AP, IB or honors credits affect GPA?",
          a: "Many high schools add 1.0 to the grade point for honors/AP/IB courses (so an A becomes 5.0). College policies vary — some cap the boost. Check your school's weighting policy and adjust grade points accordingly.",
        },
        {
          q: "Does an F affect my GPA?",
          a: "Yes. An F earns 0 grade points but the credits still count in the denominator, so it pulls your GPA down sharply. A 3-credit F combined with a 3-credit A gives (4.0×3 + 0×3) ÷ 6 = 2.0 GPA for those two courses.",
        },
      ],
      relatedSearches: [
        "GPA calculator 4.0 scale",
        "college GPA calculator",
        "cumulative GPA calculator",
        "grade point average calculator",
        "weighted GPA calculator",
        "semester GPA calculator",
        "GPA calculator with credits",
        "how to calculate GPA",
      ],
      lastReviewed: "2026-12-29",
    },
  },
  {
    id: "grade",
    name: "Grade Calculator",
    category: "other",
    short: "Grade",
    description:
      "Find the final grade needed on remaining work to hit a target average.",
    icon: ClipboardCheck,
    keywords: ["grade", "class", "final"],
    seoTitle: "Final Grade Calculator — What You Need on the Exam",
    seo: {
      definition:
        "A final grade calculator works backwards from your target class average to tell you the score you need on remaining assignments or the final exam — based on weighted categories like homework, quizzes, midterms and finals.",
      formula:
        "If current grade = Σ(category_score × category_weight) so far, then needed_score = (target − Σ(earned_weight)) ÷ remaining_weight. The calculator solves for the score required on the final exam or remaining category to reach your target.",
      howToUse: [
        "Enter your current overall grade (%) and how much it is worth (e.g. 80% of the class is complete so far).",
        "Enter your target final grade (%) — the overall average you want to finish with.",
        "Enter the weight (%) of the remaining assignment or final exam.",
        "Results update as you type to show the minimum score you need on the final to hit your target.",
        "Compare the needed score to the max possible to see if your goal is realistic.",
      ],
      example:
        "Your current grade is 85% and 75% of the class is complete. The final exam is worth 25%. To finish with a 90%: needed = (90 − 85 × 0.75) ÷ 0.25 = (90 − 63.75) ÷ 0.25 = 105%. Since 105% is impossible, you cannot reach 90% — a realistic max is 85 × 0.75 + 100 × 0.25 = 88.75%.",
      faqs: [
        {
          q: "How do I calculate my final grade?",
          a: "Multiply each category score by its weight, sum those products, and divide by the total weight. For example, if homework is 90% worth 40% and exams are 80% worth 60%, final grade = 90×0.4 + 80×0.6 = 84%.",
        },
        {
          q: "What score do I need on my final exam?",
          a: "Use this formula: needed = (target_grade − current_grade × current_weight) ÷ final_weight. Our calculator does the algebra for you — enter your current grade, the weights, and your target, and it returns the score needed.",
        },
        {
          q: "How are weighted grades calculated?",
          a: "Each category (homework, quizzes, tests) has a weight that sums to 100%. Multiply each category average by its weight and add them up. A 90% homework average at 40% weight contributes 36 points to your final grade.",
        },
        {
          q: "Is a 90% an A?",
          a: "On the standard U.S. scale, 90–92% is an A−, 93–96% is an A, and 97–100% is an A+. Some schools use 93 as the A threshold. Check your syllabus for the exact cutoffs your instructor uses.",
        },
        {
          q: "Can I still get an A if my current grade is a B?",
          a: "It depends on how much of the class is left. Use the calculator: if the score needed on the final is over 100%, an A is mathematically out of reach; if it's between 0 and 100%, the A is still achievable with strong performance.",
        },
      ],
      relatedSearches: [
        "final grade calculator",
        "what do I need on my final",
        "weighted grade calculator",
        "grade calculator with weights",
        "class grade calculator",
        "final exam score calculator",
        "target grade calculator",
        "semester grade calculator",
      ],
      // ── Rich content for indexing value ──
      resultGuide: [
        "The needed score is the minimum percentage you must achieve on the remaining work (usually the final exam) to reach your target overall grade. If your current grade is 85%, 75% of the class is done, and the final is worth 25%, you need 105% on the final to reach 90% overall — which is impossible. The maximum you can achieve is 85×0.75 + 100×0.25 = 88.75%.",
        "If the needed score is between 0% and 100%, your target is achievable. A needed score of 92.8% on a final means you need a strong but realistic performance. A needed score of 50% means you can coast — even a mediocre final keeps your target.",
        "Weight matters more than current grade. A final worth 10% barely moves your overall grade (each point on the final is worth 0.1 points overall), while a final worth 40% can swing your grade by 4 full points for every 10-point difference on the final.",
      ],
      method: {
        formula:
          "Current standing = Σ(score × weight) for all completed categories. Needed score = (target × total_weight − current_standing) ÷ remaining_weight. If needed > 100, the target is mathematically unreachable; if needed ≤ 0, you have already exceeded the target.",
        assumptions: [
          "All category weights sum to 100% (or 1.0 as a decimal).",
          "The remaining work is a single category (e.g. one final exam) at the stated weight.",
          "Scores are percentages on a 0–100 scale.",
          "Extra credit is not included unless explicitly modeled in the current grade.",
        ],
        excludes: [
          "Drop-the-lowest policies, which change the effective weight of remaining work.",
          "Curves and grade modifications applied after raw scores are computed.",
          "Plus/minus grading boundaries (a 89.5% might round to an A− at some schools).",
          "Attendance or participation points not included in the entered current grade.",
        ],
      },
      limits: [
        "The calculator assumes the current grade already reflects all completed work — if you omitted a category, the result will be wrong.",
        "If your syllabus uses points rather than percentages, convert first (e.g. 180/200 = 90%).",
        "Some instructors drop the lowest quiz or assignment; this changes the effective weight of the final.",
        "The needed score is a mathematical minimum — it does not account for exam difficulty or your preparedness.",
      ],
      sources: [
        {
          title: "U.S. Department of Education — Grading and Reporting",
          url: "https://www2.ed.gov/about/bdscomm/list/mathpanel/final-report-analytical-appx.pdf",
        },
      ],
      lastReviewed: "2026-11-17",
    },
  },
  {
    id: "concrete",
    name: "Concrete Calculator",
    category: "other",
    short: "Concrete",
    description: "Estimate cubic yards and whole bags from square feet and thickness or from dimensions. Compare volume before and after a waste allowance.",
    icon: HardHat,
    seoTitle: "Concrete Calculator for Slabs, Yards and Bags",
    keywords: ["concrete", "construction", "volume"],
    seo: {
      definition: "Estimate volume and whole bags from a square footage or a set of dimensions. The waste allowance changes the planning quantity for each shape.",
      formula: "In Area mode, multiply square feet by thickness in feet. For inches, divide the thickness by 12 first. Multiply by quantity for identical sections, then divide cubic feet by 27 for cubic yards. Multiply the base volume by (1 + waste percentage ÷ 100). Divide adjusted cubic feet by the selected bag yield and round up once.",
      howToUse: [
        "Choose Area for known square footage. Choose Slab, Footing, Column or Hole / Round column for dimensions.",
        "In Area mode enter square feet per section and select the thickness unit. For other shapes enter all dimensions in the same selected unit.",
        "Enter the number of identical sections as a whole number. Use 1 for the total area of the job.",
        "Choose a bag yield and enter Extra waste, using 0 for none.",
        "Check the volume before waste and the adjusted volume. The rounded bag count already includes the allowance."
      ],
      example: "Choose Area, inches, quantity 1 and the 80 lb bag. For 1,000 ft² at 4 inches, the volume is 333.33 ft³ or 12.35 yd³ before waste. With 7% waste, the estimate is 13.21 yd³ or 595 bags. At 6 inches, the same area needs 500 ft³ or 18.52 yd³ before waste and 19.81 yd³ or 892 bags with the same allowance.",
      faqs: [
        {
          q: "How do I calculate square footage for concrete?",
          a: "For a rectangle, multiply length by width using the same unit. For multiple areas, calculate each section and add them. Use a circle or other shape formula where appropriate."
        },
        {
          q: "How much concrete is needed for 1,000 square feet?",
          a: "At 4 inches thick, the theoretical volume is about 12.35 cubic yards. At 6 inches, it is about 18.52 cubic yards. Actual ordering may require a separately selected allowance."
        },
        {
          q: "How much concrete is needed per square foot?",
          a: "There is no single volume per square foot without thickness. At 4 inches, one square foot uses one-third of a cubic foot; at 6 inches, it uses one-half cubic foot."
        },
        {
          q: "How many cubic feet are in a cubic yard?",
          a: "There are 27 cubic feet in one cubic yard. Divide cubic feet by 27 to convert the geometric volume to cubic yards."
        },
        {
          q: "Should I add 5% or 10% extra?",
          a: "The allowance depends on the site, shape, subgrade, measurement confidence, placement method and supplier guidance. Treat any percentage as a planning assumption, not a universal rule."
        },
        {
          q: "Does this calculator tell me how thick the slab should be?",
          a: "No. Slab thickness and reinforcement are design decisions affected by loads, soil, support, materials and codes. Use engineered plans or qualified professional advice."
        }
      ],
      relatedSearches: [
        "concrete yardage calculator",
        "concrete bag calculator",
        "how many bags of concrete do I need",
        "concrete slab calculator",
        "cubic yards of concrete calculator",
        "concrete footing calculator",
        "ready mix concrete calculator",
        "concrete column calculator"
      ],
      lastReviewed: "2026-12-30",
    },
  },
  {
    id: "subnet",
    name: "Subnet Calculator",
    category: "other",
    short: "Subnet",
    description:
      "Enter an IPv4 address and CIDR prefix to find the mask, block size and usable range. See how /31 point-to-point links and /32 host routes differ.",
    icon: Network,
    seoTitle: "IPv4 Subnet Calculator for CIDR and Host Ranges",
    keywords: ["subnet", "ip", "cidr", "network"],
    seo: {
      definition:
        "Enter a dotted IPv4 address in the first field and the prefix length in CIDR. The calculator shows the block containing that address, its masks and the first and last usable addresses.",
      formula:
        "The prefix gives the number of leading ones in the IPv4 mask. A /24 mask is 255.255.255.0. The network address is the IP address AND the mask. The last address is the network address OR the inverse mask. The block contains 2^(32 − prefix) addresses. Through /30, subtract two for the network and broadcast addresses. A /31 point-to-point link uses both addresses. A /32 identifies one host.",
      howToUse: [
        "Enter the IPv4 address (e.g. 192.168.1.1).",
        "Enter the prefix length as a number from 0 to 32, without a slash. A preset replaces both fields.",
        "Read Network, Subnet mask and Usable hosts. For /31 and /32, the broadcast field shows Not applicable.",
        "Compare Total addresses with Usable hosts to see which addresses have been reserved.",
        "For multiple subnets, repeat with each CIDR block.",
      ],
      example:
        "For IP 192.168.1.1/24: the network address is 192.168.1.0, the broadcast address is 192.168.1.255, the subnet mask is 255.255.255.0, the wildcard mask is 0.0.0.255, and there are 254 usable host addresses (192.168.1.1 through 192.168.1.254).",
      faqs: [
        {
          q: "What is a /24 subnet?",
          a: "A /24 uses 24 bits for the network prefix and leaves 8 bits for addresses. That gives 256 addresses. With the network and broadcast addresses reserved, 254 remain for hosts.",
        },
        {
          q: "How do I find the network and broadcast address?",
          a: "The network address is the first address in the block. For prefixes through /30 the last address is the broadcast address. For example, 192.168.1.1/24 belongs to the block from 192.168.1.0 through 192.168.1.255. The /31 and /32 cases have no separate broadcast address.",
        },
        {
          q: "How many usable hosts are in a subnet?",
          a: "A /24 has 254 usable addresses, a /26 has 62 and a /30 has 2. For a /31 point-to-point link, both addresses are usable. A /32 represents one address.",
        },
        {
          q: "What is CIDR notation?",
          a: "CIDR (Classless Inter-Domain Routing) notation writes an IP followed by a slash and the prefix length, e.g. 10.0.0.0/8. The prefix length is the number of leading 1 bits in the subnet mask, which replaces the older class A/B/C system.",
        },
        {
          q: "What is a wildcard mask?",
          a: "A wildcard mask is the inverse of a subnet mask (every bit flipped) and is used in Cisco ACLs and OSPF configuration. For 255.255.255.0, the wildcard mask is 0.0.0.255, meaning the last octet is ignored when matching addresses.",
        },
      ],
      resultGuide: [
        "Choose the 203.0.113.7/28 preset. The mask is 255.255.255.240, leaving four address bits. The block runs from 203.0.113.0 to 203.0.113.15. The usable range starts at 203.0.113.1 and ends at 203.0.113.14.",
        "Keep 203.0.113.7 and change the prefix to 31. On a point-to-point link, both 203.0.113.6 and 203.0.113.7 are endpoints. At 32, the first and last host are both 203.0.113.7. Neither case reserves a separate broadcast address."
      ],
      method: {
        formula: "For prefix p, the block has 2^(32 − p) addresses. The first p bits of the subnet mask are ones. Applying the mask to the address gives the start of the block. The wildcard mask flips the mask bits.",
        assumptions: [
          "For /0 through /30, the count reserves the first and last address.",
          "The /31 count assumes a point-to-point link. A /32 denotes one host."
        ],
        excludes: [
          "IPv6, address occupancy and provider-specific reservations.",
          "Reachability and routing policy."
        ]
      },
      limits: [
        "The count describes the address block. A router, gateway or service may already use some of the addresses.",
        "Scope checks only the three RFC 1918 private ranges. Outside RFC 1918 includes special-purpose addresses and does not establish public reachability.",
        "The IP class is a historical label. The prefix you enter determines the block size."
      ],
      sources: [
        {
          title: "RFC 4632 — CIDR block sizes and host routes",
          url: "https://www.rfc-editor.org/rfc/rfc4632.txt"
        },
        {
          title: "RFC 3021 — Point-to-point /31 addressing",
          url: "https://www.rfc-editor.org/rfc/rfc3021.txt"
        },
        {
          title: "RFC 1918 — Private IPv4 address ranges",
          url: "https://www.rfc-editor.org/rfc/rfc1918.txt"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "subnet calculator CIDR",
        "IP subnet calculator",
        "IPv4 subnet calculator",
        "network and broadcast address calculator",
        "CIDR to subnet mask converter",
        "subnet mask calculator",
        "wildcard mask calculator",
        "how many hosts in a subnet",
      ],
    },
  },
  {
    id: "password-generator",
    name: "Password Generator",
    category: "other",
    short: "Password Generator",
    description:
      "Create strong, random passwords with custom length and character sets.",
    icon: KeyRound,
    keywords: ["password", "generator", "security"],
    seo: {
      definition:
        "A strong password generator creates random, high-entropy passwords using a configurable mix of uppercase letters, lowercase letters, digits and symbols — protecting your accounts from brute-force and dictionary attacks.",
      formula:
        "Password entropy in bits = length × log2(charset_size). Lowercase-only (26 chars) at 12 characters = 12 × log2(26) ≈ 56 bits. Mixed case + digits + symbols (87 chars in the default pool) at 16 characters = 16 × log2(87) ≈ 103 bits — strong enough to defeat any offline cracking attempt.",
      howToUse: [
        "Set the desired password length (16+ characters recommended).",
        "Tick the character classes to include: uppercase, lowercase, digits, symbols.",
        "Optionally exclude ambiguous characters (l, I, 1, O, 0) for readability.",
        "Click Generate to create a new random password.",
        "Copy the result and paste it into a password manager — never reuse it across sites.",
      ],
      example:
        "With all 4 character classes enabled at 16 characters, the generator produces passwords like 'K7#mQ2$vL9&pX5@n'. This password has an alphabet size of 87 (26 upper + 26 lower + 10 digits + 25 symbols), giving entropy = 16 × log2(87) ≈ 103 bits — equivalent to a 1-in-10^31 chance of being guessed.",
      faqs: [
        {
          q: "What makes a strong password?",
          a: "Length, randomness and uniqueness. Use at least 12–16 characters drawn from a mix of uppercase, lowercase, digits and symbols, generated by a cryptographic random source. Never reuse passwords across accounts.",
        },
        {
          q: "How long should my password be?",
          a: "Aim for 16+ characters with all character classes enabled, which gives ~100 bits of entropy — well beyond the reach of any modern GPU cracking rig. Length matters more than complexity: a 20-char lowercase password is stronger than an 8-char complex one.",
        },
        {
          q: "How is password entropy calculated?",
          a: "Entropy (bits) = length × log2(charset_size). A 12-character password using all 87 characters in the default pool (26 upper + 26 lower + 10 digits + 25 symbols) has 12 × 6.44 ≈ 77 bits of entropy. Each additional bit doubles the cracking difficulty.",
        },
        {
          q: "Are random passwords safer than passphrases?",
          a: "Both can be very secure. Random passwords are shorter for the same entropy; passphrases (4–6 random words) are easier to type and remember. For a password manager, use random passwords — you copy-paste them anyway.",
        },
        {
          q: "Should I use a different password for every site?",
          a: "Yes, always. If one site is breached, attackers try the leaked password against your other accounts (credential stuffing). A password manager plus this generator makes unique-per-site passwords effortless.",
        },
      ],
      relatedSearches: [
        "strong password generator",
        "random password generator",
        "secure password generator",
        "password strength checker",
        "memorable password generator",
        "passphrase generator",
        "password entropy calculator",
        "16 character password generator",
      ],
      resultGuide: [
        "Entropy measures the true mathematical search space of your password in bits — every extra bit doubles the number of guesses required by brute force. With all four character sets enabled (87 symbols total: 26 uppercase, 26 lowercase, 10 digits, 25 symbols), a 16-character password reaches 16 × log₂(87) ≈ 103.1 bits of entropy — far beyond offline GPU cracking feasibility.",
        "Adding length beats adding unusual symbols: a 12-character password from the full 87-character pool has 77.3 bits of entropy, while extending a lowercase-only password (26 chars) from 12 to 20 characters raises it from 56.4 to 94.0 bits.",
        "Enabling Exclude Ambiguous removes look-alike characters (0, O, 1, l, I, |, backtick) to prevent typos when reading passwords off a screen, reducing the alphabet slightly — so increase length by 1 character if you want identical entropy.",
      ],
      method: {
        formula:
          "Random bytes are drawn from the browser's CSPRNG via crypto.getRandomValues using rejection sampling to eliminate modulo bias. Entropy (bits) = length × log₂(alphabet size), where alphabet size reflects the exact deduplicated character sets currently enabled after ambiguous-character filtering. Strength thresholds: < 28 bits Weak, 28–35 Fair, 36–59 Good, 60–127 Strong, 128+ Very Strong (capped at Fair if length < 8 or only 1 set is enabled).",
        assumptions: [
          "Entropy assumes uniformly independent selection across the enabled character pool — true only when generated by a CSPRNG rather than human choice.",
          "Generation occurs 100% locally in browser memory; passwords are never transmitted, logged, or stored by Calnivo.",
          "Time-to-crack tiers represent rough illustrative offline attack bounds rather than a guarantee against targeted attacks.",
        ],
        excludes: [
          "Checks against breached-password corpuses (such as Have I Been Pwned), which only matter for reused or human-chosen passwords.",
          "Site-specific composition quirks (maximum length caps or banned punctuation characters).",
          "Protection against phishing, keyloggers, malware, or password reuse across websites.",
        ],
      },
      limits: [
        "Calculated entropy applies to freshly generated random strings only — substituting '@' for 'a' in a dictionary word gives far less real security than the character-set formula implies.",
        "Some legacy banking or government portals still reject symbols or truncate passwords past 16–32 characters; if a site truncates silently, your real entropy drops accordingly.",
        "A strong password cannot defend against credential stuffing if reused on multiple accounts, or against phishing without multi-factor authentication (MFA / passkeys).",
      ],
      sources: [
        {
          title: "NIST SP 800-63B — Digital Identity Guidelines (Authentication & Passwords)",
          url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
        },
        {
          title: "MDN / W3C Web Crypto API — Crypto.getRandomValues()",
          url: "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues",
        },
      ],
      lastReviewed: "2026-12-23",
    },
  },
  {
    id: "conversion",
    name: "Conversion Calculator",
    category: "other",
    short: "Conversion",
    description:
      "Convert length, weight, temperature, volume and speed. Compare results across units and check how rounding affects the reverse conversion.",
    icon: ArrowLeftRight,
    keywords: ["conversion", "units", "convert"],
    seo: {
      definition:
        "Convert units of length, weight, temperature, volume and speed, including metric and imperial units.",
      formula:
        "Most conversions use a multiplicative factor: result = input × conversion_factor (e.g. 1 inch = 2.54 cm exactly). Temperature uses an offset: °F = °C × 9/5 + 32, °C = (°F − 32) × 5/9, K = °C + 273.15.",
      howToUse: [
        "Pick a category from Length, Weight, Temperature, Volume and Speed.",
        "Choose the unit you are converting from and enter the value.",
        "Choose the unit you are converting to.",
        "Read the result in To value (read-only). It updates automatically.",
        "Swap units keeps the input number. To reverse the calculation, enter the previous result after swapping.",
      ],
      example:
        "Converting 10 inches to centimeters: 10 × 2.54 = 25.4 cm. Converting 100 °F to Celsius: (100 − 32) × 5/9 = 37.78 °C. Converting 1 mile to kilometers: 1 × 1.609344 = 1.609 km. Converting 1 gallon (US) to liters: 1 × 3.78541 = 3.785 L.",
      faqs: [
        {
          q: "How do I convert Celsius to Fahrenheit?",
          a: "Multiply the Celsius temperature by 9/5 (1.8) and add 32. For 20 °C: 20 × 1.8 + 32 = 68 °F. This calculator handles the offset automatically — just pick the units.",
        },
        {
          q: "How many centimeters are in an inch?",
          a: "Exactly 2.54 cm = 1 inch, by international definition. To convert inches to centimeters multiply by 2.54; to convert centimeters to inches divide by 2.54 (or multiply by 0.3937).",
        },
        {
          q: "How do I convert kilograms to pounds?",
          a: "Multiply kilograms by 2.20462 to get pounds (1 kg = 2.20462 lb). To go the other way, multiply pounds by 0.453592. For everyday use, 1 kg ≈ 2.2 lb is close enough.",
        },
        {
          q: "What is the difference between US and imperial gallons?",
          a: "A US gallon holds about 3.785 liters. An imperial gallon holds more. Volume offers US Gallon only, so check which gallon your source uses before entering the number.",
        },
        {
          q: "How do I convert miles per hour to kilometers per hour?",
          a: "Multiply mph by 1.609344 to get km/h. So 60 mph = 96.56 km/h. To convert km/h to mph, divide by 1.609344 (or multiply by 0.621371): 100 km/h ≈ 62.14 mph.",
        },
      ],
      resultGuide: [
        "Try 10 inches to centimeters. The result is 25.4 cm. Swap units keeps the input at 10, so you are now converting 10 cm to inches. Enter 25.4 in the new input to recover the original 10 inches.",
        "For 100 °F, the To value field gives 37.77777778 °C. The result card shows 37.777778 °C. Both come from the same calculation. Keep the more precise value if you plan to convert again."
      ],
      method: {
        formula: "For length, weight, volume and speed, multiply by the source unit factor and divide by the destination unit factor. An inch is 0.0254 meters and a centimeter is 0.01 meters, so 10 × 0.0254 ÷ 0.01 gives 25.4. For temperature, °F = °C × 9/5 + 32, °C = (°F − 32) × 5/9 and K = °C + 273.15.",
        assumptions: [
          "Both units must belong to the same category.",
          "Temperatures are readings on a scale. The conversion accounts for the offset between freezing points on the Celsius and Fahrenheit scales."
        ],
        excludes: [
          "Conversions between weight and volume, which require the density of the material.",
          "Imperial gallons. The volume menu uses US gallons."
        ]
      },
      limits: [
        "For a temperature change, use the scale factor alone. A rise of 10 °C is a rise of 18 °F, while a reading of 10 °C equals 50 °F.",
        "Check the unit on the container before converting a gallon to liters. A UK imperial gallon is larger than a US gallon.",
        "Small values can round to zero on the result card. Check To value for up to eight decimal places or switch to a smaller destination unit."
      ],
      sources: [
        {
          title: "Federal Highway Administration — Metric conversion factors",
          url: "https://www.fhwa.dot.gov/publications/convtabl.cfm"
        },
        {
          title: "National Weather Service — Temperature conversions",
          url: "https://www.weather.gov/ama/conversions"
        }
      ],
      lastReviewed: "2026-12-29",
      relatedSearches: [
        "unit conversion calculator",
        "length weight temperature converter",
        "metric to imperial converter",
        "cm to inches converter",
        "kg to lbs converter",
        "Celsius to Fahrenheit converter",
        "miles to km converter",
        "gallons to liters converter",
      ],
    },
  },
];

export const CALCULATOR_MAP: Record<string, CalculatorMeta> = Object.fromEntries(
  CALCULATORS.map((c) => [c.id, c]),
);

export function calculatorsByCategory(cat: CalculatorCategory) {
  return CALCULATORS.filter((c) => c.category === cat);
}

export function searchCalculators(q: string): CalculatorMeta[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  return CALCULATORS.filter((c) => {
    const hay = (
      c.name +
      " " +
      c.short +
      " " +
      c.description +
      " " +
      c.keywords.join(" ")
    ).toLowerCase();
    return hay.includes(query);
  });
}
