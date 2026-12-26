import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_3: Record<string, EditorialGuide> = {
  bmr: {
    seoTitle: "Cunningham BMR Calculator: Estimate Resting Needs from Lean Mass",
    metaDescription: "Estimate basal metabolic rate with the Cunningham lean-body-mass equation. Understand the equation’s original context, units, fat-free-mass input and why it differs from other resting-energy formulas.",
    answerFirstFormula: "Cunningham 1980 BMR = 500 + 22 × LBM (kcal/day), where LBM is lean body mass in kg. The separate Cunningham 1991 REE equation (also known as Katch-McArdle) = 370 + 21.6 × FFM (kcal/day), where FFM is fat-free mass in kg. When derived from body fat %, LBM = body weight × (1 − body-fat fraction). BMR/REE must be multiplied by an activity factor to estimate TDEE.",
    answerFirstExample: "For a person with 62 kg of lean body mass: the Cunningham 1980 BMR equation gives 500 + (22 × 62) = 1,864 kcal/day, while the separate 1991 REE equation gives 370 + (21.6 × 62) = 1,709.2 kcal/day. Multiplied by an illustrative 1.45 activity factor, 1,864 kcal/day corresponds to ~2,703 kcal/day TDEE.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "The Cunningham name refers to more than one published equation",
        paragraphs: [
          "The phrase “Cunningham equation” is used for more than one prediction equation. A 1980 analysis proposed BMR in kcal/day as 500 + 22 × lean body mass in kilograms. A later 1991 review proposed a generalized resting energy expenditure equation of 370 + 21.6 × fat-free mass in kilograms. The two expressions have different constants and labels. A calculator must identify which one it implements instead of combining the equations into a single unnamed formula.",
          "The 1980 paper analyzed data from 223 subjects and reported estimated lean body mass as the strongest single predictor in that analysis. The later review examined the relationship between resting energy expenditure and fat-free mass across adults and proposed the REE equation. Both equations are useful as historical and scientific context, but a site should not state that the 1991 equation is simply an update to the 1980 BMR formula without explaining the changed outcome and model.",
          "BMR and resting energy expenditure are often used casually as if they mean exactly the same thing, but measurement protocols differ. BMR is measured under stricter basal conditions; resting energy expenditure is typically measured under less restrictive resting conditions. A prediction equation does not perform a metabolic measurement. Use the outcome label that matches the published equation and describe the result as an estimate.",
        ],
      },
      {
        heading: "The 1980 Cunningham BMR equation",
        paragraphs: [
          "The 1980 equation is BMR = 500 + 22 × LBM, where BMR is estimated kilocalories per day and LBM is lean body mass in kilograms. If a person has 62 kg of lean body mass, the estimate is 500 + (22 × 62) = 1,864 kcal/day. The input must be kilograms. If a user enters 62 pounds without conversion, the output will be materially wrong. Unit labels and conversion checks are essential.",
          "Lean body mass is body weight minus fat mass. If body weight is 80 kg and body-fat percentage is estimated at 20%, estimated fat mass is 16 kg and estimated lean mass is 64 kg. The equation then gives 500 + 22 × 64 = 1,908 kcal/day. The result inherits uncertainty from the body-fat estimate. If the body-fat percentage is from a tape equation, smart scale or visual estimate, the resulting BMR output is not independent of that method.",
          "The formula is linear in lean mass. Every additional kilogram of lean body mass raises the equation estimate by 22 kcal/day. This simple sensitivity is easy to explain but should not be interpreted as a direct prediction of what would happen if someone gained one kilogram of muscle. Lean mass includes more than skeletal muscle, and real metabolism is influenced by other physiological factors.",
        ],
      },
      {
        heading: "The 1991 Cunningham REE equation is not the same calculation",
        paragraphs: [
          "The 1991 equation is REE = 370 + 21.6 × FFM, where FFM is fat-free mass in kilograms. At 62 kg FFM, the estimate is 370 + (21.6 × 62) = 1,709.2 kcal/day. This is not the same as the 1,864 kcal/day result produced by the 1980 BMR equation for the same lean-mass input. The difference is a direct result of different constants and the intended outcome label.",
          "If Calnivo offers both equations, present them as separate options with full names and references. The result heading should say “Cunningham 1980 BMR estimate” or “Cunningham 1991 REE estimate”. Do not label both simply “Cunningham BMR”. If the calculator supports one equation only, state which one and remove copy that implies the other is available.",
          "The word “lean body mass” and “fat-free mass” are sometimes used similarly in general nutrition explanations, but technical definitions can differ by context. A transparent calculator uses the term in the cited equation and define the value it expects. Do not imply that a user can enter muscle mass alone. Fat-free mass includes water, bone, organs and other non-fat tissue, not merely skeletal muscle.",
        ],
      },
      {
        heading: "Where does the lean-mass number come from?",
        paragraphs: [
          "A user may have lean body mass from a body-composition assessment, but many people do not. If it is calculated from weight and body-fat percentage, a clear explanation shows the formula: lean mass = body weight × (1 − body-fat fraction). For a 75 kg user at an estimated 18% body fat, lean mass is 75 × 0.82 = 61.5 kg. A transparent calculator displays the source of this value and avoid silently assuming a body-fat percentage.",
          "Different body-composition methods can produce different fat-free-mass estimates. DEXA, skinfolds, bioelectrical impedance and tape-based equations have different protocols and error ranges. Hydration, meals, exercise and measurement conditions can affect some results. If a person uses a smart scale, the app’s fat-free-mass figure is itself an estimate. The BMR result should be interpreted with that uncertainty in mind.",
          "If lean mass is not known, users should not be forced to invent a precise number. The page can provide an optional route to estimate lean mass from body weight and a separately sourced body-fat estimate, or tell users to choose another BMR equation that does not require lean mass. A tool that accepts an unverified guess without explaining the consequences may produce a false impression of scientific precision.",
        ],
      },
      {
        heading: "BMR is not the same as daily calorie needs",
        paragraphs: [
          "BMR estimates energy used under basal conditions; it is not the number of calories a person should automatically eat in a day. Total daily energy expenditure includes movement, exercise, the thermic effect of food and other daily activity. Some calculators multiply a resting estimate by an activity factor to produce a TDEE estimate. If Calnivo uses that next step, show it as a separate calculation and make the multiplier visible.",
          "For example, a BMR estimate of 1,864 kcal/day multiplied by an illustrative activity factor of 1.45 produces an estimated TDEE of about 2,703 kcal/day. The activity factor is a simplifying model, not a measured constant. A person’s actual maintenance intake can be higher or lower depending on the type of work, movement, exercise, body composition and time period.",
          "Users should not use a BMR number alone to set a restrictive diet. Individual medical conditions, medications, pregnancy, age, growth and eating-disorder history can make generic calorie calculations inappropriate. A clear explanation identifies that it is for educational estimation and direct people who need clinical nutrition guidance to an appropriately qualified professional.",
        ],
      },
      {
        heading: "Choose the Cunningham equation that matches the intended measure",
        paragraphs: [
          "The Cunningham name is attached to more than one equation, so “Cunningham BMR” is not precise enough by itself. The 1980 equation is commonly written as BMR = 500 + 22 × lean body mass in kilograms. The 1991 equation is commonly presented as resting energy expenditure = 370 + 21.6 × fat-free mass in kilograms. These are related approaches but not identical equations or labels. Identify the equation year, variable name and unit whenever you compare the two versions; this is how readers can tell which estimate they are viewing.",
          "Lean body mass and fat-free mass are often used similarly in practical calculators, but definitions and measurement methods may differ in research and clinical contexts. The result should not imply that a consumer scale’s “muscle mass” reading is automatically the correct input. If the tool accepts a percentage of body fat, it can derive fat-free mass from body weight; if it accepts a measured lean-mass figure, it should explain how that figure was obtained.",
          "For a 70 kg person with 62 kg lean mass, the 1980 equation gives 500 + (22 × 62) = 1,864 kcal per day. The 1991 REE equation gives 370 + (21.6 × 62) = 1,709.2 kcal per day. The difference is not a rounding error; the equations estimate different constructs using different coefficients. Do not put both on one page as interchangeable “Cunningham result” options without naming them.",
        ],
      },
      {
        heading: "The accuracy of lean mass can dominate the output",
        paragraphs: [
          "If lean mass is estimated from body-fat percentage, error in that percentage flows directly into the Cunningham estimate. For example, a 70 kg person at an estimated 20% body fat has 56 kg fat-free mass. At an estimated 25%, the implied fat-free mass is 52.5 kg. The 3.5 kg difference changes the equation output by 77 kcal under the 22-coefficient formula. This is an important sensitivity explanation because the user may think the equation itself is responsible for all uncertainty.",
          "Consumer bioelectrical impedance scales can provide repeatable readings under similar conditions, but hydration, recent meals, exercise and device algorithms may affect them. A body-fat estimate from a tape equation has different limitations. If a user has no credible lean-mass estimate, an equation that does not require lean mass may be more practical. An expensive measurement is not automatically necessary just to produce a more precise-looking number.",
          "When comparing two dates, keep the measurement method consistent. If the person changes from a smart scale estimate to a DEXA report, the apparent change in lean mass may reflect method differences. The input label is labelled “estimated lean mass” when that is what it is, not “measured muscle” unless a measurement truly represents that variable.",
        ],
      },
      {
        heading: "BMR, resting energy expenditure and total daily needs are different",
        paragraphs: [
          "Basal metabolic rate refers to energy use under tightly controlled basal conditions. Resting energy expenditure is measured under less restrictive resting conditions and can be somewhat different. Total daily energy expenditure adds movement, planned exercise, digestion and other energy expenditure. A Cunningham BMR or REE estimate is not automatically the number of calories a person should eat each day.",
          "If Calnivo applies an activity multiplier, it should be shown as a separate modelling step: estimated resting or basal expenditure multiplied by an activity factor. The multiplier is a simplification, not a direct measurement of daily movement. Someone with a physically demanding job and structured training may not fit a generic label such as “moderately active” in the same way as a desk worker who exercises three evenings a week.",
          "A useful explanation states what the live tool returns. If it calculates only Cunningham REE, do not add a “daily calorie target” label unless the application also performs the activity adjustment. If it calculates BMR and then TDEE, show each value separately. This naming precision is more important to visitors than adding another broad paragraph on metabolism.",
        ],
      },
      {
        heading: "When another estimation equation may be more appropriate",
        paragraphs: [
          "Cunningham relies on lean or fat-free mass. If that value is unknown or uncertain, an equation based on age, height, weight and sex category may be easier to use, although it also has estimation error and population limitations. Different equations are not ranked universally from best to worst; the appropriate choice depends on the available inputs, population and purpose. A good methodology page explains why the selected equation was chosen and what data it needs.",
          "For athletes with unusually high lean mass, the Cunningham equation may provide a different estimate from an equation based primarily on total body weight. That does not prove one result is correct. Use measured energy expenditure or qualified nutritional assessment when a precise plan is required for clinical care or elite performance. A calculator is a planning estimate, not a metabolic test.",
        ],
      },
    ],
    cases: [
      {
        title: "Lean mass from a body-composition result",
        body: "A 70 kg adult with a measured or estimated 15% body fat has 59.5 kg of fat-free mass: 70 × 0.85. The 1980 equation gives 1,809 kcal/day, while the 1991 equation gives 1,655.2 kcal/day. These outputs are not contradictory calculator errors; they come from different published models and labels.",
      },
      {
        title: "Incorrect weight unit",
        body: "If a user enters 140 lb into a field expecting kilograms, the input would be misread as 140 kg and inflate the result. Convert 140 lb to approximately 63.5 kg before applying the 1980 equation. A clear input form makes the accepted unit visible and convert accurately.",
      },
      {
        title: "Lean mass changes by a small amount",
        body: "Under the 1980 equation, an increase of 1 kg in the lean-mass input changes the predicted BMR by 22 kcal/day. That is a property of the equation, not proof that gaining 1 kg of muscle raises measured basal metabolism by exactly 22 kcal/day in an individual.",
      },
      {
        title: "Unknown body-fat percentage",
        body: "A user with only a scale weight should not be asked to invent body fat to create lean mass. Offer a clearly labelled independent body-fat estimate or explain that another formula may be more appropriate when lean mass is unavailable.",
      },
    ],
    faqs: [
      {
        q: "What is the Cunningham BMR formula?",
        a: "The 1980 equation is BMR = 500 + 22 × lean body mass in kilograms. A separate 1991 Cunningham equation predicts resting energy expenditure as 370 + 21.6 × fat-free mass in kilograms.",
      },
      {
        q: "Is the 1991 Cunningham formula a BMR equation?",
        a: "The 1991 paper proposes a resting energy expenditure equation. Keep that label distinct from the 1980 BMR equation.",
      },
      {
        q: "Do I enter muscle mass or lean body mass?",
        a: "Use the variable defined by the chosen equation. Lean or fat-free mass includes more than skeletal muscle; it is not simply the amount of muscle shown by a fitness app.",
      },
      {
        q: "Can I calculate lean mass from body-fat percentage?",
        a: "Yes, as an estimate: body weight multiplied by one minus the body-fat fraction. The result inherits the uncertainty of the body-fat estimate.",
      },
      {
        q: "Does BMR equal maintenance calories?",
        a: "No. Maintenance calories are closer to total daily energy expenditure, which includes movement, exercise and other energy costs. A BMR estimate may be multiplied by an activity factor, but that adds uncertainty.",
      },
      {
        q: "Which Cunningham equation should I select?",
        a: "Choose the version that the calculator actually implements and the outcome you intend to estimate. A clear explanation identifies the year, equation, units and result label clearly.",
      },
    ],
    sources: [
      {
        title: "Cunningham JJ - A reanalysis of the factors influencing basal metabolic rate in normal adults (1980)",
        url: "https://pubmed.ncbi.nlm.nih.gov/7435418/",
      },
      {
        title: "Cunningham JJ - Body composition as a determinant of energy expenditure (1991)",
        url: "https://pubmed.ncbi.nlm.nih.gov/1957828/",
      },
    ],
  },
  percentage: {
    seoTitle: "Successive Percentage Change Calculator: Multiple Increases and Decreases",
    metaDescription: "Calculate the combined effect of percentage changes applied one after another. See each multiplier, the final value and the net percentage change.",
    answerFirstFormula: "Successive percentage change: Final value = Starting value × Π(1 + pᵢ/100), where increases use +pᵢ and decreases use −pᵢ. Combined net % change = (combined multiplier − 1) × 100%. To reverse a sequence of pure percentage changes, Original value = Final value ÷ combined multiplier. (Single-step % of Y and % change modes are also available.)",
    answerFirstExample: "A $120 price increased by 20% rises to $144.00; decreasing that new price by 20% leaves $115.20 (multiplier 1.20 × 0.80 = 0.96, a −4% net change — not 0%). Similarly, $500,000 growing +8%, +6%, and +4% reaches $595,296 (+19.06% cumulative, not +18%).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "Why successive percentage changes do not simply add up",
        paragraphs: [
          "When percentages are applied one after another, each change acts on the value produced by the previous step. This is why a 20% increase followed by a 20% decrease does not return to the starting value. The increase multiplies the original amount by 1.20; the decrease multiplies the new amount by 0.80. The combined multiplier is 1.20 × 0.80 = 0.96, so the final amount is 4% below the start.",
          "The formula for a sequence of percentage changes is final value = starting value × product of each change factor. For an increase of p%, the factor is 1 + p/100. For a decrease of p%, the factor is 1 − p/100. Multiply the factors in sequence. The total percentage change is (final value ÷ starting value − 1) × 100%. Inspect the factor for each step to see why the combined result is not the arithmetic sum of the percentages.",
          "This calculation appears in shopping discounts, salary changes, inflation, population estimates, investment growth, price adjustments and inventory shrinkage. The operation is the same, but the context is not. A sequence of price changes does not automatically represent an inflation index; a sequence of investment returns does not account for deposits, withdrawals, taxes or fees unless those are entered separately. A clear explanation explains the mathematics without turning every percentage sequence into a financial forecast.",
        ],
      },
      {
        heading: "A practical price example with two changes",
        paragraphs: [
          "Suppose a product costs $120. The price increases by 20%, moving to $144. Then a promotion reduces the new price by 20%, leaving $115.20. The final amount is $4.80 below the original $120, which is a 4% net decrease. Adding +20% and −20% to get zero would be wrong because the second 20% is applied to $144, not $120.",
          "Order can matter when the percentages are applied to different bases or when fixed amounts are mixed in. For two pure percentage multipliers on the same value, multiplication is commutative: 1.10 × 0.90 equals 0.90 × 1.10. But in a real promotion that includes a fixed-dollar coupon, a tax calculation, a minimum price, a cap or a rounding step, the sequence can change the outcome. A useful explanation distinguishes pure percentage multiplication from rules attached to the offer.",
          "The calculator can show a running total after each step. For the $120 example: start $120.00; after +20%, $144.00; after −20%, $115.20. A table with “change entered”, “multiplier” and “new value” helps a user audit the arithmetic. The summary should then show the net change as −4%, not as the sum of the inputs.",
        ],
      },
      {
        heading: "Percentage change versus percentage points",
        paragraphs: [
          "Percentage change compares a new value with an original value. Percentage points describe the arithmetic difference between two percentages. If an interest rate rises from 4% to 5%, the increase is 1 percentage point, but the relative increase is 25% because 1 is one quarter of the original 4. These expressions answer different questions. A successive percentage calculator should not use “percentage points” for every relative percentage change.",
          "When a percentage itself changes, the user must decide whether the input is a relative increase to the percentage or a direct point adjustment. Increasing a 4% rate by 25% gives 5%; increasing it by 1 percentage point also gives 5% in this example, but those operations are not equivalent in general. If the starting percentage is 8%, a 25% relative increase gives 10%, while a one-point increase gives 9%. A clear explanation includes this distinction because rate changes are a frequent source of misinterpretation.",
          "For growth rates, distinguish the rate from the underlying quantity. A company’s revenue can grow by 10% in one year and 10% the next; the revenue multiplier is 1.10² = 1.21, or 21% growth across both years. The growth rate did not become 20% simply because 10 and 10 were added. Compound growth is the same sequential multiplier principle.",
        ],
      },
      {
        heading: "Reverse the sequence when you know the final amount",
        paragraphs: [
          "Users sometimes know the final price and need to recover the original value. If the combined multiplier is m, original value = final value ÷ m. In the $120 example, the combined multiplier is 0.96. If the final amount is $115.20, dividing by 0.96 recovers $120. A transparent calculator shows the combined multiplier because it is the bridge between the starting and final values.",
          "Reversing one change requires using the inverse operation. If a price after a 20% increase is $144, divide by 1.20 to return to $120; do not subtract 20% of $144, which would produce $115.20. A percentage is always relative to the base at the point where it is applied. This “reverse percentage” example is one of the most useful additions to a basic percentage calculator.",
          "If the sequence includes fixed-dollar changes, taxes, caps or rounding, the reverse calculation may require the exact order and rule. For example, subtracting a $10 coupon before tax is not interchangeable with subtracting it after tax. A general percentage-change tool should state whether it handles only percentage multipliers or also supports fixed values and rounding rules.",
        ],
      },
      {
        heading: "How to interpret extreme or invalid changes",
        paragraphs: [
          "A decrease of 100% multiplies a value by zero. A decrease greater than 100% produces a negative multiplier, which may not make sense for a price or non-negative quantity. A transparent calculator decides whether negative values are allowed for the intended domain and explain the validation. It should not silently accept a 150% discount as though all real-world prices can become negative.",
          "An increase of 100% doubles the value. A 300% increase makes the new amount four times the original, because the original amount remains and three additional original amounts are added. The phrase “increased by 300%” is different from “increased to 300% of the original”. The interface and article should use “by” and “to” carefully, especially when users compare business growth and price changes.",
          "When the starting value is zero, percentage change is undefined because the formula divides by the original value. The final value can still be calculated by applying multipliers to zero, but there is no finite relative percentage change from zero under the ordinary formula. A transparent calculator displays “not defined” for net percentage change instead of 0% or infinity.",
        ],
      },
      {
        heading: "Use multipliers to understand a sequence of changes",
        paragraphs: [
          "Every percentage change acts on the value that exists at that stage. A 20% increase multiplies the starting value by 1.20; a 20% decrease multiplies it by 0.80. When applied sequentially, multiply the factors. For example, a 20% increase followed by a 20% decrease gives 1.20 × 0.80 = 0.96, so the final value is 4% below the start. It does not return to the original because the decrease is applied to the larger intermediate amount.",
          "This factor method works for prices, salaries, population changes, investment returns and repeated markups or markdowns. It also makes order effects clear when fixed amounts, caps or thresholds are mixed with percentage changes. Two percentage multipliers commute mathematically when applied to the same base sequence, but a fixed-dollar deduction inserted between them may not. A useful explanation identifies which operations the calculator supports and avoid implying that all commercial pricing rules are simple multipliers.",
          "A percentage decrease cannot reduce a positive amount below zero if the rate is between 0% and 100%. A “decrease” greater than 100% produces a negative result in pure arithmetic, which may be meaningless for a retail price or physical quantity. The calculator can still show the mathematical result but should label such inputs as outside common practical use rather than silently changing them.",
        ],
      },
      {
        heading: "Percentage points are not percentage change",
        paragraphs: [
          "When a rate moves from 4% to 5%, it rises by 1 percentage point. Relative to the original 4% rate, the increase is 25%. Those are both correct descriptions but answer different questions. A calculator that processes successive changes to a starting number should not accept “1 percentage point” as though it were a 1% increase. This distinction matters for interest rates, inflation rates, tax rates, school pass rates and conversion rates.",
          "For example, a store conversion rate increasing from 2.0% to 2.4% rises by 0.4 percentage points and by 20% relative to its starting rate. If a report says “conversion improved 20%,” that does not mean it rose by 20 percentage points. A useful explanation includes this contrast because it is a common source of dashboard and business-report mistakes.",
          "When a percentage itself changes, identify the original base. A price reduced by 10% is not the same calculation as a discount rate increased from 10% to 20%. The first changes the price; the second changes the size of a discount applied to a price. A well-labelled calculator uses terms such as “starting amount”, “change rate” and “new amount” rather than asking for an ambiguous “percentage”.",
        ],
      },
      {
        heading: "Reverse the calculation carefully",
        paragraphs: [
          "If a user knows the final value after a sequence of percentage changes and wants to recover the starting value, divide by the combined multiplier. If a value ends at $96 after a 20% increase and a 20% decrease, divide $96 by 0.96 to recover $100. Subtracting 4% from $96 is wrong because the 4% net change is relative to the original $100, not the final $96.",
          "Reverse calculations also require knowing the sequence and whether amounts were rounded at intermediate stages. If a retailer rounds each discount stage to cents, the reverse value may not be unique because multiple starting prices can round to the same displayed result. Check whether the calculation retains full precision or rounds each stage; a reverse result based on rounded inputs is an estimate.",
        ],
      },
      {
        heading: "A practical audit for business spreadsheets",
        paragraphs: [
          "When reviewing a spreadsheet with multiple increases and decreases, list every step in the order it was applied. Convert each percentage to a multiplier, calculate the next base and retain enough decimal precision. Compare the final figure with the business system’s output. Differences often come from a different discount base, rounding after each line, a tax calculation inserted between discounts or a percentage that is actually a margin rather than a markup.",
          "For margin and markup, use the correct denominator. A 25% markup on a $100 cost produces a $125 selling price. A 25% gross margin means cost is 75% of selling price, so the selling price is $133.33. These are not successive percentage changes, even though both use percentages. A clear explanation links to a margin or markup explanation if Calnivo offers that separate tool, instead of trying to make one calculator cover every business-pricing formula.",
        ],
      },
      {
        heading: "A chained-change worked example for salary and price comparisons",
        paragraphs: [
          "A salary moving from $52,000 to $55,120 has increased by 6%. If the next year brings a 3% reduction, calculate $55,120 × 0.97 = $53,466.40. The combined change from the original $52,000 is an increase of $1,466.40, or about 2.82%. This is not the same as adding 6% and subtracting 3% to claim a net 3% rise, because the second change applies to the higher salary.",
          "For an original price of $80, a 12.5% increase produces $90. A later 8% reduction gives $82.80. The combined factor is 1.125 × 0.92 = 1.035, so the final value is 3.5% above the start. This example makes the formula portable across salary adjustments and retail pricing without suggesting that taxes, fixed fees or contractual caps are also percentage multipliers.",
        ],
      },
    ],
    cases: [
      {
        title: "Two discounts on a $100 item",
        body: "A 15% discount changes $100 to $85. A later 10% discount changes $85 to $76.50. The total reduction is $23.50, or 23.5%, not 25%. The multipliers are 0.85 and 0.90, so the combined factor is 0.765.",
      },
      {
        title: "Annual revenue growth",
        body: "Revenue begins at $500,000 and grows 8%, 6% and 4% in successive years. The combined value is $500,000 × 1.08 × 1.06 × 1.04, $595,296. The cumulative growth is about 19.06%, not 18%.",
      },
      {
        title: "A rate rises in percentage points",
        body: "A savings rate moves from 3.5% to 4.0%. That is an increase of 0.5 percentage points, or about 14.29% relative to the starting rate. A suitable tool uses the correct expression for the user’s question.",
      },
      {
        title: "Reverse a 30% markdown",
        body: "A product is listed at $70 after a 30% discount. The original price is $70 ÷ 0.70 = $100. Adding 30% to $70 would produce $91, which does not reverse the original markdown.",
      },
    ],
    faqs: [
      {
        q: "Do a 20% increase and 20% decrease cancel out?",
        a: "No. The second change applies to the increased value. A 20% increase followed by a 20% decrease gives 1.20 × 0.80 = 0.96, leaving the result 4% below the start.",
      },
      {
        q: "How do I calculate successive percentage changes?",
        a: "Convert each increase or decrease into a multiplier, multiply the factors by the starting value and compare the final result with the original value.",
      },
      {
        q: "Does order matter?",
        a: "For pure percentage multipliers, reversing the order gives the same final product. Order can matter when fixed amounts, tax bases, caps, rounding or eligibility rules are mixed into the sequence.",
      },
      {
        q: "What is the difference between percentage change and percentage points?",
        a: "Percentage change is relative to the starting value. Percentage points are the direct arithmetic difference between two percentages.",
      },
      {
        q: "Can I reverse multiple percentage changes?",
        a: "Yes. Divide the final amount by the product of the multipliers to recover the starting value, assuming the sequence has no extra rounding, caps or fixed-value changes.",
      },
      {
        q: "What happens if the original value is zero?",
        a: "The final value can still be calculated, but the ordinary net percentage change is undefined because the formula divides by the original amount.",
      },
    ],
    sources: [
      {
        title: "Khan Academy - Key ideas: Percent increase and decrease",
        url: "https://www.khanacademy.org/math/7th-grade-math-eureka-squared-aligned/x314834f71a55c568%3Apercent-and-applications-of-percent/x314834f71a55c568%3Apercent-decrease/a/key-ideas-percent-increase-and-decrease",
      },
    ],
  },
  fraction: {
    seoTitle: "Tape Measure Fraction Calculator: Decimal Inches, Sixteenths and More",
    metaDescription: "Convert decimal inches to common tape fractions, add or subtract mixed measurements and round to a selected tape-mark resolution. See the decimal equivalent for every result.",
    answerFirstFormula: "Tape measure fraction conversion: separate whole inches from the decimal remainder, multiply the remainder by the chosen tape denominator d (e.g., 8, 16, 32, or 64), round to the nearest whole numerator, reduce by GCD, and carry into whole inches when the numerator reaches d. For feet-and-inches normalization, 12 in = 1 ft and 1 in = 25.4 mm exactly.",
    answerFirstExample: "To convert 6.6875 inches to sixteenths: 0.6875 × 16 = 11, giving 6 11/16 in. Adding 37 7/16 in + 2 13/16 in yields 39 20/16 in, which carries and simplifies to 40 1/4 in. Rounding 0.70 in to sixteenths (0.70 × 16 = 11.2) yields 11/16 in (0.6875 in, difference 0.0125 in).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "A tape fraction is a measurement representation, not a new measurement",
        paragraphs: [
          "Tape measures often show inches divided into halves, quarters, eighths, sixteenths and sometimes thirty-seconds. A digital measurement may instead be entered as a decimal such as 6.6875 inches. The tape fraction calculator converts between these representations by expressing the decimal remainder as a fraction of one inch and rounding it to the selected denominator. The output is a convenient label for a measurement; it does not improve the accuracy of the tape, ruler or marking process.",
          "The denominator represents resolution. Sixteenths divide one inch into 16 equal marks, so each increment is 1/16 inch or 0.0625 inch. Thirty-seconds create smaller increments of 0.03125 inch. Sixty-fourths are smaller again. A finer denominator gives a more detailed representation of the number entered, but a physical tape may not display that marking clearly and a cut may not hold that tolerance. A transparent calculator lets users select only the resolutions that the task and measuring tool justify.",
          "The cleanest conversion method is to separate whole inches from the decimal remainder. Multiply the remainder by the selected denominator, round to the nearest whole numerator, simplify the fraction and carry any full inch into the whole-number part. For 6.6875 inches at sixteenths, the remainder is 0.6875; multiplying by 16 gives 11, so the result is 6 11/16 inches. This provides a step-by-step route the user can check.",
        ],
      },
      {
        heading: "Add and subtract measurements without losing the whole-inch carry",
        paragraphs: [
          "When adding tape fractions, combine whole inches and fractional parts. If the fractions share a denominator, add the numerators, then simplify and carry a full inch if the numerator reaches the denominator. For example, 37 7/16 inches plus 2 13/16 inches gives 39 inches plus 20/16 inches. Since 20/16 is 1 1/4, the final result is 40 1/4 inches. This is much safer than adding decimals mentally while working on a cut list.",
          "If denominators differ, convert to a common denominator or convert both measurements to decimal inches before adding. For example, 3/8 is 6/16, so 5 3/8 inches plus 2 5/16 inches becomes 5 6/16 plus 2 5/16 = 7 11/16 inches. The simplified fractions should be reduced where possible. A display that leaves 6/16 instead of 3/8 may still be mathematically correct, but a simplified result is easier to read on a tape.",
          "Subtraction needs borrowing. To calculate 12 1/8 inches minus 4 3/4 inches, rewrite 1/8 as 2/16 and 3/4 as 12/16. Borrow one inch from 12, giving 11 inches and 18/16; subtract 12/16 to leave 6/16, or 3/8. The final result is 7 3/8 inches. A useful explanation shows a borrow example because it is a common point of error in manual fraction arithmetic.",
        ],
      },
      {
        heading: "Feet and inches need normalization",
        paragraphs: [
          "A measurement such as 5 feet 14 inches should normally be normalized to 6 feet 2 inches, because 12 inches make one foot. A tape fraction tool should keep feet and inches separate when that helps a user, while ensuring that the total value can also be represented in inches. For arithmetic across multiple lengths, convert all inputs into a consistent base unit before combining them, then convert back for display.",
          "For a long cut list, users may enter 2 feet 9 1/2 inches and 1 foot 8 3/4 inches. Convert the first to 33.5 inches and the second to 20.75 inches; the total is 54.25 inches, or 4 feet 6 1/4 inches. This example shows why a “total inches” calculation can make the math reliable, while the feet-and-inches output makes the result practical to read on a tape.",
          "Unit conversions should be explicit. One inch is 25.4 millimetres exactly by definition. A result of 3 1/2 inches equals 88.9 mm. If the tool rounds the millimetre display to a whole millimetre, keep the unrounded value internally and label the displayed precision. Users who work from metric plans should not assume that a rounded inch fraction is an exact metric specification.",
        ],
      },
      {
        heading: "Rounding to the nearest tape mark",
        paragraphs: [
          "If a decimal measurement does not land exactly on a chosen mark, the calculator rounds it to the nearest increment. For 0.70 inches at sixteenths, multiply by 16 to get 11.2, round to 11 and return 11/16 inch, or 0.6875 inch. The difference is 0.0125 inch. At eighths, the same input would round to 3/4 inch, or 0.75 inch, with a difference of 0.05 inch. The resolution selection changes the result and should be shown beside it.",
          "Rounding ties need a defined rule. If the input lies exactly halfway between two increments, the tool may round half up, half away from zero or use another standard. For positive tape measurements, half-up is often intuitive, but it should be implemented consistently. Do not let the visual label hide the rounding convention because repeated calculations can produce a different cut list if tie handling is inconsistent.",
          "When a rounded numerator equals the denominator, carry one full inch. For example, 0.999 inches rounded to sixteenths gives 16/16, which is 1 inch, not a display of 16/16. Likewise, adding fractions can create an improper fraction that should be reduced and carried. A fractional result can be simplified or carried into a mixed measurement when the numerator reaches the denominator.",
        ],
      },
      {
        heading: "Physical fit, kerf and tolerance are separate from the conversion",
        paragraphs: [
          "A saw blade removes material; that removed width is called kerf. If a board must finish at a specific length, marking the line and cutting on the wrong side can shorten the piece by the blade width. The tape fraction calculator does not account for saw kerf unless a separate input and operation are implemented. A cut-list article should explain that the measurement to mark and the finished piece length may differ depending on the cutting setup.",
          "Wood can move with humidity, temperature and grain direction. A nominal measurement may not remain identical after milling, storage or finishing. Fitting clearance may be intentional for drawers, cabinet doors, flooring or joinery. Rounding a decimal to the nearest sixteenth should not be mistaken for a professional tolerance specification. The user must still verify the project’s drawing, material, tool calibration and fit requirements.",
          "For repeated parts, make a test cut or test assembly before processing every component. If a batch of ten pieces is each 1/32 inch too long, the error is repeated ten times. The calculator can standardize arithmetic, but it cannot detect a misaligned fence, bent tape hook, uneven reference edge or a layout mark drawn from the wrong datum. A useful content page makes this boundary explicit.",
        ],
      },
      {
        heading: "Convert units before adding or subtracting",
        paragraphs: [
          "Tape measurements are often recorded as feet, inches and fractions, while calculators may store a decimal number of inches. Convert each measurement to a common unit before performing arithmetic. For example, 5 feet 7 3/8 inches equals (5 × 12) + 7.375 = 67.375 inches. If a second measurement is 2 feet 11 7/8 inches, it equals 35.875 inches. Their difference is 31.5 inches, or 2 feet 7 1/2 inches. Keeping the internal value in decimal inches avoids losing a carry between whole inches and feet.",
          "When adding fractions, use a common denominator or convert to decimal form at sufficient precision. A tape marked in sixteenths may show 3/16, while a more precise tape may show thirty-seconds. Simplify the fraction after arithmetic, but do not confuse mathematical simplification with a change in physical precision. A result of 6/16 simplifies to 3/8; it does not imply the original tape was marked in eighths.",
          "Negative differences need a clear interpretation. A result of -1 1/4 inches may mean the second measurement exceeds the first by 1 1/4 inches, not that the length itself is physically negative. Label subtraction order and display the sign prominently. If the calculator accepts feet-and-inches fields, it should preserve the user’s intended order and avoid silently swapping inputs to make the answer positive.",
        ],
      },
      {
        heading: "Choosing a denominator is choosing a rounding increment",
        paragraphs: [
          "The denominator identifies the fraction resolution: eighths represent 1/8-inch steps, sixteenths represent 1/16-inch steps, and sixty-fourths represent 1/64-inch steps. A finer denominator can express a smaller increment, but it does not make the original measurement more accurate. If a tape measure only has sixteenth-inch marks, converting an estimate into sixty-fourths creates extra digits without adding real-world information.",
          "For 0.70 inch, multiplying by 16 gives 11.2 sixteenths. Rounding to the nearest mark gives 11/16 inch, approximately 0.6875 inch. If the selected denominator is 32, 0.70 × 32 = 22.4 and rounds to 22/32, which simplifies to 11/16. The physical mark is the same even though the selected denominator differs. This is a concrete way to explain why “more digits” do not always mean more precision.",
          "Rounding rules matter near the midpoint. A transparent calculator states whether it uses half-up, half-away-from-zero, banker's rounding or another rule. Most everyday tape work uses a practical nearest-mark convention, but exact tie-handling can differ in software. A user should be able to inspect the unrounded decimal if a boundary case matters.",
        ],
      },
      {
        heading: "Shop drawings, saw kerf and fit tolerance",
        paragraphs: [
          "A calculated cut length is not always the final material length. Saw kerf is the material removed by the blade; a cut plan that ignores it can leave a series of pieces shorter than intended. Fit tolerance, expansion gaps, trim allowance and material movement are also separate project decisions. A fraction converter should not subtract kerf automatically unless the tool explicitly asks for it and clearly shows the operation.",
          "For cabinetry or trim, distinguish the nominal dimension from the measured opening and the final part size. A 31 1/2-inch opening may require a part that is slightly smaller depending on the hardware, material and installation method. The appropriate clearance is project-specific. The calculator can convert the value into a tape fraction; it cannot infer the required clearance from the number alone.",
          "When checking a cut list, keep the source dimensions and the calculated dimensions side by side. A converted fraction is easiest to verify when the decimal input remains visible. If a measurement is near a full-inch boundary, show the carry clearly; 2.999 inches rounded to sixteenths becomes 3 inches, not 2 16/16 inches.",
        ],
      },
      {
        heading: "A workshop verification routine",
        paragraphs: [
          "Before marking a final piece, re-measure the stock and confirm whether the dimension refers to inside, outside, centre-to-centre or finished edge. Check whether the measuring tool is calibrated and whether the tape hook has the correct movement. For repeated cuts, verify the first piece against the drawing before cutting the remaining stock. These habits matter more than extending the decimal precision in a web calculation.",
          "If the user is converting a measurement for a safety-critical component, structural connection or manufactured part with a specified tolerance, use the drawing and approved measurement process. A tape fraction calculator is a convenience for representation and arithmetic, not a metrology instrument or substitute for a tolerance specification.",
        ],
      },
    ],
    cases: [
      {
        title: "Decimal to 1/16 inch",
        body: "A measurement of 4.70 inches becomes 4 11/16 inches at a sixteenth resolution. The fractional conversion is 0.70 × 16 = 11.2, rounded to 11. The output is 4.6875 inches, so the rounding difference is 0.0125 inch.",
      },
      {
        title: "Add two mixed fractions",
        body: "Add 18 7/8 inches and 6 3/4 inches. Convert 3/4 to 6/8; 7/8 + 6/8 = 13/8 = 1 5/8. Add the whole inches: 18 + 6 + 1 = 25 5/8 inches.",
      },
      {
        title: "Convert a long measurement to feet and inches",
        body: "For 54.25 inches, divide by 12 to get 4 whole feet with 6.25 inches remaining. The normalized measurement is 4 feet 6 1/4 inches. Keeping total inches in the calculation avoids carrying errors.",
      },
      {
        title: "Fraction precision and actual cut",
        body: "A digital reading of 0.70 inch rounded to 1/16 inch becomes 11/16. That does not mean the physical material has been measured or cut to a tolerance of 1/16 inch. Verify the reference edge, tape condition and saw kerf separately.",
      },
    ],
    faqs: [
      {
        q: "How do I convert 0.75 inches to a fraction?",
        a: "0.75 inches is exactly 3/4 inch. At sixteenths it can be represented as 12/16, which simplifies to 3/4.",
      },
      {
        q: "What is 0.70 inches to the nearest 1/16?",
        a: "Multiply 0.70 by 16 to get 11.2, round to 11 and display 11/16 inch, which is 0.6875 inch.",
      },
      {
        q: "Why does my fraction round to a full inch?",
        a: "The rounded numerator may equal the denominator. Carry that full fraction into the whole-inch part instead of displaying 16/16 or 32/32.",
      },
      {
        q: "Is 1/32 more accurate than 1/16?",
        a: "It is a finer increment, but only useful when the measuring tool and task support that precision. A finer fraction does not eliminate measurement error.",
      },
      {
        q: "How do I add fractions with different denominators?",
        a: "Convert to a common denominator or convert both measurements to decimal inches, add them and then convert the final value to the selected tape resolution.",
      },
      {
        q: "Does this calculator include saw kerf?",
        a: "Only if a separate kerf input is implemented. Otherwise the result is a mathematical measurement conversion and does not account for material removed by a saw blade.",
      },
    ],
    sources: [
      {
        title: "NIST - The International System of Units (SI), exact inch-to-millimetre conversion context",
        url: "https://www.nist.gov/pml/owm/metric-si/si-units",
      },
    ],
  },
  "standard-deviation": {
    seoTitle: "Combined Mean and Standard Deviation Calculator for Multiple Groups",
    metaDescription: "Combine group sample sizes, means and standard deviations without raw observations. See the overall mean and spread, and distinguish combined overall SD from pooled within-group SD.",
    answerFirstFormula: "Combined mean: M = Σ(nᵢ × meanᵢ) ÷ N, where N = Σnᵢ. Combined sample variance: s² = Σ[(nᵢ − 1)sᵢ² + nᵢ(meanᵢ − M)²] ÷ (N − 1), and combined sample SD = √s². Combined population variance uses nᵢσᵢ² inside the sum and divides by N. Do not simply average group SDs or confuse combined overall SD with pooled within-group SD.",
    answerFirstExample: "Group A (n = 10, mean = 72, s = 8) and Group B (n = 15, mean = 80, s = 6): N = 25, combined mean M = (720 + 1,200) ÷ 25 = 76.8. Within-group SS = 9×64 + 14×36 = 1,080; between-group SS = 10×(72−76.8)² + 15×(80−76.8)² = 384. Sample variance = 1,464 ÷ 24 = 61, so combined sample SD = √61 ≈ 7.81 (not the average 7.0).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "Combining group averages requires group sizes",
        paragraphs: [
          "An overall mean cannot usually be found by taking the simple average of group means. The group sizes determine how much each average contributes. If one group has 10 observations with a mean of 70 and another has 90 observations with a mean of 80, the overall mean is much closer to 80 because most observations belong to the second group. The combined mean is the sum of each group size multiplied by its mean, divided by the total number of observations.",
          "For groups i = 1 to k, the combined mean is M = Σ(nᵢ × meanᵢ) ÷ N, where N = Σnᵢ. This requires each group summary to describe the same variable on a compatible scale. Combining average exam scores measured out of 100 with scores measured out of 20 is invalid unless the data are first converted to a common scale. Likewise, a mean in kilograms cannot be combined with a mean in pounds without unit conversion.",
          "Summary statistics let users combine groups without storing every raw value, but they do not contain every detail about the underlying data. The calculation assumes that each group’s sample size, mean and standard deviation were computed consistently. If some groups include missing observations or use different definitions, the combined result can be mathematically valid for the supplied numbers while still answering the wrong statistical question.",
        ],
      },
      {
        heading: "The overall standard deviation includes two sources of variation",
        paragraphs: [
          "The combined standard deviation is more complicated than averaging group standard deviations. There is variation within each group, represented by its own standard deviation, and variation between groups, represented by how far each group mean sits from the combined mean. If one group is tightly clustered around 50 and another is tightly clustered around 90, the overall data are spread out even if each group has a small internal standard deviation.",
          "For population-style summaries, combined variance can be written as Σ[nᵢ(σᵢ² + (meanᵢ − M)²)] ÷ N. The first component inside the brackets is within-group variance; the second is the squared distance from the group mean to the combined mean. Take the square root of the combined variance to obtain the overall population standard deviation. This decomposition shows why the groups’ positions matter, not only their individual spreads.",
          "For sample summaries where each group standard deviation is based on nᵢ − 1, the combined sample variance is Σ[(nᵢ − 1)sᵢ² + nᵢ(meanᵢ − M)²] ÷ (N − 1). The within-group sum of squares uses degrees of freedom nᵢ − 1; the between-group component uses each group’s displacement from the combined mean. The final denominator is N − 1 for the combined sample. A trustworthy calculation must state which convention it implements.",
        ],
      },
      {
        heading: "A worked example with unequal groups",
        paragraphs: [
          "Assume Group A has 10 observations, a mean of 72 and a sample standard deviation of 8. Group B has 15 observations, a mean of 80 and a sample standard deviation of 6. The combined sample size is 25. The combined mean is (10×72 + 15×80) ÷ 25 = 76.8. The result is not the simple mean of 72 and 80 (which would be 76), because Group B contains more observations.",
          "To combine sample variances, use the within-group sums of squares: (10 − 1)×8² = 576 and (15 − 1)×6² = 504. Then add the between-group terms: 10×(72 − 76.8)² = 230.4 and 15×(80 − 76.8)² = 153.6. The total sum of squares is 1,464. Divide by 25 − 1 = 24 to get a sample variance of 61. The combined sample standard deviation is √61, approximately 7.81.",
          "This example is valuable because it demonstrates why averaging the two standard deviations would be wrong. The arithmetic mean of 8 and 6 is 7, but the combined sample SD is about 7.81 because the group means differ. If both group means were identical, the between-group component would be zero, and the combined spread would be driven by the within-group variation.",
        ],
      },
      {
        heading: "Combined overall SD is not the same as pooled SD",
        paragraphs: [
          "Pooled standard deviation is a different statistic used in particular inferential procedures, often when an analysis assumes equal population variances. For two or more groups, a sample pooled variance combines within-group squared deviations and divides by the total within-group degrees of freedom. The standard deviation is the square root of that pooled variance. It does not include the between-group mean separation term in the same way as the overall combined SD.",
          "If the question is “what is the standard deviation of all observations combined?”, use the combined overall sample or population formula appropriate to the summaries. If the question is “what common within-group standard deviation should I use under an equal-variance model?”, pooled SD may be relevant. A calculator that offers both must present distinct names, equations and descriptions. A page that labels both outputs “combined SD” can cause a serious statistical misunderstanding.",
          "Pooled SD also does not prove that variances are equal. The equal-variance assumption comes from the study design and statistical model, not from the act of entering group summaries into a formula. For inferential analysis, the choice between pooled procedures and alternatives such as Welch’s method depends on assumptions and the research question. Summary statistics alone are not enough to recommend a statistical test.",
        ],
      },
      {
        heading: "Data quality and edge cases",
        paragraphs: [
          "Group sample sizes must be positive integers. A sample standard deviation cannot be supplied for a group with only one observation because the usual sample SD denominator is n − 1. A population standard deviation can be defined for a complete finite population, but the tool must not mix this with a sample input. If a group has zero observations, it contributes nothing and should generally be excluded or rejected rather than used as a pseudo-group.",
          "When all group means and standard deviations are entered with rounded display precision, the combined answer inherits that rounding. For example, a source table may show a group mean to one decimal place and SD to one decimal place even though the internal statistics were calculated with more precision. The calculator cannot reconstruct missing digits. A useful explanation encourages entering unrounded source values where available and identify the precision of the result.",
          "If group means are in the same units, the combined mean has those units and standard deviation has the same units. Variance has squared units. Show variance only with a clear squared unit label. A standard deviation of 7.81 points is interpretable alongside a mean of 76.8 points; a variance of 61 points squared should not be displayed as though it were another score range.",
        ],
      },
      {
        heading: "Why averaging standard deviations is mathematically wrong",
        paragraphs: [
          "Standard deviation is a measure of spread around a mean, and the combined group has a new overall mean. If group means differ, observations vary not only within each group but also because the groups sit at different centres. A simple average of the group standard deviations ignores the second source of variation. The combined variance must account for within-group sums of squares and the distance between each group mean and the combined mean.",
          "Group size changes the contribution. A group with 500 observations should generally have more influence on the combined mean than a group with 8 observations. The combined mean is therefore weighted by sample size: sum of n times group mean, divided by the total N. The same group sizes also determine how each group’s internal variance contributes. A calculator that accepts only the group means and SDs but no sample sizes cannot calculate a valid combined overall mean and standard deviation.",
          "Consider two equal-size groups with means of 50 and 70 and both standard deviations of 5. The within-group spread is modest, but the combined data are much more dispersed because the group centres are 20 units apart. This is a simple counterexample to averaging SDs: the average of 5 and 5 is still 5, while the overall combined spread must be much larger. A useful explanation explains this intuition before introducing the formula.",
        ],
      },
      {
        heading: "Sample and population definitions change the denominator",
        paragraphs: [
          "For population variance, each group contributes n times its population variance plus the group-size-weighted squared distance from the combined mean; divide the total by N. For sample variance, each group contributes (n minus 1) times its sample variance plus the between-group term; divide the combined sum of squares by N minus 1. These conventions are not interchangeable. The user should select the version matching how the data and standard deviations were calculated.",
          "If a group has only one observation, its sample standard deviation is undefined because there is no within-group degree of freedom. A population standard deviation can be zero for a one-value population, but that is a different interpretation. A blank or undefined standard deviation is not the same as zero; check that the chosen method and input data are valid.",
          "If the groups represent samples from a larger population and the purpose is an inferential comparison under equal-variance assumptions, the pooled standard deviation is a different statistic. It combines within-group variance using degrees of freedom and deliberately excludes between-group mean differences. The overall combined SD includes those differences. A statistician may need either value, but the result label must say which one was calculated.",
        ],
      },
      {
        heading: "Check that the summaries describe compatible data",
        paragraphs: [
          "All groups should measure the same variable on the same scale and in compatible units. Combining a group mean in centimetres with another in metres without conversion produces a numerical result with no interpretable meaning. The same issue arises when one group reports test scores out of 100 and another reports a percentage, or when a laboratory instrument changed calibration between groups. The formula cannot detect incompatible definitions from three summary numbers.",
          "Group summaries should also refer to non-overlapping groups unless the user has a specific statistical reason to combine them. If the same participants appear in two cohorts, adding both sets of sample sizes may double-count observations. The simple formula assumes that each observation belongs in the combined dataset as represented by the summary statistics. For paired or repeated-measures designs, a separate analysis may be required.",
          "Rounding in source reports affects the combined result. If a paper provides means to one decimal place and SDs to one decimal place, the calculated combined SD is an approximation based on rounded inputs. Do not report six decimal places as though the source had that precision. Explain that the output precision should reflect the quality of the available group summaries.",
        ],
      },
      {
        heading: "A reconciliation checklist for published research",
        paragraphs: [
          "Before combining a table of group summaries, record the group sample sizes, means, SDs, units, whether the SD is sample or population, and whether the groups are independent. Confirm that the reported SD is not a standard error. A standard error measures uncertainty in the mean and cannot be entered as if it were a standard deviation without converting it using the sample size.",
          "After calculating the combined result, compare it with a recomputation from raw observations when those are available. The summary-statistics formula should reproduce the raw-data mean and variance up to input rounding. If it does not, check whether the standard deviations use sample or population denominators, whether missing values changed group N, and whether any group was weighted or transformed.",
        ],
      },
      {
        heading: "Worked comparison: groups with very different sample sizes",
        paragraphs: [
          "Imagine Group A has 8 observations with a mean of 40 and sample SD of 4, while Group B has 120 observations with a mean of 52 and sample SD of 7. The combined mean is pulled much closer to 52 because Group B supplies most observations. An unweighted average of 40 and 52 would give 46, which incorrectly treats the tiny group as equal in size to the much larger group. This illustrates why sample size is indispensable even before the variance calculation begins.",
          "The combined standard deviation will also depend on the distance between each group mean and the combined mean. A user should not expect it to be close to either 4 or 7, and should not take the average of those two SD values. In a report, include the sample sizes with the combined result so readers can understand how strongly each group contributes. If the source groups are not independent or were sampled under different designs, stop and confirm that the simple combination model is appropriate.",
        ],
      },
    ],
    cases: [
      {
        title: "Equal group sizes",
        body: "If two groups each contain 20 observations, their combined mean is the simple average of their group means because the weights are equal. That shortcut does not mean group sizes can be ignored in the general formula; it is a special case.",
      },
      {
        title: "Same means, different spread",
        body: "If two groups share the same mean but have different standard deviations, the between-group component is zero. The combined variance still uses each group’s within-group sum of squares and correct sample or population denominators.",
      },
      {
        title: "Separated means, small within-group SD",
        body: "Two groups may each have very little internal variation but have widely separated means. The overall SD can be large because the combined data span both clusters. This is exactly the situation where averaging the group SDs would understate overall spread.",
      },
      {
        title: "A group with one sample",
        body: "A group with n=1 does not have a conventional sample standard deviation because n − 1 is zero. A transparent calculator rejects this input for a sample-SD combination or ask for the appropriate population statistic if the data represent a full population.",
      },
    ],
    faqs: [
      {
        q: "How do I combine two group means?",
        a: "Multiply each mean by its group size, add those products and divide by the total sample size. The group with more observations receives more weight.",
      },
      {
        q: "Can I average the standard deviations?",
        a: "Not to obtain the overall combined SD. The combined calculation includes within-group variation and differences between group means.",
      },
      {
        q: "What is the difference between combined SD and pooled SD?",
        a: "Combined overall SD describes the spread of all observations together. Pooled SD summarizes within-group variation for specific statistical procedures under an equal-variance assumption.",
      },
      {
        q: "Should I use sample or population standard deviation?",
        a: "Use the convention that matches the original group statistics and your data. A trustworthy calculation must identify whether group SD inputs are sample or population values.",
      },
      {
        q: "Can I combine groups measured in different units?",
        a: "No. Convert all measurements to the same scale and unit before combining means or standard deviations.",
      },
      {
        q: "Why does my result differ from the average of group SDs?",
        a: "Because the combined spread includes the separation between group means in addition to variation within each group.",
      },
    ],
    sources: [
      {
        title: "University of Queensland - Statistics lecture, pooling standard deviations (for the distinct pooled-SD concept)",
        url: "https://courses.smp.uq.edu.au/STAT1201/2010a/lectures/STAT1201-Lectures.pdf",
      },
      {
        title: "Duke University - Inference for Numerical Data (pooled SD context)",
        url: "https://www2.stat.duke.edu/courses/Spring21/sta199.003/books/randomization_statistics.pdf",
      },
    ],
  },
};
