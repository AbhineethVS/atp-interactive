import type { PastPaper } from './types';

export const exam2025: PastPaper = {
  id: '2025',
  short: 'Dec 2025',
  title: 'December 2025',
  about: 'KTU semester exam',
  pdf: 'UCEST105-December-2025.pdf',
  questions: [
    {
      id: '1',
      marks: 3,
      topics: ['heuristics'],
      text: ['How can heuristic problem-solving strategy assist in creating an effective time management plan for a study schedule when preparing for multiple subjects in a university examination of your second semester?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['A **heuristic** is a simple rule of thumb that gives a good answer quickly. We cannot compare every possible timetable, so we use rules to make a good one.'] },
        {
          marks: 2,
          title: 'Rules for the plan',
          blocks: [
            {
              list: [
                'Study the subject with the nearest exam first.',
                'Give more hours to difficult subjects and to modules with more marks.',
                'Start with topics that were asked often in previous papers.',
                'Study hard topics when you are fresh, and take a short break every hour.',
                'Keep the last day only for revision.',
              ],
            },
            'The plan may not be perfect, but it is good, it is made in minutes, and we can change it when needed.',
          ],
        },
      ],
    },
    {
      id: '2',
      marks: 3,
      topics: ['operators'],
      text: ['What will be the output of the following Python code?', { python: '# (i)\n(8 + 6 * 2 ** 3**1) / 7 - 4\n\n# (ii)\n8 > 5 and 4 <= 4 or 25 != 30' }],
      answer: [
        {
          marks: 1.5,
          title: '(i)',
          blocks: [
            { python: 'print((8 + 6 * 2 ** 3**1) / 7 - 4)', shows: '4.0' },
            { steps: ['`3**1` is 3, because `**` goes from right to left.', '`2**3` is 8.', '`6 * 8` is 48, and `8 + 48` is 56.', '`56 / 7` is 8.0. The sign `/` always gives a decimal number.', '`8.0 - 4` is **4.0**.'] },
          ],
        },
        {
          marks: 1.5,
          title: '(ii)',
          blocks: [
            { python: 'print(8 > 5 and 4 <= 4 or 25 != 30)', shows: 'True' },
            'The comparisons come first: `True and True or True`. Then `and`: `True or True`. Then `or`: **True**.',
          ],
        },
      ],
    },
    {
      id: '3',
      marks: 3,
      topics: ['flowcharts'],
      text: ['Develop a flowchart for calculating the parking fee at a parking lot. The flowchart should consider different rates based on vehicle types (Car, Bike, Truck). The program should prompt the user for their vehicle type and parking duration (in hour), then output the final parking fee. You can fix the rate for parking each vehicle type per hour appropriately.'],
      answer: [
        {
          marks: 3,
          title: 'Flowchart',
          blocks: [
            'We fix the rates: car ₹20, bike ₹10 and truck ₹50 per hour.',
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input type, hours', run: ['INPUT type, hours'] },
                  { id: 'car', shape: 'diamond', x: 0, y: 148, text: 'type = Car ?', run: ['type == "Car"'] },
                  { id: 'rate1', shape: 'box', x: 210, y: 148, text: 'rate = 20', run: ['SET rate = 20'] },
                  { id: 'bike', shape: 'diamond', x: 0, y: 248, text: 'type = Bike ?', run: ['type == "Bike"'] },
                  { id: 'rate2', shape: 'box', x: 210, y: 248, text: 'rate = 10', run: ['SET rate = 10'] },
                  { id: 'rate3', shape: 'box', x: 0, y: 336, text: 'rate = 50', run: ['SET rate = 50'] },
                  { id: 'fee', shape: 'box', x: 0, y: 404, text: 'fee = rate × hours', run: ['SET fee = rate * hours'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 468, text: 'Print fee', run: ['PRINT fee'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 532, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'car' },
                  { from: 'car', to: 'rate1', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'car', to: 'bike', label: 'No' },
                  { from: 'bike', to: 'rate2', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'bike', to: 'rate3', label: 'No' },
                  { from: 'rate1', to: 'fee', out: 'right', in: 'right', via: 310 },
                  { from: 'rate2', to: 'fee', in: 'right' },
                  { from: 'rate3', to: 'fee' },
                  { from: 'fee', to: 'print' },
                  { from: 'print', to: 'stop' },
                ],
              },
              tries: [[['Car', 3], '60'], [['Bike', 2], '20'], [['Truck', 2], '100']],
            },
            'If it is not a car or a bike, it is a truck. For a car and 3 hours, the fee is 20 × 3 = ₹60.',
          ],
        },
      ],
    },
    {
      id: '4',
      marks: 3,
      topics: ['pseudo-loops'],
      text: ['Write an algorithm to display all odd numbers between 1 and 500 in descending order.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            { pseudo: 'START\nSET i = 499\nWHILE i >= 1\n    PRINT i\n    SET i = i - 2\nENDWHILE\nSTOP' },
            'The largest odd number below 500 is 499. Taking away 2 each time always gives an odd number. It prints 499, 497, 495, … 3, 1.',
          ],
        },
      ],
    },
    {
      id: '5',
      marks: 3,
      topics: ['functions'],
      text: ['Explain any one method with a suitable example to return multiple values from a function in Python.'],
      answer: [
        { marks: 1, title: 'Method: return a tuple', blocks: ['Write the values after `return` with commas between them. Python packs them into one **tuple**. When we call the function, we can unpack them into separate variables.'] },
        {
          marks: 2,
          title: 'Example',
          blocks: [
            { python: 'def min_max(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = min_max([4, 9, 2, 7])\nprint("Smallest =", low)\nprint("Largest =", high)', shows: 'Smallest = 2\nLargest = 9' },
            'The function returns `(2, 9)`. Then `low` gets 2 and `high` gets 9.',
          ],
        },
      ],
    },
    {
      id: '6',
      marks: 3,
      topics: ['recursion'],
      text: ['Write a recursive function that searches for a given key in a list of **N** integers. The function should be initially called by taking the list, the key, and the starting index as arguments. The function should return the index of the key if it exists in the list. If the key is not found, it should return -1.'],
      answer: [
        {
          marks: 2,
          title: 'Function',
          blocks: [{ python: 'def search(numbers, key, i):\n    if i == len(numbers):\n        return -1\n    if numbers[i] == key:\n        return i\n    return search(numbers, key, i + 1)\n\nprint(search([5, 8, 3, 9], 3, 0))\nprint(search([5, 8, 3, 9], 7, 0))', shows: '2\n-1' }],
        },
        { marks: 1, title: 'Explanation', blocks: [{ list: ['**Base case 1:** we went past the end, so the key is not there. Return -1.', '**Base case 2:** the key is at position i. Return i.', '**Recursive case:** look in the rest of the list, from i + 1.'] }] },
      ],
    },
    {
      id: '7',
      marks: 3,
      topics: ['brute-force', 'divide-and-conquer'],
      text: ['Identify a real-world scenario where the brute force approach is preferred over divide and conquer. Explain why brute-force is more suitable in such cases.'],
      answer: [
        { marks: 1, title: 'Scenario', blocks: ['Opening a suitcase with a **3-digit number lock** when we have forgotten the code. We try 000, 001, 002 and so on. There are only 10 × 10 × 10 = 1000 codes.'] },
        {
          marks: 2,
          title: 'Why brute force suits it',
          blocks: [{
            list: [
              '**It cannot be divided.** The lock only says right or wrong for a full code. Half a code tells us nothing, so there are no small answers to combine.',
              '**It is small.** 1000 tries is possible by hand.',
              '**It is simple and sure.** One of the codes must work, and it needs no extra memory or planning.',
            ],
          }],
        },
      ],
    },
    {
      id: '8',
      marks: 3,
      topics: ['greedy-vs-dp'],
      text: ['Compare and contrast Greedy and Dynamic Programming problem solving strategies.'],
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
                ['Example: doing the most tasks in a day', 'Example: Fibonacci, climbing stairs'],
              ],
            },
            '**Same in both:** they build the answer from smaller parts, so the problem needs **optimal substructure**.',
            'To make 6 with coins of 1, 3 and 4, greedy gives 4 + 1 + 1 (3 coins). Dynamic programming finds 3 + 3 (2 coins).',
          ],
        },
      ],
    },
    {
      id: '9',
      marks: 9,
      module: 1,
      topics: ['six-steps'],
      text: ['Walk through the six problem-solving steps to find the area of a right triangle.'],
      answer: [
        { marks: 1.5, title: '1. Understand the problem', blocks: [{ list: ['**Input:** the base and the height.', '**Output:** the area.', '**Condition:** both must be more than 0.'] }] },
        { marks: 1.5, title: '2. Formulate a model', blocks: ['Write the problem as a formula: Area = ½ × base × height. The two sides that meet at the right angle are the base and the height.'] },
        { marks: 2, title: '3. Develop an algorithm', blocks: [{ pseudo: 'START\nINPUT base, height\nSET area = base * height / 2\nPRINT "Area =", area\nSTOP', tries: [[[6, 4], 'Area = 12']] }] },
        { marks: 2, title: '4. Write the program', blocks: [{ python: 'base = float(input("Enter the base: "))\nheight = float(input("Enter the height: "))\narea = 0.5 * base * height\nprint("Area =", area)', input: '6\n4', shows: 'Area = 12.0' }] },
        { marks: 1, title: '5. Test the program', blocks: [{ table: [['Base', 'Height', 'Expected', 'Program shows'], ['6', '4', '12', '12.0'], ['3', '5', '7.5', '7.5'], ['10', '1', '5', '5.0']] }] },
        { marks: 1, title: '6. Evaluate the solution', blocks: ['The answers match the ones we worked out by hand, so the solution is correct. It is short and quick. We can improve it by showing a message when the user types 0 or a negative number.'] },
      ],
    },
    {
      id: '10a',
      marks: 7,
      module: 1,
      topics: ['means-ends'],
      text: ['As a fitness expert, you’re passionate about helping people improve their health and well-being through exercise. Your goal is to write and publish a comprehensive fitness book that provides readers with customized workout routines. The book should be designed to accommodate different fitness levels and be simple to follow. You want to complete and publish this book within a year. How can you use means-ends analysis to achieve this goal?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Means-ends analysis** compares the current state with the goal state. We find the differences, and take steps to remove them one by one. Each step is a sub-goal.'] },
        { marks: 1, title: 'Current state and goal state', blocks: [{ list: ['**Current state:** I know about fitness, but nothing is written.', '**Goal state:** a published book with simple workouts for every fitness level, within 12 months.'] }] },
        {
          marks: 4,
          title: 'Differences and steps',
          blocks: [{
            table: [
              ['Months', 'Difference', 'Step to remove it'],
              ['1–2', 'I do not know what readers need', 'Talk to beginners and trainers, and look at other books'],
              ['3', 'There is no plan for the book', 'Make a list of chapters: beginner, middle and advanced levels'],
              ['4–8', 'The chapters are not written', 'Write one chapter every two weeks. Take photos of each exercise'],
              ['9', 'I am not sure that it is easy to follow', 'Ask a few people of each level to try the workouts, and fix what confuses them'],
              ['10–11', 'It is not ready to print', 'Edit the text, design the pages and the cover'],
              ['12', 'It is not published', 'Choose a publisher or publish it online'],
            ],
          }],
        },
        { marks: 1, title: 'Check and repeat', blocks: ['At the end of each month, I compare my progress with the goal. If I am late, I choose the biggest gap and work on that first. I repeat this until the book is published.'] },
      ],
    },
    {
      id: '10b',
      marks: 2,
      module: 1,
      topics: ['python-programs'],
      text: ['List out any four Python built-in modules.'],
      answer: [
        { marks: 2, title: 'Four modules', blocks: [{ list: ['`math`: square root, pi, factorial', '`random`: random numbers', '`datetime`: dates and times', '`os`: files and folders'] }, '`statistics`, `sys` and `time` are also correct. NumPy is **not** built in. It has to be installed.'] },
      ],
    },
    {
      id: '11a',
      marks: 5,
      module: 2,
      topics: ['pseudo-loops'],
      text: [
        'Develop a pseudocode to find the average of some numbers entered by the user. The user will keep entering numbers until they input the value -5555, which will signal the end of the input. The pseudocode should compute the average of those numbers entered that are divisible by 4 (excluding -5555) and display the result. Consider the following points for more clarity:',
        { list: ['If no numbers divisible by 4 are entered, the pseudocode should output an appropriate message (e.g., "No numbers divisible by 4 entered").', 'The **pseudocode** should consider only those numbers **that are divisible by 4** for the average calculation.'] },
      ],
      answer: [
        {
          marks: 4,
          title: 'Pseudocode',
          blocks: [{
            pseudo: 'START\nSET total = 0\nSET count = 0\nINPUT x\nWHILE x != -5555\n    IF x MOD 4 == 0 THEN\n        SET total = total + x\n        SET count = count + 1\n    ENDIF\n    INPUT x\nENDWHILE\nIF count == 0 THEN\n    PRINT "No numbers divisible by 4 entered"\nELSE\n    PRINT "Average =", total / count\nENDIF\nSTOP',
            tries: [[[8, 5, 12, -5555], 'Average = 10'], [[3, -5555], 'No numbers divisible by 4 entered'], [[-5555], 'No numbers divisible by 4 entered']],
          }],
        },
        {
          marks: 1,
          title: 'Points to remember',
          blocks: [{
            list: [
              'There are two `INPUT` lines: one before the loop, and one at the end of the loop.',
              'Check `count == 0` first. Otherwise we would divide by 0.',
              'Example: for 8, 5, 12, -5555, the average is (8 + 12) ÷ 2 = 10.',
            ],
          }],
        },
      ],
    },
    {
      id: '11b',
      marks: 4,
      module: 2,
      topics: ['flowcharts'],
      text: ['A farmer wants to calculate the average yield per hectare of their farm after harvesting crops from different sections. The farmer has divided the farm into six sections, and after harvesting each section, the total amount of crops harvested and the area harvested are recorded. The task is to calculate the average yield per hectare for the entire farm. Develop a **flowchart** to help the farmer calculate the average yield.'],
      answer: [
        { marks: 1, title: 'Formula', blocks: ['Average yield = total crop ÷ total area. Add up both for the six sections, and divide **once** at the end.'] },
        {
          marks: 3,
          title: 'Flowchart',
          blocks: [{
            chart: {
              nodes: [
                { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                { id: 'set', shape: 'box', x: 0, y: 64, text: 'crop = 0, area = 0, i = 1', run: ['SET crop = 0', 'SET area = 0', 'SET i = 1'] },
                { id: 'ask', shape: 'diamond', x: 0, y: 148, text: 'i <= 6 ?', run: ['i <= 6'] },
                { id: 'input', shape: 'slanted', x: 0, y: 232, text: 'Input c, a', run: ['INPUT c, a'] },
                { id: 'add', shape: 'box', x: 0, y: 296, text: 'crop = crop + c', run: ['SET crop = crop + c'] },
                { id: 'add2', shape: 'box', x: 0, y: 360, text: 'area = area + a', run: ['SET area = area + a'] },
                { id: 'count', shape: 'box', x: 0, y: 424, text: 'i = i + 1', run: ['SET i = i + 1'] },
                { id: 'average', shape: 'box', x: 0, y: 500, text: 'average = crop / area', run: ['SET average = crop / area'] },
                { id: 'print', shape: 'slanted', x: 0, y: 564, text: 'Print average', run: ['PRINT average'] },
                { id: 'stop', shape: 'oval', x: 0, y: 628, text: 'Stop' },
              ],
              edges: [
                { from: 'start', to: 'set' },
                { from: 'set', to: 'ask' },
                { from: 'ask', to: 'input', label: 'Yes' },
                { from: 'ask', to: 'average', out: 'right', in: 'right', via: 160, label: 'No' },
                { from: 'input', to: 'add' },
                { from: 'add', to: 'add2' },
                { from: 'add2', to: 'count' },
                { from: 'count', to: 'ask', out: 'left', in: 'left', via: -160 },
                { from: 'average', to: 'print' },
                { from: 'print', to: 'stop' },
              ],
            },
            tries: [[[10, 2, 20, 4, 30, 6, 10, 2, 20, 4, 10, 2], '5']],
          }],
        },
      ],
    },
    {
      id: '12a',
      marks: 5,
      module: 2,
      topics: ['pseudo-decisions', 'pseudo-loops'],
      text: [
        'Consider the movement of a robot on a 2D grid. An N x N matrix like structure represents the grid, and the robot starts at a specified initial position. The top-left corner of the grid is positioned as (0,0). The robot can move in four directions: up, down, left, and right. **Write an algorithm** that takes a list of movement commands ("up", "down", "left", "right") and calculates the robot’s final position on the grid. The robot cannot move outside the boundaries of the grid (i.e., the position must always stay within the grid). For example, if the grid size is 5x5 and the robot starts at position (2, 2) and receives the commands ["left", "down", "right"], the robot should end up at position (3, 2).',
        'Hint: See the positions (row number and column number) in the example to understand how rows and columns of the grid are numbered, and how it changes when moving.',
      ],
      answer: [
        { marks: 1, title: 'How a move changes the position', blocks: [{ list: ['up: row − 1, down: row + 1', 'left: column − 1, right: column + 1', 'Rows and columns go from 0 to N − 1.'] }] },
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            {
              pseudo: 'START\nINPUT N, row, col\nINPUT count\nFOR i = 1 TO count\n    INPUT move\n    IF move == "up" AND row > 0 THEN\n        SET row = row - 1\n    ELSE IF move == "down" AND row < N - 1 THEN\n        SET row = row + 1\n    ELSE IF move == "left" AND col > 0 THEN\n        SET col = col - 1\n    ELSE IF move == "right" AND col < N - 1 THEN\n        SET col = col + 1\n    ENDIF\nENDFOR\nPRINT row, col\nSTOP',
              tries: [[[5, 2, 2, 3, 'left', 'down', 'right'], '3 2'], [[3, 0, 0, 3, 'up', 'left', 'down'], '1 0']],
            },
            'If a move would leave the grid, no condition is true, and the robot stays where it is.',
          ],
        },
        { marks: 1, title: 'Check with the example', blocks: [{ table: [['Move', 'Position'], ['Start', '(2, 2)'], ['left', '(2, 1)'], ['down', '(3, 1)'], ['right', '(3, 2)']] }] },
      ],
    },
    {
      id: '12b',
      marks: 4,
      module: 2,
      topics: ['flowcharts'],
      text: ['**Develop a flowchart** that simulates a traffic light control system. The program should take a traffic light colour input (Red, Yellow, or Green) and display the corresponding action ("Stop", "Prepare to stop", or "Go"). If the input colour is not valid, display an error message.'],
      answer: [
        {
          marks: 4,
          title: 'Flowchart',
          blocks: [
            {
              chart: {
                nodes: [
                  { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
                  { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input colour', run: ['INPUT colour'] },
                  { id: 'red', shape: 'diamond', x: 0, y: 148, text: 'Red ?', run: ['colour == "Red"'] },
                  { id: 'halt', shape: 'slanted', x: 230, y: 148, text: 'Print "Stop"', run: ['PRINT "Stop"'] },
                  { id: 'yellow', shape: 'diamond', x: 0, y: 248, text: 'Yellow ?', run: ['colour == "Yellow"'] },
                  { id: 'ready', shape: 'slanted', x: 230, y: 248, text: 'Print "Prepare to stop"', run: ['PRINT "Prepare to stop"'] },
                  { id: 'green', shape: 'diamond', x: 0, y: 348, text: 'Green ?', run: ['colour == "Green"'] },
                  { id: 'go', shape: 'slanted', x: 230, y: 348, text: 'Print "Go"', run: ['PRINT "Go"'] },
                  { id: 'error', shape: 'slanted', x: 0, y: 436, text: 'Print "Invalid colour"', run: ['PRINT "Invalid colour"'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 504, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'red' },
                  { from: 'red', to: 'halt', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'red', to: 'yellow', label: 'No' },
                  { from: 'yellow', to: 'ready', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'yellow', to: 'green', label: 'No' },
                  { from: 'green', to: 'go', out: 'right', in: 'left', label: 'Yes' },
                  { from: 'green', to: 'error', label: 'No' },
                  { from: 'halt', to: 'stop', out: 'right', in: 'right', via: 360 },
                  { from: 'ready', to: 'stop', out: 'right', in: 'right', via: 360 },
                  { from: 'go', to: 'stop', out: 'right', in: 'right', via: 360 },
                  { from: 'error', to: 'stop' },
                ],
              },
              tries: [[['Red'], 'Stop'], [['Yellow'], 'Prepare to stop'], [['Green'], 'Go'], [['Blue'], 'Invalid colour']],
            },
            'A diamond has only two ways out, so we need three diamonds, one after another. The last No is the error message.',
          ],
        },
      ],
    },
    {
      id: '13a',
      marks: 6,
      module: 3,
      topics: ['functions', 'digits'],
      text: ['You are working as a software developer for a security firm that designs encryption algorithms for online banking. One of the tasks involves generating secure keys based on twisted prime numbers. A twisted prime number is a prime number whose reverse is also a prime number. You are asked to implement a system that can validate twisted prime numbers as part of a security key generation process. Your task is to create a **Python program** that checks if a given number is a twisted prime number.'],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['Write one function to check for a prime and one to reverse a number. The number is a twisted prime if it is prime **and** its reverse is prime.'] },
        {
          marks: 4,
          title: 'Program',
          blocks: [{ python: 'def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\ndef reverse(n):\n    rev = 0\n    while n > 0:\n        rev = rev * 10 + n % 10\n        n = n // 10\n    return rev\n\nn = int(input("Enter a number: "))\nif is_prime(n) and is_prime(reverse(n)):\n    print("Twisted prime")\nelse:\n    print("Not a twisted prime")', input: '37', shows: 'Twisted prime' }],
        },
        { marks: 1, title: 'Examples', blocks: [{ list: ['37 is prime. Its reverse 73 is also prime. So it is a twisted prime.', '23 is prime, but its reverse 32 is not. So it is not a twisted prime.'] }] },
      ],
    },
    {
      id: '13b',
      marks: 3,
      module: 3,
      topics: ['python-loops', 'collections'],
      text: ['Write a **Python program** to input a list of n numbers. Calculate and display the sum of cubes of each value in the list.'],
      answer: [
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'n = int(input("How many numbers? "))\nnumbers = []\nfor i in range(n):\n    numbers.append(int(input("Enter a number: ")))\n\ntotal = 0\nfor x in numbers:\n    total = total + x ** 3\nprint("Sum of cubes =", total)', input: '3\n1\n2\n3', shows: 'Sum of cubes = 36' },
            'For 1, 2, 3: 1 + 8 + 27 = 36.',
          ],
        },
      ],
    },
    {
      id: '14a',
      marks: 5,
      module: 3,
      topics: ['call-stack', 'recursion'],
      text: [
        'Consider the following recursive function, which takes a non-negative integer as input.',
        { steps: ['Describe what the function computes.', 'Explain how the call stack grows and shrinks during the computation using an example input 123.'] },
        { python: 'def function_1(n):\n    if n == 0:\n        return 0\n    else:\n        num = n % 10\n        smallerNumber = n // 10\n        return num + function_1(smallerNumber)\nprint(function_1(123))' },
      ],
      answer: [
        { marks: 2, title: '1. What it computes', blocks: ['It finds the **sum of the digits**. `n % 10` is the last digit, and `n // 10` is the number without its last digit. For 123, it gives 3 + 2 + 1 + 0 = **6**.'] },
        {
          marks: 1.5,
          title: '2. The stack grows',
          blocks: [
            'Each call waits for the next one, so a new frame goes on top.',
            { table: [['Call', 'Waits to work out'], ['function_1(123)', '3 + function_1(12)'], ['function_1(12)', '2 + function_1(1)'], ['function_1(1)', '1 + function_1(0)'], ['function_1(0)', 'Base case: returns 0']] },
          ],
        },
        {
          marks: 1.5,
          title: 'The stack shrinks',
          blocks: [
            'The last call finishes first (**LIFO**). Each frame gives its answer to the one below it and is removed.',
            { table: [['Call that ends', 'Returns'], ['function_1(0)', '0'], ['function_1(1)', '1 + 0 = 1'], ['function_1(12)', '2 + 1 = 3'], ['function_1(123)', '3 + 3 = 6']] },
          ],
        },
      ],
    },
    {
      id: '14b',
      marks: 4,
      module: 3,
      topics: ['collections'],
      text: ['Compare set and list in Python (Any two features). Write the Python code to convert the following list into set, and also write your observation when you print the corresponding set.', { python: 'my_list = [1, 2, 2, 3, 4, 4, 5]' }],
      answer: [
        { marks: 2, title: 'Two differences', blocks: [{ table: [['List', 'Set'], ['Can have the same value many times', 'Keeps each value only once'], ['Has an order, so `a[0]` works', 'Has no positions, so `s[0]` is an error'], ['Written with `[ ]`', 'Written with `{ }`']] }] },
        { marks: 1, title: 'Code', blocks: [{ python: 'my_list = [1, 2, 2, 3, 4, 4, 5]\nmy_set = set(my_list)\nprint(my_set)', shows: '{1, 2, 3, 4, 5}' }] },
        { marks: 1, title: 'Observation', blocks: ['The repeated values 2 and 4 are there only once. The list had 7 items, and the set has 5. A set does not promise to keep the order of the list.'] },
      ],
    },
    {
      id: '15a',
      marks: 6,
      module: 4,
      topics: ['dynamic-programming'],
      text: [
        'Ram is trying to solve a problem where he needs to determine the number of distinct ways to climb a staircase with N steps. At each step, he can either take 1 step or 2 steps at a time. He needs to reach the top by choosing from these two options for each step. Ram is trying to use dynamic programming (DP) to solve this problem, but he is confused. His teacher had told him to first identify the **optimal substructure** and **overlapping subproblems** in the problem before deciding on the best DP approach. Can you help Ram identify these two properties in this problem so that he can confirm that this problem can be solved using the DP approach? To understand the problem, consider an example, with N = 3, the number of distinct ways he can climb a staircase with 3 steps is 3, which is as follows:',
        { steps: ['Take 1 step, then another 1 step, and then another 1 step: (1, 1, 1)', 'Take 1 step, then take 2 steps at once: (1, 2)', 'Take 2 steps at once, then take 1 step: (2, 1)'] },
      ],
      answer: [
        {
          marks: 2.5,
          title: 'Optimal substructure',
          blocks: [
            'This means that the answer of the big problem is made from the answers of smaller ones.',
            'The **last** move to step N is either 1 step from N − 1, or 2 steps from N − 2. So:',
            '**ways(N) = ways(N − 1) + ways(N − 2)**, with ways(1) = 1 and ways(2) = 2.',
            'For N = 3: ways(3) = ways(2) + ways(1) = 2 + 1 = 3. This matches the example.',
          ],
        },
        {
          marks: 2.5,
          title: 'Overlapping subproblems',
          blocks: [
            'This means that the same small problem is needed again and again.',
            { list: ['ways(5) needs ways(4) and ways(3).', 'ways(4) needs ways(3) and ways(2).', 'So ways(3) is worked out **twice**, and ways(2) three times. For bigger N, it repeats much more.'] },
          ],
        },
        {
          marks: 1,
          title: 'Conclusion',
          blocks: ['Both properties are there, so DP works. We solve each step once and save it in a table:', { table: [['N', '1', '2', '3', '4', '5'], ['ways', '1', '2', '3', '5', '8']] }],
        },
      ],
    },
    {
      id: '15b',
      marks: 3,
      module: 4,
      topics: ['divide-and-conquer'],
      text: ['List out any three advantages and three disadvantages of divide and conquer approach.'],
      answer: [
        { marks: 1.5, title: 'Advantages', blocks: [{ list: ['A hard problem becomes small, easy ones.', 'It is fast for big inputs. Merge sort and binary search are examples.', 'The parts can be solved at the same time on different processors.'] }] },
        { marks: 1.5, title: 'Disadvantages', blocks: [{ list: ['Recursion needs extra memory for the call stack.', 'For small inputs, the extra work of dividing and combining can make it slower than a simple method.', 'If the parts repeat, it solves the same thing many times. Then dynamic programming is better.'] }] },
      ],
    },
    {
      id: '16a',
      marks: 6,
      module: 4,
      topics: ['greedy'],
      text: [
        'Write an algorithm to solve the following problem using the greedy method:',
        'You are given an array of positive integers, where each integer represents the weight of an item. You also have a bag that can hold a maximum weight limit. Your goal is to maximize the number of items that can be added to the bag without exceeding the weight limit.',
        'The problem may be done considering the following example:',
        { list: ['Input: items = [3, 2, 5, 1, 4, 6], max_weight = 10', 'Output: Maximum number of items that can be added to the bag: 4'] },
      ],
      answer: [
        { marks: 1, title: 'Greedy choice', blocks: ['We want as many items as possible, so always take the **lightest** item that is left. It uses the least space and leaves room for others.'] },
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [{ pseudo: 'START\nINPUT items, n, max_weight\nSORT items from smallest to largest\nSET weight = 0\nSET count = 0\nFOR i = 0 TO n - 1\n    IF weight + items[i] <= max_weight THEN\n        SET weight = weight + items[i]\n        SET count = count + 1\n    ELSE\n        PRINT count\n        STOP\n    ENDIF\nENDFOR\nPRINT count\nSTOP' }],
        },
        {
          marks: 2,
          title: 'Working for the example',
          blocks: [
            'Sorted items: 1, 2, 3, 4, 5, 6',
            { table: [['Item', 'Total weight', 'Count'], ['1', '1', '1'], ['2', '3', '2'], ['3', '6', '3'], ['4', '10', '4'], ['5', '15 is more than 10, so stop', '4']] },
            'Maximum number of items = **4**.',
          ],
        },
      ],
    },
    {
      id: '16b',
      marks: 3,
      module: 4,
      topics: ['dynamic-programming'],
      text: ['What does the Memoization and Tabulation mean in the context of problem solving? (programs not needed)'],
      answer: [
        { marks: 1.5, title: 'Memoization (top-down)', blocks: ['Start from the big problem and use recursion. The first time we solve a small problem, we **save** its answer. When it is needed again, we read the saved answer.'] },
        { marks: 1.5, title: 'Tabulation (bottom-up)', blocks: ['Start from the smallest problems and use a loop. We **fill a table** in order until we reach the big problem. There is no recursion.', 'Both are ways of doing dynamic programming. Both solve each small problem only once.'] },
      ],
    },
  ],
};
