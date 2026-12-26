import type { EditorialGuide } from "../editorial-types";

export const EDITORIAL_BATCH_2: Record<string, EditorialGuide> = {
  "sales-tax": {
    seoTitle: "Sales Tax and Discount Calculator: Final Price After Coupons",
    metaDescription: "Calculate a discounted checkout price and estimated sales tax. Compare sequential percentage discounts, fixed coupons and taxable-price assumptions without treating one state rule as universal.",
    answerFirstFormula: "Sequential discount checkout: Price after discounts = P × (1 − d₁/100) × (1 − d₂/100) − fixed coupon (floored at $0). Estimated sales tax = taxable base × (tax rate ÷ 100), and final total = discounted price + sales tax. Sequential percentages multiply rather than add; whether coupons reduce the taxable base depends on local tax rules.",
    answerFirstExample: "A $249 item with a 15% discount drops to $211.65 (−$37.35). A second 10% discount applies to $211.65, leaving $190.485 unrounded (−$21.165). Adding 8.25% sales tax on that discounted base gives approximately $206.20 when rounded at the final total (or $206.21 if the pre-tax price rounds to $190.49 first).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "A checkout total has an order of operations",
        paragraphs: [
          "A price tag does not always tell a shopper what will appear at checkout. A percentage discount changes the selling price, a coupon may reduce it by a fixed amount, and sales tax may be calculated on a taxable base determined by local law. A transparent calculator makes those steps visible rather than displaying one unexplained “final total”. The order matters because tax applied before a discount can produce a different result from tax applied after a qualifying discount.",
          "The starting point is the original item price. Apply a percentage discount to the amount specified by the promotion, then apply any second discount according to the promotion’s terms. Next, identify the taxable amount. The final tax is the taxable amount multiplied by the entered rate. This is a mathematical model; it does not decide whether a coupon, shipping charge, service fee or product category is taxable in a particular state or locality.",
          "A store coupon and a manufacturer coupon can have different sales-tax treatment. State revenue departments publish their own rules. California’s guidance, for example, distinguishes retailer discounts from manufacturer coupons and discusses how reimbursed coupons affect taxable sales. Kansas guidance has also described specific coupon treatment. Those examples demonstrate why a clear explanation must not state “sales tax is always charged after every discount” or “coupons always reduce tax”. Ask the user to enter a taxable base or provide a clearly labelled simplified assumption.",
        ],
      },
      {
        heading: "Sequential percentage discounts are not additive",
        paragraphs: [
          "Suppose an item costs $249. A 15% promotion reduces the price by $37.35, leaving $211.65. A second 10% discount applies to the reduced amount, not the original $249; it removes $21.165 and leaves $190.485 before currency rounding. With an illustrative 8.25% tax applied to that final discounted amount, tax is approximately $15.72 and the checkout total rounds to $206.20. This example makes the sequence auditable: original price, first discount, second discount, taxable base, tax rate and tax amount are all shown.",
          "Two 10% discounts do not equal 20% off. Starting at $100, the first reduction leaves $90; the second 10% reduction takes off $9, leaving $81. The combined discount is $19 or 19%, not 20%. The multiplier explanation is simple: a 10% reduction keeps 90% of the current price, so two reductions multiply by 0.90 × 0.90 = 0.81. This is a useful original comparison because it answers a practical checkout question rather than merely restating a percentage formula.",
          "Fixed-dollar coupons use a different operation. A $15 coupon on a $120 item leaves $105 before tax if the coupon is valid for that item and the applicable tax rule reduces the taxable selling price by the coupon amount. A coupon larger than the eligible price should not create a negative taxable amount. A transparent calculator caps the discounted price at zero or reject the input, and clearly state how it handles an excess coupon. If the coupon is restricted to one unit or excludes sale items, the arithmetic model cannot determine eligibility.",
        ],
      },
      {
        heading: "Taxable price can differ by place, product and coupon funding",
        paragraphs: [
          "For many ordinary retailer discounts, the amount paid for the item is relevant to the taxable selling price. However, a manufacturer coupon may be treated differently when the retailer receives reimbursement from a third party. Shipping may be taxable in some jurisdictions and exempt in others; mandatory charges, services, digital goods and bundled items can also have special rules. A transparent calculator presents the rate as user-entered and the taxable base as an assumption or user-selected amount, not infer it from a ZIP code unless it uses a maintained, authoritative location-and-product tax dataset.",
          "Consider a $100 item with a $10 retailer coupon and a $10 manufacturer coupon. Whether both coupons reduce the taxable amount can depend on who funds the coupon and how the transaction is treated by the jurisdiction. A one-line calculation that subtracts $20 from the price may not match a state’s tax guidance. An educational example should show the distinction and link to an official state department of revenue page. Users should be told to consult the local tax authority or retailer tax rules where the treatment matters.",
          "A shopper may also encounter multiple tax rates on one receipt. A grocery item, prepared meal, clothing item and digital subscription may not share the same tax treatment. A single entered rate cannot model a basket that has different categories or local district rates. A complete explanation tells users to calculate separate groups or use the rate displayed by the merchant when appropriate. Avoid calling the output an official tax quote.",
        ],
      },
      {
        heading: "Build a useful result breakdown",
        paragraphs: [
          "A transparent result breakdown displays original subtotal, each discount in order, discounted subtotal, taxable base, entered tax rate, estimated sales tax and final amount. If tax is calculated on a base different from the discounted subtotal, show the reason or assumption. For a multi-item basket, identify whether the tax rate applies to all items equally. The user should be able to reproduce the final amount with the displayed line items.",
          "Use currency rounding consistently. If each item’s tax is rounded individually, the final receipt can differ by a few cents from a method that sums unrounded tax across the basket and rounds once. Calnivo should state its rounding model. It should also avoid treating a displayed “discount amount” as a saving when a promotion is conditional on buying additional items, paying with a particular card or joining a membership plan.",
          "When the tax rate is entered as 8.25%, convert it to 0.0825 for multiplication. Check that the field accepts a percent and not a decimal fraction; entering 8.25 into a decimal-rate field would produce an invalid result. A clear input form uses a percent sign, a helper example and a sensible range. If the page supports a tax-exempt item, show tax of zero for that item without implying that every product bought by the same shopper is exempt.",
        ],
      },
      {
        heading: "A better shopper decision than “what is the total?”",
        paragraphs: [
          "The total tells a shopper what the model predicts; a scenario comparison helps explain the offer. A user may compare a single 20% promotion with two sequential discounts, a fixed coupon or a coupon that applies only to one item. Show the dollar difference between the options, but do not declare the promotion best unless the same basket, shipping, fees, qualification conditions and tax treatment are being compared.",
          "For retailers, the same arithmetic can help check a till or estimate the customer-facing price. It does not replace point-of-sale tax software or sales-tax compliance. A seller must use the correct sourcing rules, product taxability, coupon classification, exemptions, filing obligations and current local rates. A general-purpose calculator can help explain a receipt, but it must not be positioned as an automated sales-tax compliance system.",
          "A clear explanation is useful to a shopper who arrives with a receipt and asks why the checkout amount is not simply the shelf price less a coupon. It should explain which part is math and which part depends on the law or promotion. That distinction is a genuine content gap over a basic “price × tax rate” page and helps prevent false certainty.",
        ],
      },
      {
        heading: "Model the checkout sequence that the seller actually uses",
        paragraphs: [
          "A common shopper mistake is to add a 15% discount and a 10% coupon and call the total discount 25%. Sequential percentage reductions apply to a changing base. On a $100 item, 15% off gives $85; 10% off that reduced price gives $76.50. The combined reduction is $23.50, or 23.5%, not 25%. If the second offer is a fixed $10 coupon rather than a percentage, the arithmetic changes again. State the order in which discounts are applied because the word “discount” alone does not describe the sequence.",
          "An order-level coupon may be distributed across several items, may exclude some categories or may be limited to a minimum purchase. A store credit or gift card may reduce the amount the customer pays without reducing the taxable selling price. Manufacturer coupons and retailer-funded coupons can receive different sales-tax treatment in some jurisdictions. These distinctions explain why a checkout estimate based only on a single percentage may differ from the register total.",
          "For a sales tax estimate, first identify the taxable base under the relevant jurisdiction and transaction. Apply the price reductions that legally reduce that base, then multiply the resulting taxable amount by the entered tax rate. If an item is exempt, shipping is taxable, a coupon is third-party funded or local rates are layered, the calculator needs inputs for those conditions. Otherwise it should say that it assumes the entire discounted item price is taxable and that shipping and fees are excluded.",
        ],
      },
      {
        heading: "Compare the displayed price with the actual economic saving",
        paragraphs: [
          "A “you saved” figure can be misleading when the reference price is not the price the customer would otherwise have paid. A sale price may be compared with a suggested retail price, an earlier list price or an advertised crossed-out price. The mathematical discount percentage is only as meaningful as that reference amount. Show the original price and the base used for the percentage, then avoid presenting the reduction as a guarantee of market value.",
          "When comparing two retailers, compare the same item, quantity, delivery location and checkout conditions. One store may advertise a lower pre-tax price but charge shipping; another may offer a coupon that does not apply to the chosen variant. A calculator can standardise the arithmetic once the inputs are known, but it cannot verify stock, coupon eligibility or whether a seller’s reference price is genuine. This is a valuable limitation because users often treat the lowest headline number as the cheapest checkout.",
          "Rounding can create small differences. Tax may be calculated per line item or on a subtotal depending on local rules and platform implementation. A multi-item cart can therefore differ by a few cents from a calculator that applies one rate to a single total. For a one-item estimate, round the final currency amount to the smallest normal unit, and label any tax-base simplification. For an actual purchase, the seller’s checkout total and local tax rules control.",
        ],
      },
      {
        heading: "A compact method for checking a coupon before checkout",
        paragraphs: [
          "Write down the list price, identify whether each offer is a percentage or fixed amount, determine the sequence, and check whether a minimum spend or product exclusion applies. Calculate the discounted selling price before estimating tax. Then add shipping or other taxable fees only if the seller’s jurisdiction treats them as taxable. If an offer is applied at the order level, allocate it according to the retailer’s own rule rather than spreading it evenly without evidence.",
          "For example, a $249 product reduced by 15% and then by 10% has an unrounded pre-tax value of $190.485. If the displayed pre-tax amount is rounded first to $190.49 and tax of 8.25% is then calculated from that displayed amount, tax rounds to $15.72 and the displayed total is $206.21. If the system keeps full precision through the tax calculation and rounds only the final total, the total is about $206.20. Both paths illustrate why the tool must disclose its rounding sequence. This remains a mathematical example, not a universal rule for the taxable base.",
        ],
      },
    ],
    cases: [
      {
        title: "A single percentage discount",
        body: "A $79.99 item receives a 25% store discount. The discount is $19.9975 before currency rounding, and the discounted price is $59.9925. A checkout system may display $59.99 depending on when it rounds. A clear explanation shows the unrounded calculation internally and explain the displayed cents.",
      },
      {
        title: "A fixed coupon and a sale price",
        body: "A $140 item is first reduced by 20% to $112, then a valid $15 coupon reduces the amount to $97. The coupon rules determine whether it can be combined with the sale. A transparent calculator shows the arithmetic but leaves promotional eligibility to the retailer’s terms.",
      },
      {
        title: "Taxable and non-taxable basket items",
        body: "A $60 taxable item and $40 exempt item should not automatically share one tax base. At a user-entered 8% rate, tax on the $60 item is $4.80; the exempt item contributes zero in this simplified example. The calculator needs separate category totals or a clear warning that it assumes all items share the same taxable status.",
      },
      {
        title: "A tax rate with local components",
        body: "A shopper enters a combined 8.875% rate for a location. If the merchant’s receipt shows a different combined rate due to district boundaries or sourcing rules, the calculator cannot validate which rate applies. The user must enter the authoritative rate for the transaction location.",
      },
    ],
    faqs: [
      {
        q: "Is sales tax calculated before or after a discount?",
        a: "It depends on the jurisdiction and the type of discount or coupon. Many retailer discounts reduce the taxable selling price, while reimbursed manufacturer coupons can be treated differently. Check official state guidance.",
      },
      {
        q: "Do two 10% discounts equal 20% off?",
        a: "No. Applied one after the other, $100 becomes $90 and then $81. The combined reduction is 19%, because the second discount applies to the already reduced price.",
      },
      {
        q: "Can a fixed-dollar coupon make the item price negative?",
        a: "A normal checkout cannot generally turn an item into a negative sale price. A transparent calculator caps the discounted base at zero or reject an excess coupon, while noting that retailer rules may restrict coupon use.",
      },
      {
        q: "Is shipping taxable?",
        a: "Taxability depends on the state or local jurisdiction, the type of delivery charge and the transaction. Do not assume shipping is always taxable or always exempt.",
      },
      {
        q: "Can this calculate tax for every U.S. location?",
        a: "Only if the tool has an accurate, maintained rate and product-taxability database. A user-entered-rate calculator estimates arithmetic and does not determine all jurisdictional rules.",
      },
      {
        q: "Why is my receipt a few cents different?",
        a: "The retailer may round tax per item, per tax category or at the receipt total. Discounts may also apply in a different sequence, and the taxable base can depend on coupon funding or item category.",
      },
    ],
    sources: [
      {
        title: "California Department of Tax and Fee Administration - Publication 113, Coupons, Discounts, and Rebates",
        url: "https://cdtfa.ca.gov/formspubs/pub113/",
      },
      {
        title: "Kansas Department of Revenue - Sales Tax and Compensating Use Tax Publication KS-1510",
        url: "https://www.ksrevenue.gov/pub1510.html",
      },
      {
        title: "Minnesota Department of Revenue - Coupons, Discounts, Rewards, Rebates and Other Forms of Payment",
        url: "https://www.revenue.state.mn.us/sites/default/files/2025-12/FS167.pdf",
      },
    ],
  },
  calorie: {
    seoTitle: "Lean Bulk Calorie Calculator: Maintenance, Surplus and Macros",
    metaDescription: "Estimate maintenance calories and build a cautious calorie-surplus starting point for muscle gain. Understand macro targets, weight trends and how to adjust an estimate over time.",
    answerFirstFormula: "Lean bulk target calories = estimated maintenance TDEE + chosen modest calorie surplus. TDEE = BMR × activity factor (using Mifflin-St Jeor: Men = 10×kg + 6.25×cm − 5×age + 5; Women = 10×kg + 6.25×cm − 5×age − 161). Macronutrient energy equivalence: protein = 4 kcal/g, carbohydrate = 4 kcal/g, fat = 9 kcal/g. Treat the starting estimate as a baseline to adjust from multi-week weight trends.",
    answerFirstExample: "An adult with an estimated maintenance intake of 2,450 kcal/day choosing a modest 200 kcal/day surplus starts at 2,650 kcal/day. For a 70 kg exercising adult, the ISSN protein reference range of 1.4–2.0 g/kg/day corresponds to 98–140 g of protein per day.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "A lean bulk starts with an estimate, not a magic calorie number",
        paragraphs: [
          "A calorie calculator cannot directly determine how much muscle a person will gain. It estimates energy needs from inputs such as age, body size and activity. A lean-bulk target adds a chosen surplus to estimated maintenance, but the result remains a starting hypothesis. Actual energy expenditure varies with training, daily movement, sleep, appetite, body composition and the accuracy of the activity estimate. The useful question is not “what is the perfect bulk number?” but “what starting intake can I test, monitor and adjust without making large changes from noisy daily measurements?”",
          "Maintenance calories are an estimate of the energy intake at which body weight may remain broadly stable over time. Total daily energy expenditure includes resting energy use, the thermic effect of food, structured activity and non-exercise movement. Two people of the same height and weight can have different maintenance needs because their routines and body composition differ. Read maintenance calories and the proposed surplus as separate figures. This makes it possible to see how the estimated target was built instead of relying on one unexplained calorie number.",
          "A modest surplus is often used as a practical starting strategy when the goal is gradual weight gain while supporting resistance training. The exact surplus should not be sold as a universal rule. A larger surplus can increase the rate of weight gain but may also increase fat gain; a very small surplus can be difficult to distinguish from normal fluctuation. A useful explanation describes the trade-off and encourages a cautious adjustment process rather than claiming that any one number guarantees lean mass gain.",
        ],
      },
      {
        heading: "Separate the energy estimate from the macro distribution",
        paragraphs: [
          "The calorie target answers how much energy the user plans to consume; macronutrients describe how that energy is distributed among protein, carbohydrate and fat. Protein contributes 4 kcal per gram, carbohydrate about 4 kcal per gram and fat about 9 kcal per gram in common nutrition-label calculations. A macro table should convert each gram target back into calories and check that the totals reconcile with the daily target. If the three macro calorie totals do not add up, a clear input form explains rounding or corrects the allocation.",
          "The International Society of Sports Nutrition position stand reports that a daily protein intake in the range of 1.4 to 2.0 grams per kilogram of body weight is sufficient for most exercising individuals. That is evidence-based context for healthy exercising adults, not a personalized prescription for every age, medical situation or diet. Protein needs and safe intake may differ for people with medical conditions, adolescents, pregnant people or those receiving clinical nutrition advice. A clear explanation does not present a high number as mandatory or tell users that more protein always creates more muscle.",
          "After protein is chosen, fat and carbohydrate allocations depend on preference, training demands and overall dietary quality. Carbohydrate can support higher-volume training and replenish glycogen; dietary fat is important for normal physiology and food enjoyment. A transparent calculator avoids reducing the entire diet to a macro percentage chart. A realistic eating pattern includes fibre-rich foods, fruit, vegetables, adequate fluids and sources of micronutrients. The number is only one small part of a sustainable routine.",
        ],
      },
      {
        heading: "Use body-weight trends instead of chasing a daily scale reading",
        paragraphs: [
          "Body weight can move from water, sodium, glycogen, bowel contents and the timing of meals. A single weigh-in cannot reliably show whether the calorie surplus is too large or too small. Compare measurements collected under similar conditions, such as morning weigh-ins after using the bathroom, and look at a multi-day or weekly average. If tracking becomes stressful or obsessive, the person should step back and seek appropriate support rather than increasing the frequency of weighing.",
          "A practical feedback loop is to start near the estimated target, keep training and food intake reasonably consistent, then evaluate several weeks of trend data. If average weight does not change and the goal is still appropriate, a small calorie adjustment may be considered. If weight rises faster than intended or waist measurements change quickly, review the surplus, food tracking and activity estimate. This is a general self-monitoring approach, not a guarantee of a particular muscle-to-fat ratio.",
          "Training quality matters. Progressive resistance training, adequate recovery and consistent technique help provide the stimulus for muscle development. A calorie surplus without a suitable training stimulus does not magically become muscle. Conversely, training volume that rises sharply can increase energy expenditure and hunger, making the original maintenance estimate less accurate. Interpret nutrition estimates alongside the person’s training context; a calorie calculator does not evaluate the quality of a workout plan.",
        ],
      },
      {
        heading: "Why the activity level selection can change the answer substantially",
        paragraphs: [
          "Activity multipliers compress a complicated week into a short label. “Lightly active” might describe someone who walks regularly but trains once or twice; “very active” might describe a person with a physical job and frequent training. Two users may select the same label while having very different daily energy expenditure. A transparent calculator provides examples of typical routines and explain that the multiplier is an approximation, not a measured metabolic rate.",
          "Non-exercise activity can be a major source of difference. Walking to work, standing for a shift, carrying equipment, climbing stairs and household chores all contribute to energy use. Someone who performs a 45-minute workout but sits for the remainder of the day may have a different overall expenditure from someone whose job involves constant movement. A simple activity dropdown cannot capture every detail. A complete explanation suggests using observed weight and intake trends to personalize the estimate over time.",
          "Changes in body weight also change energy needs. A target calculated at 65 kg may not remain appropriate after several months of gaining weight or changing training volume. Recalculate when inputs change meaningfully, but do not recalculate every day because the scale moved. Stable routines produce more interpretable data than frequent large changes to calorie targets.",
        ],
      },
      {
        heading: "Health context and boundaries",
        paragraphs: [
          "Calorie targets are not appropriate for every person or every goal. Users under 18 are still growing and should not use an adult lean-bulk calculator as a substitute for individualized guidance from a qualified healthcare professional. People with eating-disorder history, unexplained weight change, pregnancy, chronic conditions or medications that affect appetite or metabolism should not rely on a generic equation for a dietary decision. A clear explanation must keep this warning visible near the result, not hide it under a distant disclaimer.",
          "The calorie estimate should not be marketed as clinically accurate. Predictive equations are population estimates and can differ from measured resting energy expenditure. Activity multipliers introduce additional uncertainty. If the tool uses Mifflin-St Jeor for BMR or another named equation, cite that method and state the population and assumptions that underpin it. Do not mix one equation’s result with another equation’s labels without explaining the change.",
          "Food logging itself has error. Serving sizes, cooking oils, sauces, drinks, restaurant portions and nutrition-label rounding can all affect the true intake. A person may believe they are eating a 250-kcal surplus while measurement uncertainty is of similar size. The calculator can help structure a plan, but it cannot remove that uncertainty. Explain the difference between estimated target, recorded intake and actual energy balance.",
        ],
      },
      {
        heading: "The scale trend is more informative than one weigh-in",
        paragraphs: [
          "Body weight naturally moves from day to day because of fluid, sodium, carbohydrate storage, bowel contents, training inflammation and time of measurement. A single morning increase after a high-carbohydrate meal is not proof that the calorie surplus is too large. A single low reading after a long run is not proof that the person needs a larger surplus. Use repeated measurements under similar conditions and compare rolling averages over several weeks. A clear explanation teaches this interpretation rather than imply the calculator can predict a precise rate of lean tissue gain.",
          "If the user tracks weight daily, compare seven-day averages rather than reacting to each point. If daily weighing is not appropriate or causes distress, use a less frequent schedule and discuss progress with a qualified professional. Daily weighing is not essential for everyone; choose a tracking schedule that is sustainable and appropriate. Include a clear boundary for minors, pregnancy, eating-disorder history, medical conditions, medication effects and other situations where a generic calorie target is not a suitable self-management tool.",
          "When a trend is flat for several weeks despite consistent intake and activity, a small adjustment may be more interpretable than a large jump. Change one variable at a time and observe the next trend window. If weight rises faster than intended, reduce the estimated surplus modestly rather than cutting intake sharply. The right pace depends on training history, body composition, appetite, recovery and health context; avoid claiming that one fixed weekly percentage is optimal for every user.",
        ],
      },
      {
        heading: "Maintenance is an estimate that needs calibration",
        paragraphs: [
          "Total daily energy expenditure combines resting energy expenditure, activity, the thermic effect of food and other sources of energy use. An equation estimates one component or uses body data and activity assumptions to estimate the total. The result is not a direct measurement of metabolism. Someone with a physically active job can easily choose an activity category that is too low, while a person who exercises a few times a week but sits most of the day can choose a multiplier that is too high.",
          "A practical calibration method is to compare a consistent intake estimate with a multi-week weight trend. If average weight is stable, the recorded intake may be a useful working estimate of maintenance for that period. If the trend changes, check tracking consistency, serving sizes, restaurant meals, changes in training and daily movement before assuming the equation is wrong. Food logging itself has measurement error, so the comparison is approximate.",
          "Calorie labels and macro estimates also have uncertainty. A nutrition database entry may describe raw rather than cooked food, a generic recipe or a different brand. Oils, sauces and drinks can materially change a meal total. A complete explanation encourages users to use consistent data sources and measure portions sensibly without turning the page into obsessive tracking instructions. A transparent calculator does not present a three-digit calorie result as if it were laboratory precision.",
        ],
      },
      {
        heading: "Protein, carbohydrate and fat are separate planning choices",
        paragraphs: [
          "Protein supports tissue repair and adaptation, but it does not determine whether a calorie surplus is appropriate by itself. Sports nutrition guidance commonly places many exercising adults around 1.4 to 2.0 grams of protein per kilogram per day, while individual needs can differ with training, diet, health and total energy intake. Present such a range as context from a named source, not as a prescription for every visitor. A person with kidney disease or another relevant condition should obtain individualized medical guidance.",
          "Carbohydrate can support training volume and replenish glycogen; dietary fat contributes essential fatty acids and helps absorb fat-soluble vitamins. A macro split should fit total calories, food preferences, cultural eating patterns and performance needs. Do not make the result panel imply that a single ratio is the only correct distribution. If the calculator supports manual macro percentages, show that the percentages must total 100% and explain what happens when they do not.",
          "A “lean bulk” is not a promise that all gained weight will be muscle. Resistance training, adequate recovery, progressive overload, genetics, training age and the size of the surplus all matter. The calculator estimates intake; it does not monitor training quality or measure changes in muscle and fat. This distinction is the page’s key trust statement.",
        ],
      },
      {
        heading: "A useful adjustment example",
        paragraphs: [
          "Imagine an adult who estimates maintenance at 2,400 kcal and chooses a modest 150 kcal surplus, producing a starting target of 2,550 kcal. After three weeks, the seven-day average body weight is essentially unchanged. Before adding 300 kcal, the person reviews whether weekend meals, cooking oil, drinks and portion estimates were recorded consistently. If intake was genuinely close to the target and the trend remains flat, a small increase may be tested for another few weeks.",
          "Now imagine the average weight rises much faster than intended for several weeks and the person reports poor digestion or reduced training comfort. The response is not to assume the calculator is defective or to chase a lower body-fat number. Review the surplus, meal timing, food volume, training recovery and health context. If fatigue, rapid unexplained changes or concerning symptoms occur, stop self-adjusting from a calculator and seek appropriate clinical advice.",
        ],
      },
    ],
    cases: [
      {
        title: "Maintenance estimate with a small surplus",
        body: "A hypothetical adult estimates maintenance at 2,450 kcal per day and chooses a 200-kcal starting surplus. The starting target is 2,650 kcal. This is a planning number, not a physiological boundary; daily intake will vary and actual maintenance may be different. Monitor the longer-term trend before adjusting.",
      },
      {
        title: "Training load changes",
        body: "A user begins a physically demanding job and adds three weekly lifting sessions. The earlier maintenance estimate may no longer describe the new routine. Rather than assuming the activity dropdown is exact, the user should evaluate intake, weight trend, recovery and training performance together before changing the target.",
      },
      {
        title: "Protein target from body mass",
        body: "At 70 kg, a 1.4 to 2.0 g/kg context range corresponds to 98 to 140 g of protein per day. The range is not a requirement for everyone and does not prove that the upper value is superior. Food tolerance, diet pattern and professional advice should guide the choice.",
      },
      {
        title: "No weight change despite the target",
        body: "If the weekly average is stable for several weeks, the selected activity factor or intake estimate may be off. Check portions, weekends, drinks and training consistency before making an adjustment. Small, consistent changes are easier to interpret than adding several hundred calories at once.",
      },
    ],
    faqs: [
      {
        q: "How many calories should I eat to lean bulk?",
        a: "Estimate maintenance calories, then choose a cautious surplus that you can evaluate over several weeks. There is no single surplus that guarantees muscle gain with minimal fat gain for every person.",
      },
      {
        q: "Is a 500-calorie surplus necessary?",
        a: "No. Larger surpluses may increase weight gain but can also increase fat gain. The appropriate starting point depends on training, body size, experience and the person’s goals.",
      },
      {
        q: "How much protein do I need while bulking?",
        a: "The ISSN position stand describes 1.4 to 2.0 g/kg/day as sufficient for most exercising individuals. Individual needs vary, and this adult-oriented range should not be treated as a prescription for minors or people with medical conditions.",
      },
      {
        q: "Should I change calories if my weight changes in one day?",
        a: "Usually not. Daily weight fluctuates for reasons unrelated to changes in body tissue. Look at consistent multi-day or weekly trends before deciding whether to adjust.",
      },
      {
        q: "Does a lean bulk guarantee that I will gain only muscle?",
        a: "No. Body-weight gain can include muscle, fat, water and glycogen. Training stimulus, genetics, diet, sleep and time all influence the outcome.",
      },
      {
        q: "Can teenagers use this calculator?",
        a: "An adult calorie-surplus estimate is not a substitute for individualized nutrition guidance during growth. Minors should involve an appropriate healthcare professional rather than follow a generic adult bulking target.",
      },
    ],
    sources: [
      {
        title: "International Society of Sports Nutrition - Position Stand: Protein and Exercise",
        url: "https://link.springer.com/article/10.1186/S12970-017-0177-8",
      },
      {
        title: "American College of Sports Medicine - Is Healthy Weight Gain in Athletes Realistic?",
        url: "https://acsm.org/healthy-weight-gain-athletes/",
      },
      {
        title: "CDC - Tips for Maintaining Healthy Weight",
        url: "https://www.cdc.gov/healthy-weight-growth/about/tips-for-balancing-food-activity.html",
      },
    ],
  },
  "body-fat": {
    seoTitle: "Body Fat Calculator Using the U.S. Navy Circumference Method",
    metaDescription: "Estimate body fat percentage from height and tape measurements using the Navy circumference equations. Learn how to measure consistently and why this is not a clinical body-composition test.",
    answerFirstFormula: "U.S. Navy circumference method (cm): Men %BF = 495 ÷ [1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)] − 450. Women %BF = 495 ÷ [1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)] − 450. Waist is measured at the navel for men, and hip at the widest point for women. All circumference differences inside log10 must be positive.",
    answerFirstExample: "For a man measuring 84 cm waist, 38 cm neck, and 178 cm height: log10(46) = 1.6628 and log10(178) = 2.2504. %BF = 495 ÷ (1.0324 − 0.19077 × 1.6628 + 0.15456 × 2.2504) − 450 ≈ 15.65% (displayed as 15.6%–15.7% depending on rounding).",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "Why the page name must match the method actually calculated",
        paragraphs: [
          "The U.S. Navy circumference method and the Covert Bailey method use different body landmarks, different input measurements and completely different equations, so they are not interchangeable labels. This page focuses on the U.S. Navy circumference method as its default calculation because it uses the standardized sex-specific logarithmic equations based on height, neck, waist and (for women) hip measurements. An optional Covert Bailey tab is also available separately inside the calculator tool using the equations from Covert Bailey’s Smart Exercise (1994), so readers should confirm which tab is selected before comparing results.",
          "The U.S. Navy circumference equations estimate body-fat percentage from height and selected body circumferences. The commonly reproduced equations differ by sex-specific measurement sets. For the male equation, waist circumference and neck circumference are used with height; for the female equation, waist, hip and neck measurements are used with height. The calculation uses base-10 logarithms and is sensitive to unit consistency. A transparent calculator displays whether measurements are entered in inches or centimetres and convert them before applying the equation.",
          "An estimate is not a direct measurement of fat tissue. It is a prediction from body dimensions and a model. It can be useful for repeatable personal tracking when the same method and technique are used over time, but it may differ from DEXA, air-displacement plethysmography, hydrostatic weighing or a trained skinfold assessment. Do not interpret the result as an exact measurement of body fat or treat a small numerical change as definite fat loss.",
        ],
      },
      {
        heading: "Measure the same landmarks every time",
        paragraphs: [
          "Tape technique influences the result. Use a non-stretch tape and keep it level around the body. Avoid pulling so tightly that the tape compresses soft tissue; avoid leaving it loose enough to sag. Record the unit and measurement landmark used. The measurement instructions should match the specific formula variant, not borrow a general description from another body-fat method. Where the equation calls for the navel-level waist, do not tell users to measure at the narrowest waist point.",
          "For a male circumference set, the commonly used Navy method uses waist at the level of the navel and neck circumference, along with height. For the female set, waist, hip at the widest point and neck are used. Follow the measurement landmarks shown beside the inputs. The waist position differs by equation and must not be substituted with a landmark taken from another protocol. A different landmark can change the circumference values and therefore the estimate.",
          "Measure under similar conditions. Time of day, recent meals, hydration, posture and tape placement can change circumference readings. Take more than one reading if the first measurement seems inconsistent, and use a documented repeat procedure. Do not average measurements from different landmarks or switch between inches and centimetres midway through the calculation. Repeatability matters more for tracking than chasing a result to a decimal place.",
        ],
      },
      {
        heading: "Understanding what the equation does",
        paragraphs: [
          "The male Navy equation is commonly expressed as 495 divided by a denominator containing a constant, a logarithm of waist minus neck and a logarithm of height, followed by minus 450. The female equation uses a different denominator based on waist plus hip minus neck and height. The exact constants and units matter. Check which equation is selected and whether all dimensions are converted to centimetres or inches before calculation. Do not mix constants from one unit system with inputs in another.",
          "Because logarithms are involved, the difference in circumferences must be positive and valid. A male waist input that is equal to or smaller than neck measurement would make the logarithmic term invalid or physiologically implausible for this equation. A female combined waist-plus-hip-minus-neck term must also be positive. A transparent calculator rejects invalid values and explain which input relationship caused the problem. It should not display “0%” as a fallback for a mathematically invalid input.",
          "The equation maps dimensions to a percentage estimate; it does not measure muscle quality, visceral fat separately or overall metabolic health. A body-fat estimate is one data point. Waist-to-height ratio, blood pressure, blood markers, fitness, strength, symptoms and a clinician’s assessment answer different questions. Avoid making a diagnostic or risk classification from the body-fat result alone.",
          "For metric inputs, the commonly used U.S. Navy circumference equations are: men: body-fat % = 495 / [1.0324 - 0.19077 × log10(waist - neck) + 0.15456 × log10(height)] - 450; women: body-fat % = 495 / [1.29579 - 0.35004 × log10(waist + hip - neck) + 0.22100 × log10(height)] - 450. These equations use centimetres. Use waist and neck for the male equation, and waist, hip and neck for the female equation. Do not combine these constants with inch inputs unless all measurements are converted first. Keep the units consistent throughout the calculation.",
        ],
      },
      {
        heading: "How to interpret a small change over time",
        paragraphs: [
          "Suppose an estimate moves from 18.4% to 17.9%. That 0.5 percentage-point difference may be meaningful, but it may also fall within measurement and equation uncertainty. Before interpreting it as a real body-composition change, review whether body weight, waist measurement, neck measurement, posture, tape tension and measurement timing were consistent. A stable protocol helps reduce noise, but it cannot eliminate model error.",
          "For tracking, consider recording raw measurements alongside the calculated estimate. A user can then see whether a percentage shift was driven by waist, neck, hips or height entry. If body weight is also entered, the tool may estimate fat mass and fat-free mass by multiplying weight by the percentage and its complement. Those values remain derived estimates, not separate measured quantities. The display should say “estimated fat mass” and “estimated fat-free mass”.",
          "Different methods may produce different numbers on the same person because they use different physical measurements, assumptions and reference populations. Do not compare a tape-derived Navy estimate directly with a DEXA report or smart-scale estimate as though the methods must match. When comparing results, use the same method, device, measurement protocol and similar conditions.",
        ],
      },
      {
        heading: "What this method is not",
        paragraphs: [
          "The presence of “Navy” in the method name does not mean a consumer online estimate is an official U.S. military body-composition assessment. Military requirements and procedures can change, and current service guidance may include screening steps or measurement protocols that differ from the common legacy circumference equations. A consumer body-fat estimate cannot establish enlistment eligibility, military compliance or a passing score. Users who need an official assessment must follow the current instructions from the relevant service and trained personnel.",
          "The method is not Covert Bailey’s body-fat system unless the exact Covert Bailey process has been separately sourced and implemented. The Covert Bailey name refers to a different method and does not describe the Navy equations shown here. A page using the Navy formula must name that method accurately; a Covert Bailey page requires its own verified formula and inputs. This is both a content accuracy issue and a trust issue: the main target keyword must describe the actual method.",
          "The result should not be used to diagnose obesity, prescribe a diet or decide whether a person is healthy. Age, sex, ancestry, body shape, pregnancy, edema, muscularity and medical conditions can affect measurement interpretation. People with concerns about body composition or health should discuss them with an appropriately qualified clinician. Minors should not use adult body-fat categories as a self-assessment target.",
        ],
      },
      {
        heading: "The measurement protocol is part of the equation",
        paragraphs: [
          "A circumference equation depends on where and how the tape is placed. A waist or abdomen measurement taken at the narrowest point is not interchangeable with one taken at the navel or at another defined landmark. Neck circumference can also change depending on tape angle and tension. A clear explanation reproduces the exact measurement landmarks required by the selected equation and show them with clear diagrams or instructions. If the equation uses waist, neck and height, do not tell users to substitute hip or chest measurements from a different protocol.",
          "Measurements should be taken with the tape level, snug but not compressing the skin, and under a consistent breathing and posture protocol. Record units exactly as the equation expects or convert them correctly before calculation. If the person measures in centimetres and the equation expects inches, the conversion must be explicit. A wrong unit can create a large error even when the arithmetic is implemented correctly.",
          "Repeat the measurement rather than treating the first tape reading as truth. If two waist readings differ, check tape position, body posture and tension before averaging or selecting one. Rounding can change the estimate: rounding each input before calculation may produce a different result from retaining decimal values until the final display. The rounding rule used for the result must be the same rule used in the calculation.",
        ],
      },
      {
        heading: "A number from a tape equation has uncertainty",
        paragraphs: [
          "Circumference equations estimate body composition from a small set of body measurements. They do not directly measure fat tissue. Hydration, recent exercise, abdominal bloating, posture, tape technique and individual body-fat distribution can affect the inputs or how well the equation represents a particular person. The displayed percentage should therefore be treated as an estimate and interpreted as a trend only when measurements are collected consistently.",
          "Different methods can produce different estimates for the same person. Skinfold measurements depend on site selection and caliper technique; bioelectrical impedance is sensitive to hydration and device assumptions; imaging methods have their own costs and limitations. A value from one method should not be compared as if it were perfectly interchangeable with another method’s number. When tracking change, use the same method under similar conditions and focus on repeated patterns rather than a single percentage point.",
          "This distinction also matters for military standards. A personal estimate using a circumference equation is not an official readiness or eligibility assessment. Current service-specific procedures may use a different measurement sequence, tables or technology and can change over time. Do not describe a consumer estimate as a “Navy standard” or a “military test result”. State the method, equation version and date reviewed.",
        ],
      },
      {
        heading: "A responsible interpretation example",
        paragraphs: [
          "Suppose a user obtains 22.4% from one set of measurements and 21.9% two weeks later. A 0.5 percentage-point difference may be smaller than the measurement variability of the method. It is not sound to claim that the user lost exactly 0.5% body fat. The page can explain that the second reading is directionally lower, but the user should repeat the procedure and look for a consistent pattern over time.",
          "If a user’s result appears dramatically different from an expected range, first check units, height, tape placement and whether the correct equation branch was used. Do not encourage changing the measurement until a preferred percentage appears. If body composition is being used for a medical decision, athletic eligibility or a high-stakes programme, use an appropriately qualified assessor and the method required by that programme.",
        ],
      },
      {
        heading: "Naming and source transparency",
        paragraphs: [
          "A page title is a methodological claim: visitors searching for one named formula should immediately see which method runs by default and which inputs it expects. Because the calculator defaults to the U.S. Navy circumference method, this guide focuses on the Navy equations, measurement landmarks, unit conversions, rounding behavior and limitations. Whenever you switch to the optional Covert Bailey tab, use its own circumference landmarks (in inches) and interpret the two estimates separately rather than treating them as the same formula.",
          "Include the equation or a source link and name the author or organisation behind the method. If Calnivo uses a legacy formula while current service standards have changed, say so directly. This is more trustworthy than presenting an old circumference estimate as a current official military test.",
        ],
      },
    ],
    cases: [
      {
        title: "Male example: waist and neck are not interchangeable",
        body: "A male user enters a 90 cm waist, 39 cm neck and 178 cm height. The circumference difference is 51 cm. Changing the waist to 92 cm while holding all else constant changes the equation input; changing neck by 2 cm changes it in the opposite direction. This demonstrates why repeatable landmarks and tape tension are central to a meaningful estimate.",
      },
      {
        title: "Female example: hip input has a separate role",
        body: "The female circumference equation uses waist plus hip minus neck. If hip circumference is omitted, the equation is incomplete. A trustworthy calculation must not substitute waist alone or display a plausible output from the male equation. It should make the required measurement set clear before calculation.",
      },
      {
        title: "A small week-to-week shift",
        body: "A user records 20.1% on Monday and 19.7% the following Monday. Before concluding that body fat dropped, compare the raw tape readings and weight under the same conditions. A tighter tape or a different landmark can change the output. The estimate should be treated as a trend indicator, not laboratory evidence.",
      },
      {
        title: "Comparing Navy and DEXA outputs",
        body: "If a tape-based estimate differs from a DEXA result, neither number should be silently rewritten to match the other. They are different measurement approaches with different assumptions. Explain the method, date and device used for each value before interpreting the difference.",
      },
    ],
    faqs: [
      {
        q: "Is this a Covert Bailey calculator?",
        a: "The page defaults to the U.S. Navy circumference equations and this guide explains that method. A separate optional Covert Bailey tab is also included in the calculator tool, using the distinct inch-based equations from Covert Bailey’s Smart Exercise (1994). Confirm which tab is active before entering measurements.",
      },
      {
        q: "Where should I measure my waist?",
        a: "Use the specific landmark required by the chosen equation and follow Calnivo’s field instructions. Do not substitute the narrowest waist point if the method calls for the navel level.",
      },
      {
        q: "Does the Navy method give an exact body-fat percentage?",
        a: "No. It estimates body fat from circumference measurements and height. Tape placement, body shape and model limitations create uncertainty.",
      },
      {
        q: "Can I use this result for military eligibility?",
        a: "No. A consumer calculator is not an official military assessment. Current service procedures and standards may differ and must be checked with the relevant service.",
      },
      {
        q: "Why is my estimate different from a smart scale or DEXA?",
        a: "The methods use different measurements and assumptions. Compare trends within the same method rather than expecting every device or assessment to produce the same percentage.",
      },
      {
        q: "Should I try to lower the number every week?",
        a: "No. A small change may be measurement noise. Use a consistent protocol and consider health, strength, energy and professional guidance rather than treating one estimate as a weekly score.",
      },
    ],
    sources: [
      {
        title: "Human Performance Resources by CHAMP - How the Military Measures Body Composition",
        url: "https://www.hprc-online.org/physical-fitness/training-performance/how-military-measures-body-composition",
      },
      {
        title: "U.S. Navy - Guide 4 Body Composition Assessment (December 2025)",
        url: "https://www.mynavyhr.navy.mil/Portals/55/Support/Culture%20Resilience/Physical/Guide-4%20Body%20Composition%20Assessment.pdf",
      },
      {
        title: "U.S. Coast Guard - Body Composition Standards Program instruction (measurement context)",
        url: "https://media.defense.gov/2025/Feb/07/2003642977/-1/-1/0/CI_1020_8I.PDF",
      },
    ],
  },
  pace: {
    seoTitle: "Negative Split Pace Calculator for 5K, 10K, Half Marathon and Marathon",
    metaDescription: "Plan a negative-split race using a target finish time and a controlled second-half pace. Compare split times, pace per mile or kilometre and practical pacing checkpoints.",
    answerFirstFormula: "Equal-half negative split plan: First-half time + Second-half time = Target finish time, with Second-half time < First-half time. Split pace = Segment time ÷ Segment distance. Because a time difference between halves (e.g., 1:00 faster) differs from a pace-per-unit or percentage difference, keep the split definition and distance unit (km or mi) explicit.",
    answerFirstExample: "A 10K goal of 50:00 with a 1:00 time-based negative split assigns 25:30 to the first 5K (5:06/km) and 24:30 to the second 5K (4:54/km). Together the two halves sum to 50:00 exactly, with a 12-second-per-kilometre pace drop in the second half.",
    lastReviewed: "2026-12-26",
    sections: [
      {
        heading: "A negative split is a race pattern, not a guarantee of a faster finish",
        paragraphs: [
          "A negative split means the second part of a race is completed faster than the first part. For a race divided into two equal-distance halves, the second-half time is lower than the first-half time. The pattern is often used to discourage an aggressive opening pace, preserve energy and create a controlled finish. It is not a magic strategy that makes every runner faster. Weather, course elevation, crowding, fitness, fueling and race experience can all affect whether the plan is realistic.",
          "The phrase “second half faster” can be interpreted in two different ways by a calculator. One model sets a time difference between the two halves, such as a second half 30 seconds faster. Another sets a percentage difference in pace, such as the second half being 2% faster per kilometre. These are not the same operation. A clear explanation must define the input and show the resulting first-half and second-half times so that the runner can verify the intended pacing pattern.",
          "A negative split is easiest to understand when the finish target and course distance are fixed. The first task is to divide the total race distance into equal halves or selected checkpoints. Then calculate the pace that produces the planned first-half time and the pace that produces the second-half time. The sum must equal the goal finish time. If the two split calculations do not add up to the entered goal, the calculator has not solved the stated problem.",
        ],
      },
      {
        heading: "Work backwards from the finish time",
        paragraphs: [
          "Consider a 10K goal of 50:00. A simple time-based plan might allocate 25:30 to the first 5K and 24:30 to the second 5K. The first split averages 5:06 per kilometre; the second averages 4:54 per kilometre. Together they equal 50:00. The negative split is one minute by split time. The difference in pace is 12 seconds per kilometre. Both descriptions are valid, but they refer to different ways of expressing the gap.",
          "A pace-percentage model needs a separate calculation. If the second-half pace is specified as a percentage faster, convert pace into speed or solve the two half-times so that the total remains fixed. It is not always correct to multiply the first-half time by a percentage and assume the finish-time target will still be met. Before following the schedule, check how “faster” is defined and whether the calculation uses pace, speed or total half-time. The worked algebra should make that interpretation clear. This prevents users from following a plan that misses the goal by a meaningful margin.",
          "For distances that are not exactly divisible into equal segments, define the split points. A 5K, 10K, half marathon and marathon can all be split into equal halves, but a race plan may also use 1-mile, 1-kilometre or 5-kilometre checkpoints. Do not assume that each checkpoint has equal distance when the course profile or official measurement uses different intervals.",
        ],
      },
      {
        heading: "Translate average pace into a race-day plan",
        paragraphs: [
          "Average pace is a summary. A runner needs checkpoints to execute the plan. For a 10K, the plan might include 1K splits, first-half cumulative time at 5K and a final 2K effort range. For a half marathon, 5K checkpoints can provide a manageable view of pacing drift. The calculator can display cumulative targets and segment pace, but should keep the goal finish time prominent so a runner can see whether the plan remains aligned with the overall objective.",
          "Race-day pacing rarely follows a perfectly straight line. Turns, hills, water stations, crowded starts and GPS measurement error can affect split times. A runner may choose to run by effort on a hill instead of forcing a precise pace. A useful explanation explains that a planned negative split is a guide, not a command to surge regardless of conditions. The effort should remain controlled early, and the second half should be faster only if the runner still has capacity.",
          "Pace units need care. Minutes per mile and minutes per kilometre are both time per distance, but their numeric values are not directly interchangeable. A 8:00/mile pace is not equivalent to 8:00/km. A clear input form displays the selected unit in every split row. When converting units, convert the distance base accurately and retain seconds before rounding the final display.",
        ],
      },
      {
        heading: "Choose a split difference that suits the course and runner",
        paragraphs: [
          "A flatter course may make a small negative split easier to plan, while a course with a downhill first half and uphill second half may make pace-based comparisons misleading. An out-and-back race can expose the runner to wind in opposite directions. A trail race can include elevation gain, technical terrain and variable footing. The calculator does not know these conditions unless the user provides them, so a useful explanation encourages runners to use effort and course knowledge alongside pace mathematics.",
          "Experience matters. A runner who has never completed the distance may not know what effort can be sustained. A conservative opening pace can help avoid an early blow-up, but the plan should be grounded in recent training performances and realistic goal setting. A recent 5K time does not automatically translate to a marathon pace without considering endurance training and fueling. Do not create universal pace conversion promises from a single recent race result.",
          "The term “negative split” is sometimes used for any faster finish, even when the halves are unequal or the second half is faster only because of the course profile. Define the exact measurement points before comparing split times. A race can be divided at halfway by distance, halfway by time or by a course marker; those are different reference points. A transparent calculator uses distance halves unless the user explicitly selects another split scheme.",
        ],
      },
      {
        heading: "Use the plan to learn, not just to chase a number",
        paragraphs: [
          "After a race, compare planned and actual splits. Did the first half exceed the planned time? Did the second half become faster, or did fatigue slow the runner? A split table can reveal pacing drift that the final time alone does not show. If the first few kilometres were much quicker than planned, the runner can adjust training to practice restraint and even effort. If the second half was much faster and felt controlled, the next goal may involve a smaller pacing gap or a slightly faster target.",
          "Pacing strategy should be supported by training. Long runs, race-pace segments, tempo work and recovery sessions each have different purposes. A calculator cannot determine whether a runner has completed the necessary preparation or whether a target is safe. New pain, dizziness, chest symptoms or severe heat stress should not be pushed through to preserve a split target. Health and safety take precedence over an arbitrary pace plan.",
          "The page can be made distinctive by showing a “plan vs actual” table where runners compare their race splits after finishing. That is more helpful than repeating a generic list of “start slow, finish fast”. A suitable tool lets a runner copy or print the planned splits, label every checkpoint clearly and state whether the second-half difference is in total time, pace seconds or percentage pace.",
        ],
      },
      {
        heading: "Convert a target finish into a split plan you can run",
        paragraphs: [
          "A negative-split plan is easiest to check when the target finish time is converted into a table of segment times. First decide whether the race is divided into two equal-distance halves or into a different pattern such as four quarters. Then decide whether “negative split amount” means a time difference between the halves, a pace difference per mile or a percentage difference. These are not interchangeable. A transparent calculator labels the input exactly so a runner can reproduce the split schedule.",
          "For a half marathon target of 1:50:00 split evenly by distance into two halves with a 2:00 negative split, the first half is 56:00 and the second is 54:00. The average pace of the second half is faster because the same distance is completed in less time. If the user instead enters a 2-second-per-mile change, the total difference across a half marathon is much smaller. A page that leaves “split difference” undefined will generate confident-looking but misunderstood plans.",
          "Race courses are rarely perfectly uniform. Hills, turns, crowding, wind, temperature and surface can change pace even when effort is steady. A runner may intentionally slow on an early climb and gain time on a later descent without changing the overall strategy. Treat the split schedule as a mathematical plan, then adapt pace to terrain, weather and perceived effort. Do not tell a runner to force a faster second half if the conditions or physical state make it unsafe.",
        ],
      },
      {
        heading: "Use training data to choose a realistic opening pace",
        paragraphs: [
          "A target finish should be grounded in recent training or race performance, not only aspiration. Useful signals include a recent race over a comparable distance, threshold sessions, long-run completion, weekly volume and how consistently the runner has trained. A person whose recent 10K performance suggests a 2-hour half marathon should be cautious about building a schedule around 1:45 merely because the calculator can divide the numbers.",
          "For a first attempt at a negative split, a conservative opening segment can reduce the risk of starting too fast. The exact pace gap should reflect the runner’s experience and course. A small difference between halves is often easier to execute than a dramatic early slow-down followed by a large speed increase. A transparent calculator makes the target adjustable and show the pace per mile or kilometre after each split so that a runner can decide whether the plan feels achievable.",
          "Check the distance convention. A half marathon is 21.0975 kilometres, not exactly 21.0; a marathon is 42.195 kilometres. A short race course, GPS measurement variation and course certification can make the distance shown on a watch differ from the official event distance. If the calculation is intended to match an official finish time, use the event distance and state whether mile or kilometre splits are rounded.",
        ],
      },
      {
        heading: "Race-day interpretation and safety",
        paragraphs: [
          "An athlete should not treat a split table as a command to ignore effort, pain or conditions. Heat, humidity, illness, injury, dehydration and inadequate fuelling can make a target pace inappropriate on race day. The page can remind users that the calculator provides arithmetic, not a fitness assessment or a medical clearance. For new runners or people returning from illness or injury, training progression and professional advice matter more than forcing a numerical split target.",
          "After the event, compare planned and actual splits to learn where the strategy worked. Was the opening segment too fast? Did hills account for the pace change? Did the runner slow because of fuelling or pacing? A simple table can become a training review when the article explains how to interpret deviations rather than just displaying an ideal finish time.",
        ],
      },
    ],
    cases: [
      {
        title: "10K with a one-minute negative split",
        body: "A 50:00 10K can be split into 25:30 for the first 5K and 24:30 for the second 5K. The average paces are 5:06/km and 4:54/km. A table with 1K targets should interpolate the schedule while ensuring that all 10 segments sum to exactly 50 minutes.",
      },
      {
        title: "Half marathon with checkpoints",
        body: "For a 1:50:00 half marathon, the equal halves are about 10.55 km each. The page can display a first-half and second-half target plus 5K cumulative checkpoints. Because 21.0975 km is not an integer number of kilometres, use the official race distance and avoid rounding the midpoint to 10.5 km without explaining it.",
      },
      {
        title: "A hilly course",
        body: "A runner may plan a slower pace on an uphill section and a quicker pace on a downhill section while maintaining a more even perceived effort. A negative split measured only by clock time may reflect the course rather than better pacing. A useful explanation tells runners to use course elevation and effort, not treat every split as a grade-neutral test.",
      },
      {
        title: "A first-time marathon runner",
        body: "A first-time marathoner may have limited evidence for the goal pace. A strong negative split target should not be chosen simply because it looks attractive in a calculator. Use recent training, long-run experience, fueling practice and realistic effort to set the plan; be prepared to adjust for weather or course conditions.",
      },
    ],
    faqs: [
      {
        q: "What is a negative split in running?",
        a: "A negative split means the second part of a race is completed faster than the first part, commonly by comparing two equal-distance halves.",
      },
      {
        q: "Is a negative split always the fastest strategy?",
        a: "No. It is one pacing approach. Course, weather, fitness, race distance and training history affect whether it is appropriate.",
      },
      {
        q: "Should I enter a time difference or a pace difference?",
        a: "Use the input definition shown by the calculator. A 30-second difference between half-race times is not the same as a 2% faster pace. The result should show both split times and pace.",
      },
      {
        q: "Can I use the calculator for miles and kilometres?",
        a: "Yes, if the selected unit is supported and displayed clearly. Do not mix pace per mile with distance per kilometre in the same split table.",
      },
      {
        q: "How big should my negative split be?",
        a: "There is no universal amount. Choose a difference that fits the course, goal time and your training evidence. A modest controlled change is more useful than an ambitious split that is not realistic.",
      },
      {
        q: "Why did my actual pace differ from the calculator?",
        a: "GPS error, course measurement, hills, turns, wind, crowding, water stops and pacing by effort can all change actual split times. The calculator models a planned schedule, not race conditions.",
      },
    ],
    sources: [
      {
        title: "USA Track & Field - Running resources and athlete education",
        url: "https://www.usatf.org/",
      },
    ],
  },
};
