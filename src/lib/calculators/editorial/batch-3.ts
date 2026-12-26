import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_3: Record<string, EditorialGuide> = {
  bmr: {
    seoTitle: "Cunningham BMR Calculator: Estimate Resting Needs from Lean Mass",
    metaDescription:
      "Estimate basal metabolic rate with the Cunningham 1980 lean-body-mass equation and compare against Katch-McArdle / Cunningham 1991 REE, Mifflin-St Jeor and Harris-Benedict.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "The Cunningham name refers to two distinct equations",
        paragraphs: [
          "The label \"Cunningham equation\" is commonly used for two different published formulas with different constants and outcome definitions. The 1980 paper proposed Basal Metabolic Rate (BMR) = 500 + 22 × LBM (lean body mass in kg). A later 1991 review proposed a generalized Resting Energy Expenditure (REE) equation = 370 + 21.6 × FFM (fat-free mass in kg) — identical to the widely cited Katch-McArdle formula.",
          "In the selector above, both equations are labelled explicitly by year and outcome type: \"Cunningham 1980 BMR\" (the default) and \"Katch-McArdle / Cunningham 1991 REE\". Never swap or merge those two labels, because they predict slightly different quantities for the exact same lean-mass input.",
        ],
      },
      {
        heading: "1980 BMR vs 1991 REE with a concrete example",
        paragraphs: [
          "At 62 kg of lean body mass, Cunningham 1980 BMR gives 500 + (22 × 62) = 1,864 kcal/day. Cunningham 1991 / Katch-McArdle REE gives 370 + (21.6 × 62) = 1,709.2 kcal/day. That ~155 kcal/day gap comes directly from different published constants — not a calculator error.",
          "Lean body mass is derived from body weight × (1 − body-fat fraction). Always verify units before evaluating: entering 140 lb into a field expecting kilograms would grossly inflate the predicted BMR. Switch the unit toggle to lb if entering pounds.",
        ],
      },
      {
        heading: "Why body-fat estimation error dominates the output",
        paragraphs: [
          "Because lean mass is usually estimated from a body-fat percentage rather than measured directly, any error in your body-fat input flows straight into the BMR result. For a 70 kg adult, moving from an estimated 20% body fat (56.0 kg lean mass) to 25% body fat (52.5 kg lean mass) drops lean mass by 3.5 kg — lowering the Cunningham 1980 prediction by 3.5 × 22 = 77 kcal/day.",
          "Bioelectrical impedance scales, skinfold calipers and circumference equations all carry estimation error. Remember also that lean / fat-free mass includes water, bone, organs and glycogen — not skeletal muscle alone. If you do not have a reliable body-fat estimate, Mifflin-St Jeor (age, height, weight, sex) is often a more practical choice.",
        ],
      },
      {
        heading: "BMR is not your daily calorie intake target",
        paragraphs: [
          "BMR estimates energy expended at complete rest under controlled basal conditions. Total Daily Energy Expenditure (TDEE) adds movement, structured exercise, non-exercise activity and the thermic effect of food — shown separately below via activity multipliers (1.2 sedentary through 1.9 very active). Do not treat raw BMR as a safe minimum diet target or a medical prescription.",
        ],
      },
    ],
    cases: [
      {
        title: "70 kg adult at 15% body fat",
        body: "Fat-free mass is 70 × 0.85 = 59.5 kg. Cunningham 1980 BMR gives 500 + 22 × 59.5 = 1,809 kcal/day, while Cunningham 1991 / Katch-McArdle REE gives 370 + 21.6 × 59.5 = 1,655 kcal/day.",
      },
      {
        title: "Unit confusion (140 lb vs 140 kg)",
        body: "140 lb converts to roughly 63.5 kg. Mixing pounds into a kilogram formula doubles the lean-mass term and invalidates the result.",
      },
      {
        title: "Small lean-mass shift",
        body: "Under Cunningham 1980, every 1 kg change in lean mass shifts predicted BMR by 22 kcal/day — a linear property of the equation, not proof of an exact metabolic change in every person.",
      },
      {
        title: "Unknown body-fat percentage",
        body: "Rather than guessing a body-fat percentage, select Mifflin-St Jeor or Harris-Benedict (revised), which rely on total body weight, height, age and sex.",
      },
    ],
    faqs: [
      {
        q: "What is the Cunningham 1980 BMR formula?",
        a: "BMR (kcal/day) = 500 + 22 × lean body mass in kilograms.",
      },
      {
        q: "Is the 1991 Cunningham equation the same as the 1980 formula?",
        a: "No. The 1991 equation estimates resting energy expenditure (REE) as 370 + 21.6 × fat-free mass in kg (also known as Katch-McArdle). Both are labelled separately in this calculator.",
      },
      {
        q: "Should I enter muscle mass or lean body mass?",
        a: "Use lean / fat-free mass (total body weight minus fat mass), which includes organs, bone, water and muscle — not skeletal muscle alone.",
      },
      {
        q: "Can I compute lean mass from body-fat percentage?",
        a: "Yes — the calculator computes weight × (1 − body-fat % ÷ 100) automatically, though any error in the body-fat estimate carries directly into the BMR figure.",
      },
      {
        q: "Does BMR equal maintenance calories?",
        a: "No. Maintenance calories (TDEE) multiply resting needs by an activity factor to account for movement, exercise and digestion.",
      },
    ],
    sources: [
      {
        title: "Cunningham JJ (1980) — A reanalysis of the factors influencing BMR in normal adults",
        url: "https://pubmed.ncbi.nlm.nih.gov/7435418/",
      },
      {
        title: "Cunningham JJ (1991) — Body composition as a determinant of energy expenditure",
        url: "https://pubmed.ncbi.nlm.nih.gov/1957828/",
      },
      {
        title: "Mifflin et al. (1990) / PubMed — Predictive energy equations context",
        url: "https://pubmed.ncbi.nlm.nih.gov/1871629/",
      },
    ],
  },

  percentage: {
    seoTitle: "Successive Percentage Change Calculator: Multiple Increases and Decreases",
    metaDescription:
      "Calculate the combined effect of percentage changes applied one after another. See each multiplier, the running value and the net percentage change.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Why successive percentage changes do not simply add up",
        paragraphs: [
          "Every percentage change acts on the value produced by the previous step — not on the original starting number. That is why increasing $120 by 20% and then decreasing it by 20% does not return to $120: +20% lifts $120 to $144, and −20% cuts $144 by $28.80 down to $115.20 — a net change of −4%.",
          "Convert each percentage step into a multiplier: 1 + p/100 for an increase, or 1 − p/100 for a decrease. Multiply all factors together to get the cumulative multiplier, then compute net percentage change = (multiplier − 1) × 100%. For +20% then −20%: 1.20 × 0.80 = 0.96 (−4%).",
        ],
      },
      {
        heading: "Percentage change versus percentage points",
        paragraphs: [
          "Percentage points measure the simple arithmetic difference between two percentages, whereas percentage change measures relative growth. If an interest rate moves from 4% to 5%, it rose by 1 percentage point — but by 25% relative to the original 4% rate (1 ÷ 4 = 0.25).",
          "Keep those two concepts separate when reading inflation reports, tax rates, loan APRs or conversion-rate dashboards. A store conversion rate rising from 2.0% to 2.4% improved 0.4 percentage points, or +20% relative.",
        ],
      },
      {
        heading: "Reversing changes and edge cases (0 and >100% drops)",
        paragraphs: [
          "To recover an original price after sequential percentage changes, divide the final value by the combined multiplier — never add the opposite percentage. If a $100 item drops 30% to $70, recover the original via $70 ÷ 0.70 = $100 (adding 30% to $70 would give only $91).",
          "When the starting value is 0, percentage change is mathematically undefined because the formula divides by zero. A decrease larger than 100% produces a negative multiplier — valid in pure arithmetic but impossible for ordinary retail prices.",
        ],
      },
    ],
    cases: [
      {
        title: "Two sequential discounts on a $100 item",
        body: "15% off drops $100 to $85; a second 10% off drops $85 to $76.50. Combined multiplier = 0.85 × 0.90 = 0.765, so the true total discount is 23.5%, not 25%.",
      },
      {
        title: "Three years of compound revenue growth",
        body: "$500,000 growing +8%, +6% and +4% yields $500,000 × 1.08 × 1.06 × 1.04 = $595,296 — a cumulative gain of about 19.06%, not 18%.",
      },
      {
        title: "Rate change in percentage points",
        body: "A savings APY moving from 3.5% to 4.0% rises 0.5 percentage points, which is about 14.29% relative to 3.5%.",
      },
      {
        title: "Reversing a 30% markdown",
        body: "An item selling for $70 after a 30% discount started at $70 ÷ 0.70 = $100.",
      },
    ],
    faqs: [
      {
        q: "Do a 20% increase and a 20% decrease cancel out?",
        a: "No. 1.20 × 0.80 = 0.96, leaving the result 4% below the starting value.",
      },
      {
        q: "Does the order of pure percentage changes matter?",
        a: "No — multiplication is commutative (1.10 × 0.90 = 0.90 × 1.10). Order only matters when fixed-dollar deductions, taxes, rounding or caps sit between steps.",
      },
      {
        q: "What is the difference between percentage change and percentage points?",
        a: "Percentage points subtract two rates directly (5% − 4% = 1 pp). Percentage change divides that difference by the starting rate (1 ÷ 4 = 25%).",
      },
      {
        q: "How do I reverse multiple percentage changes?",
        a: "Divide the final amount by the product of all step multipliers (assuming no intermediate rounding or fixed-amount changes).",
      },
      {
        q: "What happens if the starting value is zero?",
        a: "Multiplying zero still returns zero, while relative net percentage change is undefined because of division by zero.",
      },
    ],
    sources: [
      {
        title: "Khan Academy — Key ideas: Percent increase and decrease",
        url: "https://www.khanacademy.org/math/7th-grade-math-eureka-squared-aligned/x314834f71a55c568%3Apercent-and-applications-of-percent/x314834f71a55c568%3Apercent-decrease/a/key-ideas-percent-increase-and-decrease",
      },
    ],
  },

  fraction: {
    seoTitle: "Tape Measure Fraction Calculator: Decimal Inches, Sixteenths and More",
    metaDescription:
      "Convert decimal inches to common tape fractions, add or subtract mixed feet-and-inches measurements and round to a selected tape-mark resolution.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "A tape fraction represents resolution, not extra measurement accuracy",
        paragraphs: [
          "Standard imperial tape measures divide each inch into halves, quarters, eighths, sixteenths (0.0625 in) and sometimes thirty-seconds (0.03125 in). Converting a decimal like 6.6875 inches at sixteenths multiplies the fractional remainder by 16 (0.6875 × 16 = 11) and simplifies to 6 11/16 in.",
          "Choosing a finer denominator (such as 1/64 in) gives a closer mathematical rounding to a decimal input, but does not make a physical tape marked in sixteenths more accurate.",
        ],
      },
      {
        heading: "Feet-and-inches normalization and whole-inch carry",
        paragraphs: [
          "The Tape Measure tab converts every input into total inches before adding or subtracting, preventing carry and borrow mistakes. Adding 37 7/16 in and 2 13/16 in yields 39 20/16 in, which carries cleanly to 40 1/4 in. Subtracting 4 3/4 in from 12 1/8 in borrows 1 inch cleanly to give 7 3/8 in.",
          "Longer results automatically normalize into feet and inches (for example, 54.25 in = 4 ft 6 1/4 in) and note the exact metric definition (1 inch = 25.4 mm).",
        ],
      },
      {
        heading: "Rounding to tape marks and workshop limits",
        paragraphs: [
          "When a decimal does not land squarely on a tape mark, multiply the remainder by the denominator and round to the nearest integer numerator (carrying full inches if numerator equals denominator). For example, 0.70 in × 16 = 11.2 → 11/16 in (0.6875 in, rounding difference 0.0125 in). At thirty-seconds, 0.70 × 32 = 22.4 → 22/32, which simplifies to the exact same 11/16 in mark.",
          "Remember that tape-fraction math excludes saw-blade kerf, wood movement, cabinet clearance and tape-hook play. Always test-fit critical cuts rather than trusting mathematical rounding alone.",
        ],
      },
    ],
    cases: [
      {
        title: "Decimal to nearest 1/16 inch",
        body: "4.70 in becomes 4 11/16 in at 1/16 resolution (0.70 × 16 = 11.2 → 11), with a rounding difference of 0.0125 in from 4.6875 in.",
      },
      {
        title: "Adding mixed fractions with carry",
        body: "18 7/8 in + 6 3/4 in = 18 7/8 + 6 6/8 = 24 13/8 = 25 5/8 in.",
      },
      {
        title: "Converting total inches to feet and inches",
        body: "54.25 in ÷ 12 = 4 feet with 6.25 inches remaining → 4 ft 6 1/4 in.",
      },
      {
        title: "Carry across a full-inch boundary",
        body: "2.999 in rounded to sixteenths rounds 15.984/16 up to 16/16, carrying cleanly to 3 in rather than displaying 2 16/16 in.",
      },
    ],
    faqs: [
      {
        q: "How do I convert 0.75 inches to a tape fraction?",
        a: "0.75 × 16 = 12, giving 12/16, which simplifies to 3/4 in.",
      },
      {
        q: "What is 0.70 inches to the nearest 1/16?",
        a: "0.70 × 16 = 11.2, rounding to 11/16 in (0.6875 in).",
      },
      {
        q: "Why does 1/32 sometimes simplify to the same mark as 1/16?",
        a: "If the rounded numerator is even (such as 22/32), dividing top and bottom by 2 reduces it to 11/16.",
      },
      {
        q: "Does this calculator include saw kerf?",
        a: "No. Subtract your saw blade width (commonly 1/8 in for standard circular/table saw blades) separately when preparing a cut list.",
      },
      {
        q: "How many millimetres are in an inch?",
        a: "By international definition, 1 inch equals exactly 25.4 millimetres.",
      },
    ],
    sources: [
      {
        title: "NIST — The International System of Units (SI) & Exact Conversion Factors",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
  },

  "standard-deviation": {
    seoTitle: "Combined Mean and Standard Deviation Calculator for Multiple Groups",
    metaDescription:
      "Combine group sample sizes, means and standard deviations without raw observations. See the overall mean and spread, and distinguish combined overall SD from pooled within-group SD.",
    lastReviewed: "2026-12-25",
    sections: [
      {
        heading: "Combining group averages requires sample sizes",
        paragraphs: [
          "The overall mean of multiple groups is almost never the simple average of their means — larger groups carry proportionally more weight. For groups with sizes nᵢ and means x̄ᵢ, the combined mean is M = Σ(nᵢ × x̄ᵢ) ÷ N, where N = Σnᵢ.",
          "If Group A has 10 observations with mean 72 and Group B has 15 observations with mean 80, the combined mean is (720 + 1,200) ÷ 25 = 76.8 — pulled closer to Group B's 80 than to the unweighted midpoint of 76.",
        ],
      },
      {
        heading: "Why averaging standard deviations is mathematically wrong",
        paragraphs: [
          "Overall combined standard deviation includes two separate sources of variation: spread within each group, and spread between group means relative to the new combined mean. Two tight clusters centered far apart (mean 50, SD 5 and mean 70, SD 5) have a much larger combined SD than 5.",
          "For sample groups: combined variance = Σ[(nᵢ − 1)sᵢ² + nᵢ(x̄ᵢ − M)²] ÷ (N − 1). For population groups: combined variance = Σ[nᵢσᵢ² + nᵢ(x̄ᵢ − M)²] ÷ N. Take the square root to return to original data units.",
        ],
      },
      {
        heading: "Worked example: unequal sample groups",
        paragraphs: [
          "Using Group A (n = 10, mean = 72, sample SD = 8) and Group B (n = 15, mean = 80, sample SD = 6): combined mean M = 76.8. Within-group sums of squares = (9 × 64) + (14 × 36) = 576 + 504 = 1,080. Between-group sums of squares = 10 × (72 − 76.8)² + 15 × (80 − 76.8)² = 230.4 + 153.6 = 384. Total SS = 1,464. Dividing by N − 1 = 24 gives combined sample variance 61, and combined sample SD = √61 ≈ 7.81 — larger than either 6 or 8 averaged simply (7).",
        ],
      },
      {
        heading: "Combined overall SD is not the same as pooled SD",
        paragraphs: [
          "Pooled within-group standard deviation (displayed separately in the Groups tab) omits the between-group mean-separation term and is used in inferential tests like two-sample t-tests under an equal-variance assumption. Always use combined overall SD when describing the spread of all observations together, and pooled SD only for equal-variance within-group modeling.",
          "Check data compatibility before combining: all groups must share identical measurement units, scales and definitions, and must not double-count overlapping participants. Never enter a standard error (SE) into a standard deviation (SD) field.",
        ],
      },
    ],
    cases: [
      {
        title: "Equal group sizes",
        body: "When two groups share the same n (e.g. 20 each), the combined mean equals the simple mean of group means — a special case, while combined SD still requires the between-group term.",
      },
      {
        title: "Identical means, different spreads",
        body: "If all group means are identical, the between-group term equals zero and combined variance depends purely on the weighted within-group sums of squares.",
      },
      {
        title: "Widely separated tight clusters",
        body: "Two groups of 10 with SD = 5 centered at 50 and 70 combine into an overall spread driven mainly by the 20-unit gap between centers — proving why averaging SDs fails.",
      },
      {
        title: "Single-observation group (n = 1)",
        body: "A single observation has undefined sample SD because n − 1 = 0. Exclude or switch to population inputs only when every value represents a complete population.",
      },
    ],
    faqs: [
      {
        q: "How do I combine two group means?",
        a: "Multiply each mean by its sample size, sum those products and divide by the combined sample size N = Σnᵢ.",
      },
      {
        q: "Can I average group standard deviations?",
        a: "No. Averaging SDs ignores group sizes and omits the variation between group means.",
      },
      {
        q: "What is the difference between combined SD and pooled SD?",
        a: "Combined overall SD includes both within-group variance and differences between group means. Pooled SD summarizes within-group variance only under an equal-variance assumption.",
      },
      {
        q: "Should I select sample or population mode?",
        a: "Match the convention used when the source group SDs were originally computed (sample divides by n − 1; population divides by n).",
      },
      {
        q: "Can I combine groups measured in different units?",
        a: "No. Convert all group summaries to identical units and scales first.",
      },
    ],
    sources: [
      {
        title: "University of Queensland — STAT1201: Pooling Standard Deviations",
        url: "https://courses.smp.uq.edu.au/STAT1201/2010a/lectures/STAT1201-Lectures.pdf",
      },
      {
        title: "Duke University — STA199: Inference for Numerical Data",
        url: "https://www2.stat.duke.edu/courses/Spring21/sta199.003/books/randomization_statistics.pdf",
      },
    ],
  },
};
