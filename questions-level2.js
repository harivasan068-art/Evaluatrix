/* Level 2: TCS B.Sc Ignite & Smart Hiring - Sample Question Paper (51 Questions) */
(function () {
  const MENDEL_PASSAGE =
    "Gregor Mendel was born in a poor farmer's family in Austria in 1822. He was very fond of studies but the very thought of examinations made him nervous. He did not have money to study at the University so he thought of becoming a 'monk' in a monastery. He thought from there he would be sent to study further. Which he was. But to become a science teacher, he had to take an exam. He got so nervous that he kept running away from the exam and kept failing! But he did not stop doing experiments. For seven years, he did experiments on 28,000 plants in the garden of the monastery. He worked hard, collected many observations and made a new discovery! Something which scientists at that time could not even understand! They understood it many years after his death, when other scientists did such experiments and read what Mendel had already written. What did Mendel find in those plants? He found that the pea plant has some traits which come in pairs.\n\n" +
    "Like the seed is either rough or smooth. It is either yellow or green, and the height of the plant is either tall or short. Nothing in between. The next generation (the children) of the plant which has either rough or smooth seeds will also have seeds which are rough or smooth. There is no seed which is mixed—a bit smooth and a bit rough. He found the same with colour. Seeds which are either green or yellow give rise to new seeds which are either green or yellow. The next generation does not have seeds with a mixed new colour made from both green and yellow. Mendel showed that in the next generation of pea plants, there will be more plants having yellow seeds. He also showed that the next generation will have more plants with smooth seeds. What a discovery!";

  const BANK_TABLE = {
    title: "Persons Taking Personal Loans Over the Years",
    headers: ["Year", "Bank A", "Bank B", "Bank C", "Bank D", "Bank E"],
    rows: [
      ["1991", "26000", "30000", "25500", "28000", "32000"],
      ["1992", "32000", "31500", "25000", "25800", "33000"],
      ["1993", "36000", "28000", "27000", "35000", "31000"],
      ["1994", "30000", "25500", "35200", "25800", "32200"]
    ]
  };

  const PRODUCT_CHART = {
    title: "Purchase Cost / Selling Price (in Rs.)",
    items: [
      { label: "Product A", cp: 2.25, sp: 3.0 },
      { label: "Product B", cp: 2.75, sp: 4.25 },
      { label: "Product C", cp: 2.0, sp: 3.0 },
      { label: "Product D", cp: 2.5, sp: 4.0 },
      { label: "Product E", cp: 2.25, sp: 3.0 }
    ]
  };

  const PRODUCT_LOSS_TABLE = {
    title: "Units Purchased & Loss %",
    headers: ["Product", "Unit Purchased", "Loss %"],
    rows: [
      ["Product A", "500", "5"],
      ["Product B", "400", "3"],
      ["Product C", "350", "2"],
      ["Product D", "450", "2"],
      ["Product E", "600", "4"]
    ]
  };

  const PIE_DATA = {
    title: "Number of Employees (in %) — Total Female Employees: 30%",
    slices: [
      { label: "HR", pct: 22.5, color: "#3B82F6" },
      { label: "R & D", pct: 6.5, color: "#F97316" },
      { label: "Account", pct: 12.5, color: "#94A3B8" },
      { label: "Operations", pct: 27.5, color: "#FACC15" },
      { label: "Marketing", pct: 17.5, color: "#1D4ED8" },
      { label: "Security", pct: 13.5, color: "#22C55E" }
    ]
  };

  window.__EVALUATRIX_LEVEL2_BANK__ = [
    // ==================== SECTION I: VERBAL ABILITY (Q1 - Q17) ====================
    {
      id: 1,
      category: "Verbal Ability",
      prompt:
        "The first and last sentences (S1 and S4) are given, while S2 and S3 are missing. Identify the alternatives that meaningfully fill S2 and S3 respectively.\n" +
        "S1. A train journey changed Gandhi's life, and eventually the course of history.\n" +
        "S2. ______\nS3. ______\n" +
        "S4. \"But I have a first-class ticket,\" Gandhi said. \"That doesn't matter,\" replied the conductor. \"No coloureds!\"\n\n" +
        "Alternatives:\n" +
        "P. Mahatma Gandhi pushed the Brits out of India with some unorthodox methods that we often take for granted.\n" +
        "Q. The conductor insisted Gandhi to move to third class.\n" +
        "R. It was 1893, late at night in South Africa that a barrister named MK Gandhi was travelling first class when a white passenger entered the compartment, took one look at him and summoned the conductor.\n" +
        "S. Should he retreat to India or remain in South Africa and fight injustices like the one he had just experienced?",
      options: ["QR", "PS", "QR", "RQ"],
      correct: 3,
      steps: [
        "S1 introduces the historic train journey. Sentence R sets the exact scene (1893, South Africa, a white passenger summons the conductor).",
        "Sentence Q naturally follows R: the summoned conductor insisted Gandhi move to third class.",
        "S4 then captures Gandhi's direct protest ('But I have a first-class ticket'). Therefore, the correct order for S2–S3 is RQ."
      ]
    },
    {
      id: 2,
      category: "Verbal Ability",
      prompt:
        "Identify the alternatives that meaningfully fill S2 and S3.\n" +
        "S1. Galen of Pergamon was a Greek physician, surgeon, and philosopher in the Roman Empire.\n" +
        "S2. ______\nS3. ______\n" +
        "S4. And yet Galen never conducted anything resembling an experiment.\n\n" +
        "Alternatives:\n" +
        "P. His writings were the indisputable source of medical authority for more than a thousand years.\n" +
        "Q. It will be a field marred with arrogance, hubris, and a sheer lack of scientific rigour.\n" +
        "R. Doubt is not a fearful thing and, as we'll soon learn, it's in fact what propels science forward.\n" +
        "S. Considered to be one of the most accomplished of all medical researchers, Galen influenced the development of various scientific disciplines, including anatomy, physiology, pathology, pharmacology, and neurology.",
      options: ["RP", "QS", "SP", "PQ"],
      correct: 2,
      steps: [
        "S1 introduces Galen of Pergamon. S naturally expands on his stature as an accomplished medical researcher who shaped multiple disciplines.",
        "P follows S by stating that his writings remained indisputable medical authority for over a thousand years.",
        "S4 ('And yet Galen never conducted anything resembling an experiment') creates the contrast right after S and P. Correct pair: SP."
      ]
    },
    {
      id: 3,
      category: "Verbal Ability",
      prompt:
        "Arrange the sentences in the correct order to form a meaningful paragraph:\n" +
        "A. Raja was a shoeshine boy.\n" +
        "B. Raja was hard working and wanted to take care of his family.\n" +
        "C. So, after school, he would sit near a cinema hall and polish shoes for a living.\n" +
        "D. He lived with his mother and sister in a small jhuggi.",
      options: ["ADBC", "CBDA", "ABDC", "BACD"],
      correct: 0,
      steps: [
        "Sentence A introduces the subject ('Raja was a shoeshine boy').",
        "D introduces his family context ('He lived with his mother and sister...').",
        "B explains his motivation ('wanted to take care of his family'), and C gives the result ('So, after school... polish shoes for a living'). Order: ADBC."
      ]
    },
    {
      id: 4,
      category: "Verbal Ability",
      prompt:
        "Select the most appropriate option that can substitute the underlined segment:\n" +
        "We live in a society that is [not bound or connected to a religion or a religious body].",
      options: ["orthodox", "rudimentary", "organic", "secular"],
      correct: 3,
      steps: [
        "'Secular' means not connected with religious or spiritual matters / not bound to any religious body.",
        "Orthodox (traditional), rudimentary (basic), and organic (natural) do not match this meaning."
      ]
    },
    {
      id: 5,
      category: "Verbal Ability",
      prompt:
        "Select the most appropriate option that can substitute the bracketed segment:\n" +
        "Sujata may not be with us in this world anymore, her mark, however, remains [impossible to forget or remove].",
      options: ["invincible", "fallible", "gullible", "indelible"],
      correct: 3,
      steps: [
        "'Indelible' means making marks that cannot be removed or forgotten.",
        "Invincible = unconquerable; fallible = capable of error; gullible = easily fooled."
      ]
    },
    {
      id: 6,
      category: "Verbal Ability",
      prompt:
        "Select the most appropriate meaning of the idiom 'a couch-potato':\n" +
        "My brother loves Sundays because on that day he can be a couch-potato.",
      options: [
        "A person who eats potatoes",
        "A lazy person",
        "A person who sleeps whole day",
        "Is allowed to use the sofa"
      ],
      correct: 1,
      steps: [
        "The idiom 'couch potato' refers to a lazy, inactive person who spends a lot of time sitting or lying around watching TV."
      ]
    },
    {
      id: 7,
      category: "Verbal Ability",
      prompt:
        "Select the most appropriate meaning of the idiom 'head and shoulders above':\n" +
        "She was head and shoulders above the others in her dance performance.",
      options: [
        "much taller than",
        "far superior than",
        "quite odd from",
        "very jealous of"
      ],
      correct: 1,
      steps: [
        "To be 'head and shoulders above' others means to be clearly or far superior to them in skill or quality."
      ]
    },
    {
      id: 8,
      category: "Verbal Ability",
      prompt: "Select the most appropriate synonym of the given word: Comprise",
      options: ["Include", "Reject", "Exclude", "Abandon"],
      correct: 0,
      steps: [
        "'Comprise' means to consist of or include.",
        "Reject, Exclude, and Abandon are antonyms or unrelated actions."
      ]
    },
    {
      id: 9,
      category: "Verbal Ability",
      prompt: "Select the most appropriate synonym of the given word: Knave",
      options: ["Fraud", "Idealist", "Selfish", "Paragon"],
      correct: 0,
      steps: [
        "'Knave' historically refers to a dishonest, untrustworthy, or unscrupulous person (a rogue or fraud)."
      ]
    },
    {
      id: 10,
      category: "Verbal Ability",
      prompt:
        "Identify the segment that contains a grammatical error:\n" +
        "The moon was a good two hours / higher than when I had last seen / the sky, and the night, though rainy, / was much light.",
      options: [
        "The moon was a good two hours",
        "higher than when I had last seen",
        "the sky, and the night, though rainy,",
        "was much light"
      ],
      correct: 3,
      steps: [
        "The adverb 'much' modifies comparative adjectives (e.g., 'much lighter') or past participles, not positive-degree adjectives like 'light'.",
        "It should be 'was very light' (or 'quite light'). Hence, 'was much light' contains the error."
      ]
    },
    {
      id: 11,
      category: "Verbal Ability",
      prompt:
        "Identify the segment that contains a grammatical error:\n" +
        "One Sunday when the lady had chained / him up as usual and was about half-way / through the forest, she suddenly thought / she hears the cracking of a tree-branch.",
      options: [
        "One Sunday when the lady had chained",
        "him up as usual and was about half-way",
        "through the forest, she suddenly thought",
        "she hears the cracking of a tree-branch"
      ],
      correct: 3,
      steps: [
        "The entire narrative is in past tense ('had chained', 'was', 'thought').",
        "To maintain tense consistency, 'she hears' must be past tense: 'she heard the cracking of a tree-branch'."
      ]
    },
    {
      id: 12,
      category: "Verbal Ability",
      prompt:
        "Identify the segment that contains a grammatical error:\n" +
        "It was said that if you / yawned beneath the tree, / the pret would jumped down / your throat and ruin your digestion.",
      options: [
        "It was said that if you",
        "yawned beneath the tree,",
        "the pret would jumped down",
        "your throat and ruin your digestion"
      ],
      correct: 2,
      steps: [
        "Modal auxiliaries such as 'would' are always followed by the base (V1) form of the verb.",
        "'would jumped' is ungrammatical; it should be 'would jump down'."
      ]
    },
    {
      id: 13,
      category: "Reading Comprehension",
      passage: MENDEL_PASSAGE,
      prompt: "Which of the following is the most appropriate title for this passage?",
      options: [
        "The Colour of Peas",
        "An Amazing Discovery!",
        "A Rare Quality!",
        "Gardening in the Monastery"
      ],
      correct: 1,
      steps: [
        "The passage centers on Mendel's seven years of pea plant experiments leading up to 'made a new discovery!' and concludes with 'What a discovery!'.",
        "Therefore, 'An Amazing Discovery!' best captures the central theme of the passage."
      ]
    },
    {
      id: 14,
      category: "Reading Comprehension",
      passage: MENDEL_PASSAGE,
      prompt: "Select the most appropriate ANTONYM of the given word from the passage: Height",
      options: ["Length", "Stature", "Depth", "Figure"],
      correct: 2,
      steps: [
        "'Height' measures vertical distance upward; its direct opposite (antonym) measuring vertical distance downward is 'Depth'.",
        "Length, Stature, and Figure are either synonyms or unrelated measurements."
      ]
    },
    {
      id: 15,
      category: "Reading Comprehension",
      passage: MENDEL_PASSAGE,
      prompt: "Select the most appropriate synonym of the given word: Traits",
      options: ["Actions", "Qualities", "Components", "Routines"],
      correct: 1,
      steps: [
        "In the passage, 'traits' refers to inherited characteristics such as seed texture (rough/smooth), colour (yellow/green), and height (tall/short).",
        "'Qualities' is the closest synonym."
      ]
    },
    {
      id: 16,
      category: "Reading Comprehension",
      passage: MENDEL_PASSAGE,
      prompt: "Why did Mendel join a monastery?",
      options: [
        "Because he was interested in religion",
        "Because he was too nervous to pass examinations",
        "Because he wanted to continue his experiments there",
        "Because he didn't have money to study further"
      ],
      correct: 3,
      steps: [
        "The third sentence states: 'He did not have money to study at the University so he thought of becoming a monk in a monastery. He thought from there he would be sent to study further.'"
      ]
    },
    {
      id: 17,
      category: "Reading Comprehension",
      passage: MENDEL_PASSAGE,
      prompt: "Select the statement which is NOT correct based on the passage.",
      options: [
        "Mendel conducted experiments for seven years on 28,000 plants.",
        "Mendel found that every pea has seeds which are either smooth or rough.",
        "Mendel found that the seeds of the next generation are in mixed new shades.",
        "Mendel found that the seeds of the next generation are rough or smooth."
      ],
      correct: 2,
      steps: [
        "The passage explicitly states: 'The next generation does not have seeds with a mixed new colour made from both green and yellow.'",
        "Hence, statement (c) is NOT correct."
      ]
    },

    // ==================== SECTION II: NUMERICAL ABILITY (Q18 - Q39) ====================
    {
      id: 18,
      category: "Numerical Ability",
      prompt: "What is the simplified value of [{(11 5/7 - 8 3/14) (5/8 - 19/56)} of 0.75] ?",
      options: ["0.2", "0.25", "0.5", "0.75"],
      correct: 3,
      steps: [
        "First bracket: 11 5/7 - 8 3/14 = (11 - 8) + (10/14 - 3/14) = 3 + 7/14 = 3.5 = 7/2.",
        "Second bracket: 5/8 - 19/56 = 35/56 - 19/56 = 16/56 = 2/7.",
        "Multiply them: (7/2) × (2/7) = 1.",
        "Finally, 1 of 0.75 = 1 × 0.75 = 0.75."
      ]
    },
    {
      id: 19,
      category: "Numerical Ability",
      prompt:
        "Which symbol among the expanded form of the acronym 'BODMAS' should replace '#' in the given expression?\n" +
        "[(2^6 / 3^3 - 1 19/27) {3/11 - (6 ÷ 22/7)} # 0.09̅] = -1",
      options: ["OF", "DIVISION", "SUBTRACTION", "ADDITION"],
      correct: 3,
      steps: [
        "First bracket: 2⁶/3³ - 1 19/27 = 64/27 - 46/27 = 18/27 = 2/3.",
        "Curly bracket: 6 ÷ (22/7) = 6 × 7/22 = 21/11. So 3/11 - 21/11 = -18/11.",
        "Product of the two brackets: (2/3) × (-18/11) = -12/11.",
        "Note that repeating decimal 0.09̅ = 9/99 = 1/11.",
        "To satisfy (-12/11) # (1/11) = -1, '#' must be '+' (ADDITION), because -12/11 + 1/11 = -11/11 = -1."
      ]
    },
    {
      id: 20,
      category: "Numerical Ability",
      prompt:
        "The average age of a class of 20 students is 15 years. If the age of the teacher is included, which is 30 years, what is the new average age?",
      options: ["18.6 years", "15.7 years", "21 years", "30 years"],
      correct: 1,
      steps: [
        "Total age of 20 students = 20 × 15 = 300 years.",
        "After adding the teacher (30 years), total age = 300 + 30 = 330 years across 21 people.",
        "New average = 330 / 21 = 110 / 7 ≈ 15.71 years (15.7 years)."
      ]
    },
    {
      id: 21,
      category: "Numerical Ability",
      prompt: "A company sells 100 widgets in a month. If 20% of the widgets are defective, how many defective widgets did the company sell?",
      options: ["2", "4", "10", "20"],
      correct: 3,
      steps: [
        "Defective widgets = 20% of 100 = (20 / 100) × 100 = 20."
      ]
    },
    {
      id: 22,
      category: "Numerical Ability",
      prompt:
        "Ramesh sold the stock of Company X for ₹7,200 and incurred a loss of 40%. At what price should he have sold the stock to have gained a profit of 25%?",
      options: ["₹12,800", "₹16,400", "₹13,800", "₹15,000"],
      correct: 3,
      steps: [
        "40% loss means Selling Price = 60% of Cost Price (CP): 0.60 × CP = 7,200.",
        "CP = 7,200 / 0.60 = ₹12,000.",
        "For a 25% profit, target SP = 12,000 × 1.25 = ₹15,000."
      ]
    },
    {
      id: 23,
      category: "Numerical Ability",
      prompt:
        "A person purchased 15 pumpkins each for ₹20. Two pumpkins were rotten hence he disposed them, and the remaining was sold at ₹25. Find the rate of loss or profit.",
      options: ["25/3 % profit", "25/3 % loss", "25/4 % loss", "25/4 % profit"],
      correct: 0,
      steps: [
        "Total Cost Price (CP) = 15 × 20 = ₹300.",
        "Remaining pumpkins = 15 - 2 = 13. Total Selling Price (SP) = 13 × 25 = ₹325.",
        "Profit = 325 - 300 = ₹25.",
        "Profit % = (25 / 300) × 100 = 25/3 % profit."
      ]
    },
    {
      id: 24,
      category: "Numerical Ability",
      prompt:
        "If a company sells a bike with a marked price of ₹78,000 and gives a discount of 5% on ₹60,000 and 3% on the remaining amount, then the actual price charged by the company for a bike (in ₹) is:",
      options: ["74,460", "75,520", "75,850", "75,952"],
      correct: 0,
      steps: [
        "Discount on ₹60,000 = 5% of 60,000 = ₹3,000.",
        "Remaining amount = 78,000 - 60,000 = ₹18,000. Discount = 3% of 18,000 = ₹540.",
        "Total discount = 3,000 + 540 = ₹3,540.",
        "Actual price charged = 78,000 - 3,540 = ₹74,460."
      ]
    },
    {
      id: 25,
      category: "Numerical Ability",
      prompt:
        "If there are 63 litres of milk in a drum with a milk-to-water ratio of 7 : 9, what is the quantity of water in this mixture?",
      options: ["63 litres", "79 litres", "81 litres", "98 litres"],
      correct: 2,
      steps: [
        "Milk : Water = 7 : 9. Given 7 parts = 63 litres ⇒ 1 part = 9 litres.",
        "Quantity of water = 9 parts = 9 × 9 = 81 litres."
      ]
    },
    {
      id: 26,
      category: "Numerical Ability",
      prompt:
        "A recipe for a smoothie calls for 1 cup of strawberries for every 2 cups of milk. If you want to make a smoothie using 4 cups of strawberries, then how many cups of milk should you use?",
      options: ["2", "4", "6", "8"],
      correct: 3,
      steps: [
        "Ratio of strawberries to milk = 1 : 2.",
        "For 4 cups of strawberries, multiply by 4: 4 × 2 = 8 cups of milk."
      ]
    },
    {
      id: 27,
      category: "Numerical Ability",
      prompt:
        "A person invested ₹25,800 for 1 2/5 years at 13 4/7 % rate of simple interest, then what is the total amount (in ₹) received by the person?",
      options: ["30,722", "30,720", "30,072", "30,702"],
      correct: 3,
      steps: [
        "Convert mixed fractions: Time T = 1 2/5 = 7/5 years; Rate R = 13 4/7 = 95/7 %.",
        "Simple Interest = (P × R × T) / 100 = (25,800 × (95/7) × (7/5)) / 100 = 258 × 19 = ₹4,902.",
        "Total Amount = Principal + SI = 25,800 + 4,902 = ₹30,702."
      ]
    },
    {
      id: 28,
      category: "Numerical Ability",
      prompt:
        "The ratio of the compound interest accrued for 2 years and the simple interest accrued for 1 year on the same amount at r% p.a. is 2.21. What is the value of r?",
      options: ["21", "11", "20", "10"],
      correct: 0,
      steps: [
        "Let Principal P = 100. Simple Interest for 1 year = r.",
        "Compound Interest for 2 years = r + r + (r² / 100) = 2r + r²/100.",
        "Given ratio: (2r + r²/100) / r = 2 + r/100 = 2.21 ⇒ r/100 = 0.21 ⇒ r = 21."
      ]
    },
    {
      id: 29,
      category: "Numerical Ability",
      prompt:
        "The ratio between the speeds of two trains is 3 : 5. If the second train runs 300 km in 4 hours, then the speed of the first train (in km/h) is:",
      options: ["35", "45", "55", "65"],
      correct: 1,
      steps: [
        "Speed of the second train = 300 km / 4 hours = 75 km/h.",
        "Since Speed₁ : Speed₂ = 3 : 5, Speed₁ = (3/5) × 75 = 45 km/h."
      ]
    },
    {
      id: 30,
      category: "Numerical Ability",
      prompt:
        "4 women and 3 men can do a piece of work in 20 days while 2 women and 4 men can do the same piece of work in 30 days. How much time will be taken by 7 women and 9 men to do the same piece of work?",
      options: ["21 days", "18 days", "15 days", "10 days"],
      correct: 3,
      steps: [
        "Total work equality: (4W + 3M) × 20 = (2W + 4M) × 30.",
        "80W + 60M = 60W + 120M ⇒ 20W = 60M ⇒ 1W = 3M.",
        "Total work in man-days = (4×3 + 3) × 20 = 15 × 20 = 300 man-days.",
        "Team of 7W + 9M = 7(3M) + 9M = 30M. Days required = 300 / 30 = 10 days."
      ]
    },
    {
      id: 31,
      category: "Numerical Ability",
      prompt: "Below is given the frequency distribution of weights of a group of 81 students of a class in a school. Find the modal class.",
      table: {
        headers: ["Wt in Kgs", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60-64"],
        rows: [["No of students", "5", "10", "16", "18", "20", "4", "8"]]
      },
      options: ["35-39", "40-44", "45-49", "50-54"],
      correct: 3,
      steps: [
        "The modal class in a grouped frequency distribution is the class interval with the highest frequency.",
        "Looking at the table, the maximum number of students is 20, which corresponds to the weight class 50-54."
      ]
    },
    {
      id: 32,
      category: "Numerical Ability",
      prompt: "Calculate range and its coefficient of A's monthly earnings for a year.",
      table: {
        headers: ["Month", "1", "2", "3", "4", "5", "6", "7", "8"],
        rows: [["Monthly earnings in 00''", "110", "125", "135", "156", "158", "165", "170", "180"]]
      },
      options: ["7000, 0.2414", "7200, 0.2413", "7000, 0.2568", "7200, 0.2568"],
      correct: 0,
      steps: [
        "Earnings are in hundreds (00''): Highest value L = 180 × 100 = 18,000; Lowest value S = 110 × 100 = 11,000.",
        "Range = L - S = 18,000 - 11,000 = 7,000.",
        "Coefficient of Range = (L - S) / (L + S) = (18,000 - 11,000) / (18,000 + 11,000) = 7,000 / 29,000 ≈ 0.2414."
      ]
    },
    {
      id: 33,
      category: "Numerical Ability",
      prompt:
        "The mean of 150 items is 45 and their standard deviation is 3.5. Find its sum and sum of squares of all observations.",
      options: ["6250, 305567.5", "6750, 304587.5", "6250, 305587.5", "6750, 305587.5"],
      correct: 3,
      steps: [
        "Sum of observations Σx = n × Mean = 150 × 45 = 6,750.",
        "Using Variance σ² = (Σx² / n) - Mean²: 3.5² = (Σx² / 150) - 45².",
        "12.25 + 2025 = Σx² / 150 ⇒ Σx² = 2037.25 × 150 = 305,587.5."
      ]
    },
    {
      id: 34,
      category: "Data Interpretation",
      table: BANK_TABLE,
      prompt: "Which bank recorded the least number of people taking personal loans from 1991 to 1994?",
      options: ["Bank B", "Bank C", "Bank A", "Bank D"],
      correct: 1,
      steps: [
        "Total personal loans by each bank (1991–1994):",
        "Bank A: 26000 + 32000 + 36000 + 30000 = 124,000.",
        "Bank B: 30000 + 31500 + 28000 + 25500 = 115,000.",
        "Bank C: 25500 + 25000 + 27000 + 35200 = 112,700.",
        "Bank D: 28000 + 25800 + 35000 + 25800 = 114,600; Bank E: 128,200. Least = Bank C."
      ]
    },
    {
      id: 35,
      category: "Data Interpretation",
      table: BANK_TABLE,
      prompt:
        "The percentage of the total number of people taking loans from Bank B when compared to total number of people taking loans from all banks in all the above years is: (round to one decimal)",
      options: ["20.8%", "19.3%", "18.9%", "19.9%"],
      correct: 1,
      steps: [
        "Total for Bank B = 30000 + 31500 + 28000 + 25500 = 115,000.",
        "Total across all 5 banks (A..E) = 124,000 + 115,000 + 112,700 + 114,600 + 128,200 = 594,500.",
        "Percentage = (115,000 / 594,500) × 100 = 19.34% ≈ 19.3%."
      ]
    },
    {
      id: 36,
      category: "Data Interpretation",
      barChart: PRODUCT_CHART,
      table: PRODUCT_LOSS_TABLE,
      prompt: "All the remaining products after loss have been completely sold. The average selling price (in ₹) across the 5 products is:",
      options: ["1,509", "1,514", "1,519", "1,524"],
      correct: 2,
      steps: [
        "Calculate total selling revenue for each product = (Units × (100 - Loss%)/100) × SP:",
        "A: (500 × 0.95) × 3.00 = 475 × 3 = ₹1,425.",
        "B: (400 × 0.97) × 4.25 = 388 × 4.25 = ₹1,649.",
        "C: (350 × 0.98) × 3.00 = 343 × 3 = ₹1,029.",
        "D: (450 × 0.98) × 4.00 = 441 × 4 = ₹1,764; E: (600 × 0.96) × 3.00 = 576 × 3 = ₹1,728.",
        "Sum = 1425 + 1649 + 1029 + 1764 + 1728 = ₹7,595. Average = 7,595 / 5 = ₹1,519."
      ]
    },
    {
      id: 37,
      category: "Data Interpretation",
      barChart: PRODUCT_CHART,
      table: PRODUCT_LOSS_TABLE,
      prompt: "All the remaining products after loss have been completely sold. The average profit (in ₹) across the 5 products is:",
      options: ["435", "439", "445", "449"],
      correct: 1,
      steps: [
        "Calculate total cost = Units Purchased × CP for each product:",
        "A: 500 × 2.25 = 1125 (Sales 1425 → Profit 300). B: 400 × 2.75 = 1100 (Sales 1649 → Profit 549).",
        "C: 350 × 2.00 = 700 (Sales 1029 → Profit 329). D: 450 × 2.50 = 1125 (Sales 1764 → Profit 639).",
        "E: 600 × 2.25 = 1350 (Sales 1728 → Profit 378).",
        "Total Profit = 300 + 549 + 329 + 639 + 378 = ₹2,195. Average profit = 2,195 / 5 = ₹439."
      ]
    },
    {
      id: 38,
      category: "Data Interpretation",
      pieChart: PIE_DATA,
      prompt:
        "The male to female employee ratio in the HR department is 5 : 4. Given that the HR department has a total of 40 female employees, the number of employees in the Marketing department is:",
      options: ["60", "66", "70", "72"],
      correct: 2,
      steps: [
        "In HR, Male : Female = 5 : 4. Since Female = 40 (4 parts), Male = 50 (5 parts) ⇒ Total HR = 90 employees.",
        "From the pie chart, HR accounts for 22.5% of the company. Thus 22.5% of Total = 90 ⇒ Total employees = 90 / 0.225 = 400.",
        "Marketing is 17.5% of the company = 0.175 × 400 = 70 employees."
      ]
    },
    {
      id: 39,
      category: "Data Interpretation",
      pieChart: PIE_DATA,
      prompt:
        "Each department must have at least 5 female employees. Considering the 5 : 4 male to female ratio in the HR department and the total of 40 female employees in HR, the maximum number of female employees possible in the Marketing department is:",
      options: ["60", "65", "70", "75"],
      correct: 0,
      steps: [
        "Total company employees = 400 (from Q38), and total female employees = 30% of 400 = 120.",
        "HR already has 40 female employees.",
        "The other 4 departments (R&D, Account, Operations, Security) must each have at least 5 female employees ⇒ 4 × 5 = 20 minimum.",
        "Maximum females possible in Marketing = 120 - 40 - 20 = 60 (which is ≤ 70 total Marketing employees)."
      ]
    },

    // ==================== SECTION III: REASONING ABILITY (Q40 - Q50) ====================
    {
      id: 40,
      category: "Reasoning Ability",
      prompt:
        "In a hospital, there are seven patients P, Q, R, S, T, U and V (including children and men). They are admitted in three rooms—7, 8 and 9. At least two patients are in each room, and at least one child is in each room. R, who is a child, is not admitted in the room of P and T. U (man) is admitted in the room in which only Q is admitted. P (child) is admitted in room 7 with his father and T. V is admitted in room 9. T is the father of R but not of P.\nHow many children are there in the three rooms?",
      options: ["4", "3", "3 or 4", "Data inadequate"],
      correct: 2,
      steps: [
        "Room 8 (only U and Q): U is a man, and each room has at least 1 child ⇒ Q is a child (2 patients).",
        "Room 7 has P (child), P's father (man), and T (man) ⇒ since T is not P's father, S must be P's father (3 patients).",
        "Room 9 has V and R (since R is a child and not in Room 7 or Room 8) ⇒ 2 patients.",
        "Known children: P, Q, R (3). Known men: S, T, U (3). V's status (child or man) is unspecified, so total children = 3 or 4."
      ]
    },
    {
      id: 41,
      category: "Reasoning Ability",
      prompt:
        "Decide which conclusion(s) logically follow:\nStatements:\n1. Some hill is land.\n2. All land is plateau.\n3. A few lands are peaks.\n\nConclusions:\nI. Some peaks are hills.\nII. No peak is a hill.",
      options: [
        "Only conclusion I follows.",
        "Only conclusion II follows.",
        "Either conclusion I or II follows.",
        "Neither conclusion I nor II follows."
      ],
      correct: 2,
      steps: [
        "Some hill is land and a few lands are peaks. The peaks inside 'land' may or may not overlap with 'hill', so neither I nor II is individually certain.",
        "However, 'Some peaks are hills' (I) and 'No peak is a hill' (II) form a complementary Either/Or pair."
      ]
    },
    {
      id: 42,
      category: "Reasoning Ability",
      prompt: "Select the letter-cluster that replaces the question mark (?): CFM, GLR, KRW, OXB, ?",
      options: ["SDG", "SDH", "TDG", "TEG"],
      correct: 0,
      steps: [
        "1st letter shifts by +4: C(3) → G(7) → K(11) → O(15) → S(19).",
        "2nd letter shifts by +6 (wrap mod 26): F(6) → L(12) → R(18) → X(24) → 24+6=30 → D(4).",
        "3rd letter shifts by +5 (wrap mod 26): M(13) → R(18) → W(23) → B(2) → 2+5=7 → G(7).",
        "Next cluster = SDG."
      ]
    },
    {
      id: 43,
      category: "Reasoning Ability",
      prompt:
        "How many such pairs of letters are there in the word 'DELIBERATELY', which has as many letters between them as in the English alphabetical series? (Count both forward and backward directions.)",
      options: ["2", "3", "4", "5"],
      correct: 2,
      steps: [
        "Letter positions in DELIBERATELY (1..12): D(4) E(5) L(12) I(9) B(2) E(5) R(18) A(1) T(20) E(5) L(12) Y(25).",
        "Pair 1 (Forward): D(1)–E(2) → 0 letters between.",
        "Pair 2 (Backward): E(2)–B(5) → 2 letters between (B-C-D-E).",
        "Pair 3 (Backward): L(3)–E(10) → 6 letters between (E..F,G,H,I,J,K..L).",
        "Pair 4 (Forward): R(7)–T(9) → 1 letter between (R-S-T). Total = 4 pairs."
      ]
    },
    {
      id: 44,
      category: "Reasoning Ability",
      prompt:
        "Criteria for residential accommodation:\n" +
        "(i) worked ≥ 10 years with ≥ 4 years in HR\n" +
        "(ii) 3 to 5 family members\n" +
        "(iii) not owner/co-owner of a house\n" +
        "(iv) satisfies all except (i) and joined as a manager → refer to Director\n\n" +
        "Details: Sohum stays in a rented house with wife and 3 children. Born July 12, 1969. Joined as a manager and has worked for 9 years (5 years in HR). Not owner/co-owner of a house.",
      options: [
        "The employee is to be provided with accommodation.",
        "The employee is not to be provided with accommodation.",
        "The data is inadequate to take a decision.",
        "The case is to be referred to the Director."
      ],
      correct: 3,
      steps: [
        "Family members = Sohum + wife + 3 children = 5 members (satisfies ii: 3 to 5).",
        "Not owner/co-owner of a house (satisfies iii).",
        "Worked 9 years (< 10 years, so fails i), though 5 years in HR and joined as a manager → triggers condition (iv).",
        "Therefore, the case is to be referred to the Director."
      ]
    },
    {
      id: 45,
      category: "Reasoning Ability",
      prompt: "Select the option related to the third term in the same way as the second is to the first: T / C : 60 :: X / E : ?",
      options: ["120", "102", "201", "80"],
      correct: 0,
      steps: [
        "Alphabet positions: T = 20, C = 3 ⇒ 20 × 3 = 60.",
        "Apply the same rule to X / E: X = 24, E = 5 ⇒ 24 × 5 = 120."
      ]
    },
    {
      id: 46,
      category: "Reasoning Ability",
      prompt:
        "Statement: Rajan who is the technical team leader at XYZ company mostly insults their team member for even small mistakes.\n\n" +
        "Course of Action:\n" +
        "I. He should be fired from job immediately.\n" +
        "II. All the team members should also reply to him in the same sense and tone as Rajan does.",
      options: [
        "Only I follows",
        "Only II follows",
        "Neither I nor II follows",
        "Both I and II follow."
      ],
      correct: 2,
      steps: [
        "Course I is disproportionate without prior warning, feedback, or investigation.",
        "Course II encourages unprofessional retaliation and worsens workplace hostility.",
        "Hence, neither I nor II is an appropriate course of action."
      ]
    },
    {
      id: 47,
      category: "Reasoning Ability",
      visual: "mirror-q47",
      prompt: "Select the correct mirror image (A, B, C, or D shown below) when the mirror is held/placed at AB.",
      options: [
        "Option A (Mirrored S | И  and  Mirrored Z | Mirrored Q)",
        "Option B (Mirrored S | И  and  Mirrored Z | Unmirrored Q)",
        "Option C (Mirrored S | N  and  Mirrored Z | Mirrored Q)",
        "Option D (Unmirrored S | И  and  Unmirrored Z | Mirrored Q)"
      ],
      correct: 0,
      steps: [
        "With a vertical mirror AB on the right, left and right columns swap and every letter reflects horizontally.",
        "Top row (N | S) becomes (mirrored S | mirrored N = И).",
        "Bottom row (Q | Z) becomes (mirrored Z | mirrored Q with tail pointing down-left).",
        "Option A matches all four reflected letters accurately."
      ]
    },
    {
      id: 48,
      category: "Reasoning Ability",
      visual: "analogy-q48",
      prompt: "Select the option (A, B, C, or D shown below) in which the figure-pair shares the same relationship as the given pair.",
      options: [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      correct: 3,
      steps: [
        "Observe the given transformation: (1) The large center hexagon changes from filled to hollow; (2) the small top-right pentagon flips to top-left and changes from hollow to filled; (3) the small bottom-left triangle flips to bottom-right and changes from hollow to filled.",
        "Check Option D: large diamond changes from filled to hollow; small top-right hollow triangle moves to top-left filled; small bottom-left hollow circle moves to bottom-right filled.",
        "Options A, B, and C fail to invert the center shape's fill. Thus Option D matches."
      ]
    },
    {
      id: 49,
      category: "Reasoning Ability",
      prompt: "Select the number that can replace the question mark (?) in the series: 78, 156, 468, 1872, ?",
      options: ["9870", "9760", "9360", "9280"],
      correct: 2,
      steps: [
        "Multiply consecutive terms by 2, 3, 4, 5:",
        "78 × 2 = 156; 156 × 3 = 468; 468 × 4 = 1872.",
        "Next term = 1872 × 5 = 9360."
      ]
    },
    {
      id: 50,
      category: "Reasoning Ability",
      prompt: "Select the option related to the third number in the same way as the second is to the first: 140 : 25 :: 964 : ?",
      options: ["361", "72", "255", "124"],
      correct: 0,
      steps: [
        "Sum the digits of the first number and square the result:",
        "For 140: (1 + 4 + 0)² = 5² = 25.",
        "For 964: (9 + 6 + 4)² = 19² = 361."
      ]
    },

    // ==================== SECTION IV: PROGRAMMING HANDS-ON (Q51) ====================
    {
      id: 51,
      type: "coding",
      category: "Programming Hands-On",
      prompt:
        "Two girls are playing with Green (G), Yellow (Y), and Red (R) balls. Find the total number of ways to arrange all balls in a straight line so that NO two balls of the same type are next to each other.\n\n" +
        "Example 1: Input: G = 1, Y = 1, R = 0 → Arrangements: GY, YG → Output: 2\n" +
        "Example 2: Input: G = 1, Y = 1, R = 1 → Arrangements: GYR, YGR, YRG, RYG, GRY, RGY → Output: 6\n\n" +
        "Constraints: At each position there are up to 3 choices (G, Y, R) not matching the previous ball. Practice in C, C++, Java, Python, or Perl below.\n" +
        "Verification Check: For Input G = 2, Y = 1, R = 1, what is the exact valid count and memoized DP time complexity?",
      options: [
        "Output: 6 ways — Memoized DP time O(G × Y × R)",
        "Output: 4 ways — Exponential time O(3^N)",
        "Output: 8 ways — Linear time O(G + Y + R)",
        "Output: 12 ways — Memoized DP time O(G × Y × R)"
      ],
      correct: 0,
      templates: {
        Python:
          "def count_ways(g, y, r, last='', memo=None):\n" +
          "    if memo is None:\n" +
          "        memo = {}\n" +
          "    if g == 0 and y == 0 and r == 0:\n" +
          "        return 1\n" +
          "    key = (g, y, r, last)\n" +
          "    if key in memo:\n" +
          "        return memo[key]\n" +
          "    ways = 0\n" +
          "    if g > 0 and last != 'G':\n" +
          "        ways += count_ways(g - 1, y, r, 'G', memo)\n" +
          "    if y > 0 and last != 'Y':\n" +
          "        ways += count_ways(g, y - 1, r, 'Y', memo)\n" +
          "    if r > 0 and last != 'R':\n" +
          "        ways += count_ways(g, y, r - 1, 'R', memo)\n" +
          "    memo[key] = ways\n" +
          "    return ways\n\n" +
          "print(count_ways(1, 1, 1))",
        C:
          "#include <stdio.h>\n\n" +
          "long long countWays(int g, int y, int r, int last) {\n" +
          "    if (g == 0 && y == 0 && r == 0) return 1;\n" +
          "    long long ways = 0;\n" +
          "    if (g > 0 && last != 0) ways += countWays(g - 1, y, r, 0);\n" +
          "    if (y > 0 && last != 1) ways += countWays(g, y - 1, r, 1);\n" +
          "    if (r > 0 && last != 2) ways += countWays(g, y, r - 1, 2);\n" +
          "    return ways;\n" +
          "}\n\n" +
          "int main() {\n" +
          "    int g = 1, y = 1, r = 1;\n" +
          "    printf(\"%lld\\n\", countWays(g, y, r, -1));\n" +
          "    return 0;\n" +
          "}",
        "C++":
          "#include <iostream>\nusing namespace std;\n\n" +
          "long long countWays(int g, int y, int r, int last) {\n" +
          "    if (g == 0 && y == 0 && r == 0) return 1;\n" +
          "    long long ways = 0;\n" +
          "    if (g > 0 && last != 0) ways += countWays(g - 1, y, r, 0);\n" +
          "    if (y > 0 && last != 1) ways += countWays(g, y - 1, r, 1);\n" +
          "    if (r > 0 && last != 2) ways += countWays(g, y, r - 1, 2);\n" +
          "    return ways;\n" +
          "}\n\n" +
          "int main() {\n" +
          "    cout << countWays(1, 1, 1, -1) << endl;\n" +
          "    return 0;\n" +
          "}",
        Java:
          "public class Main {\n" +
          "    static long countWays(int g, int y, int r, int last) {\n" +
          "        if (g == 0 && y == 0 && r == 0) return 1;\n" +
          "        long ways = 0;\n" +
          "        if (g > 0 && last != 0) ways += countWays(g - 1, y, r, 0);\n" +
          "        if (y > 0 && last != 1) ways += countWays(g, y - 1, r, 1);\n" +
          "        if (r > 0 && last != 2) ways += countWays(g, y, r - 1, 2);\n" +
          "        return ways;\n" +
          "    }\n" +
          "    public static void main(String[] args) {\n" +
          "        System.out.println(countWays(1, 1, 1, -1));\n" +
          "    }\n" +
          "}",
        Perl:
          "use strict;\nuse warnings;\n\n" +
          "sub count_ways {\n" +
          "    my ($g, $y, $r, $last) = @_;\n" +
          "    return 1 if $g == 0 && $y == 0 && $r == 0;\n" +
          "    my $ways = 0;\n" +
          "    $ways += count_ways($g - 1, $y, $r, 'G') if $g > 0 && $last ne 'G';\n" +
          "    $ways += count_ways($g, $y - 1, $r, 'Y') if $y > 0 && $last ne 'Y';\n" +
          "    $ways += count_ways($g, $y, $r - 1, 'R') if $r > 0 && $last ne 'R';\n" +
          "    return $ways;\n" +
          "}\n\n" +
          "print count_ways(1, 1, 1, '') . \"\\n\";"
      },
      steps: [
        "Define recursive state f(g, y, r, last) = number of valid arrangements using g Green, y Yellow, and r Red remaining balls where the previously placed ball had color 'last'.",
        "Base case: when g == 0, y == 0, and r == 0, all balls are validly placed → return 1.",
        "Transition: try placing G (if g > 0 and last != 'G'), Y (if y > 0 and last != 'Y'), and R (if r > 0 and last != 'R'), summing their recursive counts.",
        "Memoize on (g, y, r, last) to optimize time complexity from exponential O(3^n) down to O(G × Y × R × 3). Sample check: f(1,1,0,'') = 2; f(1,1,1,'') = 6; f(2,1,1,'') = 6."
      ]
    }
  ];
})();
