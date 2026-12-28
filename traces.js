// Static teaching examples. A frame describes the state at the highlighted line.
(() => {
  "use strict";
  const traces = {};
  function trace(id, problem, code, output, ...frames) {
    traces["python-" + id] = { problem, code: code.split("\n"), output,
      frames: frames.map(([line, text]) => ({ line, text })) };
  }

  trace("start", "Display a two-line welcome message.",
    "print('Welcome')\nprint('Ready')", "Welcome\nReady",
    [1, "Display Welcome. The cursor moves to the next line."],
    [2, "Display Ready below the first line."]);

  trace("values", "Read the ticket count and add one. Assume the visitor enters 7.",
    "answer = input()\ntickets = int(answer)\nprint(tickets + 1)", "8",
    [1, "answer holds the text '7' supplied by the visitor."],
    [2, "tickets now holds the integer 7. The original answer stays text."],
    [3, "7 + 1 gives 8. Display the result."]);

  trace("conditions", "Check whether three guests can share eight snacks equally.",
    "left = 8 % 3\nif left != 0:\n    print('Leftovers')\nelse:\n    print('Equal shares')", "Leftovers",
    [1, "Two groups of three fit into eight. The remainder left is 2."],
    [2, "2 differs from zero. Enter the first branch and skip the else branch."],
    [3, "Display Leftovers. The other print call runs only when left is zero."]);

  trace("loops", "Count the letter a in tea.",
    "count = 0\nfor letter in 'tea':\n    if letter == 'a':\n        count += 1\nprint(count)", "1",
    [1, "Start with count = 0."], [2, "First letter = 't'."],
    [3, "No match. Skip the increment and keep count = 0."],
    [2, "Next letter = 'e'."], [3, "No match. The count is still 0."],
    [2, "Last letter = 'a'."], [3, "The letters match. Run the indented instruction."],
    [4, "Add one to count. It is now 1."], [2, "No letters remain. Leave the loop."],
    [5, "Display the final count of 1."]);

  trace("collections", "Count distinct visitors using their names as IDs.",
    "visits = ['Ana', 'Bo', 'Ana']\npeople = set(visits)\nprint(len(people))", "2",
    [1, "visits contains three entries, including Ana twice."],
    [2, "people contains Ana and Bo once each. Their order is unspecified."],
    [3, "Display the size of the set, 2."]);

  trace("functions", "Use recursion to total the numbers 1 through 3.",
    "def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\nprint(total(3))", "6",
    [1, "Define total. The body will run when called."], [5, "Call total with n = 3 before printing."],
    [2, "3 is above zero."], [4, "Keep 3 aside and call total(2)."],
    [2, "2 is above zero."], [4, "Keep 2 aside and call total(1)."],
    [2, "1 is above zero."], [4, "Keep 1 aside and call total(0)."],
    [2, "n = 0 reaches the stopping case."], [3, "Return 0 to the waiting call."],
    [4, "total(1) returns 1 + 0 = 1."], [4, "total(2) returns 2 + 1 = 3."],
    [4, "total(3) returns 3 + 3 = 6."], [5, "Display 6."]);

  trace("objects", "Give two counters independent values.",
    "class Counter:\n    def __init__(self):\n        self.count = 0\na = Counter()\nb = Counter()\na.count += 2\nprint(a.count, b.count)", "2 0",
    [1, "Create a class named Counter."], [2, "Define the method that initialises each new instance."],
    [4, "Construct the first counter."], [3, "Initialise its count to 0. The object becomes a."],
    [5, "Construct a separate counter."], [3, "Initialise its count to 0. The object becomes b."],
    [6, "Increase a.count to 2. The other counter stays at 0."], [7, "Print the two values separated by a space."]);

  trace("files", "Read a note or give a helpful message. Assume the file is missing.",
    "try:\n    with open('example-note.txt', 'r') as note:\n        print(note.read())\nexcept FileNotFoundError:\n    print('Create a note first')", "Create a note first",
    [1, "Start the operation that may fail."], [2, "The missing file raises FileNotFoundError. Skip the read and print inside with."],
    [4, "The exception matches this handler."], [5, "Display the suggested next step."]);

  trace("interviews", "Use linear search to find the first index of 7. Keep −1 if absent.",
    "items = [1, 4, 7, 9]\nfound = -1\nfor i in range(len(items)):\n    if items[i] == 7:\n        found = i\n        break\nprint(found)", "2",
    [1, "items has four values."], [2, "Set found to −1 until there is a match."],
    [3, "i = 0 selects the first position."], [4, "1 differs from 7. Continue."],
    [3, "Advance to i = 1."], [4, "4 differs from 7. Continue."],
    [3, "Advance to i = 2."], [4, "7 matches the target."],
    [5, "Save found = 2."], [6, "Stop the loop without checking 9."], [7, "Display the matching index 2."]);

  trace(1, "See how append and extend affect a list's length.",
    "a = [0]\na.append([1, 2])\na.extend([3, 4])\nprint(len(a))", "4",
    [1, "a has one item."], [2, "a becomes [0, [1, 2]]. The nested list occupies one position."],
    [3, "a becomes [0, [1, 2], 3, 4]. Each new number gets its own position."], [4, "Display the four outer positions as a count."]);

  trace(2, "Round a tie and compare two binary numbers.",
    "r = round(4.5)\na = 6 & 2\nb = 6 ^ 2\nprint(r, a, b)", "4 2 4",
    [1, "The even neighbour wins, so r = 4."], [2, "110 AND 010 gives 010. Set a = 2."],
    [3, "110 XOR 010 gives 100. Set b = 4."], [4, "Print r, a and b in that order."]);

  trace(3, "Handle division by zero and show a cleanup message.",
    "try:\n    print(7 / 0)\nexcept ZeroDivisionError:\n    print('retry')\nfinally:\n    print('end')", "retry\nend",
    [1, "Start the protected block."], [2, "Division fails before print receives a value."],
    [3, "The exception matches ZeroDivisionError."], [4, "The handler prints retry."],
    [5, "Enter cleanup after the handler."], [6, "Display end."]);

  trace(4, "Keep the first three terms of an endless sequence.",
    "from itertools import count, islice\nvalues = count(2, 3)\nfirst = list(islice(values, 3))\nprint(first)", "[2, 5, 8]",
    [1, "Import the sequence generator and slicing tool."], [2, "values starts at 2 and advances by 3."],
    [3, "Take 2, then 5, then 8. Stop after three values."], [4, "Print the finite list."]);

  trace(5, "Give a subclass its own label.",
    "class Course:\n    label = 'General'\nclass PythonCourse(Course):\n    label = 'Python'\nprint(Course.label, PythonCourse.label)", "General Python",
    [1, "Begin the parent class."], [2, "Course.label is General."],
    [3, "Create a subclass of Course."], [4, "PythonCourse defines its own label."], [5, "Each lookup finds the label on its own class."]);

  trace(6, "Use an immutable pair as a dictionary key.",
    "pair = ('tea', 'rice')\nprices = {pair: 50}\nprint(prices[pair])", "50",
    [1, "pair is a tuple containing two hashable strings."], [2, "Associate the key pair with 50."],
    [3, "Look up the same tuple and display 50."]);

  trace(7, "Generate an uppercase label while creating a class.",
    "class Label(type):\n    def __new__(m, name, bases, attrs):\n        attrs['label'] = name.upper()\n        return super().__new__(m, name, bases, attrs)\nclass Book(metaclass=Label):\n    pass\nprint(Book.label)", "BOOK",
    [1, "Label inherits from type so it can construct classes."], [2, "Define the creation method."],
    [5, "Select Label to construct Book."], [6, "The class body adds no attributes of its own."],
    [3, "The creation method receives name = 'Book' and adds label = 'BOOK'."],
    [4, "Create the class with the updated attributes."], [7, "Read the generated label and display BOOK."]);

  trace(8, "Check whether a whole word is a palindrome.",
    "word = 'abba'\nbackwards = word[::-1]\nprint(word == backwards)", "True",
    [1, "Store the four characters."], [2, "A slice with step −1 reads from right to left, giving abba."],
    [3, "The strings match. Display True."]);

  trace(9, "Count ways to climb four stairs in moves of one or two.",
    "ways = [1, 1]\nfor i in range(2, 5):\n    ways.append(ways[i-1] + ways[i-2])\nprint(ways[4])", "5",
    [1, "There is one way each to reach steps 0 and 1."],
    [2, "i = 2."], [3, "Append 1 + 1 = 2. Now ways = [1, 1, 2]."],
    [2, "i = 3."], [3, "Append 2 + 1 = 3. Now ways = [1, 1, 2, 3]."],
    [2, "i = 4."], [3, "Append 3 + 2 = 5. Now ways = [1, 1, 2, 3, 5]."],
    [2, "Stop before 5."], [4, "Read index 4 and display 5."]);

  window.traces = traces;
})();
