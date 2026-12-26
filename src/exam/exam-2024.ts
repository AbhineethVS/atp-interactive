import type { PastPaper } from './types';

export const exam2024: PastPaper = {
  id: '2024',
  short: 'Dec 2024',
  title: 'December 2024',
  about: 'KTU semester exam',
  pdf: 'UCEST105-December-2024.pdf',
  keyPdf: 'UCEST105-December-2024-answer-key.pdf',
  questions: [
    {
      id: '1',
      key: 'The 3 marks are for using trial and error on this puzzle.',
      marks: 3,
      topics: ['trial-and-error'],
      text: ['You are asked to solve a jigsaw puzzle without a reference picture. How will you solve it using trial and error method?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Trial and error** means trying one possible answer after another. If one does not work, we drop it and try the next, until something works.'] },
        {
          marks: 2,
          title: 'Solving the puzzle',
          blocks: [{
            steps: [
              'Sort the pieces by colour, and keep the edge pieces apart. They have one straight side.',
              'Build the frame first. Try one edge piece after another until it fits.',
              'Then fill one small area at a time. If the shape or the colour does not match, put the piece aside and try a different one.',
              'Remember which pieces did not fit, so that you do not try them again in the same place.',
              'Repeat until every piece is placed and the picture is complete.',
            ],
          }],
        },
      ],
    },
    {
      id: '2',
      marks: 3,
      topics: ['strings'],
      text: ['Given the input "12345", write a Python code snippet to check if it is numeric.'],
      answer: [
        {
          marks: 2,
          title: 'Program',
          blocks: [{ python: 's = input("Enter a value: ")\nif s.isnumeric():\n    print("Numeric")\nelse:\n    print("Not numeric")', input: '12345', shows: 'Numeric' }],
        },
        { marks: 1, title: 'Explanation', blocks: ['`input()` gives text. `isnumeric()` is `True` only when every character is a digit. `"12345"` has only digits, so it prints Numeric. For `"12a45"`, it prints Not numeric.'] },
      ],
    },
    {
      id: '3',
      marks: 3,
      topics: ['flowcharts'],
      text: ['Draw the flowchart to generate the first ‘n’ numbers in the Fibonacci sequence.'],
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
                  { id: 'set', shape: 'box', x: 0, y: 128, text: 'a = 0, b = 1, i = 1', run: ['SET a = 0', 'SET b = 1', 'SET i = 1'] },
                  { id: 'ask', shape: 'diamond', x: 0, y: 212, text: 'i <= n ?', run: ['i <= n'] },
                  { id: 'print', shape: 'slanted', x: 0, y: 296, text: 'Print a', run: ['PRINT a'] },
                  { id: 'next', shape: 'box', x: 0, y: 360, text: 'c = a + b', run: ['SET c = a + b'] },
                  { id: 'shift', shape: 'box', x: 0, y: 424, text: 'a = b, b = c', run: ['SET a = b', 'SET b = c'] },
                  { id: 'count', shape: 'box', x: 0, y: 488, text: 'i = i + 1', run: ['SET i = i + 1'] },
                  { id: 'stop', shape: 'oval', x: 0, y: 556, text: 'Stop' },
                ],
                edges: [
                  { from: 'start', to: 'input' },
                  { from: 'input', to: 'set' },
                  { from: 'set', to: 'ask' },
                  { from: 'ask', to: 'print', label: 'Yes' },
                  { from: 'ask', to: 'stop', out: 'right', in: 'right', via: 150, label: 'No' },
                  { from: 'print', to: 'next' },
                  { from: 'next', to: 'shift' },
                  { from: 'shift', to: 'count' },
                  { from: 'count', to: 'ask', out: 'left', in: 'left', via: -150 },
                ],
              },
              tries: [[[6], '0 1 1 2 3 5'], [[1], '0']],
            },
            'For n = 6, it prints 0, 1, 1, 2, 3, 5. Each new number is the sum of the two before it.',
          ],
        },
      ],
    },
    {
      id: '4',
      marks: 3,
      topics: ['digits'],
      text: ['Write an algorithm to check whether the input integer is Palindrome or not.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            'A number is a palindrome if it reads the same from both sides, like 121. So we reverse the number and compare.',
            {
              pseudo: 'START\nINPUT n\nSET copy = n\nSET rev = 0\nWHILE n > 0\n    SET digit = n MOD 10\n    SET rev = rev * 10 + digit\n    SET n = n DIV 10\nENDWHILE\nIF rev == copy THEN\n    PRINT "Palindrome"\nELSE\n    PRINT "Not a palindrome"\nENDIF\nSTOP',
              tries: [[[121], 'Palindrome'], [[123], 'Not a palindrome']],
            },
            'We need `copy`, because `n` is 0 when the loop ends.',
          ],
        },
      ],
    },
    {
      id: '5',
      key: '1 mark for each correct output.',
      marks: 3,
      topics: ['python-loops', 'operators'],
      text: ['Write the output produced by the following code.', { python: '# (i)\nfor count in range(-10, -20, -2):\n    print(count, end=" ")\n\n# (ii)\nfor i in range(10, -1, -2):\n    print(i)\n\n# (iii)\n2*3**2**2' }],
      answer: [
        { marks: 1, title: '(i)', blocks: [{ python: 'for count in range(-10, -20, -2):\n    print(count, end=" ")', shows: '-10 -12 -14 -16 -18' }, 'The end value -20 is not included. `end=" "` keeps everything on one line.'] },
        { marks: 1, title: '(ii)', blocks: [{ python: 'for i in range(10, -1, -2):\n    print(i)', shows: '10\n8\n6\n4\n2\n0' }, 'Each number is on its own line. It stops before -1, so 0 is the last one.'] },
        { marks: 1, title: '(iii)', blocks: [{ python: 'print(2*3**2**2)', shows: '162' }, '`**` goes from **right to left**: `2**2` is 4, then `3**4` is 81, then `2*81` is 162.'] },
      ],
    },
    {
      id: '6',
      marks: 3,
      topics: ['python-loops'],
      text: ['Write a Python program to find the sum of even numbers from N given numbers.'],
      answer: [
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'n = int(input("How many numbers? "))\ntotal = 0\nfor i in range(n):\n    x = int(input("Enter a number: "))\n    if x % 2 == 0:\n        total = total + x\nprint("Sum of even numbers =", total)', input: '5\n3\n4\n7\n10\n2', shows: 'Sum of even numbers = 16' },
            'A number is even when the remainder after dividing by 2 is 0. For 3, 4, 7, 10, 2, the sum is 4 + 10 + 2 = 16.',
          ],
        },
      ],
    },
    {
      id: '7',
      key: 'Any three correct points.',
      marks: 3,
      topics: ['randomized'],
      text: ['What is the motivation for using a randomized approach in problem-solving?'],
      answer: [
        {
          marks: 3,
          title: 'Three reasons',
          blocks: [
            'A **randomized approach** uses random choices as part of the method. We use it because:',
            {
              list: [
                '**It is often simpler and faster.** When there are too many possibilities to check, we test a random sample and get a good answer quickly.',
                '**It avoids bad cases.** A fixed rule can be very slow for some inputs. A random choice makes such bad luck unlikely.',
                '**It suits problems with chance.** We can repeat an experiment many times and take the average. Example: how many packets must we buy to collect all the coupons?',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '8',
      marks: 3,
      topics: ['brute-force'],
      text: ['You are a software engineer working on a security application for a company that handles sensitive user data. The application has a 4-digit numeric password system for authentication. However, due to a system error, a user has forgotten their password. Write an algorithm for recovering the 4-digit numeric password.'],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['Use **brute force**: try every possible password from 0000 to 9999 until one is correct. There are 10 × 10 × 10 × 10 = 10000 passwords, so we need at most 10000 tries.'] },
        {
          marks: 2,
          title: 'Algorithm',
          blocks: [
            { pseudo: 'START\nFOR code = 0 TO 9999\n    SET attempt = code written with 4 digits\n    IF attempt is the correct password THEN\n        PRINT "Password found:", attempt\n        STOP\n    ENDIF\nENDFOR' },
            '“Written with 4 digits” means that 7 becomes 0007.',
          ],
        },
      ],
    },
    {
      id: '9a',
      marks: 5,
      module: 1,
      topics: ['backtracking'],
      text: ['Explain how backtracking strategy can be applied to solve Sudoku problem?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Backtracking** builds an answer step by step. When we reach a dead end, we go back to the last choice, undo it, and try another option.'] },
        {
          marks: 3,
          title: 'Steps for Sudoku',
          blocks: [{
            steps: [
              'Find an empty cell. If there is none, the puzzle is solved.',
              'Try the numbers 1 to 9 in that cell, one by one.',
              'Check that the number is not already in the same row, column or 3 × 3 box.',
              'If it is allowed, write it and move on to the next empty cell.',
              'If no number from 1 to 9 is allowed, this is a dead end. Go back to the previous cell, erase it, and try its next number.',
              'Repeat until all the cells are filled.',
            ],
          }],
        },
        { marks: 1, title: 'Example', blocks: ['Suppose we write 5 in a cell, and later another cell in the same box has no number left. Then 5 was wrong. We go back, erase it, and try 6. We do not start the whole puzzle again.'] },
      ],
    },
    {
      id: '9b',
      marks: 4,
      module: 1,
      topics: ['heuristics'],
      text: ['Your college is located in a metropolitan city and you are new to that city. You would like to go out for dinner with your friends. Explain how heuristics approach can be used to find the best restaurant for dinner.'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['A **heuristic** is a simple rule of thumb. It gives a good answer quickly, but it does not promise the best one.'] },
        {
          marks: 2,
          title: 'Rules we can use',
          blocks: [
            'There are too many restaurants to try them all. So we use simple rules:',
            {
              list: [
                'Look only at places within 3 km.',
                'Keep the ones with a rating of 4 or more, and many reviews.',
                'Remove the ones that cost more than our budget.',
                'Prefer a place that is crowded or that a friend has suggested.',
              ],
            },
          ],
        },
        { marks: 1, title: 'Result', blocks: ['Hundreds of restaurants become two or three, and we pick one of them. There may be a better place that we missed, but we found a good one in a few minutes.'] },
      ],
    },
    {
      id: '10a',
      key: 'Steps 1, goal and differences 1, means 3, ends 1. You get full marks if the means and the goals are clear.',
      marks: 6,
      module: 1,
      topics: ['means-ends'],
      text: ['You are asked to develop new campus management software for your college. How will you apply Means-Ends Analysis to develop the software?'],
      answer: [
        { marks: 1, title: 'Meaning', blocks: ['**Means-ends analysis** compares where we are now with where we want to be. We find the biggest difference, take a step that makes it smaller, and repeat until no difference is left.'] },
        { marks: 1, title: 'Current state and goal state', blocks: [{ list: ['**Current state:** the college keeps attendance, fees and marks on paper and in separate files.', '**Goal state:** one working software that students, teachers and the office can use.'] }] },
        {
          marks: 3,
          title: 'Differences and steps',
          blocks: [{
            table: [
              ['Difference', 'Step to remove it'],
              ['We do not know what is needed', 'Talk to students, teachers and the office. Write a list of features.'],
              ['There is no plan', 'Divide it into parts: login, attendance, fees, marks, timetable. Design the screens and the database.'],
              ['There is no software', 'Build one part at a time, the most needed one first.'],
              ['It may have mistakes', 'Test each part, then test everything together. Fix the errors.'],
              ['Nobody is using it', 'Move the old records, train the users, and start using it.'],
            ],
          }],
        },
        { marks: 1, title: 'Repeat', blocks: ['After each step, we compare again with the goal. If something is still missing, that becomes the next sub-goal. We stop when the software does everything on the list.'] },
      ],
    },
    {
      id: '10b',
      marks: 3,
      module: 1,
      topics: ['python-programs'],
      text: ['Given the area of a circle. Write a Python program to calculate the radius of the circle using the math module.'],
      answer: [
        { marks: 1, title: 'Formula', blocks: ['Area = π r². So r = √(area / π).'] },
        { marks: 2, title: 'Program', blocks: [{ python: 'import math\n\narea = float(input("Enter the area: "))\nradius = math.sqrt(area / math.pi)\nprint("Radius =", round(radius, 2))', input: '78.5', shows: 'Radius = 5.0' }] },
      ],
    },
    {
      id: '11a',
      key: '4 marks for the grades and 2 marks for moving to the next grade. The ranges in the question overlap, so either grade is accepted there.',
      marks: 6,
      module: 2,
      topics: ['pseudo-decisions'],
      text: [
        'Write a **pseudocode** to implement a grading system based on the following conditions.',
        {
          list: [
            'Marks ≥ 90: Grade A',
            'Marks 80–89: Grade B',
            'Marks 70–79: Grade C',
            'Marks 60–70: Grade D',
            'Marks 50–69: Grade E',
            'Marks < 50: Grade F',
            'If the difference between the marks and the next multiple of 10 is less than 3, then convert it to next grade.',
            'If the marks are below 50, no need to convert even if the difference is less than 3.',
          ],
        },
      ],
      answer: [
        {
          marks: 2,
          title: 'First, raise the marks',
          blocks: ['`marks MOD 10` is the last digit. So `10 - marks MOD 10` is the distance to the next multiple of 10. For 78, it is 2. That is less than 3, so 78 becomes 80.'],
        },
        {
          marks: 4,
          title: 'Pseudocode',
          blocks: [
            {
              pseudo: 'START\nINPUT marks\nIF marks >= 50 THEN\n    SET diff = 10 - marks MOD 10\n    IF diff < 3 THEN\n        SET marks = marks + diff\n    ENDIF\nENDIF\nIF marks >= 90 THEN\n    PRINT "Grade A"\nELSE IF marks >= 80 THEN\n    PRINT "Grade B"\nELSE IF marks >= 70 THEN\n    PRINT "Grade C"\nELSE IF marks >= 60 THEN\n    PRINT "Grade D"\nELSE IF marks >= 50 THEN\n    PRINT "Grade E"\nELSE\n    PRINT "Grade F"\nENDIF\nSTOP',
              tries: [[[78], 'Grade B'], [[77], 'Grade C'], [[48], 'Grade F'], [[59], 'Grade D'], [[57], 'Grade E'], [[95], 'Grade A']],
            },
            'The ranges printed in the question overlap (60–70 and 50–69). Write what you assume: D is 60 to 69, and E is 50 to 59.',
          ],
        },
      ],
    },
    {
      id: '11b',
      marks: 3,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['You are a software developer working on a data analysis tool for a logistics company. The company has a list of delivery times, where each entry represents the time taken (in minutes) for a particular delivery. The team needs to identify delivery times that are divisible by 6 (as they are considered optimal delivery durations) but not divisible by 4 (as they tend to involve more complexity in scheduling). Write **an algorithm** to print the delivery times that are divisible by 6 but not divisible by 4 from a given set of delivery times.'],
      answer: [
        {
          marks: 3,
          title: 'Algorithm',
          blocks: [
            {
              pseudo: 'START\nINPUT n\nFOR i = 1 TO n\n    INPUT time\n    IF time MOD 6 == 0 AND time MOD 4 != 0 THEN\n        PRINT time\n    ENDIF\nENDFOR\nSTOP',
              tries: [[[5, 6, 12, 18, 20, 30], '6 18 30']],
            },
            'For the times 6, 12, 18, 20 and 30, it prints 6, 18 and 30. 12 is left out because 4 divides it.',
          ],
        },
      ],
    },
    {
      id: '12a',
      marks: 6,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['You are developing a feature for a business analytics tool that processes a list of sales figures for a company. As part of the analytics, the tool must identify the highest and lowest sales figures from the provided data. Write **the pseudocode** to determine the largest and smallest numbers in a given list of N numbers, ensuring the solution is efficient for real-world applications.'],
      answer: [
        { marks: 1, title: 'Idea', blocks: ['Take the first number as both the largest and the smallest so far. Then look at every other number **once**, and update them when needed.'] },
        {
          marks: 4,
          title: 'Pseudocode',
          blocks: [{
            pseudo: 'START\nINPUT n\nINPUT x\nSET largest = x\nSET smallest = x\nFOR i = 2 TO n\n    INPUT x\n    IF x > largest THEN\n        SET largest = x\n    ELSE IF x < smallest THEN\n        SET smallest = x\n    ENDIF\nENDFOR\nPRINT "Largest =", largest\nPRINT "Smallest =", smallest\nSTOP',
            tries: [[[5, 40, 25, 90, 10, 60], 'Largest = 90 Smallest = 10'], [[1, 7], 'Largest = 7 Smallest = 7']],
          }],
        },
        { marks: 1, title: 'Why it is efficient', blocks: ['It goes through the list only once, and it does not sort. If a number is a new largest, it cannot be the smallest, so the second check is skipped.'] },
      ],
    },
    {
      id: '12b',
      marks: 3,
      module: 2,
      topics: ['pseudo-loops'],
      text: ['Write the pseudocode to calculate the factorial of a given number using a **for** loop.'],
      answer: [
        {
          marks: 3,
          title: 'Pseudocode',
          blocks: [
            { pseudo: 'START\nINPUT n\nSET fact = 1\nFOR i = 1 TO n\n    SET fact = fact * i\nENDFOR\nPRINT "Factorial =", fact\nSTOP', tries: [[[5], 'Factorial = 120'], [[0], 'Factorial = 1']] },
            'For n = 5, it is 1 × 2 × 3 × 4 × 5 = 120. Start `fact` at 1, not 0. Anything times 0 is 0.',
          ],
        },
      ],
    },
    {
      id: '13a',
      key: 'You must use recursion. The function alone is enough.',
      marks: 5,
      module: 3,
      topics: ['recursion'],
      text: ['You are working as a software engineer for a financial analysis company. The company uses Fibonacci sequences to model certain financial growth patterns, such as project milestones or revenue projections. You are tasked with developing a tool that generates the first ‘n’ numbers in the Fibonacci sequence to assist in creating projections for clients. You should use recursion to solve it.'],
      answer: [
        {
          marks: 2,
          title: 'Idea',
          blocks: [{ list: ['**Base case:** `fib(0)` is 0 and `fib(1)` is 1.', '**Recursive case:** `fib(n)` is `fib(n - 1) + fib(n - 2)`.'] }],
        },
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nn = int(input("How many numbers? "))\nfor i in range(n):\n    print(fib(i), end=" ")', input: '7', shows: '0 1 1 2 3 5 8' },
            'The loop calls `fib` for 0, 1, 2, … up to n − 1, so we get the first n numbers.',
          ],
        },
      ],
    },
    {
      id: '13b',
      key: '1 mark for the logic and 3 marks for the program.',
      marks: 4,
      module: 3,
      topics: ['functions', 'python-programs'],
      text: ['Write a program that accepts the length of three sides of a triangle as input and determine whether or not the triangle is a right triangle.'],
      answer: [
        { marks: 1, title: 'Rule', blocks: ['In a right triangle, the square of the longest side is equal to the sum of the squares of the other two sides.'] },
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 'def is_right(a, b, c):\n    a, b, c = sorted([a, b, c])\n    return a*a + b*b == c*c\n\na = int(input("Side 1: "))\nb = int(input("Side 2: "))\nc = int(input("Side 3: "))\nif is_right(a, b, c):\n    print("Right triangle")\nelse:\n    print("Not a right triangle")', input: '5\n3\n4', shows: 'Right triangle' },
            '`sorted` puts the longest side last, so the user can type the sides in any order. For 3, 4, 5: 9 + 16 = 25.',
          ],
        },
      ],
    },
    {
      id: '14a',
      key: '3 marks for the GCD and 3 marks for the LCM.',
      marks: 6,
      module: 3,
      topics: ['recursion'],
      text: [
        'You are given two positive integers, a and b. Write a Python program using **recursion** to find the Least Common Multiple (LCM) of these integers.',
        'You are not allowed to directly calculate the LCM formula, but must instead use the relationship between GCD and LCM.',
        'Note: For any two positive integers, the product of their LCM and GCD is equal to the product of the two numbers. In other words, lcm(a, b) × gcd(a, b) = ab',
      ],
      answer: [
        {
          marks: 3,
          title: 'GCD, with recursion',
          blocks: [
            '`gcd(a, b)` is the same as `gcd(b, a % b)`. When b is 0, the answer is a.',
            { python: 'def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\nprint(gcd(12, 18))', shows: '6' },
            'Trace: `gcd(12, 18)` → `gcd(18, 12)` → `gcd(12, 6)` → `gcd(6, 0)` = 6.',
          ],
        },
        {
          marks: 3,
          title: 'LCM, from the GCD',
          blocks: ['From the note, LCM = a × b ÷ GCD. For 12 and 18, it is 216 ÷ 6 = 36. This is the whole program:', { python: 'def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\ndef lcm(a, b):\n    return a * b // gcd(a, b)\n\na = int(input("Enter a: "))\nb = int(input("Enter b: "))\nprint("LCM =", lcm(a, b))', input: '12\n18', shows: 'LCM = 36' }],
        },
      ],
    },
    {
      id: '14b',
      marks: 3,
      module: 3,
      topics: ['strings'],
      text: ['You are working on a text-processing application for a content moderation team. The team needs a feature to analyze user-generated sentences and reorganize their characters for better readability and analysis. Specifically, they want all capital letters to appear first, followed by small letters, then digits, and finally any special characters. Write a Python program to implement this feature, ensuring the reorganized output is displayed as a single word.'],
      answer: [
        {
          marks: 3,
          title: 'Program',
          blocks: [
            { python: 's = input("Enter a sentence: ")\ncapital = small = digits = special = ""\nfor ch in s:\n    if ch.isupper():\n        capital += ch\n    elif ch.islower():\n        small += ch\n    elif ch.isdigit():\n        digits += ch\n    elif ch != " ":\n        special += ch\nprint(capital + small + digits + special)', input: 'Call Me at 9:30!', shows: 'CMalleat930:!' },
            'We keep one string for each kind of character, and join them at the end. Spaces are left out so that the result is a single word.',
          ],
        },
      ],
    },
    {
      id: '15a',
      key: '4 marks for the algorithm and 2 marks for the example.',
      marks: 6,
      module: 4,
      topics: ['divide-and-conquer'],
      text: ['You are working as a financial analyst for a bank. The bank has received a list of loan interest rates from multiple branches, and you need to identify the two lowest rates to recommend the most cost-effective options to customers. The rates are provided as an array of positive integers, and your task is to develop an efficient algorithm using the Divide and Conquer approach to find the sum of the two smallest rates. Explain with a suitable example.'],
      answer: [
        {
          marks: 2,
          title: 'Idea',
          blocks: [{ list: ['**Divide:** cut the array into two halves.', '**Conquer:** find the two smallest numbers in each half, in the same way.', '**Combine:** we now have four numbers. The two smallest of them are the answer for the whole array.', '**Stop** when a part has one number. Its second smallest is ∞, which means “none”.'] }],
        },
        {
          marks: 2,
          title: 'Algorithm',
          blocks: [
            { pseudo: 'FUNCTION TwoSmallest(A, low, high)\n    IF low == high THEN\n        RETURN A[low], INFINITY\n    ENDIF\n    SET mid = (low + high) DIV 2\n    SET a, b = TwoSmallest(A, low, mid)\n    SET c, d = TwoSmallest(A, mid + 1, high)\n    RETURN the two smallest of a, b, c, d\nENDFUNCTION\n\nSET x, y = TwoSmallest(A, 0, n - 1)\nPRINT x + y' },
          ],
        },
        {
          marks: 2,
          title: 'Example: 9, 7, 12, 8',
          blocks: [
            { table: [['Part', 'Two smallest'], ['Left half: 9, 7', '7, 9'], ['Right half: 12, 8', '8, 12'], ['Combine 7, 9, 8, 12', '7, 8']] },
            'The sum is 7 + 8 = 15. Each number is handled only a few times, so there is no need to sort the whole array.',
          ],
        },
      ],
    },
    {
      id: '15b',
      key: 'Any three correct points, with examples.',
      marks: 3,
      module: 4,
      topics: ['greedy-vs-dp'],
      text: ['Compare and contrast greedy approach and dynamic programming approach.'],
      answer: [
        {
          marks: 3,
          title: 'Comparison',
          blocks: [
            {
              table: [
                ['Greedy', 'Dynamic programming'],
                ['Takes the best choice at this moment', 'Looks at all the choices, using saved answers'],
                ['Never changes a choice', 'Compares choices before deciding'],
                ['May miss the best answer', 'Gives the best answer when the problem suits it'],
                ['Fast, and needs little memory', 'Slower, and needs a table to save answers'],
                ['Example: fractional knapsack', 'Example: Fibonacci, 0/1 knapsack'],
              ],
            },
            '**Same in both:** they build the answer from smaller parts, so the problem needs **optimal substructure**.',
          ],
        },
      ],
    },
    {
      id: '16a',
      key: '3 marks for memoization and 3 marks for tabulation.',
      marks: 6,
      module: 4,
      topics: ['dynamic-programming'],
      text: ['Explain memoization and tabulation techniques in dynamic programming for calculating the n-th Fibonacci number.'],
      answer: [
        {
          marks: 3,
          title: 'Memoization (top-down)',
          blocks: [
            'Plain recursion works out the same Fibonacci numbers again and again. Dynamic programming works out each one **once** and saves it.',
            'We still use recursion, but we save each answer. Before working something out, we check if it is already saved.',
            { python: 'memo = {}\n\ndef fib(n):\n    if n <= 1:\n        return n\n    if n not in memo:\n        memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint(fib(10))', shows: '55' },
          ],
        },
        {
          marks: 3,
          title: 'Tabulation (bottom-up)',
          blocks: [
            'We use a loop. We start from the smallest answers and fill a table until we reach n.',
            { python: 'def fib(n):\n    table = [0, 1]\n    for i in range(2, n + 1):\n        table.append(table[i - 1] + table[i - 2])\n    return table[n]\n\nprint(fib(10))', shows: '55' },
            'The table for n = 6 is 0, 1, 1, 2, 3, 5, 8.',
          ],
        },
      ],
    },
    {
      id: '16b',
      marks: 3,
      module: 4,
      topics: ['greedy'],
      text: ['Solve the following:', 'You are given an array of positive integers where each integer represents the time taken to complete a task. Develop a greedy algorithm to determine the maximum number of tasks you can complete in a given total time limit. Explain your reasoning behind each step of the solution.'],
      answer: [
        {
          marks: 2,
          title: 'Steps, with reasons',
          blocks: [{
            steps: [
              'Sort the tasks from shortest to longest. **Reason:** a short task leaves more time for others.',
              'Set count = 0 and time used = 0. **Reason:** nothing is done yet.',
              'Take the next shortest task. If time used + its time ≤ limit, do it: add its time, and add 1 to count. **Reason:** this is the greedy choice.',
              'If it does not fit, stop. **Reason:** all the tasks after it are as long or longer, so they do not fit either.',
              'Print count.',
            ],
          }],
        },
        { marks: 1, title: 'Example', blocks: ['Tasks 4, 1, 3, 2 and limit 6. Sorted: 1, 2, 3, 4. We take 1 + 2 + 3 = 6. The next task does not fit. So the answer is **3 tasks**.'] },
      ],
    },
  ],
};
