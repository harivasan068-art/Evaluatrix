/* Evaluatrix Academy — Aptitude Basics & Speed-Tricks Dojo (18 Power-Ups + 60 Trick Scrolls) */
(function () {
  window.__EVALUATRIX_DOJO_DATA__ = {
    fractions: [
      { frac: "1 / 2", pct: "50%", dec: "0.50" },
      { frac: "1 / 3", pct: "33.33%", dec: "0.33" },
      { frac: "1 / 4", pct: "25%", dec: "0.25" },
      { frac: "1 / 5", pct: "20%", dec: "0.20" },
      { frac: "1 / 6", pct: "16.67%", dec: "0.17" },
      { frac: "1 / 7", pct: "14.28%", dec: "0.14" },
      { frac: "1 / 8", pct: "12.5%", dec: "0.125" }
    ],
    ejoty: [
      { letter: "E", pos: 5 },
      { letter: "J", pos: 10 },
      { letter: "O", pos: 15 },
      { letter: "T", pos: 20 },
      { letter: "Y", pos: 25 }
    ],
    tricks: [
      // ==================== QUANTITATIVE (7) ====================
      {
        id: "trick-1",
        category: "Quantitative",
        badge: "QUANT #1",
        title: "Profit / Loss Ratio Shortcut",
        formula: "Gain% = ((SP - CP) / CP) * 100  |  Flip ratio if CP/SP given",
        summary: "Always compare Profit or Loss against Cost Price (CP), not Selling Price. Reduce CP : SP to lowest integers first!",
        example: "Bought 10 pens for Rs.50, sold for Rs.60 -> Ratio 5:6 -> Gain 1/5 = 20%.",
        drill: {
          prompt: "Bought 8 notebooks for Rs.200 and sold all 8 for Rs.250. Quick Gain %?",
          options: ["20%", "25%", "30%", "15%"],
          correct: 1,
          explanation: "CP : SP = 200 : 250 = 4 : 5 -> Gain is 1/4 = 25%."
        }
      },
      {
        id: "trick-2",
        category: "Quantitative",
        badge: "QUANT #2",
        title: "Successive % Change Formula",
        formula: "Net % = a + b + (a * b) / 100",
        summary: "Combine two back-to-back % changes (or area side errors: a = b = e%) into a single multiplier instantly.",
        example: "+25% then -20% -> 25 - 20 + (25 * -20)/100 = 5 - 5 = 0% net change!",
        drill: {
          prompt: "A price increases by 20% and then decreases by 20%. Net % change?",
          options: ["0% (No change)", "+4% Gain", "-4% Loss", "-2% Loss"],
          correct: 2,
          explanation: "20 - 20 + (20 * -20)/100 = -400/100 = -4% (4% loss)."
        }
      },
      {
        id: "trick-3",
        category: "Quantitative",
        badge: "QUANT #3",
        title: "Unit Digit Cyclicity (Mod 4 Rule)",
        formula: "n mod 4 -> remainder r (use r = 4 if remainder is 0)",
        summary: "Last digits of powers repeat every 4 steps (7 -> 9 -> 3 -> 1). Divide exponent by 4 and check the remainder.",
        example: "7^4 has 4 mod 4 = 0 -> look at 7^4 = 2401 -> unit digit is 1.",
        drill: {
          prompt: "What is the unit digit of 7^23?",
          options: ["1", "3", "7", "9"],
          correct: 1,
          explanation: "23 mod 4 = 3 -> 7^3 = 343 -> unit digit is 3."
        }
      },
      {
        id: "trick-4",
        category: "Quantitative",
        badge: "QUANT #4",
        title: "HCF Same-Remainder Differences",
        formula: "N = HCF(|b - a|, |c - b|, |c - a|)",
        summary: "To find the greatest divisor leaving the SAME unknown remainder for a, b, c, subtract the pairs to cancel the remainder!",
        example: "Dividing 1305, 4665, 6905 -> HCF(3360, 2240, 5600) = 1120.",
        drill: {
          prompt: "Greatest number dividing 43, 91, and 183 leaving the same remainder each time?",
          options: ["4", "8", "12", "16"],
          correct: 0,
          explanation: "Differences: 91-43 = 48, 183-91 = 92, 183-43 = 140 -> HCF(48, 92, 140) = 4."
        }
      },
      {
        id: "trick-5",
        category: "Quantitative",
        badge: "QUANT #5",
        title: "Two-Dice Sum Pyramid (36 Outcomes)",
        formula: "Sum 2..12 counts: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1  (out of 36)",
        summary: "Sum = 7 peaks at 6/36 = 1/6. For any sum S <= 7, count = S - 1; for S >= 7, count = 13 - S.",
        example: "Sum = 7 -> 6 ways out of 36 -> Probability = 6/36 = 1/6.",
        drill: {
          prompt: "Two fair dice are rolled. What is the probability of getting a sum of 10?",
          options: ["1/12", "1/9", "5/36", "1/6"],
          correct: 0,
          explanation: "For sum 10: 13 - 10 = 3 ways -> (4,6), (5,5), (6,4) -> 3/36 = 1/12."
        }
      },
      {
        id: "trick-6",
        category: "Quantitative",
        badge: "QUANT #6",
        title: "Man-Days Constant Effort",
        formula: "M1 * D1 = M2 * D2   (Inverse Proportion)",
        summary: "More workers finish the same job in fewer days. Multiply initial Men * Days, then divide by the new Men count.",
        example: "6 men * 10 days = 60 man-days -> 4 men take 60 / 4 = 15 days.",
        drill: {
          prompt: "12 workers build a wall in 15 days. How many days will 9 workers take?",
          options: ["18 days", "20 days", "22 days", "24 days"],
          correct: 1,
          explanation: "12 * 15 = 180 man-days -> 180 / 9 = 20 days."
        }
      },
      {
        id: "trick-7",
        category: "Quantitative",
        badge: "QUANT #7",
        title: "Algebraic Cube Identity (a^3 + b^3)",
        formula: "(a^3 + b^3) / (a^2 - ab + b^2) = a + b",
        summary: "Never cube messy decimals! Spot the hidden (a^2 - ab + b^2) denominator that cancels out everything except (a + b).",
        example: "(8.77^3 + 4.23^3) / (8.77^2 - 8.77*4.23 + 4.23^2) = 8.77 + 4.23 = 13.",
        drill: {
          prompt: "Evaluate (6.4^3 + 3.6^3) / (6.4^2 - 6.4 * 3.6 + 3.6^2):",
          options: ["2.8", "10", "12.4", "100"],
          correct: 1,
          explanation: "Matches (a^3 + b^3) / (a^2 - ab + b^2) = a + b = 6.4 + 3.6 = 10."
        }
      },

      // ==================== LOGICAL & VERBAL (5) ====================
      {
        id: "trick-8",
        category: "Logical & Verbal",
        badge: "LOGIC #1",
        title: "EJOTY Letter Coding Anchor",
        formula: "E = 5  |  J = 10  |  O = 15  |  T = 20  |  Y = 25",
        summary: "Never count A-B-C from 1! Jump from the nearest 5-step anchor (E, J, O, T, Y) to get A=1..Z=26 in 1 second.",
        example: "DOG -> D(4), O(15), G(7) = 4157  |  CAT -> C(3), A(1), T(20) = 3120.",
        drill: {
          prompt: "If CAT is coded as 3120 (A=1..Z=26), how is BAT coded?",
          options: ["2120", "2119", "3120", "1220"],
          correct: 0,
          explanation: "B=2, A=1, T=20 -> concatenated code = 2120."
        }
      },
      {
        id: "trick-9",
        category: "Logical & Verbal",
        badge: "LOGIC #2",
        title: "Morning / Evening Shadow Compass",
        formula: "Morning Sun = East -> Shadows fall WEST  |  Evening = EAST",
        summary: "Fix the shadow direction first (Morning = West), check whose left/right it matches, then determine which way they face!",
        example: "Morning shadow to B's LEFT -> B faces NORTH (left of North is West) -> facing A means A faces SOUTH.",
        drill: {
          prompt: "One evening at sunset, Priya faces South. Her shadow falls to her:",
          options: ["Front", "Back", "Left", "Right"],
          correct: 2,
          explanation: "Evening sun is West -> shadow falls East. Facing South, East is to your LEFT."
        }
      },
      {
        id: "trick-10",
        category: "Logical & Verbal",
        badge: "VERBAL #1",
        title: "'Neither / Either' Singular Verb Rule",
        formula: "Neither / Either / Each of + [Plural Noun] + [SINGULAR Verb]",
        summary: "Ignore the plural noun after 'of'—the true subject is 'Neither' or 'Each' (one at a time), so use 'is / was / has'.",
        example: "'Neither of the boys WAS present' (NOT 'were'!).",
        drill: {
          prompt: "Fill the blank: Either of the two proposals ___ acceptable.",
          options: ["are", "were", "is", "have been"],
          correct: 2,
          explanation: "'Either of + plural noun' takes a singular verb -> 'is'."
        }
      },
      {
        id: "trick-11",
        category: "Logical & Verbal",
        badge: "VERBAL #2",
        title: "Greek & Latin Word Roots",
        formula: "Biblio (books)  |  Entomo (insects)  |  Ephemeral (short-lived)",
        summary: "Decode unfamiliar one-word substitutions by splitting prefixes & roots: '-phile' (lover), '-logy' (study), 'epi-' (upon).",
        example: "Bibliophile = book lover  |  Entomology = study of insects.",
        drill: {
          prompt: "Choose the one-word substitution for 'one who loves books':",
          options: ["Philanthropist", "Bibliophile", "Polyglot", "Entomologist"],
          correct: 1,
          explanation: "'Biblio' (books) + 'phile' (lover) = Bibliophile."
        }
      },
      {
        id: "trick-12",
        category: "Logical & Verbal",
        badge: "LOGIC #3",
        title: "Number Series Difference Ladders",
        formula: "Check Δ1 (adjacent diffs) -> then check Δ2 or multipliers",
        summary: "If terms rise gradually (2, 6, 12, 20, 30), subtract neighbors (+4, +6, +8, +10). If they explode, test ×2, ×3.",
        example: "2, 6, 12, 20, 30 -> diffs +4, +6, +8, +10 -> next +12 = 42.",
        drill: {
          prompt: "Find the next term in the series: 5, 11, 19, 29, ?",
          options: ["39", "41", "43", "45"],
          correct: 1,
          explanation: "Differences are +6, +8, +10 -> next difference is +12 -> 29 + 12 = 41."
        }
      },

      // ==================== PYTHON & DSA (6) ====================
      {
        id: "trick-13",
        category: "Python & DSA",
        badge: "PYTHON #1",
        title: "Banker's Rounding (round(2.5) == 2)",
        formula: "round(x.5) -> rounds to NEAREST EVEN integer in Python 3",
        summary: "Python 3 avoids statistical bias on exact .5 ties by snapping to the even neighbor (2.5 -> 2, 3.5 -> 4, -2.5 -> -2).",
        example: "print(round(2.5), round(3.5), round(-2.5)) -> 2 4 -2",
        drill: {
          prompt: "What does print(round(4.5), round(5.5)) output in Python 3?",
          options: ["5 6", "4 6", "4 5", "5 5"],
          correct: 1,
          explanation: "4.5 snaps to even 4; 5.5 snaps to even 6 -> 4 6."
        }
      },
      {
        id: "trick-14",
        category: "Python & DSA",
        badge: "PYTHON #2",
        title: "LIFO Context Managers ('with')",
        formula: "with A, B:  ->  __enter__ A, B  |  __exit__ B, A (LIFO)",
        summary: "Multiple context managers in a single 'with' statement act like a stack: last opened is first closed!",
        example: "with C(1), C(2): prints 'in 1', 'in 2', body, then 'out 2', 'out 1'.",
        drill: {
          prompt: "In 'with File(1), File(2): pass', which __exit__ runs FIRST?",
          options: ["File(1)", "File(2)", "Both simultaneously", "Neither runs"],
          correct: 1,
          explanation: "Context managers exit in LIFO (reverse) order, so File(2) closes before File(1)."
        }
      },
      {
        id: "trick-15",
        category: "Python & DSA",
        badge: "PYTHON #3",
        title: "Bitwise Shifts & Invert (~x)",
        formula: "x << k = x * 2^k   |   x >> k = x // 2^k   |   ~x = -(x + 1)",
        summary: "Bitwise NOT (~x) flips all two's-complement bits, which always equals -(x + 1). Left shift by 2 multiplies by 4.",
        example: "5 << 2 = 20  |  ~5 = -6  |  5 & 3 = 1 (0b101 & 0b011 = 0b1).",
        drill: {
          prompt: "What is the output of print(3 << 2, ~7) in Python?",
          options: ["6 -7", "12 -7", "12 -8", "6 -8"],
          correct: 2,
          explanation: "3 << 2 = 3 * 4 = 12, and ~7 = -(7 + 1) = -8."
        }
      },
      {
        id: "trick-16",
        category: "Python & DSA",
        badge: "PYTHON #4",
        title: "Unhashable Custom Classes",
        formula: "Defining __eq__ without __hash__  ==>  __hash__ = None",
        summary: "To protect hash invariants, Python disables hashing whenever a class overrides __eq__ unless __hash__ is also defined.",
        example: "{P(1), P(1)} raises TypeError: unhashable type: 'P'!",
        drill: {
          prompt: "Class Item defines __eq__ only. What happens on s = {Item(1)}?",
          options: ["Set has 1 item", "Set has 0 items", "Raises TypeError (unhashable)", "Raises AttributeError"],
          correct: 2,
          explanation: "Overriding __eq__ sets __hash__ = None, so Item cannot go into a set or dict."
        }
      },
      {
        id: "trick-17",
        category: "Python & DSA",
        badge: "DSA #1",
        title: "Climbing Stairs Fibonacci DP",
        formula: "ways(n) = ways(n - 1) + ways(n - 2),  ways(1)=1, ways(2)=2",
        summary: "To reach step n with 1- or 2-step jumps, add ways to reach n-1 and n-2. It is Fibonacci shifted by 1 index!",
        example: "n = 1..10 -> 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 -> 10 stairs = 89 ways.",
        drill: {
          prompt: "How many ways can you climb 6 stairs taking 1 or 2 steps at a time?",
          options: ["8", "13", "21", "12"],
          correct: 1,
          explanation: "Sequence: 1, 2, 3, 5, 8, 13 -> ways(6) = 8 + 5 = 13."
        }
      },
      {
        id: "trick-18",
        category: "Python & DSA",
        badge: "DSA #2",
        title: "List O(n) vs Dict O(1) Lookup",
        formula: "'x in my_list' -> O(n) linear   |   'x in my_dict' -> O(1) hash",
        summary: "Lists check elements one-by-one from index 0 (O(n)), while dicts and sets hash the key straight to a bucket in O(1) avg.",
        example: "Replace 'if x in big_list' with a set/dict for an instant 1000x speedup.",
        drill: {
          prompt: "Which membership check runs in O(1) average time in Python?",
          options: ["x in my_list", "x in my_tuple", "x in my_dict", "x in my_string"],
          correct: 2,
          explanation: "Dictionaries (and sets) use hash tables for O(1) average lookup; sequences scan in O(n)."
        }
      }
    ],
    // In-Quiz Trick Scroll Hints mapped by Evaluatrix Q# (1..60)
    questionHints: {
      1: "Profit/Loss Ratio Shortcut: Compare total CP and total SP as a simple ratio (Gain% = Gain / CP × 100).",
      2: "Use L - B = 23 and 2(L + B) = 206 ⇒ find L + B = 103, then solve L and B to multiply Area = L × B.",
      3: "Two-Dice Sum Pyramid: Total outcomes = 36; counts for sums 2..12 go 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1.",
      4: "Grammar / Tense check: Look for present-habit consistency ('trains' / 'believes').",
      5: "EJOTY Letter Coding: E=5, J=10, O=15, T=20, Y=25 — find each letter's 1–26 index and concatenate!",
      6: "Family Tree Shortcut: Sketch generation levels vertically; check maternal vs. paternal link.",
      7: "Algebraic Cube Identity: Spot (a³ + b³) / (a² - ab + b²) — it simplifies directly to (a + b)!",
      8: "Unit Digit Cyclicity (Mod 4): Powers of 7 end in 7, 9, 3, 1 every 4 steps.",
      9: "Area = Length × Breadth (in m²), then multiply directly by the per-m² rate.",
      10: "Word Root Trick: 'Biblio' = books, '-phile' = lover!",
      11: "Root Hint: 'Ephemeral' comes from Greek 'epi + hemera' (for a day) — think short-lived.",
      12: "HCF Same-Remainder Trick: Take HCF(|b - a|, |c - b|, |c - a|) so the unknown remainder cancels!",
      13: "Successive % Change: Net % = a + b + (a × b) / 100 with a = +25 and b = -20.",
      14: "Permutation Slot Trick: Distinct n letters arrange in n! ways ([3] × [2] × [1]).",
      15: "Compound Interest 2-Yr Shortcut: Effective 2-yr CI at 10% = 10 + 10 + (10×10)/100 = 21%.",
      16: "'Neither / Either' Rule: 'Neither of + plural noun' ALWAYS takes a singular verb!",
      17: "Installment Shortcut: Let each installment = x; equate x(1 + 2R/100) + x(1 + R/100) + x to total debt + interest (or check SI on each payment).",
      18: "Time-Speed Split: Increasing train distance by 80 km adds 20 min (1/3 hr) — compare speeds of train vs. car!",
      19: "Difference Ladder: Subtract consecutive terms (+4, +6, +8, +10...) — or spot n(n+1)!",
      20: "Man-Days Constant Effort: Use M₁ × D₁ = M₂ × D₂ (more/fewer workers scales inversely).",
      21: "Category Check: Three items grow as tree/plant fruits above ground; which one is a tuber?",
      22: "Multiplier Check: Look at the ratio between each term and the previous term.",
      23: "Successive % Area Error: Use a + b + ab/100 with a = +2 and b = +2 (or ~2× error).",
      24: "Number Property Check: Test primality across all numbers in the list.",
      25: "LCM Trick: Start with multiples of the largest number (24, 48, 72...) until all numbers divide it.",
      26: "Antonym Hint: 'Commissioned' means officially started/activated — look for stopped/ended.",
      27: "Grammar Rule: Check subject-verb agreement and proper tense/preposition pairing.",
      28: "Idiom Meaning: A blue moon is an extra full moon that appears only rarely!",
      29: "Word Root Trick: 'Entomo-' means insect (think entomology) and '-logy' means study.",
      30: "Preposition Hint: Resting on top of a flat surface uses 'on'.",
      31: "Analogy Relationship: A sedative is used to relieve pain — find the matching remedy/cause pair.",
      32: "Read carefully for exact logical meaning and grammar consistency.",
      33: "Logical Truth Test: Think physically — can an ice cube both be frozen AND completely melted at once?",
      34: "Context Clue: Science relies on testable proof rather than blind belief.",
      35: "Morning Shadow Compass: Morning sun is East → shadows fall WEST. Whose left is West?",
      36: "Python Class Inheritance: Assigning B.x = 2 creates a new attribute on B without mutating A.x.",
      37: "Python 3.7+ Dict Order: Deleting 'a' removes it from insertion order; re-inserting 'a' puts it at the END!",
      38: "Banker's Rounding: Python 3 round(x.5) snaps to the nearest EVEN integer!",
      39: "Sliding Window: Track seen characters' latest indices; when 'd' repeats in 'dvdf', slide left past the first 'd'!",
      40: "Climbing Stairs Fibonacci DP: ways(n) = ways(n-1) + ways(n-2) → 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...",
      41: "Tuple Immutability Rule: Tuples hold fixed object references, not frozen contents of nested objects like lists.",
      42: "LIFO Context Managers: 'with C(1), C(2):' enters 1→2 and exits in reverse stack order 2→1!",
      43: "Bitwise & Invert Trick: x << k = x * 2^k, and ~x = -(x + 1)!",
      44: "Lookup Complexity: Lists scan linearly O(n); dicts hash straight to the key in O(1) average.",
      45: "Decorator Rule: @classmethod receives 'cls' as first arg; @staticmethod receives no implicit first arg.",
      46: "Data Descriptor Priority: A descriptor defining __get__ (or __set__) overrides the instance __dict__!",
      47: "ABC Rule: Abstract base classes with @abstractmethod cannot be instantiated directly until implemented.",
      48: "Subarray Minimums: List all contiguous subarrays of [3, 1, 2, 4] or count each element's span as minimum!",
      49: "Python Scoping Trap: Assigning 'x = 2' anywhere inside f() marks x as LOCAL for the entire function body!",
      50: "Itertools Trick: accumulate with '*' computes running products [1, 2, 6, 24]; count(5, 2) steps 5, 7, 9...",
      51: "Combinatorics Formula: nCr = n! / (r!(n-r)!) and nPr = n! / (n-r)!.",
      52: "LCS DP: Match common characters in order between 'AGGTAB' and 'GXTXAYB' (G-T-A-B).",
      53: "Hashing Rule: Overriding __eq__ without __hash__ sets __hash__ = None (instances become unhashable).",
      54: "Expand Around Center: Check odd/even palindrome centers in 'babad' ('bab' or 'aba').",
      55: "List Mutation: append(x) adds x as ONE element; extend(iterable) unpacks elements into the list.",
      56: "Try/Except/Else/Finally: 'else' runs ONLY if no exception occurred; 'finally' ALWAYS runs!",
      57: "Metaclass __new__: Intercepts class creation and injects 'tag' = class name lowercased onto Foo!",
      58: "Levenshtein Edit Distance: Count min insert/delete/replace ops to turn 'horse' → 'ros' (h→r? or delete h, replace r→r, remove s/e).",
      59: "Unhashable Set Trap: P defines __eq__ without __hash__ — what happens when you put P(1) into a set { ... }?",
      60: "PYTHONHASHSEED: Since Python 3.3, string hashes are randomized per process startup for security!"
    }
  };
})();
