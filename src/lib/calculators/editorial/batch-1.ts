import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_1: Record<string, EditorialGuide> = {
  "uk-trading-allowance-tax": {
    seoTitle: "UK Trading Allowance Tax Calculator: 2026/27 and 2027/28",
    metaDescription:
      "Estimate taxable side-income profit for the UK. Compare the trading allowance with allowable expenses and understand the tax-year, region and reporting rules that affect the result.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Start with gross receipts, not the money left in your bank account",
        paragraphs: [
          "The UK trading allowance is easiest to misunderstand when a side business is described in terms of what the owner \"made\". For tax purposes, begin with gross trading receipts: the qualifying income before deducting business expenses or the allowance. A freelancer who invoices £1,450, receives £1,200 after a platform fee and spends £180 on supplies has not automatically earned £1,020 of gross receipts. Identify gross qualifying receipts before applying either expenses or the allowance.",
          "The trading allowance is a tax relief, not a cash grant and not the same thing as the Personal Allowance. For 2026/27, HMRC guidance provides a trading allowance of up to £1,000. The UK government has announced an increase to £3,000 from 6 April 2027 for 2027/28, tagged here as announced policy dependent on final enacted legislation under Finance Bill 2026-27.",
          "The allowance applies to qualifying trading or miscellaneous income from one or more trades combined — not £1,000 tax-free for every separate side hustle. The property allowance is a separate relief for qualifying property income and must not be merged into the trading allowance field or applied to partnership profit or PAYE salary.",
        ],
      },
      {
        heading: "Compare two profit routes without stacking deductions",
        paragraphs: [
          "Under the allowance route, qualifying receipts are reduced by the available trading allowance (subject to eligibility rules). Under the actual-expenses route, qualifying receipts are reduced by allowable business expenses. These are alternatives for the same income: you cannot deduct both the trading allowance and actual business expenses against the same receipts.",
          "Consider a graphic designer with £4,800 of qualifying receipts and £1,650 of allowable expenses in 2026/27. The allowance route gives £3,800 of taxable trading profit, while the actual-expenses route gives £3,150. The lower figure is only preferable when the expenses are genuinely allowable, documented and permitted for your Self Assessment situation.",
          "Similarly, for a photographer with £1,900 of receipts and £1,250 of genuine business expenses, the allowance route yields £900 of taxable profit and the expense route yields £650. That £250 difference is a difference in taxable profit — not £250 of tax saved. The actual tax saving depends on your marginal band and wider tax position.",
        ],
      },
      {
        heading: "How an extra pound of trading profit affects an existing PAYE job",
        paragraphs: [
          "Side-income tax alongside a PAYE job is modeled incrementally: compute Income Tax on baseline employment income, then compute Income Tax on employment income plus taxable trading profit, and take the difference. That incremental figure estimates the additional Income Tax caused by the side profit under the entered tax year and region.",
          "Using an England example of £30,000 PAYE employment income, £5,000 gross trading receipts and the £1,000 allowance (2026/27): taxable trading profit is £4,000, incremental Income Tax at the 20% basic rate is £800, and Class 4 NI is £0 because trading profit is below £12,570. Cash remaining before actual operating costs is £5,000 − £800 = £4,200. Taxable profit less modeled tax and NI is £4,000 − £800 = £3,200. Those two figures answer different questions and are labelled separately in the breakdown above.",
          "For 2026/27, HMRC Class 4 National Insurance applies to self-employed profits at 6% between £12,570 and £50,270, and 2% above £50,270. Voluntary Class 2 contributions, student-loan repayments, pension relief and Gift Aid are outside this estimate.",
        ],
      },
      {
        heading: "The tax-year and region selector changes the answer",
        paragraphs: [
          "For 2026/27, the standard Personal Allowance is £12,570 and tapers by £1 for every £2 of adjusted net income above £100,000, reaching £0 at £125,140. England, Wales and Northern Ireland share three main bands (Basic 20%, Higher 40%, Additional 45%). Scotland uses six non-savings, non-dividend bands: Starter 19%, Basic 20%, Intermediate 21%, Higher 42%, Advanced 45% and Top 48%.",
          "If you moved between UK nations mid-year, earn dividend or savings income, or need split-year treatment, a single nation dropdown cannot capture every statutory rule. Always treat the 2027/28 £3,000 allowance scenario as announced legislation until enacted and verify your exact thresholds with HMRC before filing.",
        ],
      },
      {
        heading: "Real-world nuances and what sits outside this estimate",
        paragraphs: [
          "Delivery riders and marketplace sellers often see net payouts after platform fees, commissions or refunds. Do not enter a net bank payout as gross trading receipts without checking what the statement represents. Likewise, selling unwanted personal possessions occasionally is different from repeated buying and reselling with the intention to make a profit, and capital-gains rules may apply to certain disposals.",
          "Keep records of dates, suppliers, amounts and business-use proportions for any expense you deduct — especially mixed-use laptops or mobile phones. This estimator omits Class 2 voluntary NI, student loans, VAT registration (£90,000 threshold), pension relief, payments on account, partnership allocations, property allowance claims and loss relief carried forward.",
        ],
      },
    ],
    cases: [
      {
        title: "Sole trader with modest equipment costs",
        body: "A freelance illustrator records £3,600 of gross receipts and £420 of allowable software and materials in 2026/27. Allowance-route taxable profit is £2,600 versus £3,180 under actual expenses — a £580 difference in taxable profit (not £580 of tax saved).",
      },
      {
        title: "Two small trading activities",
        body: "£650 from weekend tutoring and £540 from occasional design work total £1,190 of combined gross trading receipts. HMRC treats qualifying trading income from multiple trades together, so enter the combined total rather than applying £1,000 separately to each activity.",
      },
      {
        title: "PAYE salary close to a tax band threshold",
        body: "When PAYE income sits just below the £50,270 Higher-rate threshold (England/Wales/NI), part of your trading profit may be taxed at 20% and the remainder at 40%. Comparing total tax with and without trading profit handles the split accurately.",
      },
      {
        title: "Partly personal phone bill",
        body: "If a mobile phone costs £900 a year and is used half for work and half privately, entering the full £900 overstates allowable expenses. Enter only the substantiated business proportion.",
      },
    ],
    faqs: [
      {
        q: "Is the trading allowance the same as the Personal Allowance?",
        a: "No. The trading allowance applies to qualifying gross trading or miscellaneous receipts. The Personal Allowance (£12,570 for 2026/27) is part of the wider Income Tax calculation across your total taxable income.",
      },
      {
        q: "Can I use the trading allowance if I have a PAYE job?",
        a: "Having a PAYE job does not stop you claiming the trading allowance on eligible side-hustle income. Your PAYE salary determines which marginal Income Tax bands apply to any taxable trading profit above the allowance.",
      },
      {
        q: "Does income below £1,000 always mean I do not need to file?",
        a: "Not always. HMRC describes circumstances where gross trading income at or below £1,000 may not need to be reported, but you may still need or want to submit Self Assessment for other income, loss relief, benefits or voluntary contributions.",
      },
      {
        q: "Can I deduct the allowance and actual expenses together?",
        a: "No. Against the same qualifying trading income, you use either the trading allowance or actual allowable expenses — never both.",
      },
      {
        q: "Why do cash left before costs and taxable profit less tax show different numbers?",
        a: "In the England example of £5,000 gross receipts, £1,000 allowance and £800 incremental tax: cash remaining before operating costs is £5,000 − £800 = £4,200. Taxable profit less tax is £4,000 − £800 = £3,200. They measure different quantities and are shown separately.",
      },
      {
        q: "Does this calculator give my final HMRC tax bill?",
        a: "No. It models incremental Income Tax and Class 4 NI under the entered inputs and excludes Class 2 NI, student loans, pension relief, VAT, benefits and other income sources.",
      },
    ],
    sources: [
      {
        title: "HMRC — Tax-free allowances on property and trading income",
        url: "https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income",
      },
      {
        title: "HMRC — HS222 How to calculate your taxable profits (2026)",
        url: "https://www.gov.uk/government/publications/how-to-calculate-your-taxable-profits-hs222-self-assessment-helpsheet/hs222-how-to-calculate-your-taxable-profits-2026",
      },
      {
        title: "HMRC — Increasing the trading allowance (2027/28)",
        url: "https://www.gov.uk/government/publications/income-tax-increasing-the-trading-allowance/increasing-the-trading-allowance",
      },
      {
        title: "HMRC — Income Tax rates and Personal Allowances",
        url: "https://www.gov.uk/income-tax-rates",
      },
      {
        title: "HMRC — Income Tax in Scotland",
        url: "https://www.gov.uk/scottish-income-tax/how-it-works",
      },
      {
        title: "HMRC — National Insurance rates and thresholds",
        url: "https://www.gov.uk/government/publications/rates-and-allowances-national-insurance-contributions/rates-and-allowances-national-insurance-contributions",
      },
    ],
  },

  payment: {
    seoTitle: "Loan Payment Calculator with Grace Period: Compare Payment Holidays",
    metaDescription:
      "Estimate how a loan grace period changes the balance and later payments. Compare interest-only, capitalized-interest payment holidays and term-extension scenarios with clear assumptions.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "“Grace period” is not one universal loan feature",
        paragraphs: [
          "In lending, a grace period can describe very different arrangements: a temporary payment holiday where unpaid interest capitalizes onto the balance, an interest-only pause where interest is paid each month while principal stays flat, a subsidized student-loan deferment where interest may be waived, or a credit-card purchase grace window that depends on paying the statement balance in full.",
          "The Grace Period tab above models the two most common contractual loan deferrals — a capitalized-interest payment holiday and an interest-only grace period — alongside a toggle for extending the original maturity date or keeping it fixed. Do not treat a payment holiday as interest-free unless your written agreement explicitly waives interest.",
          "Always confirm exact wording on your loan disclosure or servicer notice: whether interest compounds monthly or accrues daily, when unpaid interest capitalizes, whether fees apply and whether maturity extends.",
        ],
      },
      {
        heading: "How the two modeled treatments change your balance and installment",
        paragraphs: [
          "In an interest-only grace period, you pay monthly interest (P × i) during the grace window, so the principal balance remains at P when normal amortization begins. You avoid interest-on-interest capitalization, though cash leaves your account during the pause.",
          "In a capitalized-interest holiday, scheduled payments are $0 during the g-month pause and interest compounds monthly onto the balance: B = P × (1 + i)^g, where i = nominal annual rate ÷ 12. Regular amortization then restarts against that larger balance B.",
          "Whether the original maturity date moves matters just as much. With the term fixed (origTerm − g payments left), your payment rises for two reasons at once: a larger balance and fewer months left to repay it. With the term extended (full origTerm payments left after the pause), the monthly payment is lower — but lifetime interest is higher because the loan stays open longer.",
        ],
      },
      {
        heading: "Reproducible payment-holiday example",
        paragraphs: [
          "For a fixed-rate loan, the standard amortizing payment is M = B × i ÷ [1 − (1 + i)^(−n)]. Take an $18,000 balance at a 7.2% nominal annual rate (i = 0.006 monthly) over 60 months. With a 6-month capitalized payment holiday, the balance grows to $18,000 × (1.006)^6 ≈ $18,657.80.",
          "If the original maturity stays fixed (54 remaining payments), the post-grace installment climbs to roughly $405.53/month. If the term extends so 60 payments remain after the pause, the post-grace installment is roughly $371.21/month — lower monthly, but higher total interest over 66 total months. Under an interest-only pause, you pay $108/month during the 6-month window and keep principal at $18,000.",
        ],
      },
      {
        heading: "Compare cash-flow relief with lifetime cost before accepting",
        paragraphs: [
          "The lowest monthly payment after a pause is rarely the lowest lifetime cost. Review four figures together: cash paid during the grace period, balance when normal repayment resumes, revised monthly payment and total paid over the entire remaining term. For student loans, remember federal subsidized vs unsubsidized deferment and forbearance follow program-specific rules that can preserve or lose protections.",
          "Because this tool excludes origination fees, deferral administration fees, late charges, variable-rate resets and daily simple-interest accrual, use it for scenario planning and compare the output with your servicer's written revised amortization schedule.",
        ],
      },
    ],
    cases: [
      {
        title: "No-payment holiday with maturity held fixed",
        body: "A $12,000 loan at 9% nominal with 36 months remaining paused for 3 months without extending maturity leaves only 33 repayment months on a larger capitalized balance — raising the restart payment from both effects.",
      },
      {
        title: "Interest-only pause instead of capitalization",
        body: "Paying $90/month in interest during a 3-month pause on that $12,000 loan keeps principal at $12,000, shifting cash flow into the grace window rather than increasing the balance afterward.",
      },
      {
        title: "0% promotional or subsidized window",
        body: "Enter 0% only when your contract explicitly confirms interest is waived during the pause. A $0 required payment on a statement does not prove interest has stopped accruing.",
      },
      {
        title: "Variable rate resets mid-pause",
        body: "If your loan benchmark resets during a payment holiday, a single fixed-rate run cannot predict the exact future schedule. Treat it as a static-rate scenario rather than a lender quote.",
      },
    ],
    faqs: [
      {
        q: "Does a loan grace period mean interest is not charged?",
        a: "Not necessarily. Unless your agreement explicitly waives interest, interest typically accrues during a pause — either paid monthly (interest-only) or capitalized onto the principal.",
      },
      {
        q: "What is capitalized interest?",
        a: "Capitalized interest is unpaid interest added to your loan principal. After capitalization, future interest is charged on that higher combined balance.",
      },
      {
        q: "Why can my monthly payment jump sharply after a payment holiday?",
        a: "Because two things happen simultaneously when the original payoff date stays fixed: the balance has grown from unpaid interest, and fewer scheduled payments remain to pay it down.",
      },
      {
        q: "Is a grace period the same as forbearance?",
        a: "No. A grace period is typically built into a loan product or program (for example, post-graduation student-loan grace). Forbearance is a temporary modification granted during financial hardship; interest rules depend on the loan contract.",
      },
      {
        q: "Why does extending the term look cheaper monthly but cost more overall?",
        a: "Spreading the post-grace balance across more months lowers each installment, but keeps the balance outstanding longer so more total interest accrues.",
      },
      {
        q: "Will this match my lender statement to the penny?",
        a: "Not always. Lenders may use daily accrual, specific posting dates, variable rates, fees or contract-specific capitalization dates.",
      },
    ],
    sources: [
      {
        title: "Consumer Financial Protection Bureau — Tips for paying off student loans more easily",
        url: "https://www.consumerfinance.gov/paying-for-college/repay-student-debt/student-loan-debt-tips/",
      },
      {
        title: "Federal Student Aid — 5 Things to Know Before Consolidating Federal Student Loans",
        url: "https://studentaid.gov/articles/5-things-before-consolidating-student-loans/",
      },
    ],
  },

  "interest-rate": {
    seoTitle: "Weighted Average Interest Rate Calculator for Multiple Loans",
    metaDescription:
      "Calculate a balance-weighted rate across loans and compare it with a refinance offer. See each loan's contribution, the simple-average trap and what the blended rate leaves out.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Why a weighted rate differs from averaging percentages",
        paragraphs: [
          "When debts have unequal balances, the largest balance drives the overall borrowing rate. A simple arithmetic average gives a $500 credit card the same weight as a $240,000 mortgage, producing a misleading summary.",
          "The balance-weighted formula is Σ(balance × rate) ÷ Σ(balance). Each loan contributes annualized interest under the entered stated-rate convention; divide the total contribution by total outstanding balance to get the blended rate. This is the same core weighting concept used in federal Direct Consolidation Loans (subject to program rounding rules).",
        ],
      },
      {
        heading: "A worked three-loan portfolio",
        paragraphs: [
          "Suppose you carry $8,000 at 6.9%, $12,000 at 12.4% and $5,000 at 0% (total debt $25,000). Annualized interest contributions are $552 + $1,488 + $0 = $2,040. Dividing $2,040 by $25,000 yields a weighted average rate of 8.16%. By contrast, the simple average of 6.9%, 12.4% and 0% is 6.43% — sharply understating your true blended rate because the largest balance carries the highest rate.",
          "Notice that keeping the $5,000 promotional 0% loan in the denominator answers the question \"what is my blended rate across all $25,000 of debt?\" Dropping it would answer a different question: the blended rate across interest-bearing debt only.",
        ],
      },
      {
        heading: "Use comparable current balances and comparable rate types",
        paragraphs: [
          "Always enter current remaining principal — not original loan amounts or credit limits. If a $15,000 loan is paid down to $4,200, weighting it at $15,000 exaggerates its real influence today.",
          "Do not mix nominal interest rates, fee-inclusive APRs and effective annual yields (APYs) in the same list. Nominal rates state the contractual periodic rate annualized; APR can incorporate origination fees or points; APY includes compounding. Label your result according to the rate basis you entered, and remember that variable rates and expiring 0% promotions make the blended rate a point-in-time snapshot.",
        ],
      },
      {
        heading: "Why a lower blended rate does not guarantee refinancing saves money",
        paragraphs: [
          "Suppose your $25,000 portfolio blends to 8.16% and a lender offers a consolidation loan at 7.5% with a $900 origination fee and a longer repayment term. The headline rate is 0.66 percentage points lower, yet total interest plus fees over the full schedule can still be higher.",
          "Federal student loans also carry protections (income-driven repayment, deferment rules, potential forgiveness eligibility) that private refinancing permanently forfeits. Use the weighted rate as a benchmark, then compare full total-cost schedules — including fees, term length and loan protections — before consolidating.",
        ],
      },
    ],
    cases: [
      {
        title: "Dominant mortgage plus a small credit card",
        body: "$240,000 at 6.25% plus $4,000 at 24% averages simply to 15.125%, yet balances weight to roughly 6.54%. The low blended rate does not make the 24% card cheap — it still costs far more per dollar owed.",
      },
      {
        title: "Expiring 0% introductory balance",
        body: "A $3,000 promo balance pulls today's blended rate down, but will jump once the introductory window expires. Track the reset date separately instead of assuming the blended rate holds for the full term.",
      },
      {
        title: "Portfolio shifts after a lump-sum payment",
        body: "Paying $2,000 off a high-rate card lowers your blended rate immediately even though no lender changed its quoted rate, because weights shifted toward lower-rate balances.",
      },
      {
        title: "Comparing two refinance offers",
        body: "A 7.1% loan with $1,200 in fees is not automatically cheaper than a 7.4% no-fee offer. Compare payment amount, term, fees and total repaid.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate the weighted average interest rate?",
        a: "Multiply each loan's current balance by its interest rate, sum those products, and divide by the sum of all included balances.",
      },
      {
        q: "Should I use original loan amounts or current remaining balances?",
        a: "Use current remaining principal balances when measuring today's debt mix. Original balances only describe the portfolio at origination.",
      },
      {
        q: "Should a 0% promotional balance be included?",
        a: "Yes, when it is part of the total debt you want summarized — its balance belongs in the denominator and its interest contribution is zero for the stated rate period.",
      },
      {
        q: "Does a lower blended rate prove debt consolidation saves money?",
        a: "No. Origination fees, longer repayment terms, variable-rate risk and lost borrower protections can outweigh a lower advertised rate.",
      },
      {
        q: "Can I mix nominal interest rates and APRs?",
        a: "Not without converting them to a consistent basis first, because APR may fold in fees while nominal rates measure contractual accrual only.",
      },
      {
        q: "Why does the weighted tab call it a blended rate instead of APR?",
        a: "Because weighting nominal loan rates produces a balance-weighted nominal rate, not a legally standardized Truth-in-Lending APR reflecting fees.",
      },
    ],
    sources: [
      {
        title: "Federal Student Aid — 5 Things to Know Before Consolidating Federal Student Loans",
        url: "https://studentaid.gov/articles/5-things-before-consolidating-student-loans/",
      },
      {
        title: "Reserve Bank of India — Data Definition (Weighted Average Lending Rate)",
        url: "https://www.rbi.org.in/scripts/DataDefinition.aspx",
      },
      {
        title: "Reserve Bank of India — Indicative Illustration for Weighted Average Interest Rate",
        url: "https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/NT4921092018.pdf",
      },
    ],
  },

  interest: {
    seoTitle: "Daily Interest Calculator Between Two Dates: Actual/365 and Actual/360",
    metaDescription:
      "Estimate simple or compound interest between two dates. Inspect elapsed days, day-count conventions (Actual/365, Actual/360, Actual/Actual ISDA, 30/360) and leap-year handling.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "The date interval and day-count basis are part of the math",
        paragraphs: [
          "Daily interest depends on three core values — principal, annual interest rate and counted days — plus the day-count convention specified in your agreement. In the Daily Interest tab above, elapsed calendar days are computed as end date minus start date (exclusive of one endpoint: March 1 to March 15 is 14 elapsed days). If your contract counts both endpoints inclusively, adjust accordingly.",
          "Simple daily accrual multiplies principal × annual rate × (days ÷ denominator) without charging interest on accrued interest. Daily compounding adds each day's interest to the balance, growing via P × (1 + rate ÷ denominator)^days (or P × (1 + rate)^yearFactor for Actual/Actual ISDA). Never assume \"daily interest\" automatically means daily compounding.",
        ],
      },
      {
        heading: "A checkable 46-day example: Actual/365 vs Actual/360",
        paragraphs: [
          "Take $12,400 principal at an 8.75% simple annual rate across 46 elapsed days. Under Actual/365 Fixed: $12,400 × 0.0875 × 46 ÷ 365 = $136.74 (about $2.97 per diem). Under Actual/360: $12,400 × 0.0875 × 46 ÷ 360 = $138.64.",
          "That $1.90 gap is not a rounding artifact — dividing by 360 instead of 365 makes every day slightly more expensive (~1.39% higher interest). The four conventions supported above — Actual/365 Fixed, Actual/360, Actual/Actual ISDA and 30/360 — exist specifically so you can match the exact convention written into your loan note or savings terms.",
        ],
      },
      {
        heading: "How leap years and Actual/Actual ISDA behave",
        paragraphs: [
          "An interval crossing February 29 contains one extra calendar day. Actual/365 Fixed keeps 365 in the denominator even in leap years, while Actual/360 keeps 360. Actual/Actual ISDA splits the interval by calendar year, dividing leap-year days by 366 and non-leap-year days by 365, then summing the year fractions.",
          "The 30/360 convention replaces actual calendar days with standardized 30-day months and a 360-day year, commonly seen in certain corporate and municipal bonds or legacy schedules. Reversed dates (end before start) are rejected rather than returning a confusing negative interest figure.",
        ],
      },
      {
        heading: "When principal changes or statements differ by a few cents",
        paragraphs: [
          "A single-principal calculation assumes your balance stays constant for the entire span. If a $2,000 payment posts mid-period or a variable rate resets, break the span into separate date segments — calculate interest before the posting date on the old balance, then after it on the new balance — and sum the segments.",
          "Small cent-level differences against a bank or loan servicer statement usually come from daily rounding versus end-of-period rounding, payment cut-off times, weekend/holiday posting delays or accrued fees. For an exact loan payoff balance, request a written payoff quote with a specific good-through date from your lender.",
        ],
      },
    ],
    cases: [
      {
        title: "Month boundary with elapsed days",
        body: "January 20 to February 10 is 21 elapsed calendar days (exclusive date subtraction). Confirm whether your lender starts accruing on the disbursement date or the following business day.",
      },
      {
        title: "Interval crossing February 29",
        body: "In a leap year, Actual/365 divides the extra calendar day by 365 while Actual/Actual ISDA uses 366 for the portion of the span inside the leap year.",
      },
      {
        title: "Mid-period principal payment",
        body: "If $1,000 reduces principal on day 15 of a 30-day window, compute 15 days on the opening balance plus 15 days on the reduced balance separately rather than using one constant principal.",
      },
      {
        title: "End date entered before start date",
        body: "If end date precedes start date, the calculator withholds output rather than displaying negative interest that could be mistaken for a credit.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate daily interest between two dates?",
        a: "For simple interest, multiply principal by the annual rate and counted days, then divide by your contract's day-count denominator (such as 365 or 360).",
      },
      {
        q: "What is the difference between Actual/365 and Actual/360?",
        a: "Both count actual elapsed calendar days, but Actual/365 divides by 365 while Actual/360 divides by 360 — making Actual/360 produce slightly higher daily interest for the same nominal rate.",
      },
      {
        q: "Does daily interest always mean daily compounding?",
        a: "No. Interest can accrue daily as simple interest (only principal earns interest) or compound daily (accrued interest joins the balance). Check the agreement wording.",
      },
      {
        q: "Is the start date included in the day count?",
        a: "Standard date subtraction counts elapsed days (exclusive of one endpoint: March 1 to March 15 = 14 days). Some contracts count both endpoints inclusively, adding 1 day.",
      },
      {
        q: "Why is my lender's payoff quote higher than this estimate?",
        a: "Payoff quotes include projected per-diem interest through a settlement date, unpaid fees, late charges or mid-period balance/rate changes not modeled by a constant-principal run.",
      },
      {
        q: "Can I use this for credit cards or mortgages?",
        a: "Only as a simplified constant-balance check. Credit cards typically use average daily balance across purchases, payments and grace windows; mortgages use monthly amortization plus escrow.",
      },
    ],
    sources: [
      {
        title: "Consumer Financial Protection Bureau — Student loan interest accrual and capitalization",
        url: "https://www.consumerfinance.gov/consumer-tools/student-loans/",
      },
      {
        title: "Federal Reserve — Consumer credit & interest resources",
        url: "https://www.federalreserve.gov/consumerscommunities.htm",
      },
    ],
  },
};
