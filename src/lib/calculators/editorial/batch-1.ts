import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_1: Record<string, EditorialGuide> = {
  "uk-trading-allowance-tax": {
    seoTitle: "UK Trading Allowance Tax Calculator: 2026/27 and 2027/28",
    metaDescription: "Estimate taxable side-income profit for the UK. Compare the trading allowance with allowable expenses and understand the tax-year, region and reporting rules that affect the result.",
    answerFirstFormula: "Trading profit (allowance route) = max(0, gross receipts − trading allowance). Trading profit (expense route) = max(0, gross receipts − allowable expenses). Incremental Income Tax = incomeTax(employment + tradingProfit) − incomeTax(employment). Class 4 NI (2026/27) = 6% on profits £12,570–£50,270 + 2% above. Personal Allowance (£12,570) tapers by £1 per £2 above £100,000.",
    answerFirstExample: "England, 2026/27: £30,000 PAYE salary plus £5,000 qualifying trading receipts using the £1,000 trading allowance gives £4,000 taxable trading profit. Incremental Income Tax is £800 (20% basic rate) and Class 4 NI is £0 (profit below £12,570), leaving £4,200 cash remaining before actual operating costs (£3,200 taxable profit less tax and NI).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "Start with gross receipts, not the money left in your bank account",
        paragraphs: [
          "The UK trading allowance is easiest to misunderstand when a side business is described in terms of what the owner “made”. For tax purposes, begin with gross trading receipts: the qualifying income before deducting business expenses or the allowance. A freelancer who invoices £1,450, receives £1,200 after a platform fee and spends £180 on supplies has not automatically earned £1,020 of gross receipts. The invoice, platform deductions and expense treatment need to be classified under the relevant accounting rules. Begin with gross qualifying receipts before deducting expenses or the allowance. The selected tax route is applied only after gross receipts have been identified.",
          "The trading allowance is a tax relief, not a cash grant and not the same thing as the Personal Allowance. For 2026/27, HMRC guidance shows an allowance of up to £1,000. The government has announced an increase to £3,000 from 6 April 2027 for 2027/28. The new amount must be presented with its effective date and legislative status, not silently applied to an earlier year. For an estimate made in December 2026, check whether you need the 2026/27 or 2027/28 tax year; the allowance and other rules differ between those years.",
          "The allowance is considered against qualifying trading or miscellaneous income. It should not be described as “£1,000 tax-free for every side hustle”. HMRC guidance says gross trading income from one or more trades is relevant, and partnership trading income is treated differently. The property allowance is a separate relief for qualifying property income; it is not a second trading allowance that can be casually merged into the same calculator field. Keep the terms distinct so users do not apply the wrong rule to rental income, partnership profit or employment salary.",
        ],
      },
      {
        heading: "Compare two profit routes without suggesting users can freely stack deductions",
        paragraphs: [
          "The simplified arithmetic is straightforward. Under an allowance route, qualifying receipts are reduced by the available trading allowance, subject to the legal rules. Under an actual-expenses route, receipts are reduced by allowable business expenses. These are alternatives for the same income; a user must not deduct the full trading allowance and then subtract all actual expenses again as though both reliefs were cumulative. This is one of the most important explanations on the page because a calculator can otherwise make an apparently attractive result look like a tax election that is always available.",
          "Consider a graphic designer with £4,800 of qualifying receipts and £1,650 of allowable expenses. The allowance route gives a simplified taxable profit of £3,800 if the £1,000 allowance applies. The actual-expenses route gives £3,150. The second number is lower, but that is not enough to conclude that the user should choose it: eligibility, expense substantiation and the precise tax-return rules still matter. The result display should show both calculations, label them as comparisons, and avoid selecting a route automatically without checking the conditions.",
          "Now consider a photographer with £1,900 of receipts and £1,250 of genuine business expenses. The allowance route gives £900 of profit; the expense route gives £650. The difference is only £250 of profit, not £250 of tax saved. The tax impact depends on the individual’s marginal band and other circumstances. A clear input form avoids confusing the difference in taxable profit with the difference in final tax. A clear comparison table should label “profit before tax” separately from “estimated additional tax”.",
        ],
      },
      {
        heading: "How an extra pound of trading profit can affect an existing PAYE tax position",
        paragraphs: [
          "A person with a PAYE job does not calculate side-income tax in isolation from all other income. A simplified incremental method compares an estimated tax bill on the baseline employment income with an estimated bill after adding the trading profit. The difference is the modeled additional Income Tax attributable to the extra profit under the assumptions used. This is not necessarily identical to the final Self Assessment amount because the complete computation may involve other income, reliefs, pension contributions, student-loan repayments, benefits and adjustments.",
          "For a deliberately simple England example, assume employment income of £30,000, qualifying trading receipts of £5,000 and the £1,000 allowance route. The illustrative trading profit is £4,000. If that entire increment is taxed at a 20% marginal rate under the stated assumptions, incremental Income Tax is £800. That £800 is tax; it is not an expense deduction. A trustworthy calculation must reconcile its labels: gross receipts are £5,000, taxable trading profit is £4,000, modeled additional Income Tax is £800, and receipts less that tax are £4,200 before actual operating costs. “Taxable profit less tax” would instead be £3,200. Those are different measures and must never share the same label.",
          "National Insurance needs separate treatment. For 2026/27, HMRC lists the Class 4 lower profits limit at £12,570, the upper limit at £50,270, a 6% rate between those limits and 2% above the upper limit. This does not mean the same threshold logic can be applied to every user without considering employment and self-employment rules. Class 2 has its own small-profits threshold and voluntary contribution rules. A calculator that excludes Class 2 or mixed-employment adjustments should say so beside the NI output rather than hiding the exclusion in a footer.",
        ],
      },
      {
        heading: "The tax-year and region selector changes the answer",
        paragraphs: [
          "For 2026/27, the standard Personal Allowance is £12,570 and it tapers by £1 for every £2 of adjusted net income above £100,000, reaching zero at £125,140. In England, Wales and Northern Ireland, the main income-tax bands differ from Scotland’s. Scottish taxpayers have six rate bands above the Personal Allowance: Starter, Basic, Intermediate, Higher, Advanced and Top. The 2026/27 Scottish rates are 19%, 20%, 21%, 42%, 45% and 48%, with thresholds published by HMRC. A page that lists only a 45% top rate is incomplete for the current Scottish table.",
          "A transparent calculator makes tax residence and tax year visible in the result summary. Someone who moved between UK regions during a year, has non-savings income and savings income, or receives dividends may not fit a simplified “region” dropdown perfectly. The page can still be useful by explaining what it models and where the boundary lies. It should not imply that the region selection alone resolves residence, split-year treatment or every category of income.",
          "From 6 April 2027, the announced increase to £3,000 creates a useful forward-looking scenario, but a future-year amount should be tagged as announced or proposed according to the legislation status at the date the page is reviewed. Store effective dates with tax parameters, and show the source link next to the year. Do not use “2027/28 rate” as a timeless fact in prose that will remain live after legislation or guidance changes.",
        ],
      },
      {
        heading: "Real-world cases the calculator should explain",
        paragraphs: [
          "A delivery rider may have employment income from one job and separate app-based delivery receipts. Platform summaries can show gross fares, tips, bonuses and deductions in different fields. The person should not enter the net bank payout as gross trading receipts without checking what the payout represents. A useful explanation explains that the calculator cannot classify every payment stream and that platform statements, invoices and bank records should be reconciled before a tax return is prepared.",
          "A person who sells unwanted personal possessions is not automatically running a trade. A repeated activity with an intention to make profit may be different from occasional disposal of personal items, and capital-gains rules can be relevant to some disposals. Not every resale is trading income. Before entering proceeds from personal possessions, distinguish an occasional disposal from a repeated activity carried on with an intention to make profit. A concise explanation of this distinction is more useful than treating every resale receipt as side-business revenue.",
          "A worker who receives £850 from occasional gardening may fall within the gross-income threshold described by HMRC, but a low amount does not erase every other tax or administrative obligation. A person might need to file for another reason or may wish to pay voluntary contributions or claim a benefit. A clear explanation uses careful wording such as “you may not need to tell HMRC in some circumstances” rather than the absolute statement “under £1,000 means no tax return is ever needed”.",
          "Where allowable expenses exceed the allowance, users are tempted to pick the lower taxable-profit figure. A complete explanation explains the evidence needed to substantiate expenses: what was bought, when, why it was used for the trade and whether there was private use. Non-business portions are not automatically allowable. A receipt does not turn an ordinary personal purchase into a business expense. The calculator can compare arithmetic, but it cannot decide legal deductibility from a total number alone.",
        ],
      },
      {
        heading: "A transparent result is more valuable than a single “tax owed” number",
        paragraphs: [
          "A transparent result breakdown presents gross qualifying receipts, selected route, allowance or expense amount, taxable trading profit, baseline income-tax estimate, income-tax estimate with trading profit, incremental Income Tax and any modeled National Insurance as separate lines. If the tool calculates a cash remainder, the label should say whether it subtracts actual expenses, modeled tax or both. A user should be able to reproduce the result with a calculator and see which assumption changed it.",
          "Include an “outside this estimate” list that is genuinely tailored: Class 2 NI if not modeled, student loan repayments, VAT registration and VAT accounting, pension contributions, benefits and childcare interactions, capital gains, partnership allocation, loss relief, other income and Self Assessment filing rules. Do not present this list as legal advice; use it to show the limits of the model. Link directly to the relevant HMRC guidance so users can investigate the issue that applies to them.",
          "A transparent calculator distinguishes a numerical comparison from a recommendation. If a route appears to create lower taxable profit, say “the arithmetic is lower under this simplified comparison; check whether the route is available and whether the expenses are allowable”. This is a more responsible result than “we automatically choose the lower tax option”. It also makes the article more useful because it explains what a user should verify before acting.",
        ],
      },
    ],
    cases: [
      {
        title: "Case study: a sole trader with modest equipment costs",
        body: "A freelance illustrator records £3,600 of gross receipts and £420 of allowable software and materials. The 2026/27 allowance-route profit would be £2,600 if the allowance applies. The actual-expenses route would be £3,180. The difference in profit is £580. Do not describe that as a £580 tax saving: the income-tax consequence depends on the person’s marginal band and complete tax position. Keep a copy of invoices and evidence of business use, especially where a laptop or phone has mixed personal and business use.",
      },
      {
        title: "Case study: two small trading activities",
        body: "Suppose the same individual earns £650 from weekend tutoring and £540 from occasional design work. The relevant question is not whether each activity has its own allowance. HMRC guidance treats qualifying trading income from one or more trades as a combined issue. A transparent calculator lets a user enter an aggregate qualifying-receipts figure or clearly state that the single field expects that aggregate. Do not multiply the allowance by the number of income streams.",
      },
      {
        title: "Case study: PAYE salary close to a tax threshold",
        body: "An employee whose salary is close to a band boundary may see the additional trading profit split across more than one marginal rate. Applying a single percentage to the entire profit can misstate the incremental amount. A proper incremental calculation compares tax on baseline income with tax after adding the relevant trading profit, using tax-year and region-specific bands. The user should also know that adjustments outside the calculator can change the final self-assessment amount.",
      },
      {
        title: "Case study: expenses that are partly personal",
        body: "A sole trader spends £900 on a mobile phone plan used for both work and private calls. Entering the whole £900 as an allowable expense may overstate the deduction. The relevant allowable business proportion depends on records and applicable HMRC rules. A calculator cannot determine that proportion from a receipt total. Its explanatory text should instruct the user to enter only the substantiated business portion, not the entire household bill.",
      },
    ],
    faqs: [
      {
        q: "Is the trading allowance the same as the Personal Allowance?",
        a: "No. The trading allowance relates to qualifying trading or miscellaneous income and is considered against gross receipts under the applicable rules. The Personal Allowance is part of the wider Income Tax calculation. They serve different purposes and should not be entered as two expense deductions against the same receipts.",
      },
      {
        q: "Can I use the trading allowance if I have a PAYE job?",
        a: "Having a PAYE job does not automatically prevent someone from using the trading allowance. The relevant questions are the type of side income, eligibility restrictions, gross receipts and the tax-year rules. Your employment salary also affects the marginal tax on additional taxable profit.",
      },
      {
        q: "Does income below £1,000 always mean I do not need to file?",
        a: "No. HMRC describes circumstances where qualifying gross trading income at or below the threshold may not need to be reported, but exceptions apply. You may have another reason to submit Self Assessment, claim a benefit or pay voluntary contributions. Check your own reporting position with HMRC.",
      },
      {
        q: "Can I deduct the allowance and actual expenses together?",
        a: "Not against the same trading income. For the simplified comparison, the allowance route is used instead of deducting actual business expenses. Compare the two routes only after checking eligibility and the rules for your accounting situation.",
      },
      {
        q: "Does this calculator give my final tax bill?",
        a: "No. It is an estimate of the items it explicitly models. Other income, reliefs, National Insurance rules, student loans, pensions, VAT, benefits and filing circumstances may change your final position.",
      },
      {
        q: "Why does the result show profit after tax and cash after tax as different numbers?",
        a: "Taxable profit is not the same as cash receipts. If you receive £5,000 and have £800 of modeled tax, cash remaining before operating costs is £4,200. If taxable profit is £4,000, subtracting £800 gives £3,200, but that is not the same cash measure.",
      },
    ],
    sources: [
      {
        title: "HMRC - Tax-free allowances on property and trading income",
        url: "https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income",
      },
      {
        title: "HMRC - HS222 How to calculate your taxable profits (2026)",
        url: "https://www.gov.uk/government/publications/how-to-calculate-your-taxable-profits-hs222-self-assessment-helpsheet/hs222-how-to-calculate-your-taxable-profits-2026",
      },
      {
        title: "HMRC - Increasing the trading allowance (published 28 October 2026)",
        url: "https://www.gov.uk/government/publications/income-tax-increasing-the-trading-allowance/increasing-the-trading-allowance",
      },
      {
        title: "HMRC - Income Tax rates and Personal Allowances",
        url: "https://www.gov.uk/income-tax-rates",
      },
      {
        title: "HMRC - Income Tax in Scotland",
        url: "https://www.gov.uk/scottish-income-tax/how-it-works",
      },
      {
        title: "HMRC - National Insurance rates and allowances",
        url: "https://www.gov.uk/government/publications/rates-and-allowances-national-insurance-contributions/rates-and-allowances-national-insurance-contributions",
      },
    ],
  },
  payment: {
    seoTitle: "Loan Payment Calculator with Grace Period: Compare Payment Holidays",
    metaDescription: "Estimate how a loan grace period changes the balance and later payments. Compare interest-only, capitalized-interest, interest-free and term-extension scenarios with clear assumptions.",
    answerFirstFormula: "Standard amortizing payment: M = B × i ÷ [1 − (1 + i)^(−n)], where B is the balance when regular repayment starts, i is the periodic interest rate (annual nominal rate ÷ payments per year), and n is the remaining number of payments. During a capitalized-interest grace period of g months with no payments, B = P × (1 + i)^g. During an interest-only grace period, monthly interest is P × i and principal remains P.",
    answerFirstExample: "An $18,000 loan at 7.2% nominal annual rate (i = 0.006/month) with a 6-month capitalized no-payment grace period grows to B = $18,657.80. Repaying over the remaining 54 months gives $405.53/mo; extending maturity so 60 full payments remain gives $371.21/mo. Paying interest-only during grace costs $108.00/mo and keeps principal at $18,000.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "“Grace period” is not one universal loan feature",
        paragraphs: [
          "A loan grace period can mean several different things. A lender may allow a borrower to make no scheduled payment for a short period, require interest-only payments, postpone the first due date, or waive interest under a specific subsidy. A credit-card purchase grace period is a different concept again: it concerns whether interest is charged on purchases when the statement balance is paid according to the card agreement. Do not treat every payment pause as interest-free. First identify whether the arrangement is a lender-approved payment holiday, a student-loan grace, deferment or forbearance event, or a credit-card purchase grace period.",
          "The key question is not simply how many months the grace period lasts. Ask what happens to interest during those months and how the lender treats the original maturity date. Unpaid interest may be paid separately, added to principal, remain accrued without capitalization, or be subsidized. Those paths create different future balances. A user who compares only the first monthly payment can overlook the larger repayment that follows a payment holiday.",
          "The borrower’s agreement controls the actual terms. A website estimate cannot establish whether a lender permits a pause, how fees are charged, whether a missed payment is reported, or how interest is rounded. A clear explanation instructs users to copy the relevant terms from the loan disclosure or servicing notice. If the contract uses daily simple interest, a monthly compounding approximation may be unsuitable. The mode label should tell users exactly which mathematical assumption is being applied.",
        ],
      },
      {
        heading: "Four common treatments produce four different outcomes",
        paragraphs: [
          "In an interest-only grace period, the borrower makes payments that cover interest during the grace window, so principal may remain near its starting level. Once ordinary amortization begins, the payment is calculated from the remaining principal and the remaining repayment term. This option can reduce the later payment shock compared with capitalizing all the interest, but the borrower has not received a free pause: interest was paid during the grace months.",
          "In a capitalized-interest holiday, scheduled payments are paused and interest is added to principal. If the monthly rate is i and the grace period lasts g months, a simplified monthly-compounding model gives a post-grace balance of P × (1+i)^g. The later payment then amortizes that larger balance. This model assumes compounding at the specified period and no extra fees or interim payments. It is not interchangeable with a lender that accrues interest daily and capitalizes only at a different date.",
          "In an interest-waived or subsidized period, the amount added to the borrower’s balance may be zero, but that outcome depends on the exact program and borrower eligibility. A government may pay interest for certain borrowers during a defined student-loan deferment, while interest may still accrue during forbearance. Do not apply one student-loan programme’s rules to private loans or to borrowers in another country. A transparent calculator calls this mode “interest waived during grace” only when the user has confirmed that the contract actually waives it.",
          "In a term-extension arrangement, the lender may move the final maturity date so that the borrower has the original number of scheduled payments after the grace window. If the maturity date stays fixed instead, fewer payments remain and each one may be higher. These two choices can make the same post-grace balance produce different monthly installments. Ask whether the grace period sits outside the repayment term or is included within it.",
        ],
      },
      {
        heading: "Calculate the new installment, not just the added interest",
        paragraphs: [
          "For a fixed-rate loan with equal monthly payments, the standard amortizing payment is M = B × i ÷ [1 − (1+i)^(-n)], where B is the balance when regular repayment starts, i is the monthly rate and n is the number of remaining monthly payments. If the annual nominal rate is 7.2% and monthly periodic compounding is assumed, i is 0.072 ÷ 12 = 0.006. A lender may quote APR or an effective annual rate instead; the conversion must be consistent with the payment schedule. Do not divide every quoted APR by twelve without checking the agreement.",
          "For a worked model, take an $18,000 balance at a 7.2% nominal annual rate, compounded monthly. Six months with no payments and capitalized monthly interest produce a post-grace balance of approximately $18,657.80. If the borrower then repays over 54 months, the modeled payment is about $405.53. If the original 60-month repayment count is extended so that 60 payments remain after the pause, the later payment is about $371.21. The lower installment in the second arrangement does not automatically mean the total cost is lower; there are six more scheduled payments and more time for interest to accrue.",
          "An interest-only version is different. The monthly interest during the six-month period is about $108 under this simplified model ($18,000 × 0.006). If the borrower pays that amount each month, the principal stays at $18,000, and the post-grace installment over 54 months is calculated from that original balance. The total amount paid during the grace period and the number of later installments should both appear in the comparison. A “monthly payment after grace” figure alone hides the cash outflow during the grace window.",
        ],
      },
      {
        heading: "Inputs that materially change the estimate",
        paragraphs: [
          "Use the current outstanding principal, not necessarily the amount originally borrowed. If the loan has already had repayments, the opening balance for the grace model should reflect those transactions. Ask for the annual rate and its basis, payment frequency, compounding convention, grace-period duration, grace-period treatment and remaining term. If the product does not support fees, variable rates, daily accrual or partial payments, list those exclusions visibly rather than implying the result is an exact lender payoff quote.",
          "Payment timing matters. A payment made at the beginning of a period may have a different effect from one made at the end. If the loan accrues interest every day, the precise date on which the pause begins and ends can change the balance. If the lender uses a non-monthly schedule, converting everything into monthly periods can create a mismatch. A clear explanation displays the assumed periodic rate, number of periods and balance used in the amortization calculation so that a reader can audit the result.",
          "Fees should be separated from principal and interest. A deferred payment fee might be paid immediately, added to the balance or charged at another time. Those treatments should not be silently folded into the interest rate. For comparing offers, record origination fees, account fees, prepayment charges and any promotional rate changes in a separate list. If the calculator does not model them, the comparison should be labelled “payment and interest estimate before fees”.",
        ],
      },
      {
        heading: "How to compare the options responsibly",
        paragraphs: [
          "Compare four values for each option: cash paid during the grace period, balance when ordinary repayment begins, later periodic payment and total modeled payments across the entire schedule. Also include the final repayment date where the term changes. Users can then see whether a payment holiday solves a temporary cash-flow problem at the cost of a higher balance or longer repayment. The “lowest monthly payment” is not the same as the “lowest lifetime cost”.",
          "Consider two households with the same loan balance but different cash needs. One can afford an interest-only payment and wants to avoid capitalization. Another cannot make any payment for a short period and needs a contractual holiday. The second household may prefer a pause despite the higher total cost, because avoiding a missed payment or protecting essential expenses may be the priority. A transparent calculator helps compare arithmetic without ranking one option as universally best.",
          "For student debt, distinguish grace, deferment and forbearance. Government and private programs use different rules. Some federal subsidized loans may receive interest benefits during certain deferments; forbearance can leave the borrower responsible for accruing interest. Unpaid interest can be capitalized under specified circumstances. For student debt, check the borrower’s specific programme rules. A six-month grace period does not automatically mean that interest is waived or that every borrower receives the same treatment.",
        ],
      },
      {
        heading: "The exact interest treatment must be named in the contract",
        paragraphs: [
          "A grace-period model is only as accurate as the event it represents. “No payment due” can mean interest is waived, interest continues but is paid by the lender, interest accrues and is capitalised later, or interest accrues and remains a separate amount due. These treatments can produce very different balances even when the number of deferred months is identical. A useful explanation does not call every payment pause an interest-free period. Before using the result, compare the contract wording for interest accrual, capitalisation date, fees and the first payment date.",
          "A promotional credit-card purchase grace period is also not the same as a student-loan grace period or a lender-approved payment holiday. Credit-card grace periods commonly depend on paying the statement balance in full by the due date and can be lost under specific account conditions. Student-loan grace windows are defined by the loan programme and may treat subsidised and unsubsidised balances differently. A mortgage or personal-loan deferral is controlled by the lender agreement. A transparent calculator asks which pattern is being modelled rather than using the generic word “grace” as a formula.",
          "An important distinction is the date interest stops or starts. If interest accrues during a deferral and is capitalised on the day payments resume, the amount added to principal may differ from a model that compounds monthly throughout the deferral. If it is simple interest, the model may instead calculate interest on the original principal. Do not select a capitalisation convention merely because it is mathematically convenient. Use the loan disclosure or servicer statement as the source of the rule.",
        ],
      },
      {
        heading: "Compare cash-flow relief with the lifetime cost",
        paragraphs: [
          "A lower payment immediately after a payment holiday does not prove that the holiday is cheap. Compare at least three outputs: the amount due during the pause, the revised regular payment after the pause, and the total amount repaid over the remaining schedule. Where the calculator supports it, include the new payoff date. These outputs answer different questions. A borrower trying to cover a temporary income interruption may value short-term cash-flow relief, while a borrower comparing refinancing options may focus on total interest and total repayment.",
          "For a useful comparison, hold the loan principal, nominal rate and remaining amortisation assumptions constant, then change only the deferral treatment. If the deferred interest is capitalised, the future instalment generally rises when the remaining term is unchanged. If the lender instead extends the term while holding the payment close to its original level, the total interest may rise even though the new payment looks manageable. A clear explanation explains which of those choices the model assumes. It should not silently assume that a lender will extend the term.",
          "Fees should be shown separately from interest. A deferral administration fee, late fee, payment rescheduling fee or accrued interest charge does not all behave in the same way. If a fee is financed into principal, it may itself accrue interest. If it is paid upfront, it changes the cash cost but not the amortising balance. A good comparison makes the treatment explicit and prevents a single “extra cost” total from concealing how the amount arose.",
        ],
      },
      {
        heading: "Questions to ask the servicer before relying on an estimate",
        paragraphs: [
          "Ask whether interest continues during the pause, whether it is capitalised, what date the new schedule starts, whether the original maturity date changes, and whether any fees apply. Also ask how the payment is allocated if the borrower makes a voluntary payment during the grace window. Some loan agreements apply a payment to fees or accrued interest before principal. A calculator that accepts only one lump-sum “extra interest” field cannot represent all allocation rules, so it should state its simplification clearly.",
          "After a real deferral is approved, compare the servicer’s written revised schedule with the estimate. Differences can arise from daily accrual, payment posting dates, variable rates, rounding at each instalment, unapplied payments, escrow or fees. The estimate is useful for scenario planning; the servicer’s contractual schedule controls the amount due. Keep the approval notice and revised amortisation statement rather than relying on a screenshot of a web calculator.",
        ],
      },
    ],
    cases: [
      {
        title: "Case: no-payment period with term held fixed",
        body: "A $12,000 loan has a 9% nominal rate and 36 months remaining. If three months are paused but the original payoff date does not move, the balance may rise while the remaining installment count falls to 33. The payment after the pause can increase for two reasons at once: a larger balance and fewer repayment periods. Users should compare that with an arrangement that extends maturity by three months.",
      },
      {
        title: "Case: interest-only instead of no payment",
        body: "A borrower paying interest monthly during a three-month pause keeps the principal from increasing under the simplified model. This does not erase the interest cost; it shifts the interest cash outflow to the grace window. The user should compare total grace-period interest plus later installments, not just the lower balance at the restart date.",
      },
      {
        title: "Case: 0% promotional or subsidized window",
        body: "A contract may state that interest is not charged during a period if specific conditions are met. Use a zero accrual assumption only when the agreement or program confirms it. Do not infer a subsidy because the payment schedule shows no amount due. The absence of a required payment does not establish that interest is not accruing.",
      },
      {
        title: "Case: a variable rate changes during the pause",
        body: "A single fixed monthly rate cannot exactly represent a loan whose benchmark or margin resets mid-holiday. Break the period into rate segments or exclude the case. A result based on the starting rate should be labelled a static-rate scenario and should not be described as the lender’s future payment quote.",
      },
    ],
    faqs: [
      {
        q: "Does a loan grace period mean interest is not charged?",
        a: "Not necessarily. Some grace arrangements require interest-only payments, some allow interest to accrue, some capitalize unpaid interest and specific programs may subsidize or waive it. Read the agreement and select the matching treatment.",
      },
      {
        q: "What is capitalized interest?",
        a: "Capitalized interest is unpaid interest added to the loan principal. After capitalization, future interest may be calculated on the higher balance. This can increase the later payment or total cost.",
      },
      {
        q: "Why can my payment rise after a payment holiday?",
        a: "The unpaid interest may have increased the balance, and the number of remaining payments may have decreased. Both effects can raise the installment when repayment resumes.",
      },
      {
        q: "Is a grace period the same as forbearance?",
        a: "No. A grace period may be built into a loan product or program. Forbearance is generally an arrangement that temporarily changes repayment obligations. The interest treatment depends on the loan type and agreement.",
      },
      {
        q: "Should I choose the longest possible grace period?",
        a: "The longest pause is not automatically the least expensive. Compare cash paid during the pause, post-pause balance, monthly installment, total paid and final payoff date. Your immediate cash-flow needs may also matter.",
      },
      {
        q: "Will this result match my lender statement?",
        a: "It may differ if the lender uses daily accrual, different compounding, payment timing, fees, variable rates, rounding or contract-specific capitalization dates. Use the result as a model and compare it with the lender’s disclosure.",
      },
    ],
    sources: [
      {
        title: "Consumer Financial Protection Bureau - Tips for paying off student loans more easily",
        url: "https://www.consumerfinance.gov/paying-for-college/repay-student-debt/student-loan-debt-tips/",
      },
      {
        title: "Federal Student Aid - 5 Things to Know Before Consolidating Federal Student Loans",
        url: "https://studentaid.gov/articles/5-things-before-consolidating-student-loans/",
      },
    ],
  },
  "interest-rate": {
    seoTitle: "Weighted Average Interest Rate Calculator for Multiple Loans",
    metaDescription: "Calculate a balance-weighted rate across loans and compare it with a refinance offer. See each loan’s contribution, the simple-average trap and what the blended rate leaves out.",
    answerFirstFormula: "Balance-weighted average nominal interest rate = Σ(balanceᵢ × rateᵢ) ÷ Σ(balanceᵢ), using current outstanding principal balances and a consistent rate basis across all included loans (including 0% promotional balances when part of the debt portfolio). For solving an implied nominal APR from a single loan amount, payment, and term, use the APR solver tab.",
    answerFirstExample: "Three balances: $8,000 at 6.9% ($552/yr), $12,000 at 12.4% ($1,488/yr), and $5,000 at 0% ($0/yr). Total annualized interest is $2,040 across $25,000 of balances, so the weighted average rate is 8.16% — significantly higher than the misleading simple average of 6.43%.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "Why a weighted rate is different from the average of the percentages",
        paragraphs: [
          "When several debts have different balances, the rate on the largest balance has more influence on the overall borrowing rate. A simple average gives each listed percentage equal influence, even when one loan is tiny and another is most of the debt. That is usually the wrong calculation when the question is “what is the average rate on my current outstanding debt?” The weight should be the amount owed, measured at a consistent point in time.",
          "The balance-weighted formula is Σ(balance × rate) ÷ Σ(balance). Each loan contributes a dollar amount of annualized interest under the stated rate convention. Add those contributions, then divide by the total balance. The resulting percentage is the weighted average rate for the group of balances. It is a summary statistic, not a new loan offer and not a promise about the actual interest charged in every future month.",
          "This approach appears in real financial contexts. Federal Student Aid explains that the interest rate on a new Direct Consolidation Loan is based on the weighted average of the rates on the loans included, subject to program-specific rules. The Reserve Bank of India also describes weighted lending rates by multiplying account amounts by their corresponding rates and dividing by total loans. The shared idea is weighting by exposure, but a particular lender or government program may impose its own rounding and eligibility rules.",
        ],
      },
      {
        heading: "A worked three-loan portfolio",
        paragraphs: [
          "Imagine three outstanding balances: $8,000 at 6.9%, $12,000 at 12.4% and $5,000 at 0%. The annualized interest contributions under a simple nominal-rate illustration are $552, $1,488 and $0. Together they represent $2,040 across $25,000 of balances. Divide $2,040 by $25,000 to get 8.16%. The arithmetic average of 6.9%, 12.4% and 0% is 6.43%, which understates the balance-weighted result because the largest share of the debt carries a 12.4% rate.",
          "This example also shows why zero-rate balances must remain in the denominator if they are part of the total debt being summarized. Removing the $5,000 promotional balance would answer a different question: the weighted rate on only the interest-bearing balances. A useful tool should offer an explicit inclusion choice or clearly state that every entered loan balance is included, including a 0% balance.",
          "If the promotional 0% rate expires in six months, a single weighted rate is only a snapshot. A user should compare the current rate profile with the expected post-promotion profile. The calculator could make the expiry date visible in a separate note, but it must not project a future rate unless the user enters the contractual post-promotion rate and effective date.",
        ],
      },
      {
        heading: "Use comparable balances and comparable rate definitions",
        paragraphs: [
          "Use current outstanding principal, not original loan amounts, when describing the present debt mix. If Loan A began at $15,000 but now has $4,200 remaining, using $15,000 as the weight exaggerates its influence. Similarly, do not use a credit-card limit as the balance, or use a monthly payment amount as a proxy for principal. The weight is the amount of debt outstanding at the selected measurement date.",
          "Rate definitions matter. APR can include certain fees or reflect a standardized cost measure, while a nominal contractual interest rate is used to accrue interest under the loan agreement. Effective annual rates account for compounding. Mixing nominal rates, APRs and effective rates can create a mathematically neat percentage that has no consistent economic meaning. A transparent calculator asks what kind of rate the user is entering or explicitly restrict all entries to the same rate basis.",
          "If one loan has a variable rate, the output describes the rate snapshot on the date of entry. If rates are adjusted daily or monthly, the weighted average can move when balances amortize or reference rates change. Label the result with the measurement date and call it a current balance-weighted estimate, not a guaranteed rate through the remaining term.",
        ],
      },
      {
        heading: "What a weighted average can and cannot tell you about refinancing",
        paragraphs: [
          "A refinance or consolidation offer should not be compared with the weighted rate alone. The new loan may have fees, a different repayment term, a variable rate, prepayment charges, a different payment schedule or a lower monthly payment created only by extending the term. A lower headline rate can still cost more overall if the fees and longer repayment period outweigh the rate reduction. Use the weighted average as a starting benchmark, then compare total repayment schedules.",
          "For example, a $25,000 balance with a weighted rate of 8.16% might be refinanced at 7.5% with a $900 origination fee and a longer term. The weighted-rate difference is 0.66 percentage points, but that does not establish a saving. The user needs a payment and total-interest model using actual balances, fees and term. A refinance estimate that excludes fees is a rate comparison only; use a separate payment calculation for instalment comparisons.",
          "Consolidation may also change protections or benefits. Federal student loans may have borrower protections and repayment options that are not identical to private loans. The choice to consolidate can change loan terms, available plans or benefits. A lower displayed rate alone is not enough to decide whether consolidation is suitable. Review the programme guidance, borrower protections, repayment options, fees and full loan disclosure before comparing the alternatives.",
        ],
      },
      {
        heading: "Read each loan contribution before trusting the final percentage",
        paragraphs: [
          "A strong result breakdown lists each balance, rate, weight percentage, balance-times-rate contribution and included/excluded status. For a $25,000 portfolio, the $12,000 loan represents 48% of the balance, the $8,000 loan 32% and the $5,000 loan 20%. The 12.4% loan contributes the largest share of the annualized interest estimate. This breakdown tells users which balance has the greatest effect on the blended rate and helps catch an incorrectly entered value.",
          "If a rate or balance is missing, do not silently treat it as zero. A blank rate is not the same as a confirmed 0% promotional loan. Ask the user to enter a rate or exclude that loan intentionally. If the total included balance is zero, the calculation is undefined; a transparent calculator explains why no weighted percentage can be returned rather than showing 0%.",
          "Rounding should happen after the full weighted calculation. Rounding every loan contribution early can create small differences, especially when a portfolio has many small accounts. Preserve adequate precision internally and show a sensible number of decimal places. If comparing with a government consolidation program that rounds to a specified increment, show the raw weighted rate and the program’s rounded rate separately.",
        ],
      },
      {
        heading: "Build a blended rate from balances, not from account count",
        paragraphs: [
          "The weighted rate answers a narrow but useful question: what single nominal rate represents a set of balances when each balance is given its proportional weight? It does not answer which loan is most expensive in total dollars, because a small high-rate loan may contribute less weighted balance than a large moderate-rate loan. Show each loan’s balance share and its contribution to the numerator. A reader should be able to see why the largest balance can dominate the blended result.",
          "For each loan, multiply the outstanding balance by its annual rate expressed as a decimal. Add those products, then divide by the sum of included balances. If three balances are $8,000 at 5.5%, $12,000 at 7.0% and $5,000 at 11.0%, the weighted numerator is $440 + $840 + $550 = $1,830. Divide by $25,000 and the blended nominal rate is 7.32%. The result is not the arithmetic average of 5.5%, 7.0% and 11.0%, because the balances are not equal.",
          "The formula also makes a useful sensitivity point visible: paying down one loan changes its weight. If the borrower pays off the $5,000 loan at 11%, the remaining blended rate becomes (440 + 840) ÷ 20,000 = 6.40%. The rate falls because the highest-rate balance is removed, not because either remaining lender reduced its quoted rate. This is a transparent way to explain portfolio composition.",
        ],
      },
      {
        heading: "Do not confuse a blended nominal rate with APR or refinancing savings",
        paragraphs: [
          "Annual percentage rate may include certain fees and other credit costs, while a nominal interest rate describes the stated rate used to accrue interest under the product’s rules. Loan products also differ in compounding, repayment frequency, variable-rate changes and fee treatment. A weighted average of nominal rates should therefore be labelled “weighted average nominal rate” unless the inputs all represent comparable APRs calculated on the same basis. Mixing one lender’s APR with another lender’s nominal rate creates a mathematically computable but economically misleading percentage.",
          "A refinance comparison needs more than one blended rate. Compare the current portfolio with the proposed new loan using comparable principal, repayment term, fees, repayment frequency and rate type. A lower rate can still produce a higher total cost if the new term is much longer or the closing costs are substantial. A shorter term can increase the monthly payment while reducing total interest. Display monthly payment, total interest and fees alongside the rate wherever those figures are supported by the inputs.",
          "For federal student-loan consolidation, the weighted average interest rate has a programme-specific definition and rounding rule. A general calculator can demonstrate balance weighting, but it should not claim to reproduce an official consolidation offer unless it implements the current programme rule, including any required rounding. Link to the relevant government explanation and tell users to rely on the official loan estimate for their actual offer.",
        ],
      },
      {
        heading: "Portfolio hygiene: what belongs in the input list?",
        paragraphs: [
          "Include only debts that the user intends to combine in the calculation. A mortgage, auto loan, credit card and student loan can all have balances and rates, but they may have very different repayment structures and tax treatment. The weighted percentage can still describe the arithmetic mean of rates by balance, but it may not be a useful comparison if the products use different definitions of rate or if one balance is promotional and about to reset. Let the user name each loan and retain its rate type as a note.",
          "Use the current outstanding principal, not the original amount borrowed, unless the question explicitly asks for an original-balance average. The current balance determines the share of the portfolio that remains exposed to each rate. If the statement shows a payoff amount that includes accrued interest or a prepayment fee, do not enter it as principal without checking what the weighted-rate calculation is intended to represent. The result should state its balance date so the estimate can be refreshed when repayments post.",
        ],
      },
    ],
    cases: [
      {
        title: "A dominant mortgage and a small credit card",
        body: "A homeowner has $240,000 outstanding at 6.25% and $4,000 on a card at 24%. The arithmetic average is 15.125%, which badly misrepresents the portfolio because the mortgage makes up almost all the balance. Balance weighting produces a result close to the mortgage rate. This does not make the card harmless: its high rate may still create a high monthly interest cost relative to its small size.",
      },
      {
        title: "A 0% introductory balance",
        body: "A $3,000 promotional balance can lower the group weighted average while still carrying a future risk when the introductory period ends. Show the date and rate-expiry note separately. Do not let the average imply that a temporary 0% offer will remain in effect for the whole repayment term.",
      },
      {
        title: "A changing portfolio after a payment",
        body: "If a borrower pays $2,000 off the highest-rate card, the weighted average may fall even when none of the quoted rates changes. The result changes because the weights changed. This illustrates why the measurement date and updated balances matter just as much as the rates entered.",
      },
      {
        title: "Comparing two refinance offers",
        body: "A 7.1% offer with $1,200 of fees should not be compared only with a 7.4% no-fee offer. A lower rate alone does not prove that one loan is cheaper overall. Use the blended rate as the current benchmark, then model payment amount, term, fees and total cost for each offer.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate the weighted average interest rate?",
        a: "Multiply each balance by its rate, add those products and divide by the total included balance. Use a consistent balance date and rate basis for every loan.",
      },
      {
        q: "Why is the weighted rate not the same as a simple average?",
        a: "The simple average gives equal importance to every listed loan. The weighted method gives more influence to loans with larger outstanding balances.",
      },
      {
        q: "Should I use the original loan amount or remaining balance?",
        a: "Use the current outstanding balance when measuring the current debt portfolio. Original principal answers a historical or origination question, not the current weighted-rate question.",
      },
      {
        q: "Can I include a 0% loan?",
        a: "Yes, when that loan is part of the debt portfolio being measured. Its balance belongs in the total denominator and its interest contribution is zero for the stated period.",
      },
      {
        q: "Does a lower weighted rate mean consolidation saves money?",
        a: "No. Compare fees, term, repayment schedule, variable-rate risk, protections and total repayments. A weighted average is a benchmark, not a full consolidation decision.",
      },
      {
        q: "Can I mix APR and nominal rates?",
        a: "Not without converting them to a common, clearly defined basis. Mixing rate conventions can produce a result that is mathematically calculated but not financially comparable.",
      },
    ],
    sources: [
      {
        title: "Federal Student Aid - 5 Things to Know Before Consolidating Federal Student Loans",
        url: "https://studentaid.gov/articles/5-things-before-consolidating-student-loans/",
      },
      {
        title: "Reserve Bank of India - Data Definition (Weighted Average Lending Rate)",
        url: "https://www.rbi.org.in/scripts/DataDefinition.aspx",
      },
      {
        title: "Reserve Bank of India - Indicative Illustration for Weighted Average Interest Rate",
        url: "https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/NT4921092018.pdf",
      },
    ],
  },
  interest: {
    seoTitle: "Daily Interest Calculator Between Two Dates: Actual/365 and Actual/360",
    metaDescription: "Estimate simple interest between two dates. Inspect elapsed days, day-count convention, leap-year treatment and the difference between simple accrual and daily compounding.",
    answerFirstFormula: "Daily simple interest between two dates: I = P × r × d ÷ denominator, where P is constant principal, r is the annual nominal rate as a decimal, d is the counted number of days in the interval, and the denominator is 365 (Actual/365) or 360 (Actual/360). For daily compounding on a fixed balance, A = P × (1 + r_d)^d.",
    answerFirstExample: "A constant $12,400 principal at an 8.75% simple annual rate over 46 elapsed days earns $136.74 under Actual/365 ($12,400 × 0.0875 × 46 ÷ 365) versus $138.64 under Actual/360 ($12,400 × 0.0875 × 46 ÷ 360) — a $1.90 difference caused solely by the day-count denominator.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "The date interval is part of the calculation, not a minor input",
        paragraphs: [
          "A daily interest estimate begins with three values: the principal on which interest accrues, the annual rate and the number of days in the selected interval. The dates determine the day count, but the contract determines whether the first date, last date or both are included for accrual purposes. A standard date-difference function often returns elapsed days between two calendar dates. A lender may use a contractual convention that begins accrual on the day funds are advanced, the following day or another defined event. A clear explanation states the convention next to the result.",
          "The simplest model is simple daily interest: principal multiplied by the annual rate and the number of days, divided by the day-count denominator. A denominator of 365 is common in an Actual/365 illustration; some contracts use Actual/360 or another basis. The result changes because the number of days or denominator changes, even when the quoted annual percentage stays identical. A clear explanation does not label one convention universally correct. It should let the user select a supported basis or explain exactly which basis is used.",
          "Simple daily accrual is not the same as daily compounding. Under simple interest, each day’s interest is computed from the original principal, unless payments or balance changes alter the amount on which interest accrues. Under daily compounding, accrued interest becomes part of the balance at a specified frequency and may itself earn interest. The two formulas can diverge over long intervals. A page titled “daily interest calculator” must make clear which calculation it performs.",
        ],
      },
      {
        heading: "A checkable 46-day example",
        paragraphs: [
          "Assume a principal of $12,400, an annual simple rate of 8.75% and 46 elapsed days. Under Actual/365, the estimate is $12,400 × 0.0875 × 46 ÷ 365, or approximately $136.74. Under Actual/360, the same principal, rate and day count produce approximately $138.64. The difference is about $1.90. It is not a rounding error: the convention changes the denominator and therefore the daily amount.",
          "The per-diem amount under Actual/365 in this example is approximately $2.97 before any lender-specific rounding. Multiplying that amount by 46 yields the same result if full precision is retained. If the system rounds the daily charge to cents first, then multiplies, it may display a slightly different total. A useful explanation identifies whether Calnivo rounds at the final result or rounds each daily accrual, and the live tool should use the same rule.",
          "The number of elapsed calendar days should be shown as its own result. That makes it possible to identify whether a date was typed in the wrong order, whether an interval is reversed or whether a leap day was included. For a start date equal to the end date, the elapsed-day count may be zero under an exclusive date-difference convention. If a contract counts both dates, the answer can differ. Do not hide this rule in a generic note.",
        ],
      },
      {
        heading: "How leap years change actual-day calculations",
        paragraphs: [
          "An interval that crosses February 29 contains an additional calendar day compared with a similar interval in a non-leap year. Actual/365 uses the actual number of days but keeps a denominator of 365; a contract with Actual/Actual may split an interval by calendar year and apply 365 or 366 to the days falling in each year. Actual/360 uses actual days in the numerator but a 360-day denominator. The name alone is not enough to infer how every financial contract treats a cross-year interval.",
          "For example, suppose the period begins late in December and ends in early March of a leap year. A robust Actual/Actual implementation should identify which convention the instrument uses, divide days between calendar years if required and apply the relevant annual denominator to each segment. A calculator that only offers Actual/365 cannot claim to calculate every Actual/Actual contract. Define the available interest model precisely; “exact interest” is not meaningful unless the day-count and accrual rules are specified.",
          "Leap-year handling is especially important when users check payoff letters. A lender may use an accrual start date, a statement cut-off date and a payment posting date that differ by one day. Even if the day-count method is correct, the amount can still differ if the balance changed during the period. A clear explanation suggests comparing the principal and dates on the lender statement before assuming the interest formula is wrong.",
        ],
      },
      {
        heading: "When principal changes during the interval",
        paragraphs: [
          "A single-principal calculation assumes the balance remains constant for the entire interval. If a borrower makes a mid-period payment, the principal on which interest accrues changes. A more precise method breaks the date range into segments: calculate interest on the pre-payment balance up to the payment date, then calculate interest on the reduced balance after the payment posts. The day-count convention and posting date still matter.",
          "For instance, a $12,400 balance might receive a $2,000 payment halfway through the interval. Applying the original $12,400 to every day would overstate simple interest after the payment if the lender applies the payment to principal immediately. Conversely, if the payment is pending or applied first to fees and interest, the principal reduction may occur later. Do not promise exact payoff results unless the user can enter transaction dates and allocation rules.",
          "Compound interest needs another explicit choice. For daily compounding at an annual nominal rate with a daily periodic rate r_d, a fixed balance over d periods is modeled as P(1+r_d)^d. For effective annual rates, a different conversion may be needed. If payments, variable rates or contract-based capitalization occur, a simple power formula is no longer sufficient. Label it as a fixed-balance scenario.",
        ],
      },
      {
        heading: "Why your bank or lender may show a different number",
        paragraphs: [
          "Financial institutions can calculate interest using daily balances, posting dates, day-count conventions, fees, payment allocation and rounding rules that are specific to the agreement. Some statements show accrued interest as of a date, while payoff quotes include projected interest through a future settlement date. A user may be comparing a per-diem estimate with a payoff figure that includes additional charges. A clear explanation explains these differences instead of claiming that a trustworthy calculation must match every lender statement.",
          "Keep the result breakdown simple but complete: starting principal, annual rate, day-count convention, dates, counted days, daily rate or per-diem estimate, interest accrued and any balance assumption. If the calculator supports simple and compound modes, display the chosen mode in the result heading. If it does not support fees or mid-period payments, say “interest estimate on a constant balance” rather than “loan payoff quote”.",
          "The user’s next action should be checking the contract or statement for the convention and accrual dates. A useful explanation does not encourage users to challenge a lender solely from an online estimate. It should make the arithmetic reproducible so that any difference can be traced to the balance, day count, denominator, payment timing or included charges.",
        ],
      },
      {
        heading: "Choose the date-count rule before reading the number of days",
        paragraphs: [
          "“Between two dates” can mean elapsed calendar days, inclusive calendar days, or interest-bearing days under a contract. From 1 March to 15 March, ordinary date subtraction gives 14 elapsed days; an inclusive count of both endpoints gives 15 dates. Neither is automatically the lender’s rule. Some agreements begin accrual on the disbursement date, while others begin on the following day. A transparent calculator identifies the convention beside the counted-day result so users can reconcile it with a statement.",
          "Actual/365 and Actual/360 use the actual number of calendar days in the interval but divide by different fixed denominators. With a $12,400 principal, an 8.75% simple annual rate and 46 days, Actual/365 gives about $136.74; Actual/360 gives about $138.64. The rate and principal are identical. The difference comes from the denominator. This comparison is more useful than a generic statement that day-count basis “may vary” because it makes the consequence measurable.",
          "Actual/Actual is not one universal implementation label. Some conventions split the interval by calendar year and use 365 or 366 for the days falling in each year; some instruments specify a particular market convention. The label “Actual/Actual” is meaningful only when the precise convention is defined. For an interval that crosses 31 December, calculate each calendar-year segment using the applicable 365-or 366-day denominator rather than dividing every day by 365.",
        ],
      },
      {
        heading: "When the balance changes, one principal input is not enough",
        paragraphs: [
          "The simple formula assumes the same principal applies throughout the selected interval. If a borrower makes a payment, receives an advance or has a rate reset during the period, divide the calculation into segments. For example, calculate interest on $12,400 for the first 20 days, then on the new $11,900 balance for the remaining 26 days. Sum the segment interest. This approach is often closer to the way daily accrual works than applying the opening balance to every day.",
          "A payment date can matter even when the payment amount is known. If a payment is posted one business day later than the borrower expected, the balance may accrue interest for an additional day. Posting rules, cut-off times, weekends and holidays are product-specific. A date-only calculator cannot infer when a lender received, processed and credited a payment. A complete explanation tells users to use the lender’s effective posting date when reconciling an account.",
          "Variable-rate products require the same segmentation principle. If the rate changes on a published effective date, calculate each portion using the rate that applied during that portion. A single annual-rate field is appropriate only for a fixed-rate interval or a deliberately simplified estimate. Do not average the old and new rates without weighting them by the days and balances to which each applied.",
        ],
      },
      {
        heading: "Why a statement may differ by a few cents",
        paragraphs: [
          "Lenders may round accrued interest daily, round each posted transaction, or carry additional decimal places and round only when interest is charged. These approaches can differ by cents over a longer period. A statement can also include payment timing, minimum interest, fees, compounding or a rate convention not captured by a simple-interest estimate. Show the unrounded intermediate result where possible and explain the display rounding rule.",
          "Use the calculator to check a contract scenario, compare day-count assumptions or estimate the effect of a date change. For an exact payoff amount, request a payoff statement from the lender with an effective date. The payoff quote may include interest through a specified posting date, fees and other account adjustments that a general calculator does not know.",
        ],
      },
    ],
    cases: [
      {
        title: "Month boundary with elapsed days",
        body: "A date range from January 20 to February 10 has 21 elapsed days when the end date is subtracted from the start date under a standard exclusive date-difference calculation. If a contract counts the start date and excludes the settlement date, the same interval may be described differently. Show the exact counted-day convention so the user understands where the numerator comes from.",
      },
      {
        title: "A February 29 interval",
        body: "A period that includes February 29 contains one more actual day than the equivalent period in a non-leap year. Under Actual/365, that additional day is divided by 365; under an Actual/Actual convention, the leap-year segment may use 366 as the denominator. The method should not be guessed from the dates alone.",
      },
      {
        title: "Interest after a principal payment",
        body: "If a $1,000 payment posts during a 30-day interval, split the calculation at the posting date when the contract applies it to principal. Do not multiply the entire 30 days by the original balance. A tool with one fixed principal input must state that it assumes no balance changes during the period.",
      },
      {
        title: "End date before start date",
        body: "A reversed date range should not return a negative interest amount unless the tool explicitly presents a signed date difference for another purpose. Validate date order and tell the user which date needs correction. This prevents a plausible-looking negative result from being mistaken for a credit.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate daily interest between two dates?",
        a: "For simple interest, multiply the principal by the annual rate and actual day count, then divide by the contract’s day-count denominator. Confirm the date-inclusion and accrual rules before comparing the result with a lender.",
      },
      {
        q: "What is the difference between Actual/365 and Actual/360?",
        a: "Both use actual calendar days in the interval. Actual/365 divides by 365, while Actual/360 divides by 360. For the same principal, rate and day count, Actual/360 produces a higher simple-interest amount.",
      },
      {
        q: "Does daily interest mean daily compounding?",
        a: "No. Interest can accrue daily without being compounded daily. Compounding means accrued interest is added to the balance and later earns interest. Check the agreement’s wording.",
      },
      {
        q: "Should the start date be included?",
        a: "It depends on the contract. A standard date difference counts elapsed days between dates, but a lender may define the accrual start and posting dates differently. A transparent calculator displays its rule.",
      },
      {
        q: "Why is my payoff quote higher?",
        a: "A payoff quote may include interest through a future settlement date, fees, late charges or a balance that changed after the statement. It may also use a different day-count or rounding method.",
      },
      {
        q: "Can I use this for a mortgage or credit card?",
        a: "Only as a simplified estimate when the input assumptions match the account. Many products calculate interest from daily balances and transaction timing, so a constant-principal model may not reproduce the statement.",
      },
    ],
    sources: [
      {
        title: "Consumer Financial Protection Bureau - Student loan interest accrual and capitalization overview",
        url: "https://www.consumerfinance.gov/paying-for-college/repay-student-debt/student-loan-debt-tips/",
      },
    ],
  },
};
