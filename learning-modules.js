/* Evaluatrix Academy — Complete Aptitude Round Curriculum (10 Beginner Topics, 50 Practice Qs) */
(function () {
  window.__EVALUATRIX_LEARN_MODULES__ = [
    // ==================== TOPIC 1: PERCENTAGES ====================
    {
      id: "percentages",
      categoryTag: "Core Quant",
      title: "Percentages & Percentage Change",
      badge: "MODULE 1 • FOUNDATION",
      subtitle: "Master percent-to-fraction conversions, successive changes, and comparison traps.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "The Pizza Slice Yardstick",
        paragraphs: [
          "Imagine slicing any whole quantity—whether it is ₹500, 400 students, or a giant pizza—into 100 equal tiny pieces. \"Per-cent\" literally means \"out of 100\".",
          "When you say 25%, you simply mean 25 slices out of those 100 equal slices (which is one-quarter of the whole). Because everything is converted onto the same 0–100 scale, percentages let us compare scores, growth, and budgets fairly even when totals differ.",
          "Percentages are the single most important building block of placement aptitude: Profit & Loss, Interest, and Data Interpretation all run on percentages."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "x%", name: "Percentage", desc: "Fraction out of 100, written as x / 100." },
          { symbol: "Base", name: "Original Value", desc: "The reference value after 'of' or 'than' in a sentence." },
          { symbol: "Δ%", name: "Net % Change", desc: "Combined result of two consecutive percentage shifts." }
        ],
        rules: [
          { label: "x% of Y", formula: "(x / 100) × Y" },
          { label: "X as a % of Y", formula: "(X / Y) × 100" },
          { label: "% Increase / Decrease", formula: "((New − Old) / Old) × 100" },
          { label: "Successive % Change", formula: "Net % = a + b + (a × b) / 100" },
          { label: "Reverse Base Rule", formula: "If A is R% more than B, B is [R / (100 + R)] × 100% less than A" }
        ],
        traps: [
          "Base Switch Trap: Increasing by 20% and decreasing by 20% does NOT return to original (100 → 120 → 96 = −4%).",
          "'More Than' vs. 'Less Than': If salary A is 25% more than B, B is NOT 25% less than A—B is 20% less because A's larger base is used.",
          "Wrong Denominator: Always divide by the OLD / 'than' / 'of' value, never the new value."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Split-and-Add Using 10% and 1%",
            detail: "To find any percentage mentally, move the decimal left by 1 digit for 10%, and by 2 digits for 1%, then combine.",
            example: "Find 18% of 350 → 20% − 2% = (70) − (7) = 63 in 3 seconds!"
          },
          {
            title: "Trick 2: Must-Know Percent-to-Fraction Ladder",
            detail: "Swap clumsy decimals for clean fractions: 50%=1/2, 33.33%=1/3, 25%=1/4, 20%=1/5, 16.67%=1/6, 12.5%=1/8, 11.11%=1/9, 10%=1/10.",
            example: "What is 12.5% of 640? Just do 640 / 8 = 80!"
          },
          {
            title: "Trick 3: A × B% = B × A% (Commutative Flip)",
            detail: "Percentages are reversible! If x% of y looks awkward, flip it to y% of x.",
            example: "Find 32% of 50 → flip to 50% of 32 = 16 instantly."
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "Evaluate: 15% of 240 + 25% of 160.",
            traditional: [
              "15% of 240 = (15 / 100) × 240 = 36.",
              "25% of 160 = (25 / 100) × 160 = 40.",
              "Add both: 36 + 40 = 76."
            ],
            shortcut: [
              "10% of 240 = 24, plus half (5%) = 12 → 36.",
              "25% is 1/4 → 160 / 4 = 40. Total = 36 + 40 = 76!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "An employee's ₹25,000 salary is raised by 20% and later cut by 20%. Find the final salary.",
            traditional: [
              "After +20% raise: 25,000 × 1.20 = ₹30,000.",
              "After −20% cut on ₹30,000: 30,000 × 0.80 = ₹24,000."
            ],
            shortcut: [
              "Same +x% and −x% change always yields −(x²/100)% = −(400/100)% = −4%.",
              "4% of 25,000 = ₹1,000 loss → ₹25,000 − ₹1,000 = ₹24,000."
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "If sugar prices rise by 25%, by what percentage must a family cut consumption so their monthly bill stays the same?",
            traditional: [
              "Let original price = ₹100/kg and usage = 1 kg (Bill = ₹100).",
              "New price = ₹125/kg. To spend only ₹100, new usage = 100 / 125 = 0.8 kg.",
              "Reduction = 1 − 0.8 = 0.2 kg ⇒ (0.2 / 1) × 100 = 20%."
            ],
            shortcut: [
              "Use Reverse Base Rule: R / (100 + R) × 100 = 25 / 125 × 100 = 1/5 = 20%.",
              "Fraction ladder shortcut: +1/4 price requires −1/5 consumption (= 20%)!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "PCT-1",
            level: "Beginner",
            prompt: "What is 30% of 450?",
            options: ["125", "135", "145", "150"],
            correct: 1,
            hint: "Find 10% of 450 first, then multiply by 3.",
            explanation: [
              "10% of 450 = 45.",
              "30% = 3 × 45 = 135."
            ]
          },
          {
            id: "PCT-2",
            level: "Beginner-Moderate",
            prompt: "If A is 25% more than B, by what percentage is B less than A?",
            options: ["15%", "20%", "25%", "33.33%"],
            correct: 1,
            hint: "Let B = 100, so A = 125. Compare the difference against A.",
            explanation: [
              "Let B = 100 ⇒ A = 125. Difference = 25.",
              "% less than A = (25 / 125) × 100 = 20%."
            ]
          },
          {
            id: "PCT-3",
            level: "Moderate",
            prompt: "A student scores 32% and fails by 16 marks, while the pass mark is 40%. Find the maximum marks.",
            options: ["180", "200", "220", "250"],
            correct: 1,
            hint: "The 16-mark gap equals the percentage gap between 40% and 32%.",
            explanation: [
              "40% − 32% = 8% of maximum marks = 16.",
              "1% = 2 marks ⇒ 100% (Maximum marks) = 200."
            ]
          },
          {
            id: "PCT-4",
            level: "Moderate-Standard",
            prompt: "A town's population of 10,000 grows by 10% in Year 1 and 20% in Year 2. Find the population after 2 years.",
            options: ["13,000", "13,200", "13,500", "12,800"],
            correct: 1,
            hint: "Apply Year 2 growth to the Year 1 population, or use successive % formula.",
            explanation: [
              "Net % = 10 + 20 + (10 × 20)/100 = +32%.",
              "10,000 + 32% of 10,000 = 13,200."
            ]
          },
          {
            id: "PCT-5",
            level: "Twisted Word Problem",
            prompt: "A student multiplied a number by 3/5 instead of 5/3. What is the percentage error in calculation?",
            options: ["36%", "48%", "64%", "54%"],
            correct: 2,
            hint: "Assume the number is 15 (LCM of 5 and 3) to avoid fractions.",
            explanation: [
              "Let number = 15. Correct result = 15 × 5/3 = 25; Wrong result = 15 × 3/5 = 9.",
              "Error = 25 − 9 = 16 on true value 25 ⇒ (16 / 25) × 100 = 64%."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 2: PROFIT, LOSS & DISCOUNT ====================
    {
      id: "profit-loss-discount",
      categoryTag: "Commercial Math",
      title: "Profit, Loss & Discount",
      badge: "MODULE 2 • COMMERCIAL MATH",
      subtitle: "Master CP, SP, Marked Price, percentage traps, and 30-second exam shortcuts.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "The Sneaker Reseller Story",
        paragraphs: [
          "Imagine buying a pair of sneakers directly from a factory for ₹1,000, sticking a ₹1,500 price tag on the box, and finally selling them to a friend after a ₹300 festival discount for ₹1,200.",
          "In every business transaction, there are three prices: what you paid to get the item (Cost Price), what you printed on the label (Marked Price), and what the buyer actually handed over (Selling Price).",
          "If the final Selling Price is higher than your Cost Price, you earned a Profit; if it is lower, you took a Loss. Understanding how these three numbers connect helps you spot real bargains and solve commercial math questions fast."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "CP", name: "Cost Price", desc: "The price at which an item is bought or manufactured (plus overheads)." },
          { symbol: "SP", name: "Selling Price", desc: "The final price the customer actually pays." },
          { symbol: "MP", name: "Marked Price", desc: "The printed/list price shown on the tag before any discount." },
          { symbol: "P / L", name: "Profit / Loss", desc: "Money gained (SP − CP) or lost (CP − SP)." },
          { symbol: "D", name: "Discount", desc: "Price reduction offered on the tag (MP − SP)." }
        ],
        rules: [
          { label: "Profit & Profit %", formula: "Profit = SP − CP   |   Profit % = (Profit / CP) × 100" },
          { label: "Loss & Loss %", formula: "Loss = CP − SP   |   Loss % = (Loss / CP) × 100" },
          { label: "Discount & Discount %", formula: "Discount = MP − SP   |   Discount % = (Discount / MP) × 100" },
          { label: "Direct SP from CP", formula: "SP = CP × (100 ± P/L%) / 100" },
          { label: "Direct SP from MP", formula: "SP = MP × (100 − Discount%) / 100" }
        ],
        traps: [
          "Base Trap #1: Profit % and Loss % are ALWAYS calculated on CP, never on SP—unless stated otherwise.",
          "Base Trap #2: Discount % is ALWAYS calculated on MP (Marked Price), never on CP.",
          "Zero-Sum Myth: Marking up by +20% and giving a 20% discount does NOT break even (100 → 120 → 96 leaves a 4% loss)."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Assume CP = 100 (When No Rupee Amount Is Given)",
            detail: "Whenever a question deals only in percentages, set CP = 100 immediately so percentages become plain numbers.",
            example: "CP = 100 → +40% markup gives MP = 140 → 25% off means −35 → SP = 105 → Instant 5% profit!"
          },
          {
            title: "Trick 2: Flip-Fraction Reverse Multiplier",
            detail: "At 25% (1/4) profit, SP = (5/4) × CP. Going backwards from SP to CP? Flip the fraction: CP = (4/5) × SP!",
            example: "Sold at ₹600 with 20% (1/5) profit: SP = 6/5 CP ⇒ CP = 5/6 × 600 = ₹500."
          },
          {
            title: "Trick 3: Successive & Same-SP Loss Shortcut",
            detail: "If two items are sold at the SAME SP—one at x% gain and one at x% loss—there is ALWAYS a net loss of (x² / 100)%.",
            example: "Successive discounts of 20% and 10%: −20 − 10 + 200/100 = −28% net discount."
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "A shopkeeper buys a wireless mouse for ₹400 and sells it for ₹480. Find his profit percentage.",
            traditional: [
              "CP = ₹400, SP = ₹480.",
              "Profit = 480 − 400 = ₹80.",
              "Profit % = (80 / 400) × 100 = 20%."
            ],
            shortcut: [
              "Fraction = 80 / 400 = 1 / 5.",
              "1/5 equals 20% in under 5 seconds!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "A jacket is marked 40% above its cost price. The store offers a 25% discount during a sale. Find the net profit or loss %.",
            traditional: [
              "Let CP = x ⇒ MP = 1.40x.",
              "SP = 1.40x × 0.75 = 1.05x.",
              "Profit = 0.05x ⇒ 5% profit."
            ],
            shortcut: [
              "Successive formula: 40 − 25 − (40 × 25)/100 = 15 − 10 = +5% profit."
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "A trader sells two laptops for ₹24,000 each—one at 20% gain, the other at 20% loss. Find overall loss % and rupee loss.",
            traditional: [
              "CP1 = 24,000 / 1.2 = ₹20,000; CP2 = 24,000 / 0.8 = ₹30,000.",
              "Total CP = ₹50,000 vs. Total SP = ₹48,000.",
              "Loss = ₹2,000; Loss % = (2,000 / 50,000) × 100 = 4%."
            ],
            shortcut: [
              "Loss % = (20² / 100)% = 4% loss.",
              "Total SP (₹48,000) = 96% of Total CP ⇒ Loss = 48,000 × 4 / 96 = ₹2,000!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "PL-1",
            level: "Beginner",
            prompt: "A book bought for ₹250 is sold for ₹300. What is the profit percentage?",
            options: ["15%", "20%", "25%", "16.67%"],
            correct: 1,
            hint: "Calculate Profit = SP − CP, then divide by CP.",
            explanation: [
              "Profit = ₹300 − ₹250 = ₹50.",
              "Profit % = (50 / 250) × 100 = 20%."
            ]
          },
          {
            id: "PL-2",
            level: "Beginner-Moderate",
            prompt: "An item is sold for ₹540 at a loss of 10%. What was its cost price?",
            options: ["₹594", "₹600", "₹486", "₹620"],
            correct: 1,
            hint: "Selling at a 10% loss means SP equals 90% of CP.",
            explanation: [
              "90% of CP = ₹540 ⇒ CP = 540 × (100 / 90) = ₹600.",
              "Adding 10% of 540 (₹594) is wrong because loss % uses CP as the base."
            ]
          },
          {
            id: "PL-3",
            level: "Moderate",
            prompt: "A shirt with a marked price of ₹1,200 is sold at two successive discounts of 20% and 10%. Find the final selling price.",
            options: ["₹840", "₹864", "₹900", "₹880"],
            correct: 1,
            hint: "Apply 10% discount on the already reduced price (not 30% total).",
            explanation: [
              "After 20% off: ₹1,200 × 0.8 = ₹960; after 10% off: ₹960 × 0.9 = ₹864.",
              "Equivalent single discount = 28% ⇒ 72% of 1,200 = ₹864."
            ]
          },
          {
            id: "PL-4",
            level: "Moderate-Standard",
            prompt: "If the cost price of 12 pens equals the selling price of 10 pens, find the profit percentage.",
            options: ["16.67%", "20%", "25%", "18%"],
            correct: 1,
            hint: "Write 12 × CP = 10 × SP and simplify SP / CP.",
            explanation: [
              "12 × CP = 10 × SP ⇒ SP / CP = 6 / 5.",
              "Profit = 1 on CP 5 ⇒ (1 / 5) × 100 = 20%."
            ]
          },
          {
            id: "PL-5",
            level: "Twisted Word Problem",
            prompt: "A merchant marks goods 50% above CP and gives a discount so he still earns 20% profit. What discount % did he offer?",
            options: ["20%", "25%", "30%", "15%"],
            correct: 0,
            hint: "Set CP = 100 to find MP and target SP, then compute discount on MP.",
            explanation: [
              "CP = 100 ⇒ MP = 150 and target SP = 120.",
              "Discount = 150 − 120 = 30 on MP 150 ⇒ (30 / 150) × 100 = 20%."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 3: RATIO, PROPORTION & PARTNERSHIP ====================
    {
      id: "ratio-proportion",
      categoryTag: "Core Quant",
      title: "Ratio, Proportion & Partnership",
      badge: "MODULE 3 • CORE QUANT",
      subtitle: "Split quantities cleanly, merge chained ratios, and solve investment-time partnerships.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "The Lemonade Recipe & Business Split",
        paragraphs: [
          "To make perfect lemonade, you mix 1 glass of lemon juice with 4 glasses of water (ratio 1 : 4). Whether you make a single cup or a huge party jug, keeping that 1 : 4 balance guarantees the exact same taste.",
          "A ratio simply compares how many shares belong to each side, while a proportion states that two ratios are equal (like 1 : 4 = 2 : 8).",
          "In business partnerships, profits are shared in proportion to both the money invested AND how long it stayed in the business (Investment × Time)."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "a : b", name: "Ratio", desc: "Comparison of two same-unit quantities (a / b)." },
          { symbol: "a:b::c:d", name: "Proportion", desc: "Product of extremes equals product of means: a × d = b × c." },
          { symbol: "I × T", name: "Partner Weight", desc: "Share of profit is proportional to Investment × Duration." }
        ],
        rules: [
          { label: "Splitting Total S in a : b", formula: "First share = S × a / (a + b)   |   Second = S × b / (a + b)" },
          { label: "Mean Proportional (a, b)", formula: "√(a × b)" },
          { label: "Third Proportional (a, b)", formula: "x = b² / a   (since a : b :: b : x)" },
          { label: "Fourth Proportional (a, b, c)", formula: "x = (b × c) / a   (since a : b :: c : x)" },
          { label: "Partnership Profit Ratio", formula: "Profit A : Profit B = (Cap A × Time A) : (Cap B × Time B)" }
        ],
        traps: [
          "Same-Unit Rule: Never form a ratio between ₹2 and 50 paise directly—convert to 200p : 50p = 4 : 1 first!",
          "Joining Mid-Year Trap: If B joins 4 months AFTER the start of a 12-month year, B's time is 8 months, NOT 4 months.",
          "Don't Add Ratios Directly: If A:B = 2:3 and B:C = 4:5, equalize B first before combining."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Z-Method to Merge Two Ratios (A:B and B:C)",
            detail: "Write A : B above B : C and multiply in a reverse N/Z pattern: (A×B₁) : (B₁×B₂) : (B₁×C).",
            example: "A:B = 2:3 and B:C = 4:5 → (2×4) : (3×4) : (3×5) = 8 : 12 : 15 in 4 seconds!"
          },
          {
            title: "Trick 2: One-Part Unit Method",
            detail: "Whenever total or difference of two ratio terms is given, find the value of 1 part immediately.",
            example: "Ratio 5 : 7 has difference 16 → 2 parts = 16 ⇒ 1 part = 8 ⇒ Numbers are 40 and 56."
          },
          {
            title: "Trick 3: Coin-Value Multiplication",
            detail: "For coin bag problems, multiply coin count ratio × coin rupee value to get the money ratio, then scale.",
            example: "₹1, 50p, 25p in 2:3:4 → Value per set = 2 + 1.5 + 1 = ₹4.50."
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "Divide ₹1,200 between Priya and Kiran in the ratio 3 : 5.",
            traditional: [
              "Total parts = 3 + 5 = 8.",
              "Priya's share = (3 / 8) × 1,200 = ₹450.",
              "Kiran's share = (5 / 8) × 1,200 = ₹750."
            ],
            shortcut: [
              "8 parts = ₹1,200 ⇒ 1 part = 1,200 / 8 = ₹150.",
              "Multiply mentally: 3 × 150 = ₹450 and 5 × 150 = ₹750."
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
            traditional: [
              "LCM of B's values (3 and 4) is 12.",
              "Multiply A:B by 4 → 8 : 12.",
              "Multiply B:C by 3 → 12 : 15 ⇒ A : B : C = 8 : 12 : 15."
            ],
            shortcut: [
              "Z-pattern multiply: (2×4) : (3×4) : (3×5) = 8 : 12 : 15!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "A invests ₹40,000 for 12 months and B invests ₹60,000 for 8 months. Out of ₹36,000 total profit, what is A's share?",
            traditional: [
              "A's capital-time product = 40,000 × 12 = 480,000.",
              "B's capital-time product = 60,000 × 8 = 480,000.",
              "Ratio = 480,000 : 480,000 = 1 : 1 ⇒ A gets 36,000 / 2 = ₹18,000."
            ],
            shortcut: [
              "Drop zeros first: (4 × 12) : (6 × 8) = 48 : 48 = 1 : 1.",
              "Equal ratio means instant 50% split = ₹18,000!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "RP-1",
            level: "Beginner",
            prompt: "If A : B = 3 : 4 and B : C = 8 : 9, find A : C.",
            options: ["1 : 2", "2 : 3", "3 : 4", "4 : 9"],
            correct: 1,
            hint: "Multiply the two fractions (A/B) × (B/C) so B cancels out.",
            explanation: [
              "A / C = (A / B) × (B / C) = (3 / 4) × (8 / 9) = 24 / 36.",
              "Simplifying 24 / 36 by 12 gives 2 : 3."
            ]
          },
          {
            id: "RP-2",
            level: "Beginner-Moderate",
            prompt: "Find the fourth proportional to 4, 9, and 12.",
            options: ["24", "27", "30", "36"],
            correct: 1,
            hint: "Use 4 / 9 = 12 / x (product of extremes = product of means).",
            explanation: [
              "4 × x = 9 × 12 = 108.",
              "x = 108 / 4 = 27."
            ]
          },
          {
            id: "RP-3",
            level: "Moderate",
            prompt: "Two numbers are in the ratio 5 : 7 and their sum is 96. Find the difference between the two numbers.",
            options: ["12", "16", "20", "24"],
            correct: 1,
            hint: "Find 1 part from the sum (12 parts = 96), then multiply by 7 − 5 = 2.",
            explanation: [
              "Total parts = 5 + 7 = 12 ⇒ 1 part = 96 / 12 = 8.",
              "Difference = (7 − 5) × 8 = 2 × 8 = 16."
            ]
          },
          {
            id: "RP-4",
            level: "Moderate-Standard",
            prompt: "A bag contains ₹1, 50p, and 25p coins in the ratio 2 : 3 : 4 totaling ₹180. How many 50p coins are there?",
            options: ["80", "100", "120", "160"],
            correct: 2,
            hint: "Find the rupee value of one set of 2 + 3 + 4 coins first.",
            explanation: [
              "1 set value = 2(₹1) + 3(₹0.50) + 4(₹0.25) = ₹4.50.",
              "Number of sets = 180 / 4.5 = 40 ⇒ 50p coins = 3 × 40 = 120."
            ]
          },
          {
            id: "RP-5",
            level: "Twisted Word Problem",
            prompt: "A starts a business with ₹30,000. After 4 months, B joins with ₹45,000. Out of ₹54,000 year-end profit, find B's share.",
            options: ["₹18,000", "₹24,000", "₹27,000", "₹30,000"],
            correct: 2,
            hint: "B stayed for 12 − 4 = 8 months, while A stayed for all 12 months.",
            explanation: [
              "Profit ratio = (30 × 12) : (45 × 8) = 360 : 360 = 1 : 1.",
              "Since their weights are equal, B receives 54,000 / 2 = ₹27,000."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 4: AVERAGES, AGES & MIXTURES ====================
    {
      id: "averages-ages-mixtures",
      categoryTag: "Applied Math",
      title: "Averages, Ages & Mixtures",
      badge: "MODULE 4 • APPLIED MATH",
      subtitle: "Balance deviations, solve age ratios, and master the Alligation cross rule.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "Leveling Sandcastles to Equal Height",
        paragraphs: [
          "Suppose 5 friends bring ₹10, ₹20, ₹30, ₹40, and ₹50 to a picnic and pool everything equally—each friend gets ₹30. An Average is that single fair-share number obtained by pooling and splitting equally.",
          "Mixture & Alligation questions simply ask for a weighted average when two groups of different strength or price are combined.",
          "Age problems follow one golden rule of nature: while the ratio of two people's ages changes every year, the DIFFERENCE between their ages stays frozen forever."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "Avg", name: "Arithmetic Mean", desc: "Sum of all observations divided by total count." },
          { symbol: "n", name: "Count", desc: "Number of items/people in the group." },
          { symbol: "Mean", name: "Mixture Price", desc: "Resulting price or % of a blend between Cheaper (C) and Dearer (D)." }
        ],
        rules: [
          { label: "Basic Average & Total", formula: "Average = Sum / n   ⇒   Sum = Average × n" },
          { label: "New Member Join Formula", formula: "Member Value = Old Avg + (New Count × Change in Avg)" },
          { label: "Consecutive AP Average", formula: "Average = (First Term + Last Term) / 2  = Middle Term" },
          { label: "Alligation Cross Rule", formula: "Qty Cheaper : Qty Dearer = (Dearer − Mean) : (Mean − Cheaper)" },
          { label: "Age Difference Invariant", formula: "(Age A − Age B) today = (Age A − Age B) after t years" }
        ],
        traps: [
          "Simple vs. Weighted Average: Averaging 40 students' score (60) and 10 students' score (80) is NOT 70—you must weight by group sizes!",
          "Joining vs. Leaving Sign: When a member leaves and the average rises, the person who left was BELOW the old average.",
          "Age Multiplier Trap: '3 times older' vs '3 times as old'—standard exams read '3 times age' as 3x."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Deviation / Give-and-Take Shortcut",
            detail: "Instead of multiplying big totals, just check how much extra or deficit a newcomer brings relative to the old average.",
            example: "20 students avg 45 kg; teacher makes avg 46 kg (+1 kg to all 21 people) → Teacher = 45 + 21 = 66 kg!"
          },
          {
            title: "Trick 2: Alligation Cross for Any Blend",
            detail: "Put Cheaper on left, Dearer on right, Mean in middle, and subtract diagonally to get the exact mixing ratio.",
            example: "Mix ₹60/kg & ₹80/kg to get ₹68/kg → (80−68) : (68−60) = 12 : 8 = 3 : 2!"
          },
          {
            title: "Trick 3: Constant Difference Scale for Ages",
            detail: "If age ratio shifts from 4:5 to 5:6 after 6 years, both numbers jumped by +1 part—so 1 part = 6 years instantly!",
            example: "A = 4 × 6 = 24 years, B = 5 × 6 = 30 years without writing any x equations."
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "The average of 5 numbers is 24. If one number 16 is excluded, find the new average of the remaining 4 numbers.",
            traditional: [
              "Sum of 5 numbers = 5 × 24 = 120.",
              "New sum = 120 − 16 = 104.",
              "New average = 104 / 4 = 26."
            ],
            shortcut: [
              "16 is 8 less than 24 (24 − 16 = 8).",
              "That surplus +8 gets split among the remaining 4 numbers → 24 + (8/4) = 26!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "The present ages of A and B are in the ratio 4 : 5. After 6 years, the ratio becomes 5 : 6. Find A's present age.",
            traditional: [
              "Let present ages be 4x and 5x.",
              "(4x + 6) / (5x + 6) = 5 / 6 ⇒ 24x + 36 = 25x + 30 ⇒ x = 6.",
              "Present age of A = 4 × 6 = 24 years."
            ],
            shortcut: [
              "Ratio shifts 4:5 → 5:6 (+1 part on both sides in 6 years).",
              "1 part = 6 ⇒ A = 4 × 6 = 24 years in 5 seconds!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "A 40-litre mixture of milk and water contains 20% water. How much pure milk must be added so water becomes 10%?",
            traditional: [
              "Water = 20% of 40 = 8 litres; Milk = 32 litres.",
              "Let x litres of milk be added: 8 / (40 + x) = 10 / 100.",
              "800 = 400 + 10x ⇒ 10x = 400 ⇒ x = 40 litres."
            ],
            shortcut: [
              "Water stays untouched at 8 litres! For 8L to be 10% of the new total, New Total = 80 litres.",
              "Milk added = 80 − 40 = 40 litres!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "AVG-1",
            level: "Beginner",
            prompt: "Find the average of the first 10 natural numbers (1 to 10).",
            options: ["5", "5.5", "6", "10.5"],
            correct: 1,
            hint: "For evenly spaced numbers, Average = (First + Last) / 2.",
            explanation: [
              "First = 1, Last = 10 (consecutive AP).",
              "Average = (1 + 10) / 2 = 5.5."
            ]
          },
          {
            id: "AVG-2",
            level: "Beginner-Moderate",
            prompt: "The average weight of 20 students is 45 kg. When the teacher joins, the average becomes 46 kg. Find the teacher's weight.",
            options: ["65 kg", "66 kg", "67 kg", "68 kg"],
            correct: 1,
            hint: "21 people now average +1 kg more than 45 kg.",
            explanation: [
              "New sum (21 people) = 21 × 46 = 966 kg; Old sum (20 students) = 20 × 45 = 900 kg.",
              "Teacher's weight = 966 − 900 = 66 kg (Shortcut: 45 + 21 × 1 = 66 kg)."
            ]
          },
          {
            id: "AVG-3",
            level: "Moderate",
            prompt: "A father is 3 times as old as his son. If the sum of their present ages is 48 years, find the father's age.",
            options: ["32", "36", "40", "42"],
            correct: 1,
            hint: "Express their ages in ratio 3 : 1, totaling 4 parts.",
            explanation: [
              "Ratio = 3 : 1 ⇒ Total parts = 4 = 48 years ⇒ 1 part = 12.",
              "Father's age = 3 × 12 = 36 years."
            ]
          },
          {
            id: "AVG-4",
            level: "Moderate-Standard",
            prompt: "In what ratio must ₹60/kg rice be mixed with ₹80/kg rice so the mixture costs ₹68/kg?",
            options: ["2 : 3", "3 : 2", "4 : 3", "3 : 4"],
            correct: 1,
            hint: "Use Alligation Cross: (Dearer − Mean) : (Mean − Cheaper).",
            explanation: [
              "Qty Cheaper : Qty Dearer = (80 − 68) : (68 − 60) = 12 : 8.",
              "Dividing by 4 gives 3 : 2."
            ]
          },
          {
            id: "AVG-5",
            level: "Twisted Word Problem",
            prompt: "The average of 7 consecutive odd numbers is 29. What is the largest of these numbers?",
            options: ["31", "33", "35", "37"],
            correct: 2,
            hint: "The average of 7 consecutive odd numbers is the exact middle (4th) number.",
            explanation: [
              "4th (middle) number = 29.",
              "Next three consecutive odd numbers are 31, 33, and 35 (largest = 35)."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 5: SIMPLE & COMPOUND INTEREST ====================
    {
      id: "simple-compound-interest",
      categoryTag: "Commercial Math",
      title: "Simple & Compound Interest",
      badge: "MODULE 5 • COMMERCIAL MATH",
      subtitle: "Compare linear SI vs. snowballing CI, master the 2-year difference trick, and solve doubling sums.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "Rent on Borrowed Money",
        paragraphs: [
          "When you rent an apartment, you pay extra money to the owner each month. Interest is simply the 'rent' paid for borrowing money (or earned for lending it to a bank).",
          "In Simple Interest (SI), that yearly rent is fixed and calculated ONLY on your original deposit (Principal) every single year.",
          "In Compound Interest (CI), last year's unpaid interest gets added to your Principal—so you earn 'interest on interest' like a rolling snowball!"
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "P", name: "Principal", desc: "The original money borrowed or deposited." },
          { symbol: "R", name: "Rate % p.a.", desc: "Annual interest percentage per 100 rupees." },
          { symbol: "T", name: "Time (Years)", desc: "Duration of loan or investment." },
          { symbol: "A", name: "Amount", desc: "Total payoff = Principal + Interest." }
        ],
        rules: [
          { label: "Simple Interest (SI)", formula: "SI = (P × R × T) / 100   |   Amount = P + SI" },
          { label: "Compound Amount (Annual)", formula: "A = P × (1 + R / 100)^T   |   CI = A − P" },
          { label: "Half-Yearly Compounding", formula: "Halve the rate (R/2) and double the time (2T)" },
          { label: "CI − SI Difference (2 Years)", formula: "CI − SI = P × (R / 100)²" },
          { label: "Year-1 Equality Rule", formula: "For 1 full year (annual compounding), CI = SI" }
        ],
        traps: [
          "Half-Yearly Trap: Students remember to double time (T → 2T) but forget to halve the annual rate (R → R/2)!",
          "Doubling Confusion: 'Money doubles at SI' means Interest earned = 100% of P (NOT 200%).",
          "2-Year Difference Base: CI exceeds SI in year 2 ONLY because of interest earned on Year 1's interest."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Effective 2-Year CI % via Successive Formula",
            detail: "For 2 years at R% p.a., total CI percentage is simply 2R + (R² / 100)%.",
            example: "At 10% for 2 years: 20 + 100/100 = 21% of P. At 5%: 10 + 25/100 = 10.25%!"
          },
          {
            title: "Trick 2: CI Doubling / Tripling Power Rule",
            detail: "At CI, money multiplies by the SAME factor in equal time blocks: if it becomes k times in t years, it becomes kⁿ times in (n × t) years.",
            example: "Triples (3¹) in 4 years → Becomes 27× (3³) in 4 × 3 = 12 years!"
          },
          {
            title: "Trick 3: Instant 2-Year CI − SI Difference",
            detail: "Difference = R% of Year-1 SI, which equals P × (R/100)² directly.",
            example: "10% on ₹5,000 → Year-1 SI = ₹500 → Difference = 10% of 500 = ₹50!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "Find the Simple Interest on ₹5,000 at 8% per annum for 3 years.",
            traditional: [
              "SI = (P × R × T) / 100 = (5,000 × 8 × 3) / 100.",
              "SI = 50 × 24 = ₹1,200."
            ],
            shortcut: [
              "Total % over 3 years = 8% × 3 = 24%.",
              "24% of 5,000 = (24 × 50) = ₹1,200!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "Find the Compound Interest on ₹10,000 at 10% p.a. for 2 years compounded annually.",
            traditional: [
              "A = 10,000 × (1 + 10/100)² = 10,000 × 1.21 = ₹12,100.",
              "CI = 12,100 − 10,000 = ₹2,100."
            ],
            shortcut: [
              "Effective 2-year CI % = 10 + 10 + (100/100) = 21%.",
              "21% of ₹10,000 = ₹2,100!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "The difference between CI and SI on a sum for 2 years at 10% p.a. is ₹65. Find the Principal.",
            traditional: [
              "CI − SI = P[(1 + R/100)² − 1] − (P×R×2)/100.",
              "65 = P(0.21 − 0.20) = 0.01P ⇒ P = ₹6,500."
            ],
            shortcut: [
              "Use Difference = P × (R/100)² ⇒ 65 = P × (10/100)² = P / 100.",
              "P = 65 × 100 = ₹6,500 in 5 seconds!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "SCI-1",
            level: "Beginner",
            prompt: "Find the Simple Interest on ₹4,000 at 5% p.a. for 4 years.",
            options: ["₹600", "₹750", "₹800", "₹1,000"],
            correct: 2,
            hint: "Total interest % = Rate × Time = 5% × 4 = 20%.",
            explanation: [
              "SI = (4,000 × 5 × 4) / 100 = ₹800.",
              "Shortcut: 20% (1/5) of ₹4,000 = ₹800."
            ]
          },
          {
            id: "SCI-2",
            level: "Beginner-Moderate",
            prompt: "At what rate % p.a. will a sum of money double itself in 8 years under Simple Interest?",
            options: ["10%", "12%", "12.5%", "15%"],
            correct: 2,
            hint: "Doubling means Simple Interest equals 100% of the Principal.",
            explanation: [
              "SI = P ⇒ 100% = R × 8 years.",
              "R = 100 / 8 = 12.5% per annum."
            ]
          },
          {
            id: "SCI-3",
            level: "Moderate",
            prompt: "Find the Compound Interest on ₹8,000 at 5% p.a. for 2 years (compounded annually).",
            options: ["₹800", "₹810", "₹820", "₹840"],
            correct: 2,
            hint: "Use 2-year effective CI % = 5 + 5 + (5×5)/100 = 10.25%.",
            explanation: [
              "Year 1 interest = 5% of 8,000 = ₹400; Year 2 = ₹400 + 5% of 400 (₹20) = ₹420.",
              "Total CI = 400 + 420 = ₹820."
            ]
          },
          {
            id: "SCI-4",
            level: "Moderate-Standard",
            prompt: "Find the difference between CI and SI on ₹5,000 at 12% p.a. for 2 years.",
            options: ["₹60", "₹72", "₹80", "₹144"],
            correct: 1,
            hint: "Use CI − SI = P × (R / 100)².",
            explanation: [
              "Difference = 5,000 × (12 / 100)² = 5,000 × (144 / 10,000).",
              "= 144 / 2 = ₹72."
            ]
          },
          {
            id: "SCI-5",
            level: "Twisted Word Problem",
            prompt: "A sum of money at Compound Interest triples itself in 4 years. In how many years will it become 27 times itself?",
            options: ["8 years", "12 years", "16 years", "36 years"],
            correct: 1,
            hint: "Write 27 as a power of 3: 27 = 3³.",
            explanation: [
              "At CI, 3¹× takes 4 years ⇒ 3² (9×) takes 8 years ⇒ 3³ (27×) takes 4 × 3 = 12 years.",
              "Power multiplies the time linearly (exponent 3 × 4 years = 12 years)."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 6: TIME & WORK (PIPES & CISTERNS) ====================
    {
      id: "time-and-work",
      categoryTag: "Applied Math",
      title: "Time & Work (Pipes & Cisterns)",
      badge: "MODULE 6 • APPLIED MATH",
      subtitle: "Eliminate fractions forever using the LCM Total-Work Unit method.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "Eating Chocolates from a Jar",
        paragraphs: [
          "Suppose a jar holds 60 chocolates. If Aarav eats 5 chocolates a day and Diya eats 4 chocolates a day, together they finish 9 chocolates per day!",
          "Almost every Time & Work question feels tricky only because textbooks use fractions like 1/12 + 1/15. Instead, just assume the total work equals a neat number (like 60 chocolates—the LCM of the days).",
          "Pipes & Cisterns use the exact same logic: inlet pipes ADD units per hour (+), while drain/leak pipes SUBTRACT units per hour (−)."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "W", name: "Total Work", desc: "Assumed total units (pick LCM of given days/hours)." },
          { symbol: "E", name: "Efficiency", desc: "Work done per day/hour = Total Work / Time." },
          { symbol: "M·D·H", name: "Chain Rule", desc: "Men × Days × Hours proportional to Work done." }
        ],
        rules: [
          { label: "Efficiency & Time", formula: "Time = Total Work / Efficiency   (Inverse relation)" },
          { label: "Two-Worker Shortcut", formula: "Combined Time = (A × B) / (A + B)" },
          { label: "Pipe Fill + Leak Empty", formula: "Net Rate = +Fill Rate − Empty Rate" },
          { label: "MDH Chain Rule", formula: "(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂" },
          { label: "Wage Split Rule", formula: "Wages are shared in ratio of WORK DONE (or Efficiency if same days)" }
        ],
        traps: [
          "Adding Days Directly: If A takes 10 days and B takes 15 days, together they do NOT take 25 days or 12.5 days—more workers means LESS time!",
          "More Men = Less Days: Doubling workers halves the days (inverse proportion), do not multiply them.",
          "Negative Rate Check: If an emptying pipe is faster than an inlet pipe, an already full tank empties rather than fills."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: LCM Chocolate-Unit Method (Zero Fractions!)",
            detail: "Pick Total Work = LCM of days. Divide by each person's days to get integer daily rates, then add rates!",
            example: "A=12d, B=15d → LCM = 60 units → A = 5/day, B = 4/day → Together = 9/day → 60/9 = 6⅔ days."
          },
          {
            title: "Trick 2: AB / (A + B) Instant Pair Formula",
            detail: "For exactly two workers taking A and B days, multiply and divide by sum.",
            example: "10 and 15 days → (10 × 15) / (10 + 15) = 150 / 25 = 6 days!"
          },
          {
            title: "Trick 3: Efficiency Ratio Flip",
            detail: "If A is twice as efficient as B (Efficiency 2 : 1), A takes HALF the time of B (Time 1 : 2).",
            example: "Efficiency 2:1 together = 3 units/day × 12 days = 36 units total → B (1/day) takes 36 days!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "A completes a task in 12 days and B in 15 days. How many days will they take working together?",
            traditional: [
              "A's 1-day work = 1/12; B's 1-day work = 1/15.",
              "Combined 1-day work = 1/12 + 1/15 = (5 + 4)/60 = 9/60 = 3/20.",
              "Total time = 20/3 = 6⅔ days."
            ],
            shortcut: [
              "LCM(12, 15) = 60 units → A = 5/day, B = 4/day → Together = 9/day.",
              "Time = 60 / 9 = 20/3 = 6⅔ days!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "Pipe A fills a tank in 10 hours while Pipe B empties the full tank in 15 hours. If both are opened together, how long to fill the tank?",
            traditional: [
              "Net 1-hour fill = 1/10 − 1/15 = (3 − 2)/30 = 1/30.",
              "Time to fill = 30 hours."
            ],
            shortcut: [
              "LCM(10, 15) = 30 litres → A fills +3 L/hr, B drains −2 L/hr.",
              "Net = +1 L/hr ⇒ 30 / 1 = 30 hours!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "A (10 days) and B (15 days) start working together, but A leaves after 3 days. How many MORE days will B take to finish?",
            traditional: [
              "Work in 3 days = 3 × (1/10 + 1/15) = 3 × (1/6) = 1/2.",
              "Remaining work = 1/2. B's time for 1/2 = (1/2) ÷ (1/15) = 7.5 days."
            ],
            shortcut: [
              "Total Work = LCM(10, 15) = 30 units → A = 3/day, B = 2/day.",
              "3 days together = 3 × 5 = 15 units done → 15 left for B (2/day) = 7.5 days!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "TW-1",
            level: "Beginner",
            prompt: "A finishes a job in 10 days and B in 15 days. Working together, how many days will they take?",
            options: ["5 days", "6 days", "7.5 days", "12.5 days"],
            correct: 1,
            hint: "Use AB / (A + B) or assume Total Work = 30 units.",
            explanation: [
              "LCM(10, 15) = 30 units → A = 3/day, B = 2/day.",
              "Combined = 5/day ⇒ 30 / 5 = 6 days."
            ]
          },
          {
            id: "TW-2",
            level: "Beginner-Moderate",
            prompt: "12 men can complete a project in 15 days. How many days will 18 men take to finish the same project?",
            options: ["8 days", "10 days", "12 days", "22.5 days"],
            correct: 1,
            hint: "Total man-days stays constant: M₁ × D₁ = M₂ × D₂.",
            explanation: [
              "12 × 15 = 18 × D₂ ⇒ 180 = 18 × D₂.",
              "D₂ = 180 / 18 = 10 days."
            ]
          },
          {
            id: "TW-3",
            level: "Moderate",
            prompt: "A is twice as fast as B. Together they finish a job in 12 days. In how many days can B finish it alone?",
            options: ["18 days", "24 days", "36 days", "48 days"],
            correct: 2,
            hint: "Set B's rate = 1 unit/day and A's rate = 2 units/day.",
            explanation: [
              "Combined efficiency = 2 + 1 = 3 units/day ⇒ Total Work = 12 × 3 = 36 units.",
              "B alone (1 unit/day) takes 36 / 1 = 36 days."
            ]
          },
          {
            id: "TW-4",
            level: "Moderate-Standard",
            prompt: "Pipes A and B fill a tank in 6 hr and 8 hr, while outlet C empties it in 12 hr. If all three open together, when does the tank fill?",
            options: ["4 hrs", "4.8 hrs", "5.2 hrs", "6 hrs"],
            correct: 1,
            hint: "Take LCM(6, 8, 12) = 24 units and sum +A + B − C.",
            explanation: [
              "Total = 24 units → A = +4, B = +3, C = −2 ⇒ Net = 5 units/hr.",
              "Time = 24 / 5 = 4.8 hours."
            ]
          },
          {
            id: "TW-5",
            level: "Twisted Word Problem",
            prompt: "A alone can do a job in 8 days and B alone in 12 days. Working together they earn ₹4,500. What is A's share?",
            options: ["₹1,800", "₹2,250", "₹2,700", "₹3,000"],
            correct: 2,
            hint: "Money is split in the ratio of efficiency (inverse of days), NOT in 8 : 12!",
            explanation: [
              "Efficiency ratio A : B = (1/8) : (1/12) = 3 : 2.",
              "A's share = (3 / 5) × ₹4,500 = ₹2,700."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 7: TIME, SPEED & DISTANCE ====================
    {
      id: "time-speed-distance",
      categoryTag: "Applied Math",
      title: "Time, Speed & Distance (Trains & Boats)",
      badge: "MODULE 7 • APPLIED MATH",
      subtitle: "Master 5/18 unit flips, harmonic average speed, train crossings, and river streams.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "The Highway Trip & Moving Escalator",
        paragraphs: [
          "Speed simply measures how much distance you cover in one unit of time. Drive 60 km in 1 hour and your speed is 60 km/h—so 2 hours takes you 120 km.",
          "When two trains move, think of relative speed: moving toward each other makes them approach super fast (speeds ADD), while chasing in the same direction slows the closing gap (speeds SUBTRACT).",
          "Boats in a river act like walking on a moving airport walkway: going with the stream boosts your speed, while going against the stream pushes you back."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "D, S, T", name: "Distance, Speed, Time", desc: "Core trio connected by D = S × T." },
          { symbol: "u, v", name: "Boat & Stream", desc: "u = boat speed in still water; v = river current speed." },
          { symbol: "L", name: "Train/Bridge Length", desc: "Total distance covered when crossing." }
        ],
        rules: [
          { label: "Core Relationship", formula: "Distance = Speed × Time   |   Avg Speed = Total Dist / Total Time" },
          { label: "Unit Conversion", formula: "km/h → m/s: × (5 / 18)   |   m/s → km/h: × (18 / 5)" },
          { label: "Equal-Distance Avg Speed", formula: "Avg Speed = (2 × x × y) / (x + y)" },
          { label: "Relative Speed", formula: "Opposite Dir: S₁ + S₂   |   Same Dir: |S₁ − S₂|" },
          { label: "Boats & Streams", formula: "Downstream = u + v   |   Upstream = u − v" }
        ],
        traps: [
          "Equal-Distance Average Trap: Going at 40 km/h and returning at 60 km/h does NOT average 50 km/h—it averages 48 km/h because you spent longer at 40 km/h!",
          "Train Crossing Distance: Crossing a pole covers L_train; crossing a platform covers L_train + L_platform.",
          "Unit Mismatch: Never multiply km/h speed directly by seconds—convert to m/s first!"
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Memorize 18 km/h = 5 m/s Table",
            detail: "Every 18 km/h adds 5 m/s: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30!",
            example: "72 km/h = 4 × 18 → immediately 4 × 5 = 20 m/s without writing 5/18!"
          },
          {
            title: "Trick 2: 2xy / (x + y) Round-Trip Shortcut",
            detail: "Whenever two equal distances are traveled at speeds x and y, never calculate total distance—use 2xy / (x + y).",
            example: "30 km/h and 60 km/h: (2 × 30 × 60) / 90 = 3600 / 90 = 40 km/h."
          },
          {
            title: "Trick 3: Speed-Time Inverse Ratio (Late/Early Problems)",
            detail: "For a fixed journey, if speed becomes a/b of usual, time becomes b/a of usual.",
            example: "Speed = 3/4 usual ⇒ Time = 4/3 usual (extra 1/3 time). If late by 15 min, 1/3 usual = 15 ⇒ usual = 45 min!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "A 180-metre-long train passes a telegraph pole in 9 seconds. Find its speed in km/h.",
            traditional: [
              "Distance = 180 m, Time = 9 s ⇒ Speed = 180 / 9 = 20 m/s.",
              "Convert to km/h: 20 × (18 / 5) = 72 km/h."
            ],
            shortcut: [
              "180 / 9 = 20 m/s.",
              "Since 5 m/s = 18 km/h, 20 m/s (4 × 5) = 4 × 18 = 72 km/h!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "A car travels from City A to B at 40 km/h and returns at 60 km/h. Find the average speed for the whole round trip.",
            traditional: [
              "Let one-way distance = 120 km (LCM of 40 and 60).",
              "Time going = 120/40 = 3 hr; Time returning = 120/60 = 2 hr.",
              "Avg Speed = Total Dist / Total Time = 240 / 5 = 48 km/h."
            ],
            shortcut: [
              "Use 2xy / (x + y) = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "Two trains 150 m and 250 m long run towards each other on parallel tracks at 54 km/h and 36 km/h. How long will they take to cross each other?",
            traditional: [
              "Total distance = 150 + 250 = 400 m.",
              "Opposite directions ⇒ Relative speed = 54 + 36 = 90 km/h = 90 × 5/18 = 25 m/s.",
              "Time = 400 / 25 = 16 seconds."
            ],
            shortcut: [
              "54 km/h = 15 m/s, 36 km/h = 10 m/s ⇒ Closing speed = 25 m/s.",
              "400 m / 25 m/s = 16 seconds!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "TSD-1",
            level: "Beginner",
            prompt: "Convert a speed of 90 km/h into metres per second (m/s).",
            options: ["20 m/s", "25 m/s", "30 m/s", "32 m/s"],
            correct: 1,
            hint: "Multiply km/h by 5 / 18.",
            explanation: [
              "90 × (5 / 18) = 5 × 5 = 25 m/s.",
              "90 = 5 × 18 ⇒ 5 × 5 = 25 m/s."
            ]
          },
          {
            id: "TSD-2",
            level: "Beginner-Moderate",
            prompt: "A car covers the first half of a journey at 30 km/h and the second half at 60 km/h. Find the average speed.",
            options: ["40 km/h", "45 km/h", "48 km/h", "50 km/h"],
            correct: 0,
            hint: "Equal distances ⇒ use 2xy / (x + y), NOT (30 + 60) / 2.",
            explanation: [
              "Avg Speed = (2 × 30 × 60) / (30 + 60) = 3,600 / 90.",
              "= 40 km/h."
            ]
          },
          {
            id: "TSD-3",
            level: "Moderate",
            prompt: "A 240 m long train running at 72 km/h crosses a 160 m platform in how many seconds?",
            options: ["12 sec", "16 sec", "20 sec", "24 sec"],
            correct: 2,
            hint: "Total distance = Train length + Platform length; convert 72 km/h to m/s.",
            explanation: [
              "Total distance = 240 + 160 = 400 m; Speed = 72 × 5/18 = 20 m/s.",
              "Time = 400 / 20 = 20 seconds."
            ]
          },
          {
            id: "TSD-4",
            level: "Moderate-Standard",
            prompt: "A boat's speed in still water is 12 km/h and the stream speed is 3 km/h. How long will it take to go 45 km downstream?",
            options: ["2.5 hrs", "3 hrs", "4 hrs", "5 hrs"],
            correct: 1,
            hint: "Downstream speed adds boat speed and current speed (u + v).",
            explanation: [
              "Downstream speed = 12 + 3 = 15 km/h.",
              "Time = 45 / 15 = 3 hours."
            ]
          },
          {
            id: "TSD-5",
            level: "Twisted Word Problem",
            prompt: "Walking at 3/4 of his usual speed, a man reaches his office 15 minutes late. What is his usual travel time?",
            options: ["30 min", "45 min", "50 min", "60 min"],
            correct: 1,
            hint: "At 3/4 speed, time taken becomes 4/3 of usual time (an extra 1/3).",
            explanation: [
              "Time = 4/3 of usual ⇒ delay = (4/3 − 1) = 1/3 of usual time = 15 minutes.",
              "Usual time = 15 × 3 = 45 minutes."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 8: PERMUTATIONS, COMBINATIONS & PROBABILITY ====================
    {
      id: "permutations-probability",
      categoryTag: "Counting & Probability",
      title: "Permutations, Combinations & Probability",
      badge: "MODULE 8 • COUNTING & PROBABILITY",
      subtitle: "Know when order matters (nPr vs. nCr), handle duplicates, and conquer dice/coin probability.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "PIN Codes vs. Pizza Toppings",
        paragraphs: [
          "Think about your phone's 4-digit PIN: 1-2-3-4 is completely different from 4-3-2-1 because ORDER matters—that is a Permutation (arrangement).",
          "Now think about picking 3 toppings for a pizza: Cheese + Mushroom + Corn tastes identical to Corn + Mushroom + Cheese because ORDER does NOT matter—that is a Combination (selection).",
          "Probability simply takes counting one step further: divide the count of outcomes you WANT by ALL possible outcomes (a fraction always between 0 and 1)."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "n!", name: "n Factorial", desc: "n × (n−1) × ... × 1 (with 0! = 1)." },
          { symbol: "nPr", name: "Permutation", desc: "Number of ordered arrangements of r items out of n." },
          { symbol: "nCr", name: "Combination", desc: "Number of unordered selections of r items out of n." },
          { symbol: "P(E)", name: "Probability", desc: "Favorable Outcomes / Total Equally Likely Outcomes." }
        ],
        rules: [
          { label: "Permutation (Order Matters)", formula: "nPr = n! / (n − r)!" },
          { label: "Combination (Selection)", formula: "nCr = n! / [r! × (n − r)!]   |   nCr = nC(n−r)" },
          { label: "Word Arrangements w/ Repeats", formula: "n! / (p! × q! ...)  for identical letters" },
          { label: "Circular Arrangements", formula: "(n − 1)!  ways around a circle" },
          { label: "Complement Probability", formula: "P(At least one) = 1 − P(None)" }
        ],
        traps: [
          "Permutation vs. Combination: Forming passwords/ranks/seating = Permutation; forming teams/committees/handshakes = Combination.",
          "AND vs. OR Confusion: 'AND' (both steps required) means MULTIPLY (×); 'OR' (mutually exclusive choices) means ADD (+).",
          "At Least One Trap: Never count 1, 2, 3... cases separately—subtract P(0 occurrences) from 1!"
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Box / Slot Method Beats Formula Memorization",
            detail: "Draw r empty slots and fill how many choices fit in each box, then multiply!",
            example: "3-letter codes from SMART (no repeats): [5] × [4] × [3] = 60 instantly!"
          },
          {
            title: "Trick 2: Fast nCr Mental Cancellation",
            detail: "Start with n and step down r times in numerator, divide by r! in denominator. Use nCr = nC(n−r) when r > n/2.",
            example: "10C8 = 10C2 = (10 × 9) / (2 × 1) = 45 in 3 seconds!"
          },
          {
            title: "Trick 3: Two-Dice Sum Triangle (36 Outcomes)",
            detail: "Sums 2 to 12 occur with neat symmetric counts: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 out of 36!",
            example: "Probability of sum = 9? Count = 4 → 4/36 = 1/9!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "How many 3-letter words (with or without meaning) can be formed from the letters of SMART without repetition?",
            traditional: [
              "Total distinct letters n = 5, length r = 3.",
              "Order matters ⇒ 5P3 = 5! / (5 − 3)! = 120 / 2 = 60."
            ],
            shortcut: [
              "Draw 3 slots: [5 choices] × [4 choices] × [3 choices] = 60 words!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "In how many ways can a committee of 3 be chosen from 5 men and 4 women if it must include at least 1 woman?",
            traditional: [
              "Case 1 (1W, 2M): 4C1 × 5C2 = 4 × 10 = 40.",
              "Case 2 (2W, 1M): 4C2 × 5C1 = 6 × 5 = 30.",
              "Case 3 (3W, 0M): 4C3 = 4 ⇒ Total = 40 + 30 + 4 = 74."
            ],
            shortcut: [
              "Total committees (9C3) − All-men committees (5C3):",
              "9C3 = (9×8×7)/(3×2) = 84; 5C3 = 5C2 = 10 ⇒ 84 − 10 = 74!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "Two fair dice are rolled simultaneously. What is the probability that the sum of numbers shown is 9?",
            traditional: [
              "Total outcomes = 6 × 6 = 36.",
              "Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) → 4 outcomes.",
              "Probability = 4 / 36 = 1 / 9."
            ],
            shortcut: [
              "Use Sum Triangle (for sum > 7, count = 13 − Sum): 13 − 9 = 4 favorable.",
              "4 / 36 = 1 / 9 in 4 seconds!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "PC-1",
            level: "Beginner",
            prompt: "Evaluate 6C2 (number of ways to choose 2 items from 6).",
            options: ["12", "15", "30", "36"],
            correct: 1,
            hint: "Compute (6 × 5) / (2 × 1).",
            explanation: [
              "6C2 = (6 × 5) / 2! = 30 / 2 = 15.",
              "Notice 6P2 = 30 (ordered), whereas 6C2 = 15 (unordered)."
            ]
          },
          {
            id: "PC-2",
            level: "Beginner-Moderate",
            prompt: "In how many distinct ways can the letters of the word APPLE be arranged?",
            options: ["30", "60", "120", "240"],
            correct: 1,
            hint: "APPLE has 5 letters, with the letter 'P' repeated twice.",
            explanation: [
              "Total arrangements = 5! / 2! = 120 / 2.",
              "= 60 distinct arrangements."
            ]
          },
          {
            id: "PC-3",
            level: "Moderate",
            prompt: "Two fair coins are tossed once. What is the probability of getting at least one Head?",
            options: ["1/4", "1/2", "3/4", "2/3"],
            correct: 2,
            hint: "Use Complement Rule: 1 − P(No Head = TT).",
            explanation: [
              "Sample space = {HH, HT, TH, TT} (4 outcomes); only TT has zero heads.",
              "P(at least 1 Head) = 1 − 1/4 = 3/4."
            ]
          },
          {
            id: "PC-4",
            level: "Moderate-Standard",
            prompt: "A bag contains 4 red balls and 6 blue balls. One ball is drawn at random. What is the probability it is red?",
            options: ["1/5", "2/5", "3/5", "4/9"],
            correct: 1,
            hint: "Divide red balls (4) by total balls (4 + 6).",
            explanation: [
              "Total balls = 4 + 6 = 10.",
              "P(Red) = 4 / 10 = 2 / 5."
            ]
          },
          {
            id: "PC-5",
            level: "Twisted Word Problem",
            prompt: "In how many ways can 5 people be seated around a circular dining table?",
            options: ["24", "60", "120", "720"],
            correct: 0,
            hint: "Circular seating has no fixed start/end, so use (n − 1)! instead of n!.",
            explanation: [
              "Fix 1 person as a reference anchor; the remaining 4 arrange in 4! ways.",
              "(5 − 1)! = 4! = 24 ways."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 9: NUMBER SYSTEM, HCF/LCM & REMAINDERS ====================
    {
      id: "number-system",
      categoryTag: "Core Quant",
      title: "Number System, HCF/LCM & Remainders",
      badge: "MODULE 9 • NUMBER THEORY",
      subtitle: "Master divisibility shortcuts, bell/signal LCM problems, unit-digit cyclicity, and remainder tricks.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "Synchronizing Traffic Signals & Tile Cutting",
        paragraphs: [
          "Imagine two runners circling a track every 12 minutes and 15 minutes—LCM (Least Common Multiple) tells you the earliest minute they meet back at the start together (60 minutes).",
          "Now imagine cutting two ribbons of 36 cm and 84 cm into equal pieces as long as possible with zero waste—HCF (Highest Common Factor) gives the biggest shared piece size (12 cm).",
          "Number System tricks let you test divisibility of huge numbers in 2 seconds and spot the last digit of monstrous powers like 7³⁵ without a calculator."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "HCF", name: "Highest Common Factor", desc: "Largest number that divides all given numbers evenly." },
          { symbol: "LCM", name: "Least Common Multiple", desc: "Smallest positive number divisible by all given numbers." },
          { symbol: "Mod", name: "Remainder", desc: "Leftover integer when Dividend = Divisor × Quotient + R." }
        ],
        rules: [
          { label: "HCF × LCM Identity", formula: "HCF(a, b) × LCM(a, b) = a × b   (valid for 2 numbers)" },
          { label: "Fraction HCF & LCM", formula: "HCF = HCF(Num)/LCM(Den)   |   LCM = LCM(Num)/HCF(Den)" },
          { label: "Divisibility by 3 / 9", formula: "Sum of digits divisible by 3 / 9" },
          { label: "Divisibility by 11", formula: "(Sum of odd-place digits) − (Sum of even-place digits) = 0 or ±11k" },
          { label: "Smallest N leaving rem R", formula: "N = LCM(divisors) × k + R" }
        ],
        traps: [
          "3-Number Identity Trap: HCF × LCM = Product works ONLY for TWO numbers—never apply it to 3 numbers!",
          "1 Is NOT Prime: The smallest prime number is 2 (also the only even prime).",
          "Bell Starting Together: In 'how many times in T seconds', check whether t = 0 initial toll is counted (+1) or excluded."
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: Unit-Digit Cyclicity (Every 4 Powers!)",
            detail: "Last digits of powers repeat every 4 steps (divide exponent by 4 and take remainder; if remainder is 0, use power 4).",
            example: "Unit digit of 7³⁵: 35 ÷ 4 leaves remainder 3 → 7³ = 343 → Unit digit is 3! (0,1,5,6 always end in themselves!)"
          },
          {
            title: "Trick 2: Difference Trick for Fast HCF",
            detail: "The HCF of two numbers ALWAYS divides their difference! Subtract the two closest numbers first.",
            example: "HCF(36, 84): 84 − 36 = 48 (doesn't divide 36), next check factors of 48 → 24? No → 12 divides both 36 & 84!"
          },
          {
            title: "Trick 3: Binomial (±1) Remainder Shortcut",
            detail: "Rewrite the base near the divisor as (Divisor ± 1)^n—the remainder is simply (±1)^n!",
            example: "17²⁰⁰ ÷ 16 = (16 + 1)²⁰⁰ ÷ 16 ⇒ Remainder = 1²⁰⁰ = 1 instantly!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "The HCF and LCM of two numbers are 12 and 180. If one number is 36, find the other number.",
            traditional: [
              "Use HCF × LCM = First × Second.",
              "12 × 180 = 36 × Second ⇒ Second = 2,160 / 36 = 60."
            ],
            shortcut: [
              "Cancel 36 with 180 directly: 180 / 36 = 5.",
              "Other number = 12 × 5 = 60!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "Find the unit digit of 7^35.",
            traditional: [
              "7¹=7, 7²=49 (9), 7³=343 (3), 7⁴=2401 (1), 7⁵ ends in 7 (cycle length = 4).",
              "35 = 4 × 8 + 3 ⇒ matches 7³, which ends in 3."
            ],
            shortcut: [
              "35 mod 4 = 3 → 7³ = 343 → Last digit = 3 in 5 seconds!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "Find the smallest positive number greater than 3 that leaves a remainder of 3 when divided by 12, 15, and 20.",
            traditional: [
              "Required number = k × LCM(12, 15, 20) + 3.",
              "LCM(12, 15, 20) = 60 ⇒ Smallest (k = 1) = 60 + 3 = 63."
            ],
            shortcut: [
              "LCM(12, 15, 20) = 60; just add the common remainder 3 → 63!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "NS-1",
            level: "Beginner",
            prompt: "Find the HCF of 36 and 84.",
            options: ["6", "12", "18", "24"],
            correct: 1,
            hint: "Factorize both or check the largest option that divides both 36 and 84.",
            explanation: [
              "36 = 12 × 3 and 84 = 12 × 7 (3 and 7 are coprime).",
              "Hence HCF = 12."
            ]
          },
          {
            id: "NS-2",
            level: "Beginner-Moderate",
            prompt: "Which of the following numbers is completely divisible by 11?",
            options: ["2345", "4191", "5217", "6321"],
            correct: 1,
            hint: "Subtract alternating digit sums: difference must be 0 or a multiple of 11.",
            explanation: [
              "For 4191: (4 + 9) − (1 + 1) = 13 − 2 = 11 (divisible by 11).",
              "Check: 4191 / 11 = 381 with 0 remainder."
            ]
          },
          {
            id: "NS-3",
            level: "Moderate",
            prompt: "Find the unit digit of (234)^21 + (234)^22.",
            options: ["0", "2", "4", "6"],
            correct: 0,
            hint: "Powers of 4 alternate: 4^(odd) ends in 4, and 4^(even) ends in 6.",
            explanation: [
              "234²¹ ends in 4 (odd power) and 234²² ends in 6 (even power).",
              "Sum of unit digits = 4 + 6 = 10 ⇒ unit digit is 0."
            ]
          },
          {
            id: "NS-4",
            level: "Moderate-Standard",
            prompt: "What is the remainder when 17^200 is divided by 16?",
            options: ["0", "1", "8", "15"],
            correct: 1,
            hint: "Write 17 as (16 + 1).",
            explanation: [
              "17 ≡ 1 (mod 16), so 17²⁰⁰ ≡ 1²⁰⁰ = 1 (mod 16).",
              "Remainder is 1."
            ]
          },
          {
            id: "NS-5",
            level: "Twisted Word Problem",
            prompt: "Three bells toll at intervals of 6, 8, and 12 seconds. Starting together at t = 0, how many MORE times do they toll together in 2 minutes (120s)?",
            options: ["4", "5", "6", "10"],
            correct: 1,
            hint: "Find LCM(6, 8, 12) in seconds, then divide 120 seconds by that LCM.",
            explanation: [
              "LCM(6, 8, 12) = 24 seconds (they toll together every 24s).",
              "In 120 seconds (excluding t = 0): 120 / 24 = 5 more times."
            ]
          }
        ]
      }
    },

    // ==================== TOPIC 10: DATA INTERPRETATION & SERIES LOGIC ====================
    {
      id: "di-and-series",
      categoryTag: "DI & Reasoning",
      title: "Data Interpretation & Series Logic",
      badge: "MODULE 10 • DI & SERIES",
      subtitle: "Read tables, bar/pie charts rapidly and decode number, square, and letter-coding patterns.",
      overview: {
        heading: "1. Simple Concept Overview (The \"Why\" & \"What\")",
        analogyTitle: "Reading a Match Scorecard & Cracking Number Locks",
        paragraphs: [
          "Data Interpretation (DI) is simply reading a cricket scoreboard or company report—tables, bar charts, and pie charts—and answering fast percentage, ratio, or average questions on the numbers inside.",
          "Number & Letter Series work like detective puzzles: every step follows a hidden rule—adding, multiplying, squaring, or shifting alphabet positions (A=1 to Z=26).",
          "Once you learn how to eyeball charts with smart rounding and test series differences in two quick layers, DI and Reasoning become your fastest-scoring sections."
        ]
      },
      formulas: {
        heading: "2. Essential Formulas & Key Rules",
        variables: [
          { symbol: "360°", name: "Full Pie Circle", desc: "Total pie chart = 360° = 100% (so 1% = 3.6°)." },
          { symbol: "Δ₁, Δ₂", name: "Diff Layers", desc: "First and second differences between adjacent series terms." },
          { symbol: "EJOTY", name: "Alphabet Anchors", desc: "E=5, J=10, O=15, T=20, Y=25 for instant letter numbers." }
        ],
        rules: [
          { label: "Pie Degree ↔ Percentage", formula: "Value % = (Sector Degrees / 360) × 100   |   18° = 5%, 36° = 10%" },
          { label: "Growth % Across Years", formula: "((Current − Previous) / Previous) × 100" },
          { label: "Series Pattern Checklist", formula: "1. Differences → 2. Multipliers (×2, ×3) → 3. Squares/Cubes (n²±1, n³±1)" },
          { label: "Opposite Alphabet Pair", formula: "Sum of opposite letters = 27 (e.g., A=1 & Z=26; C=3 & X=24)" },
          { label: "Two-Layer Difference", formula: "If Δ₁ isn't constant, check differences of Δ₁ (second difference)" }
        ],
        traps: [
          "Degrees vs. % Mixup: A pie sector labeled 72° is NOT 72%—it is 72/360 = 20%!",
          "Over-Exact DI Math: If MCQ options are 19.3%, 24.1%, 31.5%, round to 2 significant digits instead of long division.",
          "Alternating Series Trap: When numbers jump up and down (e.g., 10, 25, 12, 23, 14...), split odd and even positions into two separate series!"
        ]
      },
      shortcuts: {
        heading: "3. Shortcuts & Mental Tricks",
        tricks: [
          {
            title: "Trick 1: 3.6° = 1% Pie-Chart Anchor",
            detail: "Remember 36° = 10%, 18° = 5%, 72° = 20%, 90° = 25%, 108° = 30%, 144° = 40% to convert angles instantly!",
            example: "What % is a 54° sector? 36° + 18° = 10% + 5% = 15%!"
          },
          {
            title: "Trick 2: Slow vs. Fast Growth Series Rule",
            detail: "If terms grow gently (5, 9, 17, 33...), subtract neighbors. If terms explode (7, 14, 42, 168...), check multipliers (×2, ×3, ×4)!",
            example: "5, 9, 17, 33 → Differences +4, +8, +16 → Next diff +32 → 65!"
          },
          {
            title: "Trick 3: EJOTY 5-Step Alphabet Compass",
            detail: "Never count A-B-C from 1 for letters like R or W—jump from O(15), T(20), or Y(25).",
            example: "R is 2 before T(20) = 18; W is 3 after T(20) = 23!"
          }
        ]
      },
      examples: {
        heading: "4. Step-by-Step Solved Examples (3 Difficulty Tiers)",
        items: [
          {
            tier: "Example 1 • Direct Formula (Beginner)",
            question: "Find the next term in the series: 5, 9, 17, 33, ?",
            traditional: [
              "Find differences: 9 − 5 = 4; 17 − 9 = 8; 33 − 17 = 16.",
              "Each difference doubles ⇒ next difference = 16 × 2 = 32.",
              "Next term = 33 + 32 = 65."
            ],
            shortcut: [
              "Also spot ×2 − 1 pattern: 5×2−1=9, 9×2−1=17, 17×2−1=33 → 33×2−1 = 65!"
            ]
          },
          {
            tier: "Example 2 • Moderate / Standard Exam Level",
            question: "In a DI table, company sales rose from 450 units in 2023 to 540 units in 2024. Find the percentage growth.",
            traditional: [
              "Increase = 540 − 450 = 90 units.",
              "% Growth = (90 / 450) × 100 = 20%."
            ],
            shortcut: [
              "Cancel zeros: 45 → 54 (divide by 9 → 5 → 6, up by +1/5) = 20%!"
            ]
          },
          {
            tier: "Example 3 • Twisted / Word Problem",
            question: "In a coding language, CAT is coded as 24. What is the code for DOG?",
            traditional: [
              "Letter positions: C=3, A=1, T=20 → 3 + 1 + 20 = 24.",
              "Apply same rule to DOG: D=4, O=15, G=7.",
              "Sum = 4 + 15 + 7 = 26."
            ],
            shortcut: [
              "Use EJOTY: O=15, D=4 (19), G=7 → 19 + 7 = 26 in 5 seconds!"
            ]
          }
        ]
      },
      practice: {
        heading: "5. 5 Practice Questions (Interactive Check + Answer Key)",
        questions: [
          {
            id: "DI-1",
            level: "Beginner",
            prompt: "Find the next number in the series: 3, 9, 27, 81, ?",
            options: ["162", "216", "243", "324"],
            correct: 2,
            hint: "Check the constant multiplier between consecutive terms.",
            explanation: [
              "Each term is multiplied by 3 (3¹, 3², 3³, 3⁴).",
              "Next term = 81 × 3 = 243."
            ]
          },
          {
            id: "DI-2",
            level: "Beginner-Moderate",
            prompt: "Find the odd number out: 121, 169, 200, 225.",
            options: ["121", "169", "200", "225"],
            correct: 2,
            hint: "Check which numbers are exact squares of whole numbers.",
            explanation: [
              "121 = 11², 169 = 13², 225 = 15² are all perfect squares.",
              "200 is not a perfect square, so 200 is the odd one out."
            ]
          },
          {
            id: "DI-3",
            level: "Moderate",
            prompt: "In a pie chart of expenses, Rent occupies a 72° sector out of 360°. What percentage of total expense is Rent?",
            options: ["15%", "20%", "25%", "30%"],
            correct: 1,
            hint: "Divide 72° by 360° and multiply by 100 (or recall 36° = 10%).",
            explanation: [
              "Percentage = (72 / 360) × 100 = (1 / 5) × 100.",
              "= 20%."
            ]
          },
          {
            id: "DI-4",
            level: "Moderate-Standard",
            prompt: "Factory production rises from 250 units in March to 325 units in April. What is the percentage increase?",
            options: ["25%", "30%", "32.5%", "35%"],
            correct: 1,
            hint: "Divide the increase (75) by March's base value (250).",
            explanation: [
              "Increase = 325 − 250 = 75 units.",
              "% Increase = (75 / 250) × 100 = 30%."
            ]
          },
          {
            id: "DI-5",
            level: "Twisted Word Problem",
            prompt: "If ACE = 9 and BAD = 7 using standard alphabet positions (A=1..Z=26), what is FACE?",
            options: ["13", "14", "15", "16"],
            correct: 2,
            hint: "Sum the letter positions: F=6, A=1, C=3, E=5.",
            explanation: [
              "Check rule: ACE = 1 + 3 + 5 = 9; BAD = 2 + 1 + 4 = 7.",
              "FACE = 6 + 1 + 3 + 5 = 15."
            ]
          }
        ]
      }
    }
  ];
})();
