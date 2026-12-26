import type { PastPaper } from './types';

export const examMay2025: PastPaper = {
  id: 'may-2025',
  short: 'May 2025',
  title: 'May 2025',
  about: 'KTU supplementary exam',
  pdf: 'UCEST105-May-2025.pdf',
  keyPdf: 'UCEST105-May-2025-answer-key.pdf',
  questions: [
    {
      id: '1',
      marks: 3,
      topics: ['backtracking', 'means-ends'],
      text: [
        'Identify the most suitable problem-solving strategies for the following use cases. Justify your answer:',
        { list: ['(i) You are solving a complex Sudoku puzzle and are unsure how to proceed as you approach the final few cells.', '(ii) You are tasked with planning a family trip that involves selecting a destination, booking flights, and finding accommodation within a budget.'] },
      ],
      answer: [
        { marks: 1.5, title: '(i) Backtracking', blocks: ['Sudoku has strict rules. We try a number in a cell and go on. If a later cell has no number left, we go back, undo the last choice, and try another number. We do not start the whole puzzle again.'] },
        { marks: 1.5, title: '(ii) Means-ends analysis', blocks: ['The goal is a planned trip. We compare it with what we have now, and split the difference into sub-goals: choose a place, book the flights, find a hotel. We finish them one by one and keep checking the budget.'] },
      ],
      key: 'Naming the strategy and justifying it gets 1.5 marks for each case.',
    },
    {
      id: '2',
      marks: 3,
      topics: ['operators'],
      text: ['What will be the result of the following expressions in Python?', { python: '# (i)\n(50 - 5 * 6) // 4\n\n# (ii)\nnot (10 < 5) or (5 == 5)\n\n# (iii)\nTrue and 5' }],
      answer: [
        { marks: 1, title: '(i)', blocks: [{ python: 'print((50 - 5 * 6) // 4)', shows: '5' }, 'Brackets first: `5 * 6` is 30, and `50 - 30` is 20. Then `20 // 4` is **5**.'] },
        { marks: 1, title: '(ii)', blocks: [{ python: 'print(not (10 < 5) or (5 == 5))', shows: 'True' }, '`10 < 5` is False, so `not False` is True. `True or True` is **True**.'] },
        { marks: 1, title: '(iii)', blocks: [{ python: 'print(True and 5)', shows: '5' }, 'When the first value of `and` is true, Python gives back the second value. So the answer is **5**, not True.'] },
      ],
      key: '1 mark for each correct result.',
    },
    {
      id: '3',
      marks: 3,
      topics: ['pseudocode'],
      text: ['What are the advantages of using pseudocode over directly writing the code?'],
      answer: [
        {
          marks: 3,
          title: 'Three advantages',
          blocks: [{
            list: [
              '**We think only about the logic.** There are no strict rules of syntax to worry about.',
              '**It is easy to read and share.** Even a person who does not know the programming language can follow it.',
              '**It saves time later.** We find mistakes before we write code, and the same pseudocode can become a program in any language.',
            ],
          }],
        },
      ],
      key: 'At least 3 points with a short explanation. Any valid points are accepted.',
    },
    {
      id: '4',
      marks: 3,
      topics: ['flowcharts'],
      text: ['Draw a flowchart to print integers below 50.'],
      answer: [
        {
          marks: 3,
          title: 'Flowchart',
          blocks: [
            'We take the positive integers, so we start from 1.',
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'set', shape: 'box', x: 0, y: 64, text: 'i = 1', run: ['SET i = 1'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 148, text: 'i < 50 ?', run: ['i < 50'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 232, text: 'Print i', run: ['PRINT i'] },
                  { id: 'count', shape: 'box', x: 0, y: 296, text: 'i = i + 1', run: ['SET i = i + 1'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 368, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'print', label: 'Yes' },
                  { from: 'ask', to: 'stop', out: 'right', in: 'right', via: 150, label: 'No' },
                  { from: 'print', to: 'count' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -150 },
                ],
              },
              tries: [[[], Array.from({ length: 49 }, (_, i) => i + 1).join(' ')]],
            },
            'It prints 1, 2, 3, … 49. When i becomes 50, the answer is No, and it stops.',
          ],
        },
      ],
      key: '3 marks for a correct flowchart.',
    },
    {
      id: '5',
      marks: 3,
      topics: ['collections'],
      text: [
        'Given the following list:',
        { python: 'numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]' },
        'Write the slicing expressions to:',
        { steps: ['Extract the first 5 elements.', 'Extract every second element starting from the first element.', 'Reverse the list using slicing.'] },
      ],
      answer: [
        { marks: 1, title: '1. First 5 elements', blocks: [{ python: 'numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]\nprint(numbers[:5])', shows: '[10, 20, 30, 40, 50]' }, 'Position 5 is not included.'] },
        { marks: 1, title: '2. Every second element', blocks: [{ python: 'numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]\nprint(numbers[::2])', shows: '[10, 30, 50, 70, 90]' }, 'The last number in the slice is the step.'] },
        { marks: 1, title: '3. Reverse', blocks: [{ python: 'numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90]\nprint(numbers[::-1])', shows: '[90, 80, 70, 60, 50, 40, 30, 20, 10]' }, 'A step of -1 goes backwards.'] },
      ],
      key: '1 mark for each. Any other slice that gives the correct answer is accepted.',
    },
    {
      id: '6',
      marks: 3,
      topics: ['recursion'],
      text: ['What is circularity in recursion? How can you prevent circularity in recursive functions?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Circularity** means that a recursive function calls itself again and again without end. It happens when the base case is missing or is never reached. Python stops it with a RecursionError.'] },
        {
          marks: 2,
          title: 'How to prevent it',
          blocks: [
            { list: ['**Write a correct base case** that returns without calling the function again.', '**Move towards the base case.** Each call must get a smaller problem, like `n - 1`.', '**Test with different inputs**, such as 0 and 1, to be sure that it stops.'] },
            { python: 'def total(n):\n    if n == 0:          # base case\n        return 0\n    return n + total(n - 1)   # smaller each time\n\nprint(total(4))', shows: '10' },
          ],
        },
      ],
      key: '1 mark for circularity, and 2 marks for how to prevent it: a base case, progress towards it, and testing.',
    },
    {
      id: '7',
      marks: 3,
      topics: ['dynamic-programming'],
      text: ['Compare Dynamic Programming and Recursion in terms of their approach, efficiency, and use cases.'],
      answer: [
        {
          marks: 3,
          title: 'Comparison',
          blocks: [{
            table: [
              ['', 'Recursion', 'Dynamic programming'],
              ['Approach', 'A function calls itself with a smaller problem', 'Solves each small problem once and saves the answer'],
              ['Efficiency', 'Slow if the same small problems come again', 'Fast, because saved answers are used again. It needs extra memory.'],
              ['Use cases', 'Small problems that do not repeat: factorial, Tower of Hanoi', 'Small problems that repeat: Fibonacci, 0/1 knapsack'],
            ],
          }],
        },
      ],
      key: '1.5 marks for each side. Another way of presenting the comparison is accepted.',
    },
    {
      id: '8',
      marks: 3,
      topics: ['brute-force'],
      text: ['What is the brute-force computational problem-solving approach, and how many maximum attempts are required to guarantee opening a four-digit numerical padlock (digits ranging from 0 to 9) using this approach?'],
      answer: [
        { marks: 1.5, title: 'Brute force', blocks: ['**Brute force** means trying every possible answer, one after another, until the correct one is found. It is simple and always works, but it is slow when there are many possibilities.'] },
        { marks: 1.5, title: 'Number of attempts', blocks: ['Each of the 4 digits has 10 choices, so there are 10 × 10 × 10 × 10 = **10000** codes, from 0000 to 9999. In the worst case, the last one is correct. So we need at most 10000 attempts.'] },
      ],
      key: '1.5 marks for explaining the approach, and the rest for the number of attempts.',
    },
    {
      id: '9a',
      marks: 6,
      module: 1,
      topics: ['six-steps'],
      text: ['Walk through the six problem-solving steps to calculate the area of a circle.'],
      answer: [
        { marks: 1, title: '1. Understand the problem', blocks: [{ list: ['**Input:** the radius r.', '**Output:** the area.', '**Condition:** r must be more than 0.'] }] },
        { marks: 1, title: '2. Formulate a model', blocks: ['Area = π × r², where π is about 3.14.'] },
        { marks: 1, title: '3. Develop an algorithm', blocks: [{ pseudo: 'START\nINPUT r\nSET area = 3.14 * r * r\nPRINT "Area =", area\nSTOP', tries: [[[10], 'Area = 314']] }] },
        { marks: 1, title: '4. Write the program', blocks: [{ python: 'import math\n\nr = float(input("Radius: "))\narea = math.pi * r * r\nprint("Area =", round(area, 2))', input: '10', shows: 'Area = 314.16' }] },
        { marks: 1, title: '5. Test the program', blocks: [{ table: [['Radius', 'Expected', 'Program shows'], ['1', '3.14', '3.14'], ['10', '314.16', '314.16'], ['2.5', '19.63', '19.63']] }] },
        { marks: 1, title: '6. Evaluate the solution', blocks: ['All the results are correct. The program is short and quick. We can make it better by showing a message when the radius is negative.'] },
      ],
      key: '2 marks for the six steps, and 4 marks for explaining them for this problem.',
    },
    {
      id: '9b',
      marks: 3,
      module: 1,
      topics: ['data-types'],
      text: ['What are the basic data types in Python? Provide examples for each.'],
      answer: [
        {
          marks: 3,
          title: 'Basic data types',
          blocks: [
            { table: [['Type', 'What it holds', 'Example'], ['`int`', 'Whole numbers', '`age = 18`'], ['`float`', 'Decimal numbers', '`price = 99.5`'], ['`str`', 'Text', '`name = "Anu"`'], ['`bool`', 'True or False', '`passed = True`'], ['`complex`', 'Complex numbers', '`z = 3 + 4j`']] },
            '`type(x)` shows the type of a value.',
          ],
        },
      ],
      key: '3 marks for int, float, string, Boolean and complex, with examples.',
    },
    {
      id: '10a',
      marks: 5,
      module: 1,
      topics: ['heuristics'],
      text: ['What is the difference between algorithms and heuristics in problem-solving? Provide an example where heuristics lead to a faster solution than an algorithm.'],
      answer: [
        {
          marks: 3,
          title: 'Difference',
          blocks: [{
            table: [
              ['Algorithm', 'Heuristic'],
              ['Exact steps to solve a problem', 'A rule of thumb, or a shortcut'],
              ['Always gives the correct answer', 'Usually gives a good answer, but not always the best'],
              ['Can be slow for big problems', 'Fast, because it skips many possibilities'],
              ['Used when the answer must be exact', 'Used when a good answer now is enough'],
            ],
          }],
        },
        {
          marks: 2,
          title: 'Example: visiting 10 cities',
          blocks: [
            '**Algorithm:** check every order of the cities and pick the shortest trip. For 10 cities, there are 3628800 orders.',
            '**Heuristic:** always go to the nearest city that is left. We make only 9 or 10 quick choices.',
            'The heuristic is much faster. The trip is good, but it may not be the shortest one.',
          ],
        },
      ],
      key: '3 marks for the difference, and 2 marks for a suitable example with a reason.',
    },
    {
      id: '10b',
      marks: 4,
      module: 1,
      topics: ['python-programs', 'operators'],
      text: ['Write a Python program to convert the time input in minutes to hours and minutes. For example, 85 minutes is 1 hour 25 minutes.'],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['One hour has 60 minutes. `// 60` gives the full hours, and `% 60` gives the minutes that are left.'] },
        { marks: 3, title: 'Program', blocks: [{ python: 'total = int(input("Enter the minutes: "))\nhours = total // 60\nminutes = total % 60\nprint(hours, "hour", minutes, "minutes")', input: '85', shows: '1 hour 25 minutes' }] },
      ],
      key: '4 marks for any correct program. There are part marks for correct steps.',
    },
    {
      id: '11a',
      marks: 5,
      module: 2,
      topics: ['flowcharts'],
      text: ['You visit a shop to buy a new mobile. In connection with the festive season, the shop offers a 10% discount on all mobiles. In addition, the shop also gives a flat exchange price of 1000 for old mobiles. Draw a flowchart to input the original price of the mobile and print its selling price. Note that all customers may not have an old mobile for exchange.'],
      answer: [
        {
          marks: 5,
          title: 'Flowchart',
          blocks: [
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input price, old', run: ['INPUT price, old'] },
                  { id: 'discount', shape: 'box', x: 0, y: 128, text: 'discount = price × 10 / 100', run: ['SET discount = price * 10 / 100'] },
                  { id: 'less', shape: 'box', x: 0, y: 192, text: 'price = price - discount', run: ['SET price = price - discount'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 276, text: 'old = Yes ?', run: ['old == "Yes"'] },
                  { id: 'exchange', shape: 'box', x: 250, y: 276, text: 'price = price - 1000', run: ['SET price = price - 1000'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 364, text: 'Print price', run: ['PRINT price'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 428, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'discount' },
                  { from: 'discount', to: 'less' },
                  { from: 'less', to: 'ask' },
                  { from: 'ask', to: 'exchange', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'ask', to: 'print', label: 'No' },
                  { from: 'exchange', to: 'print', in: 'right' },
                  { from: 'print', to: 'stop' },
                ],
              },
              tries: [[[10000, 'Yes'], '8000'], [[10000, 'No'], '9000']],
            },
            '`old` is Yes if the customer gives an old mobile. For a price of 10000, the discount is 1000. So the customer pays 8000 with an old mobile, and 9000 without one.',
          ],
        },
      ],
      key: '5 marks for a flowchart with correct logic. Part marks are possible.',
    },
    {
      id: '11b',
      marks: 4,
      module: 2,
      topics: ['pseudo-decisions'],
      text: ['If the three sides of a triangle are input, write an algorithm/pseudocode to check whether the triangle is isosceles, equilateral, or scalene.'],
      answer: [
        {
          marks: 4,
          title: 'Pseudocode',
          blocks: [
            {
              pseudo: 'START\nINPUT a, b, c\nIF a + b <= c OR a + c <= b OR b + c <= a THEN\n    PRINT "Not a triangle"\nELSE IF a == b AND b == c THEN\n    PRINT "Equilateral"\nELSE IF a == b OR b == c OR a == c THEN\n    PRINT "Isosceles"\nELSE\n    PRINT "Scalene"\nENDIF\nSTOP',
              tries: [[[5, 5, 5], 'Equilateral'], [[5, 5, 3], 'Isosceles'], [[3, 5, 5], 'Isosceles'], [[5, 3, 5], 'Isosceles'], [[3, 4, 5], 'Scalene'], [[1, 2, 8], 'Not a triangle']],
            },
            '**Equilateral:** all sides are equal. **Isosceles:** two sides are equal. **Scalene:** no sides are equal. Check equilateral before isosceles.',
          ],
        },
      ],
      key: '4 marks for correct logic. The key also checks first that the sides can make a triangle.',
    },
    {
      id: '12a',
      marks: 5,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['Write pseudo code to determine the average age of students in a class. The user will stop giving the input by giving the age as 0.'],
      answer: [
        {
          marks: 4,
          title: 'Pseudocode',
          blocks: [{
            pseudo: 'START\nSET sum = 0\nSET count = 0\nINPUT age\nWHILE age != 0\n    SET sum = sum + age\n    SET count = count + 1\n    INPUT age\nENDWHILE\nIF count == 0 THEN\n    PRINT "No ages entered"\nELSE\n    PRINT "Average age =", sum / count\nENDIF\nSTOP',
            tries: [[[18, 20, 19, 0], 'Average age = 19'], [[0], 'No ages entered']],
          }],
        },
        { marks: 1, title: 'Explanation', blocks: ['We read one age before the loop, and the next one at the end of each round. So 0 is never added. For 18, 20, 19, 0, the average is 57 ÷ 3 = 19.'] },
      ],
      key: '5 marks for correct logic. A FOR loop with an IF that stops it is also accepted.',
    },
    {
      id: '12b',
      marks: 4,
      module: 2,
      topics: ['flowcharts'],
      text: ['Draw a flowchart to find the largest number from a series of numbers entered sequentially.'],
      answer: [
        {
          marks: 4,
          title: 'Flowchart',
          blocks: [
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input n, x', run: ['INPUT n, x'] },
                  { id: 'set', shape: 'box', x: 0, y: 128, text: 'large = x, i = 2', run: ['SET large = x', 'SET i = 2'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 212, text: 'i <= n ?', run: ['i <= n'] },
                  { id: 'next', shape: 'slanted', x: 0, y: 296, text: 'Input x', run: ['INPUT x'] },
                  { id: 'bigger', shape: 'diamond', x: 0, y: 380, text: 'x > large ?', run: ['x > large'] },
                  { id: 'keep', shape: 'box', x: 210, y: 380, text: 'large = x', run: ['SET large = x'] },
                  { id: 'count', shape: 'box', x: 0, y: 468, text: 'i = i + 1', run: ['SET i = i + 1'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 544, text: 'Print large', run: ['PRINT large'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 608, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'next', label: 'Yes' },
                  { from: 'ask', to: 'print', out: 'right', in: 'right', via: 310, label: 'No' },
                  { from: 'next', to: 'bigger' },
                  { from: 'bigger', to: 'keep', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'bigger', to: 'count', label: 'No' },
                  { from: 'keep', to: 'count', in: 'right' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -150 },
                  { from: 'print', to: 'stop' },
                ],
              },
              tries: [[[5, 4, 3, 9, 2, 5], '9'], [[3, -5, -2, -9], '-2'], [[1, 7], '7']],
            },
            '`n` is how many numbers there are. The first number is the largest so far. A bigger one takes its place.',
          ],
        },
      ],
      key: '4 marks for the flowchart. You do not need to write the algorithm.',
    },
    {
      id: '13a',
      marks: 3,
      module: 3,
      topics: ['collections', 'strings'],
      text: ['What are the primary differences between lists, tuples, and strings in Python in terms of mutability, usage, and methods?'],
      answer: [
        {
          marks: 3,
          title: 'Differences',
          blocks: [
            {
              table: [
                ['', 'List', 'Tuple', 'String'],
                ['Mutability', 'Can be changed', 'Cannot be changed', 'Cannot be changed'],
                ['Usage', 'Values that change, like marks', 'Fixed values, like a date', 'Text'],
                ['Methods', 'Many: `append()`, `remove()`, `sort()`', 'Only `count()` and `index()`', 'For text: `upper()`, `split()`, `replace()`'],
                ['Example', '`[1, 2, 3]`', '`(1, 2, 3)`', '`"abc"`'],
              ],
            },
          ],
        },
      ],
      key: '1 mark each for mutability, usage and methods.',
    },
    {
      id: '13b',
      marks: 3,
      module: 3,
      topics: ['functions', 'strings'],
      text: [
        'Write a Python function `isValid_mobile_no` to check whether a given number is a valid mobile number or not. The program should validate the number based on the following rules:',
        { steps: ['The number must contain exactly 10 digits.', 'The first digit of the number must be 7, 8, or 9.'] },
      ],
      answer: [
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'def isValid_mobile_no(number):\n    return len(number) == 10 and number.isdigit() and number[0] in "789"\n\nnumber = input("Enter the mobile number: ")\nif isValid_mobile_no(number):\n    print("Valid mobile number")\nelse:\n    print("Not a valid mobile number")', input: '9876543210', shows: 'Valid mobile number' },
            'We keep the number as text, so that `len()` can count its digits and `number[0]` is the first one.',
          ],
        },
      ],
      key: '3 marks for correct logic, with part marks.',
    },
    {
      id: '13c',
      marks: 3,
      module: 3,
      topics: ['recursion'],
      text: ['Write a recursive function in python to find the GCD of two numbers.'],
      answer: [
        {
          marks: 3,
          title: 'Function',
          blocks: [
            { python: 'def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\nprint(gcd(48, 18))', shows: '6' },
            'Trace: `gcd(48, 18)` → `gcd(18, 12)` → `gcd(12, 6)` → `gcd(6, 0)` = 6.',
          ],
        },
      ],
      key: '3 marks for a recursive function. A correct program without recursion gets only 1 mark.',
    },
    {
      id: '14a',
      marks: 4,
      module: 3,
      topics: ['collections'],
      text: ['Write a Python program to Input two lists from the user. Merge these lists into a third list such that in the merged list, all even numbers occur first followed by odd numbers. Both the even numbers and odd numbers should be in sorted order.'],
      answer: [
        {
          marks: 4,
          title: 'Program',
          blocks: [
            { python: 'a = [int(x) for x in input("First list: ").split()]\nb = [int(x) for x in input("Second list: ").split()]\n\neven = []\nodd = []\nfor x in a + b:\n    if x % 2 == 0:\n        even.append(x)\n    else:\n        odd.append(x)\n\neven.sort()\nodd.sort()\nmerged = even + odd\nprint(merged)', input: '3 8 5\n2 7 4', shows: '[2, 4, 8, 3, 5, 7]' },
            '`a + b` joins the two lists. We separate even and odd numbers, sort each part, and join them.',
          ],
        },
      ],
      key: 'Full marks for any correct program. It does not need list comprehension.',
    },
    {
      id: '14b',
      marks: 5,
      module: 3,
      topics: ['call-stack', 'recursion'],
      text: ['Write a recursive function to multiply two positive numbers. Trace the function calls for multiplying 3 and 4, and explain the changes in the call stack during execution.'],
      answer: [
        {
          marks: 2.5,
          title: 'Function',
          blocks: [
            '3 × 4 is 3 + 3 + 3 + 3. So we add `a` once, and multiply `a` by `b - 1`.',
            { python: 'def multiply(a, b):\n    if b == 0:\n        return 0\n    return a + multiply(a, b - 1)\n\nprint(multiply(3, 4))', shows: '12' },
          ],
        },
        {
          marks: 2.5,
          title: 'Call stack',
          blocks: [
            '**It grows:** each call waits for the next one, and goes on top of the stack.',
            { table: [['Call', 'Waits for'], ['multiply(3, 4)', '3 + multiply(3, 3)'], ['multiply(3, 3)', '3 + multiply(3, 2)'], ['multiply(3, 2)', '3 + multiply(3, 1)'], ['multiply(3, 1)', '3 + multiply(3, 0)'], ['multiply(3, 0)', 'Nothing. This is the base case.']] },
            '**It shrinks:** the last call returns first (LIFO), and each answer goes to the call below it.',
            { table: [['Call', 'Returns'], ['multiply(3, 0)', '0'], ['multiply(3, 1)', '3 + 0 = 3'], ['multiply(3, 2)', '3 + 3 = 6'], ['multiply(3, 3)', '3 + 6 = 9'], ['multiply(3, 4)', '3 + 9 = 12']] },
          ],
        },
      ],
      key: '2.5 marks for the recursive function, and 2.5 marks for the changes in the call stack.',
    },
    {
      id: '15a',
      marks: 6,
      module: 4,
      topics: ['divide-and-conquer'],
      text: ['Illustrate the process of sorting the array [15, 8, 3, 12, 6, 10, 4, 1] using the merge sort algorithm. Draw a diagram showing how the array is split and merged at each stage.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            { pseudo: 'FUNCTION MergeSort(A)\n    IF A has only one number THEN\n        RETURN A\n    ENDIF\n    SET left = MergeSort(first half of A)\n    SET right = MergeSort(second half of A)\n    RETURN Merge(left, right)\nENDFUNCTION' },
            '**Merge:** compare the front numbers of the two lists. Take the smaller one. Repeat until both lists are empty.',
          ],
        },
        {
          marks: 3,
          title: 'Diagram',
          blocks: [
            { pseudo: 'SPLIT\n[15 8 3 12 6 10 4 1]\n[15 8 3 12] [6 10 4 1]\n[15 8] [3 12] [6 10] [4 1]\n[15] [8] [3] [12] [6] [10] [4] [1]\n\nMERGE\n[8 15] [3 12] [6 10] [1 4]\n[3 8 12 15] [1 4 6 10]\n[1 3 4 6 8 10 12 15]' },
            'In your answer, draw lines from each part to the parts below it.',
          ],
        },
      ],
      key: '3 marks for the algorithm or pseudocode, and 3 marks for the diagram.',
    },
    {
      id: '15b',
      marks: 3,
      module: 4,
      topics: ['dynamic-programming'],
      text: ['What is memoization, and how does it differ from tabulation in dynamic programming?'],
      answer: [
        { marks: 1.5, title: 'Memoization', blocks: ['**Memoization** is recursion that saves each answer. Before working something out, it checks if the answer is already saved. It starts from the big problem, so it is **top-down**.'] },
        {
          marks: 1.5,
          title: 'How tabulation differs',
          blocks: [{ table: [['Memoization', 'Tabulation'], ['Top-down', 'Bottom-up'], ['Uses recursion', 'Uses a loop'], ['Solves only the small problems it needs', 'Fills the whole table in order'], ['Uses the call stack', 'Does not use the call stack']] }],
        },
      ],
      key: '1.5 marks for each of the two.',
    },
    {
      id: '16a',
      marks: 5,
      module: 4,
      topics: ['greedy'],
      text: ['A vending machine needs to return change to a customer using the least number of coins. The machine has an infinite supply of coins of denominations. Implement the greedy algorithm to determine the combination of coins that minimizes the total number of coins used to make a given amount of change.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm in Python',
          blocks: [{ python: 'def change(coins, amount):\n    coins.sort(reverse=True)\n    result = []\n    for coin in coins:\n        while amount >= coin:\n            amount = amount - coin\n            result.append(coin)\n    return result\n\nprint(change([1, 2, 5, 10], 28))', shows: '[10, 10, 5, 2, 1]' }],
        },
        {
          marks: 2,
          title: 'Explanation',
          blocks: [
            { steps: ['Sort the coins from largest to smallest.', 'Take the largest coin that fits, and subtract it from the amount.', 'Repeat with the same coin while it fits. Then go to the next coin.', 'Stop when nothing is left.'] },
            'The question does not give the coins, so we take 1, 2, 5 and 10. For 28, we use 5 coins. For some coins, like 1, 3 and 4, greedy does not always give the least number.',
          ],
        },
      ],
      key: '3 marks for the algorithm or pseudocode, and 2 marks for the explanation.',
    },
    {
      id: '16b',
      marks: 4,
      module: 4,
      topics: ['greedy-vs-dp'],
      text: ['Compare Greedy Algorithms and Dynamic Programming in terms of their approach, solution guarantee, and applicable scenarios. Provide examples where each approach is preferred.'],
      answer: [
        {
          marks: 3,
          title: 'Comparison',
          blocks: [{
            table: [
              ['', 'Greedy', 'Dynamic programming'],
              ['Approach', 'Takes the best choice at this moment, and never goes back', 'Solves each small problem once, saves it, and compares the choices'],
              ['Solution guarantee', 'Best answer only if the problem has the greedy choice property and optimal substructure', 'Best answer if the problem has optimal substructure. It is useful when the small problems overlap.'],
              ['Where it is used', 'When the best choice now is always safe', 'When a choice now can spoil a later one'],
            ],
          }],
        },
        { marks: 1, title: 'Examples', blocks: [{ list: ['**Greedy:** fractional knapsack, choosing the most activities.', '**Dynamic programming:** Fibonacci numbers, 0/1 knapsack, longest common subsequence.'] }] },
      ],
      key: 'Marks are for the comparison on all three points, and for examples of each.',
    },
  ],
};
