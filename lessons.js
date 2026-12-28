// Question IDs refer to the original Evaluatrix bank in questions.js.
window.pathLessons = {
  logic: [
    {
      title: "Spot the odd one out",
      intro: "Look for a property shared by all but one item. Say the rule aloud before picking an answer.",
      rules: [
        "For words, compare categories and uses. For numbers, test evenness, divisibility and prime factors.",
        "A prime is a whole number greater than 1 with exactly two positive factors, 1 and itself."
      ],
      example: "Which number belongs in a different group among 9, 16, 22 and 25?",
      steps: [
        "9 = 3 × 3, 16 = 4 × 4 and 25 = 5 × 5. These are perfect squares.",
        "22 falls between 16 and 25. No whole number squared equals 22, so it is the odd one out."
      ],
      ids: [21, 24]
    },
    {
      title: "Read number patterns",
      intro: "A series is a row of numbers. Comparing neighbours often reveals the next step.",
      rules: [
        "Subtract each number from the next. If the differences change, look for a pattern in those differences.",
        "For fast growth, try dividing each number by the previous nonzero number. Test your rule across the entire row."
      ],
      example: "What follows 5, 8, 13, 20?",
      steps: [
        "The jumps are +3, +5 and +7. Each jump grows by 2.",
        "The next jump is +9, giving 20 + 9 = 29."
      ],
      ids: [22, 19]
    },
    {
      title: "Decode letters and numbers",
      intro: "A coding puzzle asks you to infer a rule from an example and apply it to new letters.",
      rules: [
        "Start with alphabet positions from A = 1 to Z = 26. J = 10 and T = 20 make useful checkpoints.",
        "Check whether the example joins the digits or adds the values. Keep the original letter order unless the example reverses it."
      ],
      example: "If BAG becomes 217, what does JAM become?",
      steps: [
        "B, A and G have positions 2, 1 and 7. Joining them gives 217.",
        "J = 10, A = 1 and M = 13. Join 10 | 1 | 13 to get 10113."
      ],
      ids: [5]
    },
    {
      title: "Map relationships and directions",
      intro: "Draw the information from the viewpoint of the person named in the question.",
      rules: [
        "For family puzzles, begin with the reference person and trace one link at a time. Maternal means on the mother's side.",
        "On a compass, put north at the top and east on the right. Turn your sketch to match the person's view.",
        "In standard direction puzzles, morning sun comes from the east and evening sun from the west. Shadows point away from the sun."
      ],
      example: "Your father's sister faces the evening sun. Who is she to you and what direction is on her right?",
      steps: [
        "Follow the link from you to your father and then to his sister. She is your paternal aunt.",
        "She faces west. Turn a west-pointing arrow a quarter turn clockwise to find her right, which is north."
      ],
      ids: [6, 35]
    },
    {
      title: "Check whether a claim is possible",
      intro: "An unusual event may still be possible. Look for a direct conflict between the facts.",
      rules: [
        "Underline timing words such as already, before and still.",
        "Use never only if no example can satisfy all the facts. A single counterexample is enough to rule out always."
      ],
      example: "A box contains only blue pens. Can I take a red pen from it without changing its contents first?",
      steps: [
        "Only blue pens means the box contains zero red pens.",
        "Taking a red pen requires at least one. The two conditions conflict, so this is impossible."
      ],
      ids: [33]
    }
  ],
  python: [
    {
      title: "Trace lists, tuples and dictionaries",
      intro: "Trace Python 3.7+ code on paper. Draw a fresh row after each change to a collection.",
      rules: [
        "A list holds ordered items. append adds one object and extend adds each item from an iterable, such as a string.",
        "A tuple holds fixed references. A list inside a tuple can still change.",
        "A dictionary stores key and value pairs in insertion order. Deleting and reinserting a key puts it last."
      ],
      example: "Start with a = [0]. Run a.append([1, 2]) and then a.extend([3, 4]). What is len(a)?",
      steps: [
        "After append, a is [0, [1, 2]]. The inner list occupies one slot.",
        "After extend, a is [0, [1, 2], 3, 4]. Count the outer slots to get 4."
      ],
      ids: [55, 41, 37]
    },
    {
      title: "Round numbers and read binary",
      intro: "For output questions, work out each argument of print separately and keep the results in order.",
      rules: [
        "With no second argument, round chooses the nearest integer. An exact tie goes to the even neighbour.",
        "In binary, digits from right to left represent 1, 2, 4, 8 and so on. bin shows binary digits after a 0b prefix.",
        "AND (&) keeps shared 1 bits. XOR (^) keeps differing bits. A left shift by k multiplies by 2 to the power k. For integers, ~n equals −n − 1."
      ],
      example: "What does print(round(4.5), 6 & 2, 6 ^ 2) display?",
      steps: [
        "4.5 is halfway between 4 and 5. The even choice is 4.",
        "Write 6 as 110 and 2 as 010. Shared bits give 010, or 2. Differing bits give 100, or 4.",
        "The output is 4 2 4."
      ],
      ids: [38, 43]
    },
    {
      title: "Follow function scope and exceptions",
      intro: "Inside a function, identify local names first. Then trace which lines run when an operation fails.",
      rules: [
        "Assignment to a name anywhere in a function normally makes it local throughout. Reading it before assignment raises UnboundLocalError. global and nonlocal can change the scope.",
        "try runs first. A matching except handles an error. else runs when try finishes normally. finally runs on the way out.",
        "A with statement calls __enter__ on entry and __exit__ on exit. Nested resources exit in reverse order."
      ],
      example: "A try block divides 7 by 0. A matching except prints 'retry', else prints 'done' and finally prints 'end'. What appears?",
      steps: [
        "Division raises ZeroDivisionError. The handler prints retry and else is skipped.",
        "The cleanup block prints end, so the output lines are retry then end."
      ],
      ids: [56, 49, 42]
    },
    {
      title: "Work with iterators and arrangements",
      intro: "An iterator gives you one value at a time. Write the first few values before tracing a longer pipeline.",
      rules: [
        "count(start, step) keeps adding step. islice(source, n) takes up to n values. accumulate carries a running result forward.",
        "A permutation counts ordered selections. A combination ignores order, so divide the permutation count by the number of ways to arrange the selected items."
      ],
      example: "Choose two people from Ada, Bo and Cy. How many teams are possible? How many choices if one leads?",
      steps: [
        "There are 3 choices for leader and 2 for partner, giving 6 ordered pairs.",
        "Each team appears twice because either person can lead. Divide 6 by 2 for 3 teams."
      ],
      ids: [50, 51]
    },
    {
      title: "Understand classes and inheritance",
      intro: "A class describes objects. An instance is one object built from that class. A subclass can reuse and override behaviour.",
      rules: [
        "For ordinary class attributes, assignment on a subclass creates its own value and leaves the parent unchanged.",
        "Instance methods receive the object. A classmethod receives the class. A staticmethod receives only the arguments you supply.",
        "An abstract base class can provide working methods alongside methods that subclasses must implement to become concrete."
      ],
      example: "Course has a label 'General'. PythonCourse inherits Course and sets its own label to 'Python'. What do their instances see?",
      steps: [
        "A PythonCourse instance finds 'Python' on its own class first.",
        "A Course instance still finds 'General'. The parent has its own label."
      ],
      ids: [36, 45, 47]
    },
    {
      title: "Compare lookups and hashing",
      intro: "Big O describes how work grows with input size n. A list may scan many entries while a dictionary uses a key's hash to locate a potential match.",
      rules: [
        "List membership takes O(n) on average. Dictionary key membership averages O(1) for ordinary constant-cost keys.",
        "A set element or dictionary key must be hashable. Defining __eq__ without __hash__ normally makes instances unhashable.",
        "Equal hashable objects must have equal hashes. Python normally randomises string hashes across processes."
      ],
      example: "Can a shopping list such as ['tea', 'rice'] be a dictionary key?",
      steps: [
        "Lists can change and are unhashable. Trying to use this key raises TypeError.",
        "The tuple ('tea', 'rice') works because both strings are hashable."
      ],
      ids: [44, 53, 59, 60]
    },
    {
      title: "Trace advanced attribute access",
      intro: "Separate what happens when a class is created from what happens later when an object reads an attribute.",
      rules: [
        "A metaclass builds a class. Its __new__ can change the dictionary of class attributes before the class exists.",
        "A descriptor supplies attribute behaviour. One with only __get__ is a non-data descriptor. An instance dictionary entry of the same name takes priority.",
        "A descriptor with __get__ and __set__ has priority over an instance dictionary entry."
      ],
      example: "A metaclass stores the class name in uppercase as label. What does Book.label return?",
      steps: [
        "At class creation the metaclass receives the name 'Book'.",
        "It writes 'BOOK' into the class dictionary under label. Reading Book.label returns 'BOOK'."
      ],
      ids: [46, 57]
    },
    {
      title: "Find contiguous strings and subarrays",
      intro: "A substring or subarray keeps neighbouring items together. You can choose the start and end, but you cannot skip anything between them.",
      rules: [
        "For unique characters, grow a window to the right. When a repeat enters, move the left edge past the earlier occurrence inside the window.",
        "A palindrome reads the same backwards. Expand around each character and each gap between characters.",
        "For a short array, list each possible start, extend the end one step at a time and track the smallest value seen."
      ],
      example: "In 'abba', how long is the longest substring with unique letters? How long is the longest palindrome?",
      steps: [
        "Start with 'ab'. The next b repeats, so move the left edge past the first b. The final window becomes 'ba'. The best length is 2.",
        "Expand from the gap between the two b letters. The outer a letters also match, so the palindrome spans all 4 characters."
      ],
      ids: [39, 54, 48]
    },
    {
      title: "Solve problems in smaller steps",
      intro: "Dynamic programming stores answers to smaller problems so they can be reused. Begin with the smallest inputs you can solve directly.",
      rules: [
        "For stairs taken one or two at a time, the last move comes from one or two stairs below. Add the counts from those positions.",
        "A subsequence may skip letters but keeps their order. For matching final letters, add one to the best match of both shorter prefixes. Otherwise try dropping either final letter and keep the larger answer.",
        "For edit distance, matching final letters cost nothing. Otherwise add one to the cheapest of inserting, deleting or replacing a letter."
      ],
      example: "How many ways can you climb four stairs when each move climbs one or two?",
      steps: [
        "There is one way to stay at the start and one way to reach stair 1.",
        "Stair 2 has 1 + 1 = 2 ways. Stair 3 has 2 + 1 = 3 ways.",
        "Stair 4 has 3 + 2 = 5 ways. The two groups have different last moves, so none are counted twice."
      ],
      ids: [40, 52, 58]
    }
  ],
  verbal: [
    {
      title: "Find the main idea",
      intro: "A main idea connects the details of a passage. Summarise it in your own words before reading the choices.",
      rules: [
        "Ask who or what the passage describes and what point the writer makes about that subject.",
        "Words such as because and therefore connect reasons to conclusions. Reject answers that add claims the passage never makes."
      ],
      example: "Meera explains each new topic to a friend because teaching helps her spot gaps in her understanding. What is the main idea?",
      steps: [
        "Explaining topics is Meera's action. Finding gaps is the reason she does it.",
        "A good summary is that teaching others helps Meera check her own understanding."
      ],
      ids: [4]
    },
    {
      title: "Build accurate sentences",
      intro: "Read a sentence twice. Check the subject and verb first, then check how people and objects relate to each other.",
      rules: [
        "In formal tests, use a singular verb with neither of when referring to two people or things.",
        "After does or doesn't, use the base verb. The helping verb already marks the singular subject.",
        "Use on for a surface, in for an enclosed space and by for a nearby position."
      ],
      example: "Correct this sentence: Each of the interns writes notes but doesn't shares them.",
      steps: [
        "Each is singular, so writes and doesn't agree with the subject.",
        "After doesn't, change shares to share. The sentence becomes 'Each of the interns writes notes but doesn't share them.'"
      ],
      ids: [27, 16, 30]
    },
    {
      title: "Learn words through context",
      intro: "Look for word parts and clues in the surrounding sentence. Predict a plain meaning before picking a formal term.",
      rules: [
        "The ending -phile often describes someone who loves something. The ending -ology often names a field of study.",
        "An antonym expresses an opposite meaning. Match the specific meaning used in the sentence.",
        "A contrast, definition or example nearby can help you test an unfamiliar word."
      ],
      example: "The delay was transient. Within minutes, the service returned to normal. What does transient mean?",
      steps: [
        "Within minutes tells us that the delay ended quickly.",
        "Temporary fits the context. Permanent would express the opposite."
      ],
      ids: [10, 29, 11, 26, 34]
    },
    {
      title: "Interpret idioms and analogies",
      intro: "Idioms express a shared figurative meaning. Analogies test whether you can recognise the same relationship in a new pair.",
      rules: [
        "Replace an idiom with everyday language and check whether the sentence still makes sense.",
        "For an analogy, make a short sentence linking the first word to the second. Keep the order when testing each choice."
      ],
      example: "How would you complete the analogy pencil to write, scissors to ___?",
      steps: [
        "A pencil is a tool used to write. This links a tool to its purpose.",
        "Scissors are a tool used to cut. The matching word is cut."
      ],
      ids: [28, 31]
    }
  ]
};
