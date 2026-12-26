import type { PastPaper } from './types';

export const modelPaper: PastPaper = {
  id: 'model',
  short: 'Model',
  title: 'Model paper',
  about: 'Model question paper for the 2024 scheme',
  questions: [
    {
      id: '1',
      marks: 3,
      topics: ['functions'],
      text: ['How do you use a decomposition strategy to design a menu-driven calculator that supports four basic arithmetic operators - addition, subtraction, multiplication, and division?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Decomposition** means breaking a big problem into smaller ones. We solve each small one, and then join them.'] },
        {
          marks: 2,
          title: 'Parts of the calculator',
          blocks: [
            {
              list: [
                '`show_menu()` prints the choices: 1 Add, 2 Subtract, 3 Multiply, 4 Divide, 5 Exit.',
                '`read_numbers()` asks for the two numbers.',
                '`add`, `subtract`, `multiply` and `divide` each do one operation. `divide` also checks that the second number is not 0.',
                '`main()` shows the menu, reads the choice, calls the right function, prints the answer, and repeats until the user picks Exit.',
              ],
            },
            'Each part is small, so it is easy to write, test and change.',
          ],
        },
      ],
    },
    {
      id: '2',
      marks: 3,
      topics: ['dynamic-programming'],
      text: ['A mad scientist wishes to make a chain out of plutonium and lead pieces. There is a problem, however. If the scientist places two pieces of plutonium next to each other, BOOM! The question is, in how many ways can the scientist safely construct a chain of length n?'],
      answer: [
        {
          marks: 2,
          title: 'Look at the last piece',
          blocks: [
            'Let f(n) be the number of safe chains of length n.',
            { list: ['If the last piece is **lead**, the first n − 1 pieces can be any safe chain: f(n − 1) ways.', 'If the last piece is **plutonium**, the piece before it must be lead. The first n − 2 pieces can be any safe chain: f(n − 2) ways.'] },
            'So **f(n) = f(n − 1) + f(n − 2)**, with f(1) = 2 and f(2) = 3.',
          ],
        },
        {
          marks: 1,
          title: 'Answer',
          blocks: [
            { table: [['n', '1', '2', '3', '4', '5'], ['f(n)', '2', '3', '5', '8', '13']] },
            'For n = 2, the safe chains are LL, LP and PL. These are Fibonacci numbers, so we can fill a table with dynamic programming.',
          ],
        },
      ],
    },
    {
      id: '3',
      marks: 3,
      topics: ['pseudo-decisions'],
      text: ['Write a case statement that will examine the value of flag and print one of the following messages, based on its value.', { table: [['Flag value', 'Message'], ['1', 'Hot'], ['2', 'Luke warm'], ['3', 'Cold'], ['Any other value', 'Out of range']] }],
      answer: [
        {
          marks: 3,
          title: 'Case statement',
          blocks: [
            { pseudo: 'START\nINPUT flag\nSWITCH flag\n    CASE 1: PRINT "Hot"\n    CASE 2: PRINT "Luke warm"\n    CASE 3: PRINT "Cold"\n    DEFAULT: PRINT "Out of range"\nENDSWITCH\nSTOP', tries: [[[1], 'Hot'], [[2], 'Luke warm'], [[3], 'Cold'], [[9], 'Out of range']] },
            '`DEFAULT` runs when no case matches.',
          ],
        },
      ],
    },
    {
      id: '4',
      marks: 3,
      topics: ['flowcharts'],
      text: ['Draw a flowchart to print the numbers that are divisible by 4 but not by 3 in a list of n positive numbers.'],
      answer: [
        {
          marks: 3,
          title: 'Flowchart',
          blocks: [
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input n', run: ['INPUT n'] },
                  { id: 'set', shape: 'box', x: 0, y: 128, text: 'i = 1', run: ['SET i = 1'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 212, text: 'i <= n ?', run: ['i <= n'] },
                  { id: 'number', shape: 'slanted', x: 0, y: 296, text: 'Input x', run: ['INPUT x'] },
                  { id: 'four', shape: 'diamond', x: 0, y: 380, text: 'x MOD 4 = 0 ?', run: ['x MOD 4 == 0'] },
                  { id: 'three', shape: 'diamond', x: 0, y: 480, text: 'x MOD 3 = 0 ?', run: ['x MOD 3 == 0'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 564, text: 'Print x', run: ['PRINT x'] },
                  { id: 'count', shape: 'box', x: 0, y: 628, text: 'i = i + 1', run: ['SET i = i + 1'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 696, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'number', label: 'Yes' },
                  { from: 'ask', to: 'stop', out: 'right', in: 'right', via: 200, label: 'No' },
                  { from: 'number', to: 'four' },
                  { from: 'four', to: 'three', label: 'Yes' },
                  { from: 'four', to: 'count', out: 'right', in: 'right', via: 150, label: 'No' },
                  { from: 'three', to: 'print', label: 'No' },
                  { from: 'three', to: 'count', out: 'right', in: 'right', via: 150, label: 'Yes' },
                  { from: 'print', to: 'count' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -150 },
                ],
              },
              tries: [[[5, 4, 12, 8, 9, 20], '4 8 20']],
            },
            '`x MOD 4 = 0` means that x is divisible by 4. For 4, 12, 8, 9, 20, it prints 4, 8 and 20.',
          ],
        },
      ],
    },
    {
      id: '5',
      marks: 3,
      topics: ['recursion'],
      text: ['Identify and rectify the problem with the following recursive definition to find the greatest common divisor of two positive integers.', { pseudo: 'ABC(n, m)\n    if n == 2 return m\n    else return ABC(m, n mod m)' }],
      answer: [
        {
          marks: 1.5,
          title: 'The problem',
          blocks: ['The **base case is wrong**. The method should stop when the second number is 0, not when n is 2. For ABC(9, 6), the calls are ABC(6, 3) and ABC(3, 0). It does not stop there, so it tries `3 mod 0`, which is an error. For ABC(2, 4), it stops at once and returns 4, but the GCD is 2.'],
        },
        {
          marks: 1.5,
          title: 'Corrected definition',
          blocks: [
            { pseudo: 'ABC(n, m)\n    if m == 0 return n\n    else return ABC(m, n mod m)' },
            'Check: ABC(9, 6) → ABC(6, 3) → ABC(3, 0) = 3. The GCD of 9 and 6 is 3.',
          ],
        },
      ],
    },
    {
      id: '6',
      marks: 3,
      topics: ['recursion'],
      text: ['Write a recursive procedure to search for a key in a list of n integers.'],
      answer: [
        {
          marks: 2,
          title: 'Procedure',
          blocks: [{ pseudo: 'FUNCTION Search(A, n, key, i)\n    IF i == n THEN\n        RETURN -1\n    ENDIF\n    IF A[i] == key THEN\n        RETURN i\n    ENDIF\n    RETURN Search(A, n, key, i + 1)\nENDFUNCTION' }],
        },
        { marks: 1, title: 'Explanation', blocks: ['Start with `Search(A, n, key, 0)`. If i reaches n, the key is not in the list, so return -1. If A[i] is the key, return its position. Otherwise, search the rest of the list.', 'Example: in 5, 8, 3, 9, the key 3 is found at position 2.'] },
      ],
    },
    {
      id: '7',
      marks: 3,
      topics: ['greedy-vs-dp'],
      text: ['Compare and contrast greedy and dynamic programming strategies.'],
      answer: [
        {
          marks: 3,
          title: 'Comparison',
          blocks: [
            {
              table: [
                ['Greedy', 'Dynamic programming'],
                ['Takes the best choice at this moment', 'Looks at all the choices, using saved answers'],
                ['Never goes back to change a choice', 'Compares choices before deciding'],
                ['Does not always give the best answer', 'Gives the best answer when the problem suits it'],
                ['Fast, and needs little memory', 'Needs more time, and a table to save answers'],
                ['Example: fractional knapsack', 'Example: Fibonacci, 0/1 knapsack'],
              ],
            },
            '**Same in both:** they build the answer from smaller parts, so the problem needs **optimal substructure**.',
          ],
        },
      ],
    },
    {
      id: '8',
      marks: 3,
      topics: ['brute-force'],
      text: ['Give the pseudocode for brute force technique to find the mode of elements in an array. Mode is the value that appears most frequently in the array.'],
      answer: [
        {
          marks: 3,
          title: 'Pseudocode',
          blocks: [
            'For **every** element, count how many times it appears. Keep the one with the highest count.',
            { pseudo: 'START\nINPUT A, n\nSET mode = A[0]\nSET best = 0\nFOR i = 0 TO n - 1\n    SET count = 0\n    FOR j = 0 TO n - 1\n        IF A[j] == A[i] THEN\n            SET count = count + 1\n        ENDIF\n    ENDFOR\n    IF count > best THEN\n        SET best = count\n        SET mode = A[i]\n    ENDIF\nENDFOR\nPRINT mode\nSTOP' },
            'For 3, 5, 3, 7, 3, the counts are 3, 1, 3, 1, 3. So the mode is 3.',
          ],
        },
      ],
    },
    {
      id: '9',
      marks: 9,
      module: 1,
      topics: ['six-steps'],
      text: ['Walk through the six problem-solving steps to find the largest number out of three numbers.'],
      answer: [
        { marks: 1.5, title: '1. Understand the problem', blocks: [{ list: ['**Input:** three numbers a, b and c.', '**Output:** the largest one.', '**Condition:** some of them can be equal.'] }] },
        { marks: 1.5, title: '2. Formulate a model', blocks: ['There is no formula here, so we use comparisons. a is the largest if a ≥ b and a ≥ c. If not, b is the largest if b ≥ c. Otherwise it is c.'] },
        {
          marks: 2,
          title: '3. Develop an algorithm',
          blocks: [{ pseudo: 'START\nINPUT a, b, c\nIF a >= b AND a >= c THEN\n    SET largest = a\nELSE IF b >= c THEN\n    SET largest = b\nELSE\n    SET largest = c\nENDIF\nPRINT "Largest =", largest\nSTOP', tries: [[[7, 3, 5], 'Largest = 7'], [[2, 9, 4], 'Largest = 9'], [[1, 6, 8], 'Largest = 8'], [[5, 5, 2], 'Largest = 5']] }],
        },
        { marks: 2, title: '4. Write the program', blocks: [{ python: 'a = int(input("First number: "))\nb = int(input("Second number: "))\nc = int(input("Third number: "))\nif a >= b and a >= c:\n    largest = a\nelif b >= c:\n    largest = b\nelse:\n    largest = c\nprint("Largest =", largest)', input: '7\n3\n5', shows: 'Largest = 7' }] },
        { marks: 1, title: '5. Test the program', blocks: ['Test each path, and also equal numbers:', { table: [['Numbers', 'Expected', 'Program shows'], ['7, 3, 5', '7', '7'], ['2, 9, 4', '9', '9'], ['1, 6, 8', '8', '8'], ['5, 5, 2', '5', '5']] }] },
        { marks: 1, title: '6. Evaluate the solution', blocks: ['All the tests are correct, so the solution works. It uses at most 3 comparisons. For more than three numbers, it is better to use a loop.'] },
      ],
    },
    {
      id: '10a',
      marks: 5,
      module: 1,
      topics: ['means-ends'],
      text: ['Your professor has given you an assignment on “Algorithmic thinking” to be submitted by this Wednesday. How do you employ means-end analysis to devise a strategy for completing your assignment before the deadline?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Means-ends analysis** compares the current state with the goal state, and takes steps to remove the differences one by one.'] },
        { marks: 1, title: 'Current state and goal state', blocks: [{ list: ['**Current state:** I have the question, but nothing is written.', '**Goal state:** the finished assignment is submitted before Wednesday.'] }] },
        {
          marks: 2,
          title: 'Differences and steps',
          blocks: [{ table: [['Difference', 'Step', 'Finish by'], ['I do not understand the question fully', 'Read it, and ask a friend or the professor', 'Saturday'], ['I have no material', 'Collect notes, the textbook and examples', 'Sunday'], ['It is not written', 'Make an outline, then write each part', 'Monday'], ['It may have mistakes', 'Read it again and correct it', 'Tuesday'], ['It is not submitted', 'Print or upload it', 'Tuesday night']] }],
        },
        { marks: 1, title: 'Check and repeat', blocks: ['After each step, I compare with the goal again. If I am behind, I work on the biggest gap first, for example by writing the main answers before making it look good.'] },
      ],
    },
    {
      id: '10b',
      marks: 4,
      module: 1,
      topics: ['heuristics'],
      text: ['Name two current problems in your life that might be solved through a heuristic approach. Explain why each of these problems can be solved using heuristics.'],
      answer: [
        { marks: 2, title: 'Problem 1: what to study first', blocks: ['**Rule:** start with the subject whose exam is nearest, and with topics that were asked often.', '**Why a heuristic suits it:** there are too many possible timetables to compare. A good plan now is more useful than a perfect plan later.'] },
        { marks: 2, title: 'Problem 2: the quickest way to college', blocks: ['**Rule:** take the main road before 8 am, and the side road after that, because the main road gets crowded.', '**Why a heuristic suits it:** traffic changes every day, so we can never be sure of the best route. A rule from experience works on most days.'] },
      ],
    },
    {
      id: '11a',
      marks: 6,
      module: 2,
      topics: ['flowcharts'],
      text: ['Mr. Shyam, a history professor, would like to know the percentage increase in the population of our country per decade given the first decade and the last decade. Other given data include the population at the beginning of each decade. Draw a flowchart for determining the percentage increase in the population.'],
      answer: [
        { marks: 1, title: 'Formula', blocks: ['Percentage increase = (new − old) ÷ old × 100, where old and new are the populations at the start of two decades that follow each other.'] },
        {
          marks: 5,
          title: 'Flowchart',
          blocks: [
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'years', shape: 'slanted', x: 0, y: 64, text: 'Input first, last', run: ['INPUT first, last'] },
                  { id: 'old', shape: 'slanted', x: 0, y: 128, text: 'Input old', run: ['INPUT old'] },
                  { id: 'set', shape: 'box', x: 0, y: 192, text: 'year = first + 10', run: ['SET year = first + 10'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 276, text: 'year <= last ?', run: ['year <= last'] },
                  { id: 'new', shape: 'slanted', x: 0, y: 360, text: 'Input new', run: ['INPUT new'] },
                  { id: 'percent', shape: 'box', x: 0, y: 424, text: 'p = (new - old) / old × 100', run: ['SET p = (new - old) / old * 100'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 488, text: 'Print year, p', run: ['PRINT year, p'] },
                  { id: 'shift', shape: 'box', x: 0, y: 552, text: 'old = new', run: ['SET old = new'] },
                  { id: 'count', shape: 'box', x: 0, y: 616, text: 'year = year + 10', run: ['SET year = year + 10'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 684, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'years' },
                  { from: 'years', to: 'old' },
                  { from: 'old', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'new', label: 'Yes' },
                  { from: 'ask', to: 'stop', out: 'right', in: 'right', via: 160, label: 'No' },
                  { from: 'new', to: 'percent' },
                  { from: 'percent', to: 'print' },
                  { from: 'print', to: 'shift' },
                  { from: 'shift', to: 'count' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -160 },
                ],
              },
              tries: [[[1991, 2011, 80, 100, 120], '2001 25 2011 20']],
            },
            'Example: if the population is 80, then 100, then 120 crore, the increases are 25% and 20%. After each round, `new` becomes the `old` of the next decade.',
          ],
        },
      ],
    },
    {
      id: '11b',
      marks: 3,
      module: 2,
      topics: ['flowcharts'],
      text: ['Draw a flowchart to find the average mileage of a car in kilometers per litre after six fill-ups at petrol pumps. Input data include the number of litres of diesel, the starting odometer reading, and the odometer reading at each fillup.'],
      answer: [
        {
          marks: 3,
          title: 'Flowchart',
          blocks: [
            'Mileage = distance travelled ÷ total litres. The distance is the last odometer reading minus the starting reading.',
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'first', shape: 'slanted', x: 0, y: 64, text: 'Input first', run: ['INPUT first'] },
                  { id: 'set', shape: 'box', x: 0, y: 128, text: 'total = 0, i = 1', run: ['SET total = 0', 'SET i = 1'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 212, text: 'i <= 6 ?', run: ['i <= 6'] },
                  { id: 'fill', shape: 'slanted', x: 0, y: 296, text: 'Input litres, reading', run: ['INPUT litres, reading'] },
                  { id: 'add', shape: 'box', x: 0, y: 360, text: 'total = total + litres', run: ['SET total = total + litres'] },
                  { id: 'count', shape: 'box', x: 0, y: 424, text: 'i = i + 1', run: ['SET i = i + 1'] },
                  { id: 'result', shape: 'box', x: 0, y: 500, text: 'm = (reading - first) / total', run: ['SET m = (reading - first) / total'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 564, text: 'Print m', run: ['PRINT m'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 628, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'first' },
                  { from: 'first', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'fill', label: 'Yes' },
                  { from: 'ask', to: 'result', out: 'right', in: 'right', via: 160, label: 'No' },
                  { from: 'fill', to: 'add' },
                  { from: 'add', to: 'count' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -160 },
                  { from: 'result', to: 'print' },
                  { from: 'print', to: 'stop' },
                ],
              },
              tries: [[[1000, 10, 1150, 10, 1300, 10, 1450, 10, 1600, 10, 1750, 10, 1900], '15']],
            },
          ],
        },
      ],
    },
    {
      id: '12a',
      marks: 6,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['A standard science experiment is to drop a ball and see how high it bounces. Once the “bounciness” of the ball has been determined, the ratio gives a bounciness index. For example, if a ball dropped from a height of 10 feet bounces 6 feet high, the index is 0.6, and the total distance traveled by the ball is 16 feet after one bounce. If the ball were to continue bouncing, the distance after two bounces would be 10 ft + 6 ft + 6 ft + 3.6 ft = 25.6 ft. Note that the distance traveled for each successive bounce is the distance to the floor plus 0.6 of that distance as the ball comes back up. Write an algorithm that lets the user enter the initial height of the ball, bounciness index and the number of times the ball is allowed to continue bouncing. Output should be the total distance traveled by the ball.'],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['In each bounce, the ball falls `height`, and then goes up `height * index`. The height it reached is the starting height for the next bounce.'] },
        {
          marks: 4,
          title: 'Algorithm',
          blocks: [{ pseudo: 'START\nINPUT height, index, bounces\nSET total = 0\nFOR i = 1 TO bounces\n    SET up = height * index\n    SET total = total + height + up\n    SET height = up\nENDFOR\nPRINT "Total distance =", total\nSTOP', tries: [[[10, 0.6, 1], 'Total distance = 16'], [[10, 0.6, 2], 'Total distance = 25.6']] }],
        },
        { marks: 1, title: 'Check with the example', blocks: [{ table: [['Bounce', 'Falls', 'Goes up', 'Total'], ['1', '10', '6', '16'], ['2', '6', '3.6', '25.6']] }] },
      ],
    },
    {
      id: '12b',
      marks: 3,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['Light travels at 3 × 10⁸ meters per second. A light-year is the distance a light beam travels in one year. Write an algorithm that inputs a large distance value (in meters) and displays it in light-years.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            'One light-year = speed × seconds in a year = 3 × 10⁸ × 365 × 24 × 60 × 60 metres.',
            { pseudo: 'START\nINPUT distance\nSET speed = 300000000\nSET seconds = 365 * 24 * 60 * 60\nSET lightyear = speed * seconds\nPRINT "Light-years =", distance / lightyear\nSTOP', tries: [[[18921600000000000], 'Light-years = 2']] },
            'One light-year is about 9.46 × 10¹⁵ metres.',
          ],
        },
      ],
    },
    {
      id: '13a',
      marks: 5,
      module: 3,
      topics: ['recursion', 'functions'],
      text: ['Write a recursive function to find an array’s minimum and maximum elements. Your method should return a tuple (a, b), where a is the minimum element and b is the maximum.'],
      answer: [
        { marks: 2, title: 'Idea', blocks: [{ list: ['**Base case:** if there is only one element, it is both the minimum and the maximum.', '**Recursive case:** find the minimum and maximum of the rest, and compare them with the first element.'] }] },
        { marks: 3, title: 'Function', blocks: [{ python: 'def min_max(numbers):\n    if len(numbers) == 1:\n        return (numbers[0], numbers[0])\n    low, high = min_max(numbers[1:])\n    if numbers[0] < low:\n        low = numbers[0]\n    if numbers[0] > high:\n        high = numbers[0]\n    return (low, high)\n\nprint(min_max([6, 2, 9, 4]))', shows: '(2, 9)' }] },
      ],
    },
    {
      id: '13b',
      marks: 4,
      module: 3,
      topics: ['matrices'],
      text: ['Write a program to input a matrix and determine its type: lower triangular, upper triangular, or diagonal.'],
      answer: [
        { marks: 1, title: 'Rules', blocks: [{ list: ['**Lower triangular:** everything above the main diagonal is 0 (where j > i).', '**Upper triangular:** everything below the main diagonal is 0 (where j < i).', '**Diagonal:** both are true.'] }] },
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'n = int(input("Size of the matrix: "))\na = []\nfor i in range(n):\n    a.append([int(x) for x in input("Enter a row: ").split()])\n\nlower = upper = True\nfor i in range(n):\n    for j in range(n):\n        if j > i and a[i][j] != 0:\n            lower = False\n        if j < i and a[i][j] != 0:\n            upper = False\n\nif lower and upper:\n    print("Diagonal")\nelif lower:\n    print("Lower triangular")\nelif upper:\n    print("Upper triangular")\nelse:\n    print("None of these")', input: '3\n1 0 0\n4 5 0\n7 8 9', shows: 'Lower triangular' },
          ],
        },
      ],
    },
    {
      id: '14a',
      marks: 6,
      module: 3,
      topics: ['collections', 'strings'],
      text: ['Write a program to read N words and display them in the increasing order of their lengths. The length of each word is also to be displayed.'],
      answer: [
        {
          marks: 5,
          title: 'Program',
          blocks: [{ python: 'n = int(input("How many words? "))\nwords = []\nfor i in range(n):\n    words.append(input("Enter a word: "))\n\nwords.sort(key=len)\n\nfor word in words:\n    print(word, len(word))', input: '4\nbanana\nfig\nmango\nkiwi', shows: 'fig 3\nkiwi 4\nmango 5\nbanana 6' }],
        },
        { marks: 1, title: 'Explanation', blocks: ['We read the words into a list. `sort(key=len)` puts them in order of length, not in alphabetical order. `len(word)` gives the length of each word.'] },
      ],
    },
    {
      id: '14b',
      marks: 3,
      module: 3,
      topics: ['python-loops'],
      text: ['There are 500 light bulbs (numbered 1 to 500) arranged in a row. Initially, they are all OFF. Starting with bulb 2, all even numbered bulbs are turned ON. Next, starting with bulb 3, and visiting every third bulb, it is turned ON if it is OFF, and it is turned OFF if it is ON. This procedure is repeated for every fourth bulb, then every fifth bulb, and so on up to the 500th bulb. Devise an algorithm to determine which bulbs glow at the end of the above exercise.'],
      answer: [
        {
          marks: 2,
          title: 'Algorithm',
          blocks: [
            { pseudo: 'START\nSET all 500 bulbs to OFF\nFOR step = 2 TO 500\n    FOR bulb = step TO 500, going up by step\n        change bulb: OFF becomes ON, ON becomes OFF\n    ENDFOR\nENDFOR\nFOR bulb = 1 TO 500\n    IF bulb is ON THEN\n        PRINT bulb\n    ENDIF\nENDFOR\nSTOP' },
          ],
        },
        {
          marks: 1,
          title: 'Result',
          blocks: [
            'A bulb changes once for each of its divisors except 1. A perfect square has an odd number of divisors, so it changes an even number of times and ends OFF.',
            'So **every bulb glows except the perfect squares** 1, 4, 9, 16, … 484. That is 500 − 22 = 478 bulbs.',
          ],
        },
      ],
    },
    {
      id: '15a',
      marks: 6,
      module: 4,
      topics: ['greedy'],
      text: [
        'Studies show that the capacity of an empty human stomach is 1.5 litres on average. Give a greedy algorithm to output an efficient lunch menu maximizing the total nutritional value. The available items along with their nutritional values are tabulated below:',
        { table: [['Recipe', 'Available quantity', 'Nutritional value'], ['Cooked rice', '2.5 cups', '800 calories'], ['Sambar', '1.5 cups', '140 calories'], ['Potato curry', '0.5 cup', '50 calories'], ['Fish fry', '0.5 cup', '200 calories'], ['Buttermilk', '1 cup', '98 calories'], ['Payasam', '2 cups', '300 calories']] },
        'You may assume that 1 cup is equivalent to 250ml.',
      ],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['This is a **fractional knapsack**, because we can take a part of an item. The greedy choice is to take the food with the most calories **per cup** first. The stomach holds 1500 ÷ 250 = **6 cups**.'] },
        {
          marks: 2,
          title: 'Algorithm',
          blocks: [{ pseudo: 'START\nFOR each item\n    SET rate = calories / cups\nENDFOR\nSORT items by rate, from highest to lowest\nSET space = 6\nSET total = 0\nFOR each item in that order\n    SET take = the smaller of cups and space\n    SET total = total + take * rate\n    SET space = space - take\n    PRINT item, take\n    IF space == 0 THEN\n        PRINT total\n        STOP\n    ENDIF\nENDFOR' }],
        },
        {
          marks: 3,
          title: 'Working',
          blocks: [
            'We take the calories in the table as the value of the full quantity.',
            { table: [['Item', 'Calories per cup', 'We take', 'Calories', 'Space left'], ['Fish fry', '400', '0.5 cup', '200', '5.5'], ['Cooked rice', '320', '2.5 cups', '800', '3'], ['Payasam', '150', '2 cups', '300', '1'], ['Potato curry', '100', '0.5 cup', '50', '0.5'], ['Buttermilk', '98', '0.5 cup', '49', '0'], ['Sambar', '93.3', 'None', '0', '0']] },
            'Total = 200 + 800 + 300 + 50 + 49 = **1399 calories**.',
          ],
        },
      ],
    },
    {
      id: '15b',
      marks: 3,
      module: 4,
      topics: ['dynamic-programming'],
      text: ['How are recursion and dynamic programming (DP) related? Is it possible to construct a DP version for all recursive solutions?'],
      answer: [
        { marks: 1.5, title: 'How they are related', blocks: ['Both solve a big problem with the answers of smaller ones. DP is recursion plus **memory**: each small answer is saved, so it is worked out only once. For example, plain recursion for Fibonacci repeats a lot of work, and DP removes it.'] },
        { marks: 1.5, title: 'Is it possible for all?', blocks: ['We can save answers in many recursive solutions, but it is **not useful for all**. DP helps only when the same small problems come again (**overlapping subproblems**). In merge sort or factorial, every small problem is different, so there is nothing to reuse.'] },
      ],
    },
    {
      id: '16a',
      marks: 4,
      module: 4,
      topics: ['randomized'],
      text: ['Write a Python program for a random walk simulation in a 2D grid starting from the origin (0, 0). At each step, randomly move up, down, left, or right. Print the final position after 10 steps.'],
      answer: [
        {
          marks: 3,
          title: 'Program',
          blocks: [{ python: 'import random\n\nx, y = 0, 0\nfor step in range(10):\n    move = random.choice(["up", "down", "left", "right"])\n    if move == "up":\n        y += 1\n    elif move == "down":\n        y -= 1\n    elif move == "left":\n        x -= 1\n    else:\n        x += 1\nprint("Final position:", (x, y))' }],
        },
        { marks: 1, title: 'Explanation', blocks: ['`random.choice` picks one of the four moves, each with the same chance. The answer changes every time we run it, for example `(2, -2)`.'] },
      ],
    },
    {
      id: '16b',
      marks: 5,
      module: 4,
      topics: ['divide-and-conquer'],
      text: ['Use divide and conquer to find the majority element in an array, where the majority element appears more than n/2 times. Divide the array into two halves, find the majority element in each half, and combine the results to identify if there is a majority element in the entire array.'],
      answer: [
        {
          marks: 2,
          title: 'Idea',
          blocks: [{ list: ['**Divide:** cut the array into two halves.', '**Conquer:** find the majority of each half. One element alone is its own majority.', '**Combine:** if both halves agree, that is the answer. If not, count both of them in this part and keep the one that appears more than half of the time. If there is none, return `None`.'] }],
        },
        {
          marks: 2,
          title: 'Algorithm in Python',
          blocks: [{ python: 'def majority(a):\n    if len(a) == 1:\n        return a[0]\n    mid = len(a) // 2\n    left = majority(a[:mid])\n    right = majority(a[mid:])\n    if left == right:\n        return left\n    for x in (left, right):\n        if a.count(x) > len(a) / 2:\n            return x\n    return None\n\nprint(majority([2, 2, 1, 2, 3, 2]))\nprint(majority([1, 2, 3, 4]))', shows: '2\nNone' }],
        },
        { marks: 1, title: 'Example', blocks: ['In 2, 2, 1, 2, 3, 2, the left half 2, 2, 1 gives 2. The right half 2, 3, 2 also gives 2. They agree, so the majority element is **2**. It appears 4 times out of 6.'] },
      ],
    },
  ],
};
