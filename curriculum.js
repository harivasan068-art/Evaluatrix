// Each exercise supplies the right answer first. Rotate choices deterministically
// so an answer index saved by an earlier session remains valid across reloads.
(() => {
  "use strict";
  const tracks = { quant: [], logic: [], python: [], verbal: [], cs: [], ai: [] };
  function question(id, index, [prompt, choices, hint, reason]) {
    const options = choices.split("|");
    const correct = (index * 3 + Array.from(id).reduce((s, c) => s + c.charCodeAt(0), 0)) % 4;
    options.splice(correct, 0, options.shift());
    return { id: id + "-q" + (index + 1), prompt, options, correct, hint,
      steps: reason.split("|"), level: ["Beginner", "Intermediate", "Challenge"][index] };
  }
  function lesson(id, title, intro, rules, mistake, example, steps, ...practice) {
    tracks[id.split("-")[0]].push({ id, title, intro, rules: rules.split("|"),
      mistake, example, steps: steps.split("|"),
      questions: practice.map((q, i) => question(id, i, q)) });
  }

  lesson("quant-simplify", "Arithmetic and simplification",
    "A shopping bill combines prices, quantities and discounts. Agreeing on an order of operations gives everyone the same total.",
    "Start inside brackets. Then evaluate powers such as 3² = 3 × 3.|Multiply and divide from left to right. Finally add and subtract from left to right.|A fraction like 3/4 means three equal pieces of a whole cut into four. Multiply by 3 and divide by 4 to find this share.",
    "Doing all multiplication before division can change the answer. They share a priority.",
    "You buy 3 packs of 4 pens and give away 2 pens. How many remain?",
    "Each pack contributes four pens. 3 × 4 = 12.|Subtract the two gifts. 12 − 2 = 10.",
    ["Evaluate 5 + 2 × 6.", "17|42|13|16", "Find the product first.", "2 × 6 = 12.|5 + 12 = 17."],
    ["Evaluate 18 ÷ 3 × (7 − 5).", "12|3|6|9", "Resolve the brackets, then read left to right.", "7 − 5 = 2.|18 ÷ 3 = 6, then 6 × 2 = 12."],
    ["What is 3/4 of (5² + 7), minus 3?", "21|24|29|15", "Square 5 before adding 7.", "25 + 7 = 32.|Three quarters of 32 is 24. Subtract 3 for 21."]);

  lesson("quant-graphs", "Tables, bar graphs and line graphs",
    "A chart is a picture of a table. At work, you may need to identify the busiest day or describe a trend.",
    "Read the labels and units first. Multiply tick intervals by the value of one interval.|Bar heights compare categories. A line joins observations in order, often over time.|For a percentage increase, divide the rise by the starting value and multiply by 100.",
    "A graph can start above zero. Read its scale before comparing heights.",
    "Help tickets per day, each block represents 5 tickets. Mon ██  Tue ████  Wed ███. What changed from Tuesday to Wednesday?",
    "Tuesday had 4 × 5 = 20 tickets. Wednesday had 3 × 5 = 15.|The fall was 5 tickets. 5 ÷ 20 × 100 = 25%.",
    ["Each block is 8 orders. What does ███ represent?", "24|3|8|32", "Count the blocks.", "Three blocks represent 3 × 8 = 24 orders."],
    ["Bookings were 12 on Monday, 17 on Tuesday and 14 on Wednesday. What was the net change from Monday to Wednesday?", "+2|+5|−3|+8", "Use the first and last observations.", "14 − 12 = 2. The Tuesday peak does not change the endpoints."],
    ["A line rises from 30 to 45 and then to 60. Which interval shows a larger percentage rise?", "First|Second|Equal|Neither rose", "Compare each increase to its starting value.", "15 ÷ 30 = 50%.|15 ÷ 45 is about 33%. The first rise is larger."]);

  lesson("quant-advanced", "Advanced aptitude with weighted averages",
    "When teams differ in size, each team average represents a different number of people. Recover totals to combine them fairly.",
    "Total = average × count.|Add the totals and divide by the combined count.|To find a missing group total, subtract the known total from the overall total.",
    "A simple average of two group averages can be misleading when group sizes differ.",
    "Two trainees score an average of 80. Three more average 60. What is the overall average?",
    "2 × 80 = 160 and 3 × 60 = 180.|Together they earned 340 points across 5 people. The average is 68.",
    ["Four tests average 15 points. Find their total.", "60|19|45|75", "Multiply by the number of tests.", "4 × 15 = 60."],
    ["Two calls average 4 minutes and six calls average 8. Find the combined average in minutes.", "7|6|8|5", "First calculate total minutes.", "8 + 48 = 56 minutes.|56 ÷ 8 = 7 minutes."],
    ["Ten projects average 72. Six average 80. What is the average of the remaining four?", "60|64|68|56", "Subtract the six projects’ total.", "720 − 480 = 240.|240 ÷ 4 = 60."]);

  lesson("logic-alphabet", "Alphabet series and analogies",
    "Identify a relationship between two items, then check whether the same change connects the next pair.",
    "Number letters A = 1 through Z = 26. Look for equal jumps or jumps that grow.|In an analogy, preserve direction and meaning. If the first pair connects an item to its home, the second must do the same.",
    "Count the moves between letters. A to C is two moves.",
    "C → F, H → K, M → ?",
    "The first two pairs move forward three positions.|M → N → O → P. The missing letter is P.",
    ["Continue B, D, F, …", "H|G|I|J", "Find the repeated jump.", "Each move adds two positions, so F becomes H."],
    ["Bird is to nest as bee is to what?", "Hive|Honey|Flower|Wing", "Identify where each animal lives.", "A nest houses a bird. A hive houses a colony of bees."],
    ["Continue A, C, F, J, …", "O|M|N|P", "How do the jump sizes change?", "The jumps are 2, 3 and 4.|Move 5 from J to O."]);

  lesson("logic-seating", "Seating arrangements and ranking puzzles",
    "Draw a row of seats before placing names. A simple sketch helps you explain your answer.",
    "Number seats from the viewer’s left unless another viewpoint is given.|Immediate neighbours have no gap. A clue saying only left of allows gaps.|With no ties, total people = rank from front + rank from back − 1.",
    "Counting the same person twice adds one extra place.",
    "Four seats face you. In your view, Bo sits first from the left. Dia sits last. Al sits immediately before Cy. Who is third?",
    "[Bo] [  ] [  ] [Dia] leaves two seats.|[Bo] [Al] [Cy] [Dia] places Cy third.",
    ["In A B C D, who is immediately left of C as you see the row?", "B|A|D|C", "Look one space back.", "B and C are adjacent, with B on the left."],
    ["Mia is 5th from the front and 7th from the back. How many people are in line?", "11|12|13|10", "Both counts include Mia.", "5 + 7 − 1 = 11 people."],
    ["Five seats run left to right. E is last. A is second. B immediately follows A. C precedes D. Who is fourth?", "D|C|A|B", "Fill the fixed seats before placing C and D.", "_ A B _ E leaves positions 1 and 4.|C must come earlier, so the row is C A B D E."]);

  lesson("logic-venn", "Venn diagrams and syllogisms",
    "A Venn diagram uses regions to show group membership. A syllogism asks which conclusions must follow from stated facts.",
    "All A are B places A inside B. No A are B keeps them apart. Some A are B marks at least one shared member.|For two groups, count everyone in either by adding both sizes and subtracting the overlap once.",
    "All dogs are animals does not mean all animals are dogs.",
    "Of 20 learners, 12 study Python, 9 study SQL and 4 study both. How many study neither?",
    "[Python only 8] [Both 4] [SQL only 5]. The three regions total 17.|20 − 17 = 3 learners outside both groups.",
    ["All roses are flowers. A red rose is definitely a…", "Flower|Tree|Fruit|Seed", "The smaller group is inside the larger one.", "Every rose belongs to the flower group."],
    ["Some tutors cycle. All cyclists exercise. Which must follow?", "Some tutors exercise|All tutors cycle|All cyclists teach|No tutors exercise", "Follow the tutors who cycle.", "At least one tutor cycles, and that tutor exercises."],
    ["Among 30 people, 18 read, 15 draw and 5 do neither. How many do both?", "8|3|10|12", "Subtract those outside the groups first.", "25 belong to the union.|18 + 15 − 25 = 8 belong to both."]);

  lesson("logic-calendar", "Calendar and clock problems",
    "Weekdays repeat every seven days. Clock hands repeat their positions at different speeds.",
    "Discard whole weeks when finding a future weekday. Leap years divide by 4, except century years unless divisible by 400.|The minute hand moves 6° per minute. The hour hand moves 30° per hour plus 0.5° per minute.|For the smaller angle, compare the difference with 360° minus that difference.",
    "The hour hand keeps moving between hour marks.",
    "Find the smaller angle at 2∶30.",
    "The minute hand points down at 180°. The hour hand is halfway from 2 to 3, at 75°.|180° − 75° = 105°.",
    ["What day comes 9 days after Monday?", "Wednesday|Tuesday|Thursday|Sunday", "Remove a full week.", "9 leaves 2 days after a week. Monday plus two days is Wednesday."],
    ["Which year has 366 days?", "2000|1900|2100|2023", "Check century years against 400.", "2000 divides by 400. The other century years do not, and 2023 does not divide by 4."],
    ["Find the smaller angle at 5∶20.", "40°|30°|50°|60°", "Include 20 minutes of hour-hand motion.", "Minute hand = 120°. Hour hand = 150° + 10°.|The difference is 40°."]);

  lesson("logic-advanced", "Advanced reasoning with assumptions and conclusions",
    "Interviewers may ask what a statement proves or what a proposal takes for granted. Separate evidence from a missing link.",
    "A conclusion must follow from the evidence. Try to imagine a counterexample.|An assumption supports a proposal. Reverse it and ask whether the reasoning still works.|If A guarantees B, observing B alone cannot prove A.",
    "Two events happening together do not by themselves prove that one caused the other.",
    "The library plans to extend its hours to serve evening readers. What does it assume?",
    "The plan depends on some readers wanting later access.|If nobody wanted it, the extra hours would miss their purpose.",
    ["Every finalist has a badge. Jo is a finalist. What follows?", "Jo has a badge|Only Jo has a badge|Jo won|Jo is first", "Apply the rule once.", "All finalists include Jo, so Jo has a badge."],
    ["A team posts reminders by email to improve attendance. What does the plan depend on?", "Some attendees read email|All meetings are online|Nobody forgets|Email is free", "How would the reminder reach people?", "If nobody reads the messages, email reminders cannot directly remind anyone."],
    ["All urgent tickets are flagged. Ticket X is flagged. Which is justified?", "Its urgency is unknown|It must be urgent|It cannot be urgent|All flags mean urgency", "Could a routine ticket also have a flag?", "The rule requires a flag on urgent tickets.|It leaves other reasons for flags open."]);

  lesson("python-start", "Computer basics and your first Python program",
    "A computer follows instructions. Python is a language for writing those instructions. An interpreter reads your program and carries out the steps.",
    "Input is information you give the program. Processing changes it. Output is what you get back.|print() displays a value. Put literal text inside matching quotes. Each print normally ends its own line.|Read the trace from top to bottom and predict each line before revealing it.",
    "Unquoted words are treated as names. Put quotes around text you want to show exactly.",
    "A welcome screen shows Welcome on one line and Ready on the next. What should the program do?",
    "First display the text Welcome.|Then display Ready with a second print call. Check the trace for the complete program.",
    ["What does a Python interpreter do?", "Runs Python instructions|Charges the computer|Stores a paper copy|Designs the keyboard", "Think of a reader following a recipe.", "The interpreter carries out the instructions in a Python program."],
    ["What does print('Hi') show?", "Hi|'Hi'|print|Nothing", "Quotes tell Python where text begins and ends.", "The value inside the quotes is Hi."],
    ["A program reads 5, doubles it and displays 10. Which part is processing?", "Doubling|Reading 5|Displaying 10|The keyboard", "Look for the transformation.", "Reading supplies input.|Multiplication changes the number before output."]);

  lesson("python-values", "Variables, data types and input",
    "A variable is a name that refers to a value. Names let a registration program remember an answer and use it on the next line.",
    "Use = to assign the value on the right to the name on the left. Names are case sensitive.|str stores text, int stores whole numbers, float represents numbers with a fractional part and bool holds True or False.|input() returns text. int() converts text such as '7' to the number 7.",
    "Adding two strings joins them. Convert numeric input before doing arithmetic.",
    "A visitor types 7 tickets. How many tickets would one more make?",
    "Read the text '7'. Convert it to the integer 7.|Add one and display 8.",
    ["Which value is a string?", "'42'|42|4.2|False", "Look for quotation marks.", "Quotes make the digits text."],
    ["If age = 18, what is age after age = age + 1?", "19|18|1|An error", "Evaluate the right side first.", "18 + 1 gives 19, then age refers to 19."],
    ["A user enters 6. What does int(input()) + 4 evaluate to?", "10|64|'64'|An error", "Conversion happens before addition.", "input returns '6'.|int turns it into 6. Adding 4 gives 10."]);

  lesson("python-conditions", "Operators and conditions",
    "A condition asks a yes or no question. A booking app can check a request against the available seats before confirming.",
    "Use +, -, * and / for arithmetic. // gives the floor of a quotient and % gives a remainder.|Compare with ==, !=, <, <=, > or >=. Use and when both checks must pass, or when either is enough.|An if branch runs when its condition is true. elif checks another case. else handles the remaining cases. Indent the instructions inside each branch.",
    "The assignment symbol = and the equality test == do different jobs.",
    "Can three guests share eight snacks equally without leftovers?",
    "8 divided by 3 gives 2 each and 2 left over.|The remainder is different from zero. Choose the branch for leftovers.",
    ["Which operator checks equality?", "==|=|%|+", "A comparison returns a Boolean.", "== compares two values."],
    ["What is 17 % 5?", "2|3|5|3.4", "Take away full groups of five.", "17 − 3 × 5 = 2."],
    ["For x = 4, evaluate x >= 4 and x % 2 == 1.", "False|True|4|1", "Both tests must pass.", "4 >= 4 is true.|4 % 2 is 0, so the second check is false."]);

  lesson("python-loops", "Loops and strings",
    "A loop repeats a block of instructions. A password length check or a letter counter processes text one character at a time.",
    "A string is a sequence of characters. Its first position is 0. len counts the characters.|A for loop visits each item. range(3) produces 0, 1, 2. A while loop repeats while its condition stays true.|Start a counter at zero outside the loop and increase it only for a match.",
    "Resetting the counter inside the loop forgets previous matches.",
    "Count the letter a in tea.",
    "Start with zero. Neither t nor e changes the count.|The final a adds one, so the total is 1.",
    ["What is 'map'[0]?", "m|a|p|0", "Start counting at zero.", "Index 0 selects the first letter m."],
    ["How many iterations does range(2, 6) produce?", "4|5|6|3", "Stop before 6.", "2, 3, 4 and 5 give four iterations."],
    ["A counter starts at 0. For every a in banana it adds 2. Where does it end?", "6|3|5|12", "Count matching characters only.", "There are three matches.|Three increases of 2 give 6."]);

  lesson("python-collections", "Lists, tuples, sets and dictionaries",
    "Collections keep related values together. Choose one based on whether you need order, unique items or labels.",
    "A list [1, 2] lets you change ordered items. A tuple (1, 2) fixes the positions.|A set {1, 2} stores distinct elements without promising a position. set() creates an empty set.|A dictionary {'Ada': 4} maps a unique key to a value. Look up a value with its key.",
    "Empty braces {} create a dictionary. A set has no first index.",
    "A check-in list reads Ana, Bo, Ana. How many different people checked in if each name is unique to a person?",
    "Keep the list to preserve the order of visits.|Convert to a set. The two distinct names are Ana and Bo.",
    ["What keeps repeated items in editable order?", "List|Set|Integer|Boolean", "Think of a shopping list.", "A list allows duplicates and updates at each index."],
    ["How many elements are in {3, 3, 4, 5}?", "3|4|2|5", "Remove repeated values.", "Only 3, 4 and 5 remain."],
    ["Given scores = {'A': [7, 9]}, what is scores['A'][1]?", "9|7|A|1", "Find the list before indexing it.", "Key A gives [7, 9].|The second item has index 1 and value 9."]);

  lesson("python-functions", "Functions and recursion",
    "A function gives a reusable calculation a name. Recursion solves a smaller version of the same problem with another call.",
    "def starts a function definition. Parameters name the inputs. return sends a result to the caller.|A recursive function needs a stopping case and a step towards it.|Draw each call on a separate line. After reaching the stopping case, combine the results on the way back.",
    "Printing a value does not return it. A function that reaches its end without a return gives None.",
    "Add the whole numbers from 1 through 3 recursively.",
    "Define the sum to zero as 0.|Sum to 3 = 3 + sum to 2 = 3 + 2 + 1 + 0 = 6.",
    ["Which keyword sends a value back?", "return|print|for|if", "The caller needs to use the result.", "return finishes the call and supplies its value."],
    ["A function doubles its input. What is double(double(3))?", "12|6|9|3", "Start with the inner call.", "The first call gives 6. The second doubles 6 to 12."],
    ["A recursive countdown calls itself with n − 1 until n is 0. Starting at 3, how many calls include the first call?", "4|3|2|1", "Include the stopping case.", "The calls receive 3, 2, 1 and 0.|Four calls are made."]);

  lesson("python-objects", "Object-oriented programming basics",
    "A class describes a kind of thing, such as a library book. Each object created from it can remember its own title and availability.",
    "A class definition groups data and behaviour. Calling the class creates an instance.|The __init__ method sets initial attributes. self refers to the instance receiving a method call.|A method is a function attached to a class. Use a dot to read attributes and call methods.",
    "Changing one instance’s own title should leave other instances’ own titles alone.",
    "Two independent counters start at zero. Advance the first twice.",
    "Each object stores its own count.|The first shows 2. The second still shows 0.",
    ["What is an instance?", "An object of a class|A loop|An operator|A text file", "Think of one book on a shelf.", "A class describes a kind of object. Each individual object is an instance."],
    ["Inside an ordinary instance method, what does self represent?", "The receiving object|All classes|The program file|A loop count", "Which object received the call?", "self gives access to that instance."],
    ["Books A and B each have their own pages = 10. A gains 5 pages. What is their combined count?", "25|30|20|15", "Track the two instances separately.", "A now has 15 and B still has 10.|Their total is 25."]);

  lesson("python-files", "File handling and exceptions",
    "A program can read a saved report and recover gracefully if it is missing. An exception signals that an operation could not finish normally.",
    "open with mode 'r' reads a file. Mode 'w' replaces existing content. Mode 'a' appends.|A with block closes the file on exit. read() returns its contents. strip() removes surrounding whitespace from text.|Put the operation inside try and catch a specific expected problem with except, such as FileNotFoundError.",
    "Opening a file in write mode can erase its previous contents.",
    "A report viewer requests a missing notes file. How can it show a helpful message?",
    "Try opening the file for reading.|Catch FileNotFoundError and explain that the user can create a note first.",
    ["Which file mode appends new text?", "a|r|w|x", "You want to preserve earlier entries.", "Mode a adds content at the end."],
    ["Which error is expected when reading a missing path?", "FileNotFoundError|ZeroDivisionError|IndexError|KeyError", "Think about what resource is missing.", "Opening a nonexistent file for reading raises FileNotFoundError."],
    ["An exception occurs inside a with block after a file was opened successfully. What happens when leaving the block?", "The file closes|The file is erased|All errors disappear|The file remains open", "Consider cleanup.", "The file context manager closes the handle even on error.|The exception can still reach a handler."]);

  lesson("python-interviews", "Searching, sorting and coding interviews",
    "An algorithm is a sequence of steps. In a coding interview, clarify what to return, solve a small example and explain how the work grows with the input.",
    "Linear search checks one item at a time. Binary search repeatedly halves an already sorted range.|Sorting puts items in order. Insertion sort inserts each new item into the ordered part on the left.|Use a stack for last-in-first-out work or a queue for first-in-first-out work. Test empty inputs, duplicates and missing targets.",
    "Binary search can miss items on unsorted data.",
    "Find 7 in the sorted list [1, 4, 7, 9, 12]. Return its zero-based index.",
    "Start with indices 0 through 4. Their midpoint is 2.|The value at index 2 is 7. Return 2.",
    ["Which search needs sorted data here?", "Binary search|Linear search|Full scan|Checking each item", "Which one discards half the list?", "Binary search relies on ordering to skip a half."],
    ["Insertion sort inserts 3 into [2, 5, 8]. Which values shift right?", "5 and 8|2 only|8 only|All three", "Make room after 2.", "Both 5 and 8 exceed 3, so both move right."],
    ["A queue receives A, B and C. Remove two in order and push them onto an empty stack. Which pops first?", "B|A|C|Nothing", "Queue order and stack order differ.", "A leaves the queue first, then B.|B is on top of the stack."]);

  lesson("verbal-grammar", "Parts of speech and articles",
    "Words do different jobs in a sentence. Spotting the job helps you choose the right form in a report or email.",
    "Nouns name things. Pronouns stand in for nouns. Verbs express actions or states.|Adjectives describe nouns. Adverbs can describe how actions happen. Prepositions show relationships and conjunctions connect ideas.|Use a before a consonant sound, an before a vowel sound and the for a specific known item.",
    "Choose a or an by sound. University starts with a y sound.",
    "Complete ‘We need ___ honest reply.’",
    "Honest describes the noun reply. Its h is silent.|The first sound is a vowel. Use an honest reply.",
    ["Which word names a thing in ‘Birds fly quickly’?", "Birds|fly|quickly|fly quickly", "Find the noun.", "Birds names the animals performing the action."],
    ["Which word describes the action in ‘They spoke clearly’?", "clearly|They|spoke|None", "How did they speak?", "Clearly is the adverb describing spoke."],
    ["Complete ‘___ user waited for ___ hour.’", "A, an|An, an|A, a|An, a", "Say each noun aloud.", "User starts with a y sound.|Hour starts with a vowel sound."]);

  lesson("verbal-tense", "Tenses, error detection and sentence completion",
    "Accurate time words help a teammate distinguish a finished task from work still in progress.",
    "Use the simple present for habits and the simple past for completed events at a stated past time.|Use am, is or are plus an -ing form for actions in progress.|Use have or has plus a past participle for an experience or a result connected to now.",
    "After did or did not, the main verb takes its base form.",
    "Correct ‘She did not sent the form yesterday.’",
    "Yesterday places the event in the past. Did already marks that time.|Write ‘She did not send the form yesterday.’",
    ["I ___ the task yesterday.", "finished|finish|will finish|am finishing", "Find the time marker.", "Yesterday calls for the past form finished."],
    ["The interns ___ the report right now.", "are checking|checks|was checking|has checked", "Use the plural subject with an ongoing action.", "Interns takes are. Right now suggests checking."],
    ["Choose the correct update.", "He has written three tests so far.|He have written three tests so far.|He has wrote three tests so far.|He did wrote three tests.", "Check both the helper and the participle.", "He takes has.|The past participle of write is written."]);

  lesson("verbal-reading", "Reading comprehension, synonyms and para jumbles",
    "Read for the sequence of ideas. A paragraph often introduces a problem, explains a response and reports a result.",
    "Start with a sentence that makes sense on its own. Match words such as this and it to an earlier idea.|Use time markers to order events. Check synonyms by substituting a word with a similar meaning.",
    "An inference must have support in the passage.",
    "Arrange A ‘It worked.’ B ‘The team tried a new fix.’ C ‘The app kept freezing.’",
    "C introduces the problem. B describes the response.|It in A refers to the fix. The order is C, B, A.",
    ["‘We resolved the issue.’ Which word can replace resolved?", "Solved|Created|Delayed|Ignored", "What happened to the problem?", "Solved preserves the meaning."],
    ["‘The lab closed early, so Hari studied at home.’ Why did Hari study at home?", "The lab closed early|A test was cancelled|He disliked the lab|It was a holiday", "Read before so.", "The passage gives the early closure as the reason."],
    ["Order A ‘Finally, she submitted it.’ B ‘Nira drafted a report.’ C ‘Then she checked the spelling.’", "B C A|A C B|C A B|B A C", "Find the named subject first.", "B introduces Nira and the report.|Then precedes finally, giving B C A."]);

  lesson("verbal-email", "Email writing and interview communication",
    "Help a reader or interviewer understand what happened, what you did and what you need next.",
    "Use a specific subject, a brief greeting, the purpose and one clear request. Add a deadline when relevant.|For an interview story, describe the situation, task, action and result. Keep claims accurate and explain your own contribution.",
    "Vague phrases like ‘I did everything’ make your contribution hard to verify.",
    "Ask a mentor to review a project summary by Friday.",
    "Subject line — Project summary review by Friday.|Hello Priya, could you review the attached summary by Friday? I would especially value feedback on the results section. Thank you, Ravi.",
    ["Which subject is most informative?", "Request to review May report|Hello|Important|Please read", "Name the task and item.", "The reader can identify both the action and the report."],
    ["Which request gives a clear next step?", "Could you confirm the time by noon?|Thoughts?|Please help sometime.|Do the needful.", "Look for one action and a deadline.", "Confirm is a specific action and noon gives a time."],
    ["Which answer best explains your contribution to a group project?", "I wrote the form tests and found two duplicate submissions.|The group was nice.|We all did things.|I am the best tester.", "Look for an individual action and a concrete outcome.", "The first-person action identifies the work.|Two duplicate submissions give a specific result."]);

  lesson("cs-computer", "Computer fundamentals and operating systems",
    "Opening a document uses several parts of a computer. The operating system coordinates them so applications can share resources.",
    "The CPU executes instructions. RAM holds working data temporarily. Storage keeps saved files after shutdown.|A process is a running program with resources. Threads are execution paths within a process and share its memory.|A scheduler chooses which ready thread gets CPU time.",
    "Unsaved changes in RAM can disappear on power loss.",
    "Why does a saved essay survive a restart?",
    "The editor works with a copy in memory.|Saving writes the document to persistent storage. Reopening reads it back.",
    ["What executes instructions?", "CPU|Keyboard|Monitor|SSD", "Think of processing.", "The central processing unit carries out instructions."],
    ["Which resource usually holds unsaved working data?", "RAM|Printer|Mouse|Speaker", "Look for temporary memory.", "RAM holds data used by running programs."],
    ["Two threads update the same counter at once. What do they normally share?", "Process memory|Separate computers|Independent address spaces|Nothing", "Both belong to one process.", "Shared memory lets both access the same counter.|Updates may need coordination to avoid losing changes."]);

  lesson("cs-dbms", "DBMS, keys and transactions",
    "A database management system stores records and applies consistency rules. A college can link students to courses without repeating every name.",
    "In a relational table, each row is one record and each column is one field.|A primary key identifies one row uniquely. A foreign key refers to a key in a related table.|An atomic transaction commits all of its changes together or rolls them back.",
    "Names can repeat. Use a stable unique identifier.",
    "How can a student attend two courses?",
    "Create a Student table and a Course table with unique IDs.|Store two Enrollment rows with the same student ID and different course IDs.",
    ["What represents one student record?", "A row|A column heading|An entire database|An operator", "Think horizontally.", "One row holds all fields for the record."],
    ["Which field best identifies a student?", "Unique student ID|First name|City|Class", "Check for duplicates.", "A unique ID can distinguish students who share other details."],
    ["Booking a seat and creating its reservation must succeed together. What helps?", "Atomic transaction|Sorting|Extra columns|Duplicate names", "Consider failure halfway through.", "A transaction can undo a partial change.|Atomicity keeps the two operations together."]);

  lesson("cs-sql", "SQL queries and joins",
    "Structured Query Language lets you request exactly the records you need from relational tables.",
    "SELECT chooses columns, FROM names a table and WHERE keeps matching rows.|ORDER BY sorts results. DESC puts larger numbers first.|An INNER JOIN pairs rows on a matching condition. GROUP BY collects rows so COUNT(*) can count each group.",
    "COUNT(*) counts matching rows, including repeated values.",
    "List names of learners with at least 80 points, highest scores first.",
    "SELECT name FROM Learners WHERE score >= 80 ORDER BY score DESC|The threshold includes 80. Sorting happens on score, even though only names are displayed.",
    ["Which clause filters individual rows?", "WHERE|FROM|ORDER BY|SELECT", "Look for a condition.", "WHERE tests each row against a condition."],
    ["Scores are 50, 70 and 70. What does SELECT COUNT(*) FROM Marks WHERE score >= 70 return?", "2|1|3|140", "Count rows, including ties.", "Both 70s pass the filter, giving two rows."],
    ["One author has three books and another has none. How many rows result from an inner join of authors to books on author ID?", "3|2|4|1", "Count matching pairs.", "Three books pair with the first author.|The author without matches contributes zero rows."]);

  lesson("cs-networks", "Computer networks and web requests",
    "A network connects devices. A browser sends a request to a server and receives data it can display.",
    "An IP address identifies a network endpoint. DNS helps resolve a domain name to an address.|TCP provides an ordered, reliable byte stream. HTTP defines requests and responses. HTTPS protects HTTP traffic in transit.|Latency measures delay. Bandwidth describes how much data can move per unit of time.",
    "A fast connection can still have a long delay before the first response.",
    "Why might opening a new site take several steps?",
    "The browser may first resolve the domain with DNS.|It establishes a connection, requests a resource and processes the response.",
    ["What resolves domain names?", "DNS|RAM|HTML|SQL", "Think of an address book.", "DNS supplies records such as IP addresses."],
    ["Which protocol describes web requests and responses?", "HTTP|DNS|IP|TCP", "Look at the application layer.", "HTTP defines methods and response status codes."],
    ["A tiny request waits a long time even though large transfers run quickly. Which issue fits?", "High latency|Zero bandwidth|No network at all|Missing CPU", "Separate initial delay from throughput.", "High latency can delay the first response.|Large transfers can still use high bandwidth."]);

  lesson("cs-oop", "Object-oriented design and OOP",
    "Object-oriented programming groups related state and operations. A ticket object can keep its status and decide when a change is valid.",
    "Encapsulation keeps changes behind controlled operations. Abstraction presents the essential interface.|Inheritance lets a subtype reuse behaviour. Polymorphism lets different objects respond to the same operation in their own way.",
    "A has-a relationship usually suggests composition. A car has an engine, so a car need not inherit from Engine.",
    "How can a reminder service support both email and SMS?",
    "Give both channels a send operation.|The reminder asks the chosen channel to send. Each channel handles its own delivery details.",
    ["Which combines state with behaviour?", "Object|Comment|File extension|Loop condition", "Think of a ticket and its actions.", "An object stores state and offers methods."],
    ["A class validates every status change through a method. Which principle fits?", "Encapsulation|Sorting|Recursion|Routing", "Who controls changes?", "The method protects the object's state."],
    ["Different shapes implement area differently through one interface. What does this demonstrate?", "Polymorphism|Indexing|Scheduling|Compilation", "One operation, multiple behaviours.", "The caller requests area.|Each shape supplies its own calculation."]);

  lesson("cs-algorithms", "Data structures and algorithms",
    "A data structure organises information. An algorithm specifies how to work with it. Match both to the actions your app performs most often.",
    "A queue serves arrivals in order. A stack removes the latest addition first.|A tree represents hierarchy. A graph represents links such as roads between cities.|A linear scan may examine n items. Binary search halves a sorted range at each step, giving logarithmic growth.",
    "Include the cost of sorting if the data starts unordered.",
    "Choose a structure for undo in an editor.",
    "Record actions in order on a stack.|Remove the most recent action first when the user chooses Undo.",
    ["Which structure serves the earliest arrival?", "Queue|Stack|Tree root|Set", "Think of a line at a counter.", "A queue serves items in arrival order."],
    ["Which structure naturally represents roads with multiple routes between cities?", "Graph|Single number|Stack only|Boolean", "Represent places and links.", "Cities become nodes and roads become edges."],
    ["A search halves 64 candidates at every step. How many halvings leave one?", "6|5|7|32", "Follow powers of two.", "64 → 32 → 16 → 8 → 4 → 2 → 1.|There are six arrows."]);

  lesson("cs-web", "Web development and APIs",
    "An application programming interface defines how software requests an action or data. A timetable page can ask an API for today's classes.",
    "HTML gives content structure, CSS controls presentation and JavaScript handles interaction.|A web API may use GET to read data and POST to submit it. JSON carries structured values.|A 200 response signals success, 404 means a resource was not found and 500 indicates a server error.",
    "A successful request may return an empty list. Show an empty state separately from an error.",
    "A page requests classes and receives an empty list with HTTP 200. What should it show?",
    "The request succeeded and there are no entries.|Display ‘No classes today’ instead of a retry warning.",
    ["Which language styles a page?", "CSS|HTML|SQL|JSON", "Think of colours and spacing.", "CSS describes presentation."],
    ["Which method usually reads a timetable?", "GET|DELETE|PATCH|PUT", "Choose a read operation.", "GET requests a representation of a resource."],
    ["A server returns 500 for the timetable. What should the page show?", "A loading error and retry option|No classes today|A fake timetable|Success", "Can you infer the number of classes?", "The request failed on the server.|The schedule is unknown, so explain the problem and offer a retry."]);

  lesson("cs-git", "Software engineering, Git and GitHub",
    "Teams turn a requirement into a tested change. Git tracks snapshots locally. GitHub hosts repositories and supports review.",
    "Clarify expected behaviour, write a test, make a small change and check for regressions.|A branch lets you work independently. Stage the intended edits and commit a snapshot locally.|Push shares commits with a remote. A pull request lets teammates review a proposed merge.",
    "A local commit alone does not update a remote repository.",
    "A search box should ignore surrounding spaces. How would you deliver the fix?",
    "Test whether ‘ tea ’ returns the same matches as ‘tea’. Implement trimming and rerun the test.|Review the diff, commit the change on a branch, push and open a pull request.",
    ["What records a local snapshot of staged work?", "Commit|Refresh|Download|Browser tab", "Git keeps a history.", "A commit records the staged snapshot."],
    ["What shares local commits with a remote?", "Push|Stage|Edit|Inspect", "The team needs access to the branch.", "Push sends commits to the remote."],
    ["A fixed bug returns after another change. What would best help catch this earlier?", "A regression test for the bug|A longer branch name|Fewer checks|A larger commit", "Preserve an example of the expected result.", "A regression test repeats the old failure case.|It alerts the team when the behaviour changes again."]);

  lesson("ai-start", "Artificial intelligence and machine learning",
    "Artificial intelligence covers systems that perform tasks such as recognising speech or planning routes. Machine learning is one approach that learns patterns from examples.",
    "A rule-based program follows explicit instructions. A trained model uses patterns found in data.|Supervised learning uses known answers. Unsupervised learning looks for structure without labelled answers.|Reinforcement learning uses actions and rewards to learn a strategy over time.",
    "A prediction can be wrong even when it sounds convincing.",
    "A robot earns a point when it reaches a goal in a maze. How could it improve?",
    "It tries moves and observes the reward.|Across many attempts it can learn which actions tend to reach the goal.",
    ["Which approach learns patterns from data?", "Machine learning|Manual sorting|A fixed timetable|Copying a file", "Look for learning from examples.", "Machine learning fits a model to examples."],
    ["Photos tagged cat or dog train a classifier. What type of learning is this?", "Supervised|Unsupervised|Reinforcement|No learning", "Are answers supplied?", "Each photo has a known label."],
    ["A robot tries actions and receives points later. Which approach fits?", "Reinforcement learning|Clustering|Manual lookup|Fixed arithmetic", "Consider feedback after actions.", "Delayed rewards help the robot evaluate its strategy."]);

  lesson("ai-tasks", "Regression, classification and clustering",
    "Choose a method by describing what you want back. A delivery service might predict minutes, flag a late parcel or group similar routes.",
    "Regression predicts a numeric quantity. Classification predicts a category from a known set.|Clustering finds groups of similar examples without supplied group labels. Your choice of features shapes what similar means.",
    "A category encoded as 0 or 1 is still a category.",
    "How would you choose a model for bus arrivals?",
    "Predicting minutes until arrival calls for regression.|Predicting late or on time calls for classification.",
    ["Predict a house price in rupees.", "Regression|Classification|Clustering|Translation", "What kind of value is the output?", "Price is a numeric quantity."],
    ["Predict a known class coded 0 for closed or 1 for open.", "Classification|Regression|Clustering|Sorting", "Read the meaning of the codes.", "Open and closed are labels."],
    ["Group unlabelled songs by tempo and pitch before naming the groups.", "Clustering|Supervised classification|Regression|Reward optimisation", "Are the group names given?", "There are no known target labels.|Clustering searches for groups of similar measurements."]);

  lesson("ai-data", "Data preprocessing and splitting",
    "Preprocessing prepares examples for learning. Each row is an example, features are inputs and the target is the answer you want to predict.",
    "Remove duplicate records that would cross dataset boundaries. Separate training, validation and test examples.|Use training data to fit missing-value replacements and scaling rules. Apply those same rules to later data.|Use validation results to choose a model. Reserve the test set for a final evaluation.",
    "Information from the future or test set can make evaluation unrealistically easy. This is data leakage.",
    "Training durations are 2, 4, 9 and one missing. Replace the missing value with the median.",
    "Order the known training values. The middle value is 4.|Use 4 for missing durations in later data too.",
    ["Which field is the target when predicting delivery time?", "Delivery time|Route length|Parcel size|Starting hour", "Find the requested answer.", "The target is the quantity to predict."],
    ["Which split should determine the scaling rule?", "Training|Test|All combined|Only future records", "Keep the final evaluation independent.", "Fit transformations on training rows and reuse them."],
    ["Predicting delays at dispatch, which feature leaks future information?", "Actual arrival time|Planned route|Parcel weight|Dispatch hour", "Which field is unavailable at dispatch?", "Arrival time is known only after delivery.|Including it would reveal the outcome."]);

  lesson("ai-deep", "Deep learning, neural networks and CNNs",
    "A neural network combines numeric inputs using adjustable weights. Training changes the weights to reduce prediction error. Deep learning uses multiple layers of these computations.",
    "A unit forms a weighted sum, adds a bias and applies an activation function. A common activation called ReLU keeps positive values and replaces negatives with zero.|A convolutional neural network (CNN) moves the same small filter across an image to detect local patterns.|Early layers can detect edges. Later layers can combine simpler patterns into shapes.",
    "More layers require resources and may overfit a small dataset.",
    "One unit receives 2 and 3 with weights 4 and −1. Its bias is 1. Find its ReLU output.",
    "2 × 4 + 3 × (−1) + 1 = 6.|ReLU leaves the positive value 6 unchanged.",
    ["What does training adjust in a neural network?", "Weights|The keyboard|Screen size|File names", "Think of the strength of an input.", "Weights control how strongly inputs affect a result."],
    ["What is ReLU of −5?", "0|−5|5|1", "Keep only positive values.", "ReLU takes the larger of zero and its input."],
    ["Why reuse a CNN filter at many image locations?", "To detect the same pattern in different places|To remove all pixels|To avoid learning any weights|To guarantee perfect accuracy", "An edge can appear anywhere.", "Shared weights apply one detector across positions.|The model can reuse a learned pattern."]);

  lesson("ai-nlp", "Natural language processing",
    "Natural language processing (NLP) helps software work with text or speech. A support team might route a message to the right department.",
    "Tokenisation splits text into units such as words or parts of words.|An embedding represents a token or passage as a list of numbers. A model can use context to distinguish meanings.|Text classification assigns a label. Text generation produces a sequence of tokens.",
    "Removing words such as no and never can reverse meaning.",
    "Why might ‘I am not happy’ be classified incorrectly?",
    "A system that checks only for happy could label the message positive.|Keeping not and considering the full phrase helps identify negative sentiment.",
    ["What splits text into smaller units?", "Tokenisation|Regression|Sorting|Image cropping", "Think of tokens.", "Tokenisation produces units for a language model."],
    ["Labelling a request billing or support is which task?", "Text classification|Text generation|Image detection|Regression", "The output is a known label.", "The model selects one of the given categories."],
    ["Why might ‘bank’ need different representations in ‘river bank’ and ‘bank account’?", "Surrounding words change meaning|The spelling differs|One has more letters|Both always mean money", "Read the neighbouring words.", "A river bank is land while an account relates to finance.|Context distinguishes them."]);

  lesson("ai-project", "Model evaluation and a practical AI project",
    "Build a tiny classifier on paper. Label eight invented messages as requests or updates. Keep four for training, two for validation and two unseen for testing.",
    "Make a baseline by always predicting the most common training label. Compare it with a rule learned from training examples, such as looking for ‘please’.|Accuracy is correct predictions divided by all predictions. Precision is true positives divided by predicted positives. Recall is true positives divided by actual positives.|Inspect errors and refine on validation data. Evaluate once on the test set and explain why a small sample limits your conclusions.",
    "High accuracy can hide poor performance on an uncommon class.",
    "A classifier flags ‘Please send notes’ and ‘Notes sent’ as requests. Only the first is a request. Find precision.",
    "There are two predicted requests. One is correct.|Precision = 1 ÷ 2 = 50%. Try rewriting an update with please and predict where the rule might fail.",
    ["Eight of ten predictions are correct. Find accuracy.", "80%|20%|8%|100%", "Divide by all predictions.", "8 ÷ 10 = 0.8 or 80%."],
    ["A model finds 6 of 8 actual requests. Find recall.", "75%|60%|25%|85%", "Use actual requests in the denominator.", "6 ÷ 8 = 75%."],
    ["A test has 95 updates and 5 requests. A model always predicts update. What are accuracy and request recall?", "95% and 0%|95% and 95%|5% and 100%|100% and 5%", "Count requests detected separately.", "95 of 100 labels are right.|Zero of five requests are detected, giving 0% recall."]);

  // Keep saved question IDs intact while filling gaps in the shorter original lessons.
  const extraPractice = {};
  function supplement(id, ...rows) {
    extraPractice[id] = rows.map((row, i) => question(id, 3 - rows.length + i, row));
  }
  supplement("logic-1", ["Which is different among 16, 25, 36 and 48?", "48|16|25|36", "Try perfect squares.", "The first three are squares of 4, 5 and 6.|48 is between 36 and 49."]);
  supplement("logic-2", ["Continue 4, 9, 19, 39, …", "79|59|78|80", "Compare the successive jumps.", "The differences 5, 10 and 20 double.|39 + 40 = 79."]);
  supplement("logic-3",
    ["If A = 1 through Z = 26, what is the sum for CAB?", "6|312|5|7", "Add the three positions.", "3 + 1 + 2 = 6."],
    ["A code reverses a word, then shifts each letter one forward. Encode MAP.", "QBN|NBQ|PAM|QAN", "Reverse the letters first.", "MAP becomes PAM.|P advances to Q, A to B and M to N."]);
  supplement("logic-4", ["Face west. Turn right twice, then left once. Where do you face?", "North|West|South|East", "Each turn is a quarter turn.", "West → north → east → north."]);
  supplement("logic-5",
    ["A bag contains only yellow balls. How often can one draw a green ball from it?", "Never|Always|Sometimes|Often", "Read the word only.", "No green ball exists in the bag."],
    ["Some runners swim. No swimmers cycle. Which must follow?", "Some runners do not cycle|No runners cycle|All runners swim|All cyclists run", "Consider the runners who swim.", "At least one runner swims.|That runner cannot cycle."]);
  supplement("python-2", ["What is (3 << 1) ^ 2?", "4|8|2|6", "Shift first, then compare bits.", "3 shifted left once is 6 or 110 in binary.|110 XOR 010 gives 100 or 4."]);
  supplement("python-4", ["How many ordered pairs of different letters can you make from A, B, C and D?", "12|6|16|8", "No letter may repeat.", "Four choices for the first position leave three for the second.|4 × 3 = 12."]);
  supplement("python-7", ["Under normal Python attribute lookup, a descriptor with __get__ and __set__ shares a name with an instance dictionary entry. Which wins?", "The descriptor|The dictionary entry|Neither|Whichever is newer", "Does it support setting?", "A descriptor with both methods is a data descriptor.|Its getter takes priority over the instance entry."]);
  supplement("verbal-1",
    ["‘Pia checks the timetable each night to avoid missing the bus.’ Why check at night?", "To prepare for the bus|To buy a ticket|To change the route|To meet a driver", "Look after to.", "The purpose is to avoid missing the bus."],
    ["‘The lab added weekend hours. Students with weekday jobs can now attend.’ Which headline fits?", "Weekend hours improve access|All students have jobs|Lab closes permanently|Weekday jobs end", "Connect the change to its effect.", "Opening on weekends makes attendance possible for this group."]);
  supplement("verbal-4", ["‘Let's break the ice before the meeting.’ What does the speaker suggest?", "Start a friendly conversation|Lower the temperature|Cancel the meeting|Collect water", "Consider the social setting.", "Breaking the ice helps people feel comfortable talking."]);

  window.extraLessons = tracks;
  window.extraPractice = extraPractice;
})();
