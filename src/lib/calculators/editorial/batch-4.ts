import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_4: Record<string, EditorialGuide> = {
  hours: {
    seoTitle: "Night Shift Hours Calculator for Overnight Shifts and Breaks",
    metaDescription:
      "Calculate paid and unpaid hours when a shift crosses midnight. Review overnight time entry, break treatment, decimal-hour conversion and weekly totals without confusing shift math with overtime law.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Overnight shifts cross midnight cleanly when 24 hours are added",
        paragraphs: [
          "Subtracting 22:00 from 06:30 naively yields a negative span. When clock-out is earlier than clock-in, this calculator treats clock-out as the following calendar day by adding 24 hours (1,440 minutes) before subtracting — returning 8 hours 30 minutes elapsed.",
          "With a 30-minute unpaid meal break deducted, net payable time is 8 hours 00 minutes (8.00 decimal hours). Separate elapsed duration, break minutes and net paid hours so any timesheet discrepancy is immediately auditable.",
        ],
      },
      {
        heading: "Paid vs unpaid breaks are not interchangeable",
        paragraphs: [
          "Under U.S. federal FLSA guidance from the Department of Labor, short rest breaks (typically 5–20 minutes) are generally compensable when offered, while bona fide meal periods (typically 30+ minutes) may be unpaid only when the employee is completely relieved of duty. State laws and union contracts may add stricter rules.",
          "Use the Break paid? toggle on each row individually so paid rest breaks remain inside Net Paid Hours while qualifying unpaid meal periods are deducted.",
        ],
      },
      {
        heading: "Decimal hours and Daylight Saving Time boundaries",
        paragraphs: [
          "Always convert minutes to decimal hours by dividing by 60 — 7 hours 30 minutes is 7.50 decimal hours, never 7.30. Entering 7.30 on payroll underpays 12 minutes on that shift alone. For multi-shift weeks, accumulate full minute precision before rounding the final weekly display.",
          "Important clock caveat: because inputs are wall-clock times (00:00–23:59) without dates or time zones, this tool does not detect Daylight Saving Time (DST) transitions. On spring-forward or fall-back nights, a 23:00–07:00 shift spans 7 or 9 real elapsed hours instead of 8 — verify DST nights against your employer's timekeeping system.",
        ],
      },
    ],
    cases: [
      {
        title: "10:00 p.m. to 6:30 a.m. with unpaid meal",
        body: "Elapsed = 8 hours 30 minutes. Deducting a 30-minute unpaid meal yields 8.00 net paid hours. A separate 15-minute paid rest break stays paid under typical U.S. FLSA rules.",
      },
      {
        title: "11:45 p.m. to 7:15 a.m. with 20-minute unpaid break",
        body: "Elapsed = 7 hours 30 minutes across midnight. Subtracting 20 minutes leaves 7 hours 10 minutes, or 7 + 10/60 ≈ 7.1667 decimal hours.",
      },
      {
        title: "Two overnight shifts in one week",
        body: "8.00 paid hours Monday night plus 9.25 paid hours Thursday night sum to 17.25 hours — crossing midnight does not automatically make either shift overtime without checking total weekly hours.",
      },
      {
        title: "Daylight Saving Time transition night",
        body: "A clock-only calculator cannot know whether a shift spanned a spring-forward (7 hr) or fall-back (9 hr) clock change. Confirm actual elapsed hours with your timekeeping log.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate hours for a shift that ends the next morning?",
        a: "Add 24 hours to the end time when it is earlier than the start time, compute elapsed time, then subtract only qualifying unpaid breaks.",
      },
      {
        q: "Is a 30-minute break always unpaid?",
        a: "No. Under U.S. FLSA guidance, a meal period is unpaid only if the worker is completely relieved of duties. State laws and contracts can also require paid breaks.",
      },
      {
        q: "What is 8 hours 45 minutes in decimal hours?",
        a: "45 ÷ 60 = 0.75, so 8 hours 45 minutes equals 8.75 decimal hours.",
      },
      {
        q: "Does an overnight shift automatically earn overtime?",
        a: "No. Under federal FLSA rules, overtime depends on total hours worked inside the employer's defined workweek (generally over 40 hours for non-exempt employees) and any applicable state laws.",
      },
      {
        q: "Does this calculator account for Daylight Saving Time?",
        a: "No. It performs 24-hour wall-clock arithmetic without date or time-zone databases.",
      },
    ],
    sources: [
      {
        title: "U.S. Department of Labor — Fact Sheet #22: Hours Worked Under the FLSA",
        url: "https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked",
      },
      {
        title: "U.S. Department of Labor — Breaks and Meal Periods",
        url: "https://www.dol.gov/general/topic/workhours/breaks",
      },
      {
        title: "U.S. Department of Labor — FLSA Frequently Asked Questions",
        url: "https://www.dol.gov/agencies/whd/flsa/faq",
      },
    ],
  },

  age: {
    seoTitle: "Retirement Age Calculator by Date of Birth: Find Your Target Date",
    metaDescription:
      "Calculate the calendar date you reach a chosen retirement age from your date of birth. Separate a personal target date from government pension eligibility and benefit rules.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "A personal target retirement date is date arithmetic, not a pension ruling",
        paragraphs: [
          "The Retirement Age tab answers one exact question: on what calendar date will you reach a chosen target age? Someone born on 14 November 1967 who selects age 65 reaches that milestone on 14 November 2032. That date does not determine public pension eligibility, employer vesting, healthcare coverage or financial readiness.",
          "Separating date arithmetic from statutory rules keeps planning accurate across countries. A person might retire privately at 58, qualify for Medicare at 65, and reach U.S. Social Security full retirement age at 67 — three different milestones.",
        ],
      },
      {
        heading: "Calendar arithmetic and February 29 birthdays",
        paragraphs: [
          "Adding target years uses calendar-year arithmetic rather than multiplying by 365 days, avoiding leap-year drift. For birthdays on February 29 falling in a non-leap target year, JavaScript's standard Date rollover maps February 29 to March 1 — explicitly noted in the result subtitle when a leap-day birth date is entered.",
          "Always confirm day/month/year order inside date pickers. Ambiguous numeric strings like 04/05/1967 mean April 5 in the U.S. and May 4 in much of the rest of the world.",
        ],
      },
      {
        heading: "Why statutory pension age depends on country and birth cohort",
        paragraphs: [
          "In the United States, the Social Security Administration sets full retirement age at 67 for anyone born in 1960 or later (earliest claiming begins at 62 with a reduced benefit; delaying up to 70 increases the monthly benefit). Meanwhile, Medicare eligibility generally begins at 65.",
          "In India, the UK, Canada, Australia and elsewhere, statutory pension age varies by birth cohort, employment sector (central/state government vs private sector), contribution record and future legislation. Treat any target age entered here as a personal planning milestone and confirm official statutory dates with the relevant authority.",
        ],
      },
    ],
    cases: [
      {
        title: "Personal age 65 from a November birthday",
        body: "Born 14 November 1967, target age 65 → 14 November 2032. This is a calendar anniversary, independent of statutory pension rules.",
      },
      {
        title: "February 29 leap-day birthday",
        body: "In a non-leap target year, the calendar anniversary rolls from February 29 to March 1. Legal and pension schemes may define non-leap attainment differently.",
      },
      {
        title: "Personal target vs U.S. Social Security FRA",
        body: "Someone born in 1965 may plan to stop working at 65, yet under current SSA rules their Social Security full retirement age is 67.",
      },
      {
        title: "Employer policy age",
        body: "If an employer policy sets mandatory or normal retirement at 60, the tab shows the exact milestone date while written HR/pension rules control vesting and benefits.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate my target retirement date from my date of birth?",
        a: "Add your chosen target age in calendar years to your date of birth. Non-leap anniversaries for February 29 birthdays roll to March 1.",
      },
      {
        q: "What is the U.S. Social Security full retirement age?",
        a: "Under current SSA rules, full retirement age is 67 for people born in 1960 or later. Claiming can start as early as 62 with a reduced benefit.",
      },
      {
        q: "Is the retirement age in India always 60?",
        a: "No. Retirement age differs across central government, state services, public-sector undertakings, private contracts and specific professions.",
      },
      {
        q: "Does this calculator estimate pension payments or savings needed?",
        a: "No. It calculates calendar milestone dates only. Use the Retirement Calculator to model savings growth and withdrawals.",
      },
    ],
    sources: [
      {
        title: "U.S. Social Security Administration — Retirement Age Calculator",
        url: "https://www.ssa.gov/benefits/retirement/planner/ageincrease.html",
      },
      {
        title: "U.S. Social Security Administration — Full Retirement Age FAQ",
        url: "https://www.ssa.gov/faqs/en/questions/KA-01885.html",
      },
      {
        title: "U.S. Social Security Administration — Benefits Calculators",
        url: "https://www.ssa.gov/benefits/calculators/",
      },
    ],
  },

  gpa: {
    seoTitle: "Raise Cumulative GPA Calculator: Find the Average You Need Next",
    metaDescription:
      "Calculate the future average GPA needed to reach a target cumulative GPA. Include completed credits, planned credits and your institution's grade-point scale.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Cumulative GPA is weighted by credits, not by semesters",
        paragraphs: [
          "Cumulative GPA equals total quality points divided by total GPA credits included by your institution — where each course's quality points equal grade-point value × credit hours. A 4-credit course carries four times the weight of a 1-credit seminar.",
          "To solve for a target cumulative GPA in the Raise GPA tab: Required Future Average = [target × (completed + planned) − current × completed] ÷ planned. The calculation stays on the exact scale ceiling you choose (such as 4.0 or 5.0).",
        ],
      },
      {
        heading: "Worked example and mathematical feasibility",
        paragraphs: [
          "Suppose you have a 2.85 cumulative GPA after 60 GPA credits (171 quality points) and want a 3.20 after completing 30 more credits (90 total credits). You need 3.20 × 90 = 288 total quality points, meaning your next 30 credits must contribute 288 − 171 = 117 quality points — a required future average of 117 ÷ 30 = 3.90 on a 4.0 scale. Demanding, yet mathematically possible.",
          "By contrast, if a student holds a 2.70 GPA after 110 credits and only 10 credits remain, reaching 3.00 requires (3.00 × 120 − 2.70 × 110) ÷ 10 = 6.30 — mathematically impossible on a 4.0 scale. Checking feasibility prevents chasing an unreachable number without adjusting credits or timeline.",
        ],
      },
      {
        heading: "Transfer credits, repeats and 10-point CGPA scales",
        paragraphs: [
          "Transfer credits, pass/fail classes, withdrawals and repeated courses follow registrar-specific policies. Some universities exclude transfer grades from institutional GPA, and repeat policies vary between replacing the earlier grade or averaging both attempts. Always pull your starting cumulative GPA and GPA-credit count directly from your official transcript.",
          "Do not assume a 10-point CGPA converts to a 4.0 GPA by simply multiplying by 0.4. Admissions offices use institutional conversion tables or credential evaluations — keep current and future inputs on the same scale inside the planner.",
        ],
      },
    ],
    cases: [
      {
        title: "More credits remaining makes big gains realistic",
        body: "At 2.70 GPA over 30 credits with 60 credits remaining, reaching 3.00 requires (3.00 × 90 − 2.70 × 30) ÷ 60 = 3.15 — realistic with steady coursework.",
      },
      {
        title: "Near graduation: mathematically unreachable target",
        body: "At 2.70 GPA over 110 credits with 10 remaining, reaching 3.00 requires 6.30 — impossible on a 4.0 scale unless grade replacement changes past credits.",
      },
      {
        title: "Repeat-course policy changes starting points",
        body: "If your registrar replaces an old grade upon retake, recalculate your existing GPA credits and quality points before entering them — do not subtract the old grade twice.",
      },
      {
        title: "Transfer credits excluded from GPA",
        body: "You may have 24 transfer credits counting toward graduation while institutional GPA includes only courses taken at your current school. Use GPA-bearing credits only.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate the average GPA needed to raise my cumulative GPA?",
        a: "Multiply target GPA by total final credits, subtract current GPA × completed credits, and divide the remaining quality points needed by planned future credits.",
      },
      {
        q: "Do I average semester GPAs to get cumulative GPA?",
        a: "No, unless every semester carried the exact same number of GPA credits. Cumulative GPA weights courses by credit hours.",
      },
      {
        q: "Do transfer credits count in cumulative GPA?",
        a: "It depends on your school. Many accept transfer credits toward graduation while excluding transfer grades from institutional GPA.",
      },
      {
        q: "Does repeating a course replace the old grade?",
        a: "Policies vary by registrar — some replace the earlier attempt, some average both and some cap repeats. Check your academic catalog.",
      },
      {
        q: "Can I convert a 10-point CGPA directly to a 4.0 GPA by multiplying by 0.4?",
        a: "No. There is no universal linear multiplier. Keep calculations in the awarding school's original scale or check the receiving university's conversion policy.",
      },
    ],
    sources: [
      {
        title: "Elon University Office of the Registrar — GPA Calculation Formula",
        url: "https://www.elon.edu/u/registrar/student-resources/gpa-calculation-formula/",
      },
      {
        title: "Florida International University — Grades and GPA Calculation",
        url: "https://onestop.fiu.edu/forms-and-resources/grading-system/",
      },
    ],
  },

  concrete: {
    seoTitle: "Concrete Calculator with Square Footage: Slabs, Yards and Waste",
    metaDescription:
      "Estimate concrete volume from square footage and slab thickness. Convert cubic feet to cubic yards, compare 4-inch and 6-inch slabs and add a clearly labelled ordering allowance.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Square footage alone cannot tell you how much concrete to order",
        paragraphs: [
          "Square footage measures area, whereas concrete is ordered by volume (cubic yards or cubic feet, or bagged yield). To get volume in Square Footage mode, convert slab thickness from inches to feet (4 in ÷ 12 = 0.3333 ft), multiply by area, and divide by 27 (27 cubic feet = 1 cubic yard).",
          "Thickness drives volume dramatically: 1,000 sq ft at 4 inches requires 333.33 cu ft (12.35 cu yd), whereas the exact same area at 6 inches requires 500 cu ft (18.52 cu yd) — 50% more concrete (+6.17 cu yd before waste).",
        ],
      },
      {
        heading: "Theoretical geometry vs ordering allowance",
        paragraphs: [
          "Keep geometric volume separate from your waste margin. For 1,000 sq ft at 4 inches, theoretical volume is 12.3457 cu yd; adding a 7% allowance gives 13.21 cu yd. No single waste percentage fits every site — narrow forms, uneven subgrades, slopes and wheelbarrows often need a higher margin than a flat formed slab.",
          "For multi-depth patios (e.g., 500 sq ft at 4 in plus 250 sq ft at 6 in), calculate each depth zone separately and add the volumes: 166.67 + 125 = 291.67 cu ft = 10.80 cu yd.",
        ],
      },
      {
        heading: "Bagged mix yields and structural design boundaries",
        paragraphs: [
          "Bag yields differ by manufacturer and mix, so check the printed yield on the exact bag you purchase. Standard yields used in the bag estimator above are 0.30 cu ft (40 lb), 0.45 cu ft (60 lb), 0.60 cu ft (80 lb) and 0.675 cu ft (90 lb). Always round up to whole bags.",
          "Important boundary: a quantity calculator estimates volume only — it cannot design slab thickness, reinforcement (rebar/wire mesh), mix strength (PSI), control joints or subgrade compaction. Follow engineered drawings, local building codes and supplier short-load terms for structural or driveway pours.",
        ],
      },
    ],
    cases: [
      {
        title: "12 × 15 ft patio at 4 inches",
        body: "Area = 180 sq ft. Depth = 4/12 ft = 0.3333 ft. Volume = 60 cu ft = 2.22 cu yd before allowance (about 2.44 cu yd with a 10% planning margin).",
      },
      {
        title: "4-inch vs 6-inch depth sensitivity",
        body: "On 1,000 sq ft, stepping up from 4 in (12.35 cu yd) to 6 in (18.52 cu yd) increases concrete required by 50% (+6.17 cu yd).",
      },
      {
        title: "Two-zone slab with different thicknesses",
        body: "500 sq ft at 4 in (166.67 cu ft) + 250 sq ft at 6 in (125 cu ft) = 291.67 cu ft ≈ 10.80 cu yd. Never average depths without weighting by area.",
      },
      {
        title: "Bagged concrete yield check",
        body: "For 6 cu ft using 80 lb bags yielding 0.60 cu ft each: 6 ÷ 0.60 = 10 bags. Always verify the yield printed on the specific bag label.",
      },
    ],
    faqs: [
      {
        q: "How much concrete do I need for 1,000 square feet?",
        a: "At 4 inches thick: about 12.35 cubic yards before waste. At 6 inches thick: about 18.52 cubic yards before waste.",
      },
      {
        q: "How many cubic feet are in one cubic yard?",
        a: "Exactly 27 cubic feet (3 ft × 3 ft × 3 ft).",
      },
      {
        q: "Should I add 5% or 10% extra?",
        a: "It depends on site conditions, subgrade flatness, forms and placement method. Confirm ordering increments and short-load policies with your ready-mix supplier.",
      },
      {
        q: "Why must inches be divided by 12 before multiplying?",
        a: "Because area is in square feet. Multiplying square feet directly by 4 inches instead of 4/12 feet overstates concrete volume by 12×.",
      },
      {
        q: "Does this calculator tell me how thick a slab or driveway should be?",
        a: "No. Slab thickness, reinforcement, subgrade prep and PSI mix strength depend on loads, soil and building codes — consult plans or a qualified professional.",
      },
    ],
    sources: [
      {
        title: "American Concrete Institute — ACI 360R: Guide to Design of Slabs-on-Ground",
        url: "https://www.concrete.org/portals/0/files/pdf/previews/360r-10web.pdf",
      },
      {
        title: "Missouri Department of Transportation — Concrete Volume & Yield Guidance",
        url: "https://www.modot.org/sites/default/files/documents/AC%20TCP%20Manual_0.pdf",
      },
    ],
  },
};
