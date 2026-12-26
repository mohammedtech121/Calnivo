import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_2: Record<string, EditorialGuide> = {
  "sales-tax": {
    seoTitle: "Sales Tax and Discount Calculator: Final Price After Coupons",
    metaDescription:
      "Calculate a discounted checkout price and estimated sales tax. Compare sequential percentage discounts, fixed coupons and taxable-price assumptions without treating one state rule as universal.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "A checkout total follows an exact order of operations",
        paragraphs: [
          "A shelf tag rarely matches the final receipt because promotions and tax apply in a sequence. First apply any percentage discounts, then subtract a fixed-dollar coupon (clamped at $0), and finally multiply the chosen taxable base by the entered sales-tax rate. The Discount Calculator tab lets you switch between taxing the discounted subtotal or the original pre-discount price.",
          "That taxable-base distinction is legal, not merely mathematical. In California and Kansas, for example, retailer-funded discounts often reduce the taxable selling price while third-party reimbursed manufacturer coupons may be treated differently. Check your state department of revenue guidance rather than assuming one universal coupon tax rule applies everywhere.",
        ],
      },
      {
        heading: "Sequential percentage discounts are never additive",
        paragraphs: [
          "Two 10% discounts do not equal 20% off. On a $100 item, the first 10% drops the price to $90; the second 10% takes $9 off $90, leaving $81 — a combined reduction of 19%, because 0.90 × 0.90 = 0.81.",
          "Similarly, take a $249 item with a 15% store sale plus a 10% stacked discount. After 15% off: $211.65. After the second 10% off: $190.485 before rounding (a 23.5% combined discount, not 25%). At an illustrative 8.25% tax rate on the unrounded discounted base, tax is $15.715 → $15.72 and the total is $206.20. If a register rounds the pre-tax subtotal to $190.49 first and then calculates tax, the displayed total can land at $206.21 — a 1-cent rounding difference.",
        ],
      },
      {
        heading: "Fixed coupons, mixed baskets and local district rates",
        paragraphs: [
          "A fixed-dollar coupon subtracts a flat amount after percentage discounts. On a $140 item reduced 20% to $112, a valid $15 coupon brings the subtotal to $97. If a coupon exceeds the discounted price, the calculator clamps the subtotal at $0 rather than showing a negative checkout bill.",
          "Because this tool applies a single user-entered tax rate to the entire basket, mixed carts containing tax-exempt groceries alongside taxable electronics — or shipping and handling charges taxed differently by state — should be calculated separately by tax category. Enter your combined state, county and city rate directly (for example, 8.875% as 8.875, not 0.08875).",
        ],
      },
    ],
    cases: [
      {
        title: "Single percentage discount with fractional cents",
        body: "A $79.99 item with 25% off gives a $19.9975 discount and $59.9925 discounted price, rounding to $59.99 before tax depending on the merchant's rounding rule.",
      },
      {
        title: "Percentage sale plus fixed coupon",
        body: "A $140 item discounted 20% drops to $112; subtracting a $15 fixed coupon leaves $97 pre-tax. Confirm the store's coupon terms allow stacking with sale prices.",
      },
      {
        title: "Taxable and tax-exempt items in one cart",
        body: "If a $60 taxable item and a $40 tax-exempt grocery item share one receipt at 8% tax, tax applies only to the $60 ($4.80), not the full $100 ($8.00).",
      },
      {
        title: "One-cent receipt difference",
        body: "Retailers may round sales tax per line item, per tax category or once on the subtotal. A 1–2¢ gap between an online estimate and a printed receipt is normal rounding.",
      },
    ],
    faqs: [
      {
        q: "Is sales tax calculated before or after a discount?",
        a: "It depends on jurisdiction and coupon type. Many retailer-funded discounts reduce the taxable base, whereas third-party reimbursed manufacturer coupons may leave the pre-coupon price taxable in some states.",
      },
      {
        q: "Do two 10% discounts equal 20% off?",
        a: "No. Sequential discounts multiply: 0.90 × 0.90 = 0.81, leaving 81% of the original price — a 19% total discount.",
      },
      {
        q: "Can a fixed coupon make the item price negative?",
        a: "No. Normal checkout subtotals cannot go below zero, so excess fixed discounts are clamped at $0.",
      },
      {
        q: "Is shipping taxable?",
        a: "Taxability of shipping and handling varies by state and delivery method. Verify your state department of revenue rules for shipping charges.",
      },
      {
        q: "Does this calculator look up local tax rates by ZIP code?",
        a: "No. It computes arithmetic using the exact combined tax rate you enter and does not determine local district boundaries or product exemptions.",
      },
    ],
    sources: [
      {
        title: "California CDTFA — Publication 113: Coupons, Discounts, and Rebates",
        url: "https://www.cdtfa.ca.gov/formspubs/pub113/",
      },
      {
        title: "Kansas Department of Revenue — Sales Tax Publication KS-1510",
        url: "https://www.ksrevenue.gov/pub1510.html",
      },
      {
        title: "Minnesota Department of Revenue — Coupons, Discounts, and Rebates (FS167)",
        url: "https://www.revenue.state.mn.us/sites/default/files/2025-12/FS167.pdf",
      },
    ],
  },

  calorie: {
    seoTitle: "Lean Bulk Calorie Calculator: Maintenance, Surplus and Macros",
    metaDescription:
      "Estimate maintenance calories and build a cautious calorie-surplus starting point for muscle gain. Understand macro targets, weight trends and how to adjust an estimate over time.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "A lean bulk starts with an estimate, not a magic calorie number",
        paragraphs: [
          "A calorie calculator cannot predict how much muscle you will build. It uses the Mifflin-St Jeor equation and an activity multiplier to estimate your Total Daily Energy Expenditure (TDEE), then adds your chosen surplus in Lean Bulk mode. Treat that number as a starting hypothesis to test against multi-week body-weight trends rather than a permanent rule.",
          "Separating estimated maintenance calories from the added surplus keeps the decision transparent. A modest surplus (often 150–300 kcal/day) limits excess fat gain while supporting progressive resistance training, whereas a 500+ kcal surplus speeds up weight gain with a higher risk of unintended fat accumulation.",
        ],
      },
      {
        heading: "Macro distribution and evidence-based protein context",
        paragraphs: [
          "Protein and carbohydrates provide roughly 4 kcal per gram, while fat provides about 9 kcal per gram. The International Society of Sports Nutrition (ISSN) position stand reports that 1.4 to 2.0 g of protein per kg of body weight per day is sufficient for most healthy exercising adults — for a 70 kg adult, that is 98 to 140 g/day.",
          "In Lean Bulk mode, the interactive slider adjusts protein between 1.6 and 2.2 g/kg, assigns 25% of target calories to dietary fat and allocates the remaining calories to carbohydrates to support training volume and glycogen recovery. Individual needs vary with age, kidney health, dietary pattern and medical conditions.",
        ],
      },
      {
        heading: "Use rolling weekly weight trends, not single weigh-ins",
        paragraphs: [
          "Daily scale weight moves by 1–3 lb from water, sodium, glycogen, digestion and meal timing. Compare consistent morning weigh-ins as a 7-day rolling average across 3–4 weeks before changing your target. If the average is flat and intake/training were genuinely consistent, test a small bump (100–150 kcal/day) rather than adding 500 kcal overnight.",
          "Remember food-logging uncertainty: cooking oils, restaurant portions, sauces and nutrition-label rounding can easily create a 200–300 kcal tracking gap — the same size as the lean-bulk surplus itself.",
        ],
      },
      {
        heading: "Health context and boundaries",
        paragraphs: [
          "Predictive calorie equations carry roughly ±10% individual error and activity multipliers add further uncertainty. Adult lean-bulk surplus calculators are not appropriate for minors (under 18), pregnancy, breastfeeding, eating-disorder history, unexplained weight change or medical conditions affecting metabolism or kidney function. Consult a qualified clinician or registered dietitian when specialized nutrition guidance is needed.",
        ],
      },
    ],
    cases: [
      {
        title: "Maintenance estimate with a cautious surplus",
        body: "An adult estimating maintenance at 2,450 kcal/day who selects a 200 kcal surplus starts at 2,650 kcal/day. Treat it as a 3-to-4-week test target and adjust based on average weight trend.",
      },
      {
        title: "Protein range from body mass",
        body: "At 70 kg body weight, the ISSN evidence-based context range of 1.4–2.0 g/kg equals 98–140 g of protein/day — a guideline range, not a mandate to push higher.",
      },
      {
        title: "Activity changes after starting a physical job",
        body: "If you move from a desk role to standing/lifting all day while also strength training, your actual maintenance rises well above an earlier sedentary or light-activity estimate.",
      },
      {
        title: "Flat scale after two weeks",
        body: "Before raising calories aggressively, double-check consistency of logging (oils, weekend meals, liquid calories), sleep and training volume, then adjust gradually.",
      },
    ],
    faqs: [
      {
        q: "How many calories should I eat to lean bulk?",
        a: "Start from your estimated maintenance (TDEE) and add a modest surplus (commonly 150–300 kcal/day) that you evaluate over 3–4 weeks using rolling weight averages.",
      },
      {
        q: "Is a 500-calorie surplus necessary to build muscle?",
        a: "No. Larger surpluses typically accelerate total weight gain, including body fat. A smaller surplus often supports gradual muscle gain with less unwanted fat.",
      },
      {
        q: "How much protein do I need while bulking?",
        a: "The ISSN position stand notes 1.4–2.0 g/kg/day is sufficient for most healthy exercising adults. Needs differ for minors and people with medical conditions.",
      },
      {
        q: "Should I adjust calories after a single weigh-in?",
        a: "No. Daily weight swings reflect water, sodium and glycogen. Look at consistent multi-week averages before making small changes.",
      },
      {
        q: "Can teenagers use a lean-bulk calorie calculator?",
        a: "Adolescents are still growing and should seek individualized guidance from a healthcare professional rather than relying on adult calorie-surplus formulas.",
      },
    ],
    sources: [
      {
        title: "ISSN Position Stand — Protein and Exercise (2017)",
        url: "https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8",
      },
      {
        title: "ACSM — Is Healthy Weight Gain in Athletes Realistic?",
        url: "https://acsm.org/healthy-weight-gain-athletes/",
      },
      {
        title: "CDC — Tips for Balancing Food and Activity",
        url: "https://www.cdc.gov/healthy-weight-growth/about/tips-for-balancing-food-activity.html",
      },
    ],
  },

  "body-fat": {
    seoTitle: "Body Fat Calculator Using the U.S. Navy Circumference Method",
    metaDescription:
      "Estimate body fat percentage from height and tape measurements using the U.S. Navy circumference equations. Learn how to measure consistently and why this is not a clinical body-composition test.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Why the U.S. Navy circumference method is the default here",
        paragraphs: [
          "This page opens directly on the U.S. Navy circumference method, matching the equations documented below. The legacy logarithmic equations estimate body-fat percentage from height and body circumferences: waist and neck for men; waist, hip and neck for women.",
          "An alternative tab exists separately inside the widget for comparison, but the primary calculation and every headline figure on this page follow the U.S. Navy circumference equations. Treat any tape-based number as an indirect estimate — useful for consistent personal tracking over time, not a direct measurement like DEXA or hydrostatic weighing.",
        ],
      },
      {
        heading: "The exact metric equations and unit consistency",
        paragraphs: [
          "All inputs are converted to centimetres before evaluation. For men: body-fat % = 495 ÷ [1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)] − 450. For women: body-fat % = 495 ÷ [1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)] − 450.",
          "Because logarithms require strictly positive inputs, waist must exceed neck for men, and waist + hip must exceed neck for women. Invalid combinations return a clear validation message rather than silently outputting 0%. Results are clamped to 0–60% for display stability.",
        ],
      },
      {
        heading: "Measurement protocol matters as much as the formula",
        paragraphs: [
          "Use a non-stretch tape measure held level against the skin — snug enough to stay flat without compressing soft tissue. Keep posture, breathing and time of day consistent across check-ins, because bloating, hydration and shifting the waist landmark by even 2 cm can change the output more than real short-term fat loss.",
          "Record your raw circumference readings alongside the estimated percentage. If the estimate moves from 18.4% to 17.9% (0.5 percentage points), that small shift may fall inside tape-measurement error rather than proving half a percentage point of fat loss.",
        ],
      },
      {
        heading: "What this estimate is not",
        paragraphs: [
          "A consumer online estimate is not an official military body-composition assessment — service branches update screening procedures, height-weight tables and measurement rules independently. It also cannot diagnose obesity, measure visceral fat, or replace clinical assessment. Discuss body-composition concerns with a qualified clinician.",
        ],
      },
    ],
    cases: [
      {
        title: "Waist and neck move the male result in opposite directions",
        body: "For a 178 cm man with a 90 cm waist and 39 cm neck (51 cm difference), increasing waist by 2 cm raises estimated body fat, whereas measuring the neck 2 cm thicker lowers the estimate. Consistent tape tension is critical.",
      },
      {
        title: "Female hip measurement is required",
        body: "The female equation uses waist + hip − neck. Omitting the hip measurement breaks the equation and must never fall back to the male formula.",
      },
      {
        title: "Interpreting a 0.4–0.5% weekly shift",
        body: "A move from 20.1% to 19.7% over seven days may simply reflect a slightly tighter tape or lower morning bloating. Track multi-week trends using identical landmarks.",
      },
      {
        title: "Comparing Navy tape vs DEXA or smart scale",
        body: "Each method uses completely different physical assumptions (circumference geometry vs X-ray attenuation vs bioelectrical impedance). Compare readings within the same method over time.",
      },
    ],
    faqs: [
      {
        q: "Does this calculator default to the U.S. Navy circumference method?",
        a: "Yes. The interactive tool opens directly on the U.S. Navy circumference method using height and tape measurements converted consistently to centimetres.",
      },
      {
        q: "Does the Navy method give an exact body-fat percentage?",
        a: "No. It is a predictive circumference equation with natural measurement and population error. Use it to track trends under a consistent tape protocol.",
      },
      {
        q: "Can I use this result for official military eligibility?",
        a: "No. Current service-branch procedures and standards change independently and must be verified with official service guidance and trained personnel.",
      },
      {
        q: "Why does my Navy tape result differ from a smart scale or DEXA scan?",
        a: "They measure different signals — tape circumferences, electrical impedance and dual-energy X-ray attenuation — so absolute numbers rarely match exactly.",
      },
      {
        q: "What if waist is smaller than or equal to neck?",
        a: "The logarithm term becomes invalid, so the calculator displays an error message instead of returning a misleading number.",
      },
    ],
    sources: [
      {
        title: "Human Performance Resources by CHAMP — How the Military Measures Body Composition",
        url: "https://www.hprc-online.org/physical-fitness/training-performance/how-military-measures-body-composition",
      },
      {
        title: "U.S. Navy — Guide 4: Body Composition Assessment (December 2025)",
        url: "https://www.mynavyhr.navy.mil/Portals/55/Support/Culture%20Resilience/Physical/Guide-4%20Body%20Composition%20Assessment.pdf",
      },
      {
        title: "U.S. Coast Guard — Body Composition Standards Program Instruction",
        url: "https://media.defense.gov/2025/Feb/07/2003642977/-1/-1/0/CI_1020_8I.PDF",
      },
    ],
  },

  pace: {
    seoTitle: "Negative Split Pace Calculator for 5K, 10K, Half Marathon and Marathon",
    metaDescription:
      "Plan a negative-split using a target finish time and controlled second-half pace. Compare split times, pace per mile or kilometre and practical pacing checkpoints.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "A negative split is a pacing plan, not a guarantee of a faster finish",
        paragraphs: [
          "Running a negative split means finishing the second equal-distance half faster than the first half. Many runners use it to avoid going out too aggressively in early adrenaline, conserve glycogen and finish controlled. However, terrain, heat, wind, crowding, fueling and fitness determine whether a negative split is practical on a given course.",
          "Be explicit about how \"faster\" is defined. In the Negative Split Planner tab above, the percentage input sets your first-half pace that percentage slower than your second-half pace while solving both halves to hit your exact total finish time. By contrast, a flat time gap (such as running the second 5K one minute faster) is a different way to express the same idea.",
        ],
      },
      {
        heading: "Working backwards from your finish-time goal",
        paragraphs: [
          "For a 50:00 10K with a 1-minute negative split between halves, the first 5K takes 25:30 (5:06/km) and the second 5K takes 24:30 (4:54/km) — summing cleanly to 50:00 with a 12-second-per-km pace shift. For a 1:50:00 half marathon (21.0975 km), a 2:00 negative split gives 56:00 for the first 10.55 km and 54:00 for the second 10.55 km.",
          "Check official race distances before locking splits: a half marathon is 21.0975 km (not 21.0 km) and a marathon is 42.195 km. Using exact certified distances keeps cumulative checkpoint times aligned with race clocks.",
        ],
      },
      {
        heading: "GPS drift, hills and race-day safety",
        paragraphs: [
          "GPS watches often record 0.5–1.5% more distance than a certified road course because of corners, tall buildings and running off tangents, so watch pace typically needs to run slightly faster than official chip pace to hit the same finish time. On hilly or windy courses, run by perceived effort on climbs rather than chasing a blind split number.",
          "Never ignore heat illness, dizziness, chest symptoms or sharp pain to preserve a spreadsheet split target — health and safe progression always take precedence over pace math.",
        ],
      },
    ],
    cases: [
      {
        title: "10K with a one-minute negative split",
        body: "A 50:00 10K split as 25:30 + 24:30 equals 5:06/km for the first half and 4:54/km for the second half — a 12 s/km drop while hitting the exact finish goal.",
      },
      {
        title: "Half marathon midpoint precision",
        body: "Half of 21.0975 km is 10.54875 km (about 10.55 km), not 10.5 km. Using official distance prevents small cumulative drift by mile 13.1.",
      },
      {
        title: "Hilly or out-and-back course",
        body: "A downhill first half with an uphill return makes strict even-effort running produce positive clock splits — grade-adjusted effort matters more than forcing faster uphill splits.",
      },
      {
        title: "First-time marathoner",
        body: "Without marathon race data, choose a conservative opening target grounded in recent long runs and fueling practice rather than extrapolating linearly from a 5K time.",
      },
    ],
    faqs: [
      {
        q: "What is a negative split in running?",
        a: "Completing the second half of a race faster than the first half (typically comparing equal-distance halves).",
      },
      {
        q: "Is a negative split always the fastest race strategy?",
        a: "No. Course elevation, wind, temperature, crowding and your training background determine whether even or slightly negative splits suit the day.",
      },
      {
        q: "What does the Negative Split % input mean?",
        a: "It specifies how much slower (in percent) the first-half pace is relative to the second-half pace, solving both halves so their combined time equals your target finish time.",
      },
      {
        q: "Why did my watch pace differ from official chip splits?",
        a: "GPS drift and running wider than the measured course tangent commonly add 0.5–1.5% distance over road races.",
      },
      {
        q: "Can I mix minutes per mile and kilometres?",
        a: "Always keep distance and pace in matching units — 8:00/mi is completely different from 8:00/km (1 mile = 1.609344 km).",
      },
    ],
    sources: [
      {
        title: "USA Track & Field — Running resources and athlete education",
        url: "https://www.usatf.org/",
      },
      {
        title: "NIST — International Mile & Unit Conversion Factors",
        url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
      },
    ],
  },
};
