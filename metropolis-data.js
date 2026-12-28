/* Evaluatrix Metropolis — Easy-English Learning Dojo, 6 Districts, 18 Tricks & 60 Hints */
(function () {
  window.__METROPOLIS_DATA__ = {
    fractions: [
      { frac: "1 / 2", pct: "50%" },
      { frac: "1 / 3", pct: "33.33%" },
      { frac: "1 / 4", pct: "25%" },
      { frac: "1 / 5", pct: "20%" },
      { frac: "1 / 6", pct: "16.67%" },
      { frac: "1 / 7", pct: "14.28%" },
      { frac: "1 / 8", pct: "12.5%" }
    ],
    ejoty: [
      { letter: "E", pos: 5 },
      { letter: "J", pos: 10 },
      { letter: "O", pos: 15 },
      { letter: "T", pos: 20 },
      { letter: "Y", pos: 25 }
    ],
    districts: [
      {
        id: 1,
        name: "Commerce Square",
        subtitle: "Easy Math & Ratio Basics (Q1–Q10)",
        landmark: "Central Trade Plaza",
        icon: "🏛️",
        start: 0,
        end: 10,
        keyword: "RATIO",
        scrambled: ["T", "O", "R", "I", "A"],
        cipherRiddle: "This compares two numbers, like 4 : 5 or boys to girls.",
        mapPos: { x: 160, y: 120 },
        tricks: [
          {
            id: "d1-t1",
            badge: "TRICK #1",
            category: "Basic Math",
            title: "Easy Profit % Trick",
            formula: "Profit % = (Profit / Cost Price) x 100",
            summary: "Always divide profit or loss by Cost Price (what you paid), never Selling Price. Make the numbers small like 4:5 first!",
            example: "Buy 10 pens for Rs.50, sell for Rs.60 -> 5 : 6 -> Profit is 1/5 = 20%.",
            letterDrops: ["R", "A"],
            drill: {
              prompt: "You buy 8 books for Rs.200 and sell all 8 for Rs.250. What is your Profit %?",
              options: ["20%", "25%", "30%", "15%"],
              correct: 1,
              explanation: "Cost : Sell = 200 : 250 = 4 : 5. You gained 1 part out of 4 -> 1/4 = 25%."
            }
          },
          {
            id: "d1-t2",
            badge: "TRICK #2",
            category: "Basic Math",
            title: "Big Cubes & Last Digit Trick",
            formula: "(a^3 + b^3) / (a^2 - ab + b^2) = a + b   |   7^n ends in 7, 9, 3, 1",
            summary: "When you see big cube numbers in a fraction like (a^3 + b^3) / (a^2 - ab + b^2), just add a + b! For powers of 7, the last digit repeats every 4 steps.",
            example: "(8.77^3 + 4.23^3)/(...) = 8.77 + 4.23 = 13  |  7^4 ends in 1.",
            letterDrops: ["T", "I"],
            drill: {
              prompt: "Find the quick answer: (6.4^3 + 3.6^3) / (6.4^2 - 6.4 * 3.6 + 3.6^2)",
              options: ["2.8", "10", "12.4", "100"],
              correct: 1,
              explanation: "Everything cancels out! Just add a + b = 6.4 + 3.6 = 10."
            }
          },
          {
            id: "d1-t3",
            badge: "TRICK #3",
            category: "Probability",
            title: "Rolling 2 Dice Shortcut",
            formula: "Total pairs = 36   |   For Sum 7 to 12: ways = 13 - Sum",
            summary: "Two dice give 36 total pairs. Sum 7 happens the most (6 ways = 1/6). For any sum from 7 to 12, just do 13 minus the sum!",
            example: "Sum 7 -> 6/36 = 1/6  |  Sum 9 -> (13 - 9)/36 = 4/36 = 1/9.",
            letterDrops: ["O"],
            drill: {
              prompt: "You roll two dice. What is the chance of getting a sum of 10?",
              options: ["1/12", "1/9", "5/36", "1/6"],
              correct: 0,
              explanation: "For sum 10: 13 - 10 = 3 ways -> 3/36 = 1/12."
            }
          }
        ]
      },
      {
        id: 2,
        name: "Lexicon Library",
        subtitle: "Words, Interest & Speed (Q11–Q20)",
        landmark: "Study Dome",
        icon: "📚",
        start: 10,
        end: 20,
        keyword: "PRIME",
        scrambled: ["M", "P", "E", "I", "R"],
        cipherRiddle: "A number bigger than 1 that can only be divided by 1 and itself, like 2, 3, 5, or 7.",
        mapPos: { x: 470, y: 105 },
        tricks: [
          {
            id: "d2-t1",
            badge: "TRICK #1",
            category: "Numbers",
            title: "Same Remainder Trick (HCF)",
            formula: "Subtract the numbers first, then take HCF!",
            summary: "Need the biggest number that leaves the SAME remainder? Subtract the given numbers from each other so the remainder disappears, then find the HCF.",
            example: "1305, 4665, 6905 -> gaps are 3360 & 2240 -> HCF = 1120.",
            letterDrops: ["P", "R"],
            drill: {
              prompt: "Biggest number that divides 43, 91, and 183 leaving the same remainder each time?",
              options: ["4", "8", "12", "16"],
              correct: 0,
              explanation: "Subtract pairs: 91-43=48, 183-91=92, 183-43=140. HCF(48, 92, 140) = 4."
            }
          },
          {
            id: "d2-t2",
            badge: "TRICK #2",
            category: "Percentages",
            title: "Two % Changes & Workers Trick",
            formula: "Total % = a + b + (a * b)/100   |   Workers1 x Days1 = Workers2 x Days2",
            summary: "Join two percentage changes in one easy formula. For work problems, fewer workers need more days (Workers x Days stays equal).",
            example: "+25% then -20% = 25 - 20 - 5 = 0%  |  6 men x 10 days = 4 men x 15 days.",
            letterDrops: ["I", "M"],
            drill: {
              prompt: "A shop raises a price by 20%, then cuts it by 20%. What is the final change?",
              options: ["0% (Same price)", "+4% Gain", "-4% Loss", "-2% Loss"],
              correct: 2,
              explanation: "20 - 20 + (20 * -20)/100 = -4% (a 4% drop)."
            }
          },
          {
            id: "d2-t3",
            badge: "TRICK #3",
            category: "English Grammar",
            title: "'Neither' & 'Either' Grammar Rule",
            formula: "Neither / Either / Each of + [Plural Noun] + [SINGLE Verb]",
            summary: "Even if the word after 'of' is plural (boys, books), 'neither' and 'either' mean ONE at a time — so always use 'is', 'was', or 'has'!",
            example: "'Neither of the boys WAS here' (never say 'were'!).",
            letterDrops: ["E"],
            drill: {
              prompt: "Pick the right word: Either of the two plans ___ good.",
              options: ["are", "were", "is", "have been"],
              correct: 2,
              explanation: "'Either of' always takes a single verb -> 'is'."
            }
          }
        ]
      },
      {
        id: 3,
        name: "Logic Observatory",
        subtitle: "Patterns, Words & Series (Q21–Q30)",
        landmark: "Sky Watch Tower",
        icon: "🔭",
        start: 20,
        end: 30,
        keyword: "LOGIC",
        scrambled: ["G", "I", "L", "C", "O"],
        cipherRiddle: "Clear step-by-step thinking used to solve puzzles and number patterns.",
        mapPos: { x: 760, y: 150 },
        tricks: [
          {
            id: "d3-t1",
            badge: "TRICK #1",
            category: "Number Patterns",
            title: "Number Pattern Gap Trick",
            formula: "Check the gap between neighbors, or check x2 / x3 jumps",
            summary: "Subtract each number from the next to see the gap. Small steady jumps mean adding; fast huge jumps mean multiplying!",
            example: "3, 6, 12, 24 -> x2 -> 48  |  2, 6, 12, 20, 30 -> +4, +6, +8, +10 -> 42.",
            letterDrops: ["L", "O"],
            drill: {
              prompt: "What comes next in this pattern: 5, 11, 19, 29, ?",
              options: ["39", "41", "43", "45"],
              correct: 1,
              explanation: "Gaps grow by 2: +6, +8, +10, so next is +12 -> 29 + 12 = 41."
            }
          },
          {
            id: "d3-t2",
            badge: "TRICK #2",
            category: "Vocabulary",
            title: "Break Big Words into Clues",
            formula: "Biblio = books  |  Entomo = insects  |  -logy = study of",
            summary: "Break long English words into small word parts to guess the meaning quickly and cross out wrong choices.",
            example: "Bibliophile = book lover  |  Entomology = study of insects.",
            letterDrops: ["G", "I"],
            drill: {
              prompt: "Which word means 'the study of insects'?",
              options: ["Etymology", "Entomology", "Ornithology", "Ecology"],
              correct: 1,
              explanation: "'Entomo' (insects) + 'logy' (study of) = Entomology."
            }
          },
          {
            id: "d3-t3",
            badge: "TRICK #3",
            category: "Coding & LCM",
            title: "E-J-O-T-Y Letter & Fast LCM Trick",
            formula: "E=5, J=10, O=15, T=20, Y=25   |   Step multiples of the biggest number",
            summary: "Remember E=5, J=10, O=15, T=20, Y=25 so you never count from A! For fast LCM, test the table of the biggest number.",
            example: "DOG = 4-15-7  |  LCM(12, 18, 24): try 24 (no), 48 (no), 72 (yes!).",
            letterDrops: ["C"],
            drill: {
              prompt: "If CAT is 3120 (A=1..Z=26), how do you write BAT?",
              options: ["2120", "2119", "3120", "1220"],
              correct: 0,
              explanation: "B=2, A=1, T=20 -> 2120."
            }
          }
        ]
      },
      {
        id: 4,
        name: "Syntax Tech Park",
        subtitle: "Directions & Python Basics (Q31–Q40)",
        landmark: "Tech Towers",
        icon: "💻",
        start: 30,
        end: 40,
        keyword: "CLASS",
        scrambled: ["S", "A", "C", "S", "L"],
        cipherRiddle: "A Python blueprint used to make objects that hold data and functions.",
        mapPos: { x: 740, y: 340 },
        tricks: [
          {
            id: "d4-t1",
            badge: "TRICK #1",
            category: "Directions",
            title: "Sun & Shadow Direction Trick",
            formula: "Morning Sun = East -> Shadow falls WEST  |  Evening Shadow = EAST",
            summary: "First find where the shadow falls (West in morning, East in evening). Match that side to Left or Right to know which way the person faces!",
            example: "Morning shadow to Vishal's LEFT -> West is left of North -> Vishal faces North!",
            letterDrops: ["C", "L"],
            drill: {
              prompt: "In the evening (sunset), Priya faces South. Her shadow falls to her:",
              options: ["Front", "Back", "Left", "Right"],
              correct: 2,
              explanation: "Evening sun is in the West, so shadows fall East. Facing South, East is on your LEFT."
            }
          },
          {
            id: "d4-t2",
            badge: "TRICK #2",
            category: "Python Basics",
            title: "Python Rounding (.5 Goes to Even)",
            formula: "round(x.5) -> picks the nearest EVEN whole number in Python 3",
            summary: "In Python 3, a .5 halfway number rounds to the nearest even number (2.5 -> 2, 3.5 -> 4). Also, dicts keep items in insertion order.",
            example: "print(round(2.5), round(3.5), round(-2.5)) -> 2 4 -2",
            letterDrops: ["A", "S"],
            drill: {
              prompt: "What does print(round(4.5), round(5.5)) show in Python 3?",
              options: ["5 6", "4 6", "4 5", "5 5"],
              correct: 1,
              explanation: "4.5 rounds to even 4, and 5.5 rounds to even 6 -> 4 6."
            }
          },
          {
            id: "d4-t3",
            badge: "TRICK #3",
            category: "Algorithms",
            title: "Climbing Stairs Step-by-Step",
            formula: "ways(n) = ways(n - 1) + ways(n - 2):  1, 2, 3, 5, 8, 13, 21...",
            summary: "To climb stairs taking 1 or 2 steps at a time, add the previous two answers together! Count up to your stair number.",
            example: "10 stairs -> 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 ways!",
            letterDrops: ["S"],
            drill: {
              prompt: "How many ways can you climb 6 stairs taking 1 or 2 steps at a time?",
              options: ["8", "13", "21", "12"],
              correct: 1,
              explanation: "Add the last two each time: 1, 2, 3, 5, 8, 13 -> 13 ways."
            }
          }
        ]
      },
      {
        id: 5,
        name: "Algorithm Harbour",
        subtitle: "OOP, Speed & Bitwise Tricks (Q41–Q50)",
        landmark: "Robotics Port",
        icon: "⚓",
        start: 40,
        end: 50,
        keyword: "STACK",
        scrambled: ["K", "T", "S", "C", "A"],
        cipherRiddle: "Like a pile of plates: the last thing put on top is the first thing taken off.",
        mapPos: { x: 450, y: 360 },
        tricks: [
          {
            id: "d5-t1",
            badge: "TRICK #1",
            category: "Python OOP",
            title: "'with' Block Exit Order (Reverse)",
            formula: "with A, B:  ->  Opens A, B  |  Closes B, A",
            summary: "When Python opens two items in one 'with' line, it opens A first then B, and closes them backwards: B closes first, then A!",
            example: "with C(1), C(2): prints in 1, in 2, body, out 2, out 1.",
            letterDrops: ["S", "T"],
            drill: {
              prompt: "In 'with File(1), File(2): pass', which file closes FIRST?",
              options: ["File(1)", "File(2)", "Both at the same time", "Neither closes"],
              correct: 1,
              explanation: "The last one opened closes first -> File(2) closes before File(1)."
            }
          },
          {
            id: "d5-t2",
            badge: "TRICK #2",
            category: "Bitwise Math",
            title: "Bit Shift & Tilde (~x) Trick",
            formula: "x << k = x * 2^k   |   ~x = -(x + 1)",
            summary: "Shifting left (<< k) multiplies x by 2^k. The tilde (~x) always equals -(x + 1) — just add 1 and make it negative!",
            example: "5 << 2 = 20  |  ~5 = -6  |  5 & 3 = 1",
            letterDrops: ["A", "C"],
            drill: {
              prompt: "What does print(3 << 2, ~7) print in Python?",
              options: ["6 -7", "12 -7", "12 -8", "6 -8"],
              correct: 2,
              explanation: "3 << 2 = 3 * 4 = 12, and ~7 = -(7 + 1) = -8."
            }
          },
          {
            id: "d5-t3",
            badge: "TRICK #3",
            category: "Speed & DSA",
            title: "Fast Search: List vs Dictionary",
            formula: "'x in list' -> Slow (checks one by one)  |  'x in dict/set' -> Instant O(1)",
            summary: "Lists search from start to end one item at a time. Dictionaries and sets use a smart hash lookup to jump straight to the answer!",
            example: "Use a set or dict instead of a list when checking 'if x in ...' inside loops.",
            letterDrops: ["K"],
            drill: {
              prompt: "Which check is the fastest (O(1) instant lookup) in Python?",
              options: ["x in my_list", "x in my_tuple", "x in my_dict", "x in my_string"],
              correct: 2,
              explanation: "Dictionaries (and sets) find items in 1 jump (O(1) average time)."
            }
          }
        ]
      },
      {
        id: 6,
        name: "Mainframe Citadel",
        subtitle: "Errors, DP & Python Rules (Q51–Q60)",
        landmark: "AI Core Tower",
        icon: "🏰",
        start: 50,
        end: 60,
        keyword: "GRAPH",
        scrambled: ["P", "H", "G", "A", "R"],
        cipherRiddle: "A map of points joined by lines, just like cities connected by roads.",
        mapPos: { x: 165, y: 335 },
        tricks: [
          {
            id: "d6-t1",
            badge: "TRICK #1",
            category: "Python Internals",
            title: "Why Custom Classes Fail in Sets",
            formula: "Writing __eq__ without __hash__  ==>  Cannot go into a set or dict!",
            summary: "If a class writes its own __eq__ rule without writing __hash__, Python blocks its objects from sets and dicts (TypeError)!",
            example: "len({P(1), P(1)}) gives TypeError: unhashable type: 'P'.",
            letterDrops: ["G", "R"],
            drill: {
              prompt: "Class Item only defines __eq__. What happens if you run s = {Item(1)}?",
              options: ["Set has 1 item", "Set has 0 items", "Raises TypeError (unhashable)", "Raises AttributeError"],
              correct: 2,
              explanation: "Without __hash__, Python marks the object unhashable and raises TypeError."
            }
          },
          {
            id: "d6-t2",
            badge: "TRICK #2",
            category: "Python Flow",
            title: "How try / except / else / finally Runs",
            formula: "No error -> try -> else -> finally   |   Error -> try -> except -> finally",
            summary: "The 'else' part runs ONLY when 'try' finishes with zero errors. The 'finally' part ALWAYS runs at the end no matter what!",
            example: "try: print('a') / except / else: print('c') / finally: print('d') -> a c d.",
            letterDrops: ["A", "P"],
            drill: {
              prompt: "In Python try / except / else / finally, when does 'else' run?",
              options: ["Every time", "Only if try crashes", "Only if try works with NO error", "Only after finally"],
              correct: 2,
              explanation: "'else' runs only when 'try' finishes cleanly without any error."
            }
          },
          {
            id: "d6-t3",
            badge: "TRICK #3",
            category: "DP & Security",
            title: "String Match & Random Hashes",
            formula: "LCS = matching letters in order   |   hash('abc') changes every run",
            summary: "LCS finds shared letters staying in the same order. Edit distance counts edits to turn one word into another. Python changes string hashes each run for safety.",
            example: "LCS('AGGTAB','GXTXAYB') = 'GTAB' (4)  |  hash('abc') is random per run.",
            letterDrops: ["H"],
            drill: {
              prompt: "Why does hash('abc') give a different number each time you start Python 3?",
              options: ["Decimal rounding bug", "Random PYTHONHASHSEED at startup", "Memory cleanup", "UTF-8 setting"],
              correct: 1,
              explanation: "Python picks a fresh random PYTHONHASHSEED each time it starts for security."
            }
          }
        ]
      }
    ],
    questionHints: {
      1: "Easy Profit Trick: Compare total Cost Price and Selling Price as a small ratio (Profit% = Profit / Cost Price x 100).",
      2: "Use Length - Width = 23 and 2(Length + Width) = 206 to get Length + Width = 103. Find both, then multiply!",
      3: "Two Dice Trick: Total pairs = 36. For sum 7 to 12, ways = 13 - sum. Then divide ways by 36!",
      4: "Grammar Check: Pick the simple present verb that matches an everyday habit ('trains' / 'believes').",
      5: "EJOTY Trick: Remember E=5, J=10, O=15, T=20, Y=25. Write each letter's number and join them together!",
      6: "Family Tree Tip: Draw parents above and children below, then check if it is from mother's or father's side.",
      7: "Big Cube Shortcut: Look closely! (a^3 + b^3) / (a^2 - ab + b^2) shrinks straight down to (a + b)!",
      8: "Last Digit Pattern: Powers of 7 repeat their last digit every 4 steps: 7, 9, 3, 1.",
      9: "First find the floor area (Length x Width), then multiply by the cost for 1 square meter.",
      10: "Word Clue: 'Biblio' means books and '-phile' means someone who loves them!",
      11: "Word Clue: 'Ephemeral' means something that lasts only a very short time.",
      12: "Same Remainder Trick: Subtract the numbers from each other first, then find the HCF of those gaps!",
      13: "Two % Changes: Use Net % = a + b + (a x b) / 100 with a = +25 and b = -20.",
      14: "Word Arrangement: Multiply the choices for each spot: 3 x 2 x 1 (or n!).",
      15: "2-Year Compound Interest at 10%: Effective rate = 10 + 10 + (10x10)/100 = 21%.",
      16: "Grammar Rule: 'Neither of + plural noun' ALWAYS uses a single verb (like 'is' or 'was')!",
      17: "Payment Tip: Add simple interest for the remaining years onto each yearly payment so they match the loan.",
      18: "Time & Speed Tip: Traveling 80 km more by train adds 20 minutes (1/3 hour) — compare train speed vs car speed!",
      19: "Gap Pattern: Subtract neighbors (+4, +6, +8, +10...) to spot what gets added next!",
      20: "Workers & Days: Fewer workers take more days. Keep (Workers x Days) equal on both sides!",
      21: "Odd One Out: Three grow above the ground on plants or trees; which one grows underground?",
      22: "Multiply Check: Look at what number each term is multiplied by to get the next one.",
      23: "Small Error % Trick: Use a + b + (a x b)/100 with a = +2% and b = +2%.",
      24: "Check each number in the list to see which one is NOT a prime number.",
      25: "Fast LCM: Check multiples of the biggest number (24, 48, 72...) until every number divides it evenly.",
      26: "Opposite Meaning: 'Commissioned' means officially started — look for a word that means stopped or ended.",
      27: "Grammar Check: Make sure the verb matches the subject and uses the right tense.",
      28: "Phrase Meaning: 'Once in a blue moon' describes something that happens very rarely!",
      29: "Word Clue: 'Entomo-' means insects and '-logy' means the study of something.",
      30: "Small Word Hint: When something rests on top of a flat table or shelf, use 'on'.",
      31: "Pair Match: A sedative calms down pain — find another pair where the first reduces the second.",
      32: "Read each sentence carefully to match the exact meaning and clean grammar.",
      33: "Common Sense Check: Can an ice cube stay frozen AND melt completely at the exact same time?",
      34: "Sentence Clue: Science depends on proof and testing, not blind guessing.",
      35: "Shadow Trick: Morning sun is in the East, so shadows fall West. Which way do you face if West is on your left?",
      36: "Python Inheritance: Changing B.x = 2 gives B its own x without changing A.x.",
      37: "Python Dict Order: Deleting 'a' removes it; adding 'a' back puts it at the very END of the dict!",
      38: "Python Rounding: round(x.5) rounds to the nearest EVEN whole number (2.5 -> 2, 3.5 -> 4)!",
      39: "Sliding Window: Keep track of seen letters; when a letter repeats in 'dvdf', move the start past the first one!",
      40: "Stairs Pattern: Add the last two answers together: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89.",
      41: "Tuple Tip: You cannot swap items in a tuple, but if a list lives inside a tuple, that list can still change!",
      42: "'with' Order: 'with C(1), C(2):' enters 1 then 2, and exits backwards: 2 first, then 1!",
      43: "Bitwise Trick: x << k multiplies x by 2^k, and ~x always gives -(x + 1)!",
      44: "Speed Rule: Lists check items one by one (slow O(n)); dicts jump straight to the key (instant O(1)).",
      45: "Decorator Tip: @classmethod gets 'cls' first; @staticmethod gets NO automatic first argument.",
      46: "Descriptor Tip: Any helper class with __get__ (or __set__) controls how an attribute is read.",
      47: "Abstract Class Tip: You cannot create an object from an abstract class until its missing methods are written.",
      48: "Subarray Minimums: List every group of neighbors in [3, 1, 2, 4], find the smallest in each, and add them up!",
      49: "Python Scope Trap: Because 'x = 2' is assigned inside f(), Python treats x as local everywhere inside f()!",
      50: "Itertools Tip: accumulate('*', ...) keeps multiplying; count(5, 2) counts up by 2: 5, 7, 9...",
      51: "Counting Formula: nCr = n! / (r!(n-r)!) picks groups (order doesn't matter); nPr counts ordered lines.",
      52: "Common Letters: Find matching letters in the same left-to-right order between 'AGGTAB' and 'GXTXAYB' (G-T-A-B).",
      53: "Set Rule: If a class defines __eq__ without __hash__, Python blocks putting it inside a set!",
      54: "Palindrome Check: Look outward from each letter (or pair) in 'babad' to find the longest mirror word.",
      55: "List Tip: append(x) adds x as ONE single item; extend(list2) opens list2 and adds each item inside.",
      56: "try/except/else/finally: 'else' runs ONLY if there was NO error; 'finally' ALWAYS runs!",
      57: "Metaclass Tip: __new__ runs when class Foo is built and attaches 'tag' = lowercase class name!",
      58: "Word Change Count: Count the fewest insert/delete/replace steps to turn 'horse' into 'ros'.",
      59: "Set Error Trap: P defines __eq__ without __hash__ — what happens when you put P(1) inside {P(1)}?",
      60: "Hash Security: Python picks a random PYTHONHASHSEED each time it starts, so string hashes change every run!"
    }
  };
})();
