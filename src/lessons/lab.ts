import type { CodeLesson, Lesson } from './types';

/** The code without its comments. */
const code = (script: string) => script.replace(/#.*$/gm, '');
const has = (script: string, pattern: RegExp) => pattern.test(code(script));

/** For exercises where the function has to call itself. */
const recursive: CodeLesson['advise'] = (script, output, expected) => {
  if (output === expected) return has(script, /\bfor\b|\bwhile\b|import/) ? 'It works, but use recursion this time. The function should call itself.' : undefined;
  return /None/.test(output) ? 'The function gives nothing back. Use `return` in both parts.' : undefined;
};

type Experiment = Omit<CodeLesson, 'kind' | 'module' | 'concept'>;

const experiments: Experiment[] = [
  {
    id: 'lab-first-program',
    topic: 'Python basics',
    title: 'Your first program',
    intro: ['Welcome to the lab! These are the experiments you do in college. You know everything you need already.', 'The first one uses the three basics: read something, keep it in a variable, and print it.'],
    example: 'city = "Kochi"\nyear = 2025\nprint("I live in", city)\nprint("Next year is", year + 1)',
    exampleShows: 'I live in Kochi\nNext year is 2026',
    task: ['The program asks for a name and an age, one on each line. Print a greeting, and the age next year.', 'For Anu and 18, it should show:'],
    shows: 'Hello Anu\nNext year you will be 19',
    hint: 'Read the name with `input()` and the age with `int(input())`. Then use two `print` lines with commas.',
    starter: '# Read a name and an age, then print two lines\n\n',
    cases: [{ input: 'Anu\n18', expected: 'Hello Anu\nNext year you will be 19' }, { input: 'Ben\n30', expected: 'Hello Ben\nNext year you will be 31' }],
    sampleInput: 'Anu\n18',
    learned: ['`input()` reads text. `int(input())` reads a whole number.', 'A comma in `print()` puts a space between things.', 'A line that starts with `#` is a comment. Python skips it.'],
    quiz: [
      {
        ask: 'What does Python do with a comment?',
        options: [
          { text: 'It prints it', why: 'Only `print()` shows things.' },
          { text: 'It skips it', why: 'Yes. Comments are only for people.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What are keywords, identifiers and comments in Python?',
      marks: 3,
      points: ['Keywords are words that Python keeps for itself, like `if`, `for` and `def`.', 'Identifiers are the names you make up, like `age` or `total_marks`.', 'Comments start with `#`. They explain the code to people, and Python skips them.'],
    },
  },
  {
    id: 'lab-data-types',
    topic: 'Python basics',
    title: 'Data types',
    intro: ['Every value has a **type**. Python tells you what it is with `type()`.', '`type(x).__name__` gives just the name of the type.'],
    example: 'x = [1, 2]\nprint(type(x))\nprint(type(x).__name__)',
    exampleShows: "<class 'list'>\nlist",
    task: ['Print the name of the type of each variable, one on each line.', 'It should show:'],
    shows: 'int\nfloat\nstr\ncomplex\nbool',
    hint: 'Write `print(type(a).__name__)`, and do the same for the others.',
    starter: 'a = 42\nb = 3.5\nc = "Kerala"\nd = 2 + 3j\ne = True\n\n# Print the name of each type below\n\n',
    cases: [{ expected: 'int\nfloat\nstr\ncomplex\nbool' }],
    advise: (script, output, expected) => {
      if (output === expected) return has(script, /type\s*\(/) ? undefined : 'Do not type the names yourself. Let Python find them with `type()`';
      return output.includes('<class') ? 'Almost. Add `.__name__` after `type(...)` to get only the name.' : undefined;
    },
    learned: ['`int` is a whole number, and `float` has a decimal point.', '`str` is text. `complex` has a real part and an imaginary part, like `2 + 3j`.', '`bool` is `True` or `False`.'],
    quiz: [
      {
        ask: 'What is the type of `"25"`?',
        options: [
          { text: '`int`', why: 'Look at the quotes.' },
          { text: '`str`', why: 'Yes. Anything in quotes is text.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is type casting? Give two examples.',
      marks: 3,
      points: ['Type casting means changing a value from one type to another.', '`int("25")` changes the text "25" to the number 25.', '`float(7)` gives 7.0. `str(7)` gives the text "7".'],
    },
  },
  {
    id: 'lab-arithmetic',
    topic: 'Python basics',
    title: 'Seven operators',
    intro: ['Python has seven operators for maths: `+` `-` `*` `/` `//` `%` `**`', '`//` gives the whole part of a division, `%` gives what is left, and `**` is power.'],
    example: 'print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(2 ** 5)',
    exampleShows: '3.4\n3\n2\n32',
    task: ['The program asks for two numbers. Print the answer of all seven operators, one on each line. Use this order: `+` `-` `*` `/` `//` `%` `**`', 'For 7 and 2, it should show:'],
    shows: '9\n5\n14\n3.5\n3\n1\n49',
    hint: 'Start with `print(a + b)`. Then write six more lines, each with the next operator.',
    starter: 'a = int(input())\nb = int(input())\n\n# Print the seven answers below\n\n',
    cases: [{ input: '7\n2', expected: '9\n5\n14\n3.5\n3\n1\n49' }, { input: '10\n4', expected: '14\n6\n40\n2.5\n2\n2\n10000' }],
    sampleInput: '7\n2',
    learned: ['`/` always gives a decimal number: `6 / 2` is 3.0.', '`//` and `%` work together: how many times it fits, and what is left.', '`**` is done first, then `*` `/` `//` `%`, then `+` `-`.'],
    quiz: [
      {
        ask: 'What is `29 % 6`?',
        options: [
          { text: '4', why: '4 is how many times 6 fits. That is `29 // 6`.' },
          { text: '5', why: 'Yes. 6 × 4 = 24, and 5 is left.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between `/`, `//` and `%`? Use 17 and 5.',
      marks: 3,
      points: ['`17 / 5` is 3.4. It is normal division.', '`17 // 5` is 3. It gives only the whole part.', '`17 % 5` is 2. It gives what is left over.'],
    },
  },
  {
    id: 'lab-strings',
    topic: 'Python basics',
    title: 'Join and cut text',
    intro: ['`+` joins two strings. It does not add a space for you.', 'Square brackets cut a part out. `s[0:3]` takes the letters at 0, 1 and 2. This part is called a **sub-string**.'],
    example: 'a = "Good"\nb = "Morning"\nprint(a + b)\nprint(b[0:4])',
    exampleShows: 'GoodMorning\nMorn',
    task: ['The program asks for a first name and a last name. Join them with a space between, and print it. Then print the first 3 letters of the full name.', 'For Kerala and Varma, it should show:'],
    shows: 'Kerala Varma\nKer',
    hint: 'Write `full = first + " " + last`. Then print `full`, and print `full[0:3]`',
    starter: 'first = input()\nlast = input()\n\n# Join them, then cut out the first 3 letters\n\n',
    cases: [{ input: 'Kerala\nVarma', expected: 'Kerala Varma\nKer' }, { input: 'Anu\nJoseph', expected: 'Anu Joseph\nAnu' }],
    sampleInput: 'Kerala\nVarma',
    advise: (_, output, expected) => output !== expected && output.split('\n')[0] === expected.split('\n')[0].replace(' ', '') ? '`+` does not add a space. Join three parts: the first name, `" "` and the last name.' : undefined,
    learned: ['`+` joins strings, exactly as they are.', '`s[a:b]` takes a sub-string, from a up to b - 1.', '`"era" in "Kerala"` checks if one string is inside another.'],
    quiz: [
      {
        ask: 'What is `"PROGRAM"[3:7]`?',
        options: [
          { text: 'GRAM', why: 'Yes. Positions 3, 4, 5 and 6.', right: true },
          { text: 'OGRA', why: 'Count from 0: P is 0, R is 1, O is 2.' },
        ],
      },
    ],
    exam: {
      question: 'Explain any three string methods in Python.',
      marks: 3,
      points: ['`upper()` gives capital letters: `"atp".upper()` is "ATP".', '`replace(a, b)` swaps a part: `"cat".replace("c", "h")` is "hat".', '`split()` cuts text into a list of words: `"a b".split()` is `["a", "b"]`.'],
    },
  },
  {
    id: 'lab-date-and-time',
    topic: 'Python basics',
    title: 'Dates and times',
    intro: ['The `datetime` module works with dates. `datetime.now()` gives the time right now. We use a fixed date here, so that everyone gets the same answer.', '`strftime` turns a date into text, in the form you want. Each code stands for one part: `%d` day, `%m` month, `%Y` year, `%B` name of the month, `%A` name of the day, `%H` hour, `%M` minutes, `%I` hour up to 12, `%p` AM or PM.'],
    example: 'from datetime import datetime\n\nd = datetime(2025, 8, 15, 9, 5)\nprint(d.strftime("%d-%m-%Y"))\nprint(d.strftime("%A"))',
    exampleShows: '15-08-2025\nFriday',
    task: ['Print the date in three forms, exactly as below.', 'It should show:'],
    shows: '26/01/2026\n26 January 2026\n03:30 PM',
    hint: 'The first one is `"%d/%m/%Y"`. The second is `"%d %B %Y"`. The third is `"%I:%M %p"`',
    starter: 'from datetime import datetime\n\nd = datetime(2026, 1, 26, 15, 30)\n\n# Print the date in three forms below\n\n',
    cases: [{ expected: '26/01/2026\n26 January 2026\n03:30 PM' }],
    advise: (script, output, expected) => {
      if (output === expected) return has(script, /strftime|:%/) ? undefined : 'Do not type the date yourself. Use `d.strftime()`';
      return output.includes('15:30') ? 'Use `%I` for the hour up to 12, not `%H`. Then add `%p` for AM or PM.' : undefined;
    },
    learned: ['`from datetime import datetime` brings in the tool.', '`datetime.now()` is the date and time right now.', '`strftime()` shows a date in any form. Capital and small letters mean different things.', '`"%a %b %d %H:%M:%S %Y"` gives the long form: Mon Jan 26 15:30:00 2026.'],
    quiz: [
      {
        ask: 'Which one gives the minutes?',
        options: [
          { text: '`%m`', why: 'That is the month.' },
          { text: '`%M`', why: 'Yes. A capital M is for minutes, and a small m is for the month.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program that prints today’s date and the time now.',
      marks: 3,
      points: ['Bring in the tool: `from datetime import datetime`', 'Get the time now: `now = datetime.now()`', 'Print it in the form you like: `print(now.strftime("%d-%m-%Y %H:%M"))`'],
    },
  },
  {
    id: 'lab-numpy-arrays',
    topic: 'Arrays, conditions and loops',
    title: 'Change a NumPy array',
    intro: ['A NumPy array has a fixed size. So to add or remove something, NumPy makes a **new** array for you.', '`np.append(a, x)` adds x to the end. `np.delete(a, i)` removes the item at position i.'],
    example: 'import numpy as np\n\na = np.array([5, 6, 7])\na = np.append(a, 8)\nprint(a)\na = np.delete(a, 0)\nprint(a)',
    exampleShows: '[5 6 7 8]\n[6 7 8]',
    task: ['Do three things: print the array, add 40 to the end and print it, then remove 20 and print it. NumPy may take a few seconds to load.', 'It should show:'],
    shows: '[10 20 30]\n[10 20 30 40]\n[10 30 40]',
    hint: 'Do not forget to keep the new array: `a = np.append(a, 40)`. The 20 is at position 1, so use `np.delete(a, 1)`',
    starter: 'import numpy as np\n\na = np.array([10, 20, 30])\n\n# Print it, add 40, and remove 20\n\n',
    packages: ['numpy'],
    cases: [{ expected: '[10 20 30]\n[10 20 30 40]\n[10 30 40]' }],
    advise: (_, output, expected) => {
      if (output === expected) return undefined;
      return /^\[10 20 30\]\n\[10 20 30\]/.test(output) ? '`np.append` gives you a **new** array. Keep it: `a = np.append(a, 40)`' : output.endsWith('[10 20 40]') ? 'That removed the wrong one. 20 is at position 1.' : undefined;
    },
    learned: ['`np.array([...])` makes an array.', '`np.append` and `np.delete` give a new array. The old one stays the same.', '`np.delete` needs a position, not a value.'],
    quiz: [
      {
        ask: 'What does this print?',
        code: 'a = np.array([1, 2])\nnp.append(a, 3)\nprint(a)',
        options: [
          { text: '`[1 2 3]`', why: 'The new array was not kept anywhere.' },
          { text: '`[1 2]`', why: 'Yes. `append` makes a new array, but we did not save it in `a`.', right: true },
        ],
      },
    ],
    exam: {
      question: 'How do you create a one-dimensional array, add an item to it and remove an item from it, using NumPy?',
      marks: 3,
      points: ['Create: `a = np.array([1, 2, 3])`', 'Add to the end: `a = np.append(a, 4)`', 'Remove by position: `a = np.delete(a, 0)`'],
    },
  },
  {
    id: 'lab-largest-of-three',
    topic: 'Arrays, conditions and loops',
    title: 'Largest of three',
    intro: ['You built this as a flowchart. Now write it in Python. `and` lets you check two things at once.'],
    example: 'age = 15\nif age > 12 and age < 20:\n    print("Teenager")\nelse:\n    print("Not a teenager")',
    exampleShows: 'Teenager',
    task: ['The program asks for three numbers. Print the largest one. Use `if`, not `max()`.', 'For 12, 45 and 30, it should show:'],
    shows: '45',
    hint: 'Start with `if a >= b and a >= c:`. Then `elif b >= c:`, and then `else:`',
    starter: 'a = int(input())\nb = int(input())\nc = int(input())\n\n# Print the largest\n\n',
    cases: [{ input: '12\n45\n30', expected: '45' }, { input: '9\n2\n5', expected: '9' }, { input: '1\n2\n3', expected: '3' }, { input: '7\n7\n4', expected: '7' }],
    sampleInput: '12\n45\n30',
    advise: (script, output, expected) => {
      if (output === expected) return has(script, /\bmax\(|sort/) ? 'It works, but the experiment asks for `if`. Try it without `max()`.' : undefined;
      return has(script, /[ab]\s*>\s*[abc]/) ? 'What if two numbers are the same? Use `>=` instead of `>`.' : undefined;
    },
    learned: ['`and` is true only when both sides are true.', 'Use `>=`, so that equal numbers work too.', 'Test with the largest number in every place.'],
    quiz: [
      {
        ask: 'Which test is the most useful after 9, 2, 5 works?',
        options: [
          { text: '8, 1, 3', why: 'That tests the same path again. The first number is the largest.' },
          { text: '2, 5, 9', why: 'Yes. Now the largest is in another place, so a different path runs.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to find the largest of three numbers.',
      marks: 3,
      points: ['Read the three numbers with `int(input())`.', '`if a >= b and a >= c: print(a)`', '`elif b >= c: print(b)` and `else: print(c)`'],
    },
  },
  {
    id: 'lab-temperature',
    topic: 'Arrays, conditions and loops',
    title: 'Change the temperature',
    intro: ['In India we use Celsius. In the USA they use Fahrenheit.', 'Celsius to Fahrenheit: multiply by 9, divide by 5, and add 32.', 'Fahrenheit to Celsius: take away 32 first, then multiply by 5 and divide by 9.'],
    example: 'km = 5\nmetres = km * 1000\nprint(metres)',
    exampleShows: '5000',
    task: ['The program asks for two temperatures. The first is in Celsius: print it in Fahrenheit. The second is in Fahrenheit: print it in Celsius.', 'For 100 and 32, it should show:'],
    shows: '212.0\n0.0',
    hint: 'Write `print(c * 9 / 5 + 32)`. For the second one, use brackets: `print((f - 32) * 5 / 9)`',
    starter: 'c = int(input())\nf = int(input())\n\n# Print c in Fahrenheit, then f in Celsius\n\n',
    cases: [{ input: '100\n32', expected: '212.0\n0.0' }, { input: '0\n212', expected: '32.0\n100.0' }, { input: '25\n-40', expected: '77.0\n-40.0' }],
    sampleInput: '100\n32',
    advise: (script, output, expected) => output === expected ? undefined : has(script, /\/\//) ? 'Use `/` and not `//` for this one.' : has(script, /f\s*-\s*32\s*\*/) ? 'The 32 has to be taken away first. Put it in brackets: `(f - 32)`' : undefined,
    learned: ['Write a formula just as you would work it out: `c * 9 / 5 + 32`', 'The other way round, `(f - 32)` needs brackets, because `*` goes before `-`.', 'Check with a value you know. Water boils at 100 °C, which is 212 °F.'],
    quiz: [
      {
        ask: 'Why does `(f - 32) * 5 / 9` need brackets?',
        options: [
          { text: 'Without them, 32 * 5 is done first', why: 'Yes. `*` goes before `-`.', right: true },
          { text: 'They only make it look nice', why: 'Try it without them. The answer changes.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program that changes Fahrenheit to Celsius.',
      marks: 3,
      points: ['Read it: `f = float(input())`', 'Use the formula: `c = (f - 32) * 5 / 9`', 'Print it: `print(c)`. Check: 212 gives 100.0.'],
    },
  },
  {
    id: 'lab-star-pattern',
    topic: 'Arrays, conditions and loops',
    title: 'Print a star pattern',
    intro: ['Patterns are good practice for a loop inside a loop. The outer loop picks the row. The inner loop prints the stars in it.', 'To stay on the same line, write `end=" "` in `print`.'],
    example: 'for i in range(2):\n    for j in range(3):\n        print("#", end=" ")\n    print()',
    exampleShows: '# # #\n# # #',
    task: ['The program asks for the number of rows. The first row has 1 star, the second has 2, and so on. Put a space between the stars.', 'For 4, it should show:'],
    shows: '*\n* *\n* * *\n* * * *',
    hint: 'The outer loop is `for i in range(1, n + 1):`. The inner loop is `for j in range(i):`. After the inner loop, write an empty `print()`.',
    starter: 'n = int(input())\n\n# Print the pattern below\n\n',
    cases: [{ input: '4', expected: '*\n* *\n* * *\n* * * *' }, { input: '2', expected: '*\n* *' }],
    sampleInput: '4',
    advise: (_, output, expected) => {
      if (output === expected) return undefined;
      if (output === expected.replaceAll(' ', '')) return 'Very close. Put a space between the stars, with `end=" "`';
      return !output.includes('\n') ? 'Everything is on one line. Write an empty `print()` after the inner loop.' : undefined;
    },
    learned: ['The outer loop is for the rows, and the inner loop is for what is in a row.', '`range(i)` makes each row one star longer.', 'An empty `print()` starts a new line.'],
    quiz: [
      {
        ask: 'How do you turn the pattern upside down, with the longest row first?',
        options: [
          { text: 'Let the outer loop count down', why: 'Yes: `for i in range(n, 0, -1):`', right: true },
          { text: 'Remove the empty `print()`', why: 'Then everything would be on one line.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to print a number pattern with 1 in the first row, 1 2 in the second, and 1 2 3 in the third.',
      marks: 3,
      points: ['Rows: `for i in range(1, 4):`', 'Numbers in a row: `for j in range(1, i + 1): print(j, end=" ")`', 'New line after each row: `print()`'],
    },
  },
  {
    id: 'lab-prime-numbers',
    topic: 'Arrays, conditions and loops',
    title: 'Prime numbers',
    intro: ['A **prime** number can be divided only by 1 and itself, like 2, 3, 5 and 7. 1 is not a prime.', 'To check a number, try to divide it by every smaller number from 2. If nothing divides it, it is a prime.'],
    example: 'n = 9\nprime = True\nfor d in range(2, n):\n    if n % d == 0:\n        prime = False\nprint(prime)',
    exampleShows: 'False',
    task: ['The program asks for a number. Print all the primes that are **less than** it, one on each line.', 'For 20, it should show:'],
    shows: '2\n3\n5\n7\n11\n13\n17\n19',
    hint: 'Put the example inside a loop: `for n in range(2, limit):`. At the end of each round, write `if prime:` and print n.',
    starter: 'limit = int(input())\n\n# Print the primes below the limit\n\n',
    cases: [{ input: '20', expected: '2\n3\n5\n7\n11\n13\n17\n19' }, { input: '10', expected: '2\n3\n5\n7' }, { input: '12', expected: '2\n3\n5\n7\n11' }],
    sampleInput: '20',
    advise: (_, output, expected) => {
      if (output === expected) return undefined;
      const lines = output.split('\n');
      return lines[0] === '1' ? '1 is not a prime number. Start from 2.' : lines.includes('9') ? '9 is not a prime. Set `prime = True` at the start of every round, and check all the smaller numbers.' : undefined;
    },
    learned: ['`prime = True` is called a **flag**. It remembers if something was found.', 'Set the flag again for every new number.', '`break` stops the inner loop early, when we know the answer already.'],
    quiz: [
      {
        ask: 'We forget to set `prime = True` again for each number. What happens?',
        options: [
          { text: 'After the first number that is not prime, nothing more is printed', why: 'Yes. The flag stays `False` for ever.', right: true },
          { text: 'Every number is printed', why: 'The flag becomes `False` at 4. Does it ever change back?' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to check if a number is prime.',
      marks: 3,
      points: ['Read n, and start with `prime = n > 1`', 'Try to divide it: `for d in range(2, n):` `if n % d == 0: prime = False`', 'Print the answer: `print("Prime" if prime else "Not prime")`'],
    },
  },
  {
    id: 'lab-factorial',
    topic: 'Recursion',
    title: 'Factorial',
    intro: ['5! means 5 × 4 × 3 × 2 × 1 = 120. And 0! is 1.', 'This time write the whole function yourself, with recursion.'],
    example: 'def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(4))',
    exampleShows: '10',
    task: ['The program asks for n. Write a function that calls itself to find n!, and print the answer.', 'For 5, it should show:'],
    shows: '120',
    hint: 'Base case: `if n <= 1: return 1`. Then `return n * factorial(n - 1)`. At the end, print `factorial(n)`.',
    starter: '# Write the function, then read n and print the answer\n\n',
    cases: [{ input: '5', expected: '120' }, { input: '0', expected: '1' }, { input: '8', expected: '40320' }],
    sampleInput: '5',
    advise: recursive,
    learned: ['The base case is for 0 and 1. Both give 1.', 'The function must be written above the line that calls it.', 'Always test the smallest value. Here it is 0.'],
    quiz: [
      {
        ask: 'The base case is `if n == 1`. What happens for 0?',
        options: [
          { text: 'It gives 1', why: '0 is not equal to 1, so the function calls itself with -1.' },
          { text: 'It never stops', why: 'Yes. It goes to -1, -2 and so on. Use `n <= 1`.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive function for the factorial of a number. What is its base case?',
      marks: 3,
      points: ['Base case: `if n <= 1: return 1`. It stops the recursion.', 'Recursive case: `return n * factorial(n - 1)`', 'Example: `factorial(4)` is 4 × 3 × 2 × 1 = 24.'],
    },
  },
  {
    id: 'lab-add-by-recursion',
    topic: 'Recursion',
    title: 'Add by recursion',
    intro: ['Remember the two piles of coins. Move one coin at a time from b to a. When b is empty, a is the answer.'],
    example: 'def countdown(n):\n    if n == 0:\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)',
    exampleShows: '3\n2\n1',
    task: ['The program asks for two whole numbers, 0 or more. Add them with recursion. Only add 1 or take away 1.', 'For 5 and 3, it should show:'],
    shows: '8',
    hint: 'Base case: `if b == 0: return a`. Then `return add(a + 1, b - 1)`',
    starter: '# Write add(a, b), then read two numbers and print the answer\n\n',
    cases: [{ input: '5\n3', expected: '8' }, { input: '12\n0', expected: '12' }, { input: '0\n6', expected: '6' }],
    sampleInput: '5\n3',
    advise: (script, output, expected) => output === expected && has(script, /\ba\s*\+\s*b\b/) ? 'It works, but do not use `a + b`. Move 1 at a time, with recursion.' : recursive(script, output, expected),
    learned: ['Each call moves 1 from b to a.', 'b gets smaller every time, so it must reach 0.'],
    quiz: [
      {
        ask: 'What would happen if b was -1?',
        options: [
          { text: 'It would never reach 0', why: 'Yes. It becomes -2, -3 and so on.', right: true },
          { text: 'It would give the right answer', why: 'b goes down in every call. Can -1 go down to 0?' },
        ],
      },
    ],
    exam: {
      question: 'Trace add(4, 2), where add(a, b) returns a if b is 0, and otherwise add(a + 1, b - 1).',
      marks: 3,
      points: ['`add(4, 2)` calls `add(5, 1)`', '`add(5, 1)` calls `add(6, 0)`', '`add(6, 0)` is the base case. It returns 6, and that is passed all the way back.'],
    },
  },
  {
    id: 'lab-multiply-by-recursion',
    topic: 'Recursion',
    title: 'Multiply by recursion',
    intro: ['6 × 3 is just 6 + 6 + 6. So 6 × 3 is 6 + (6 × 2). There is a smaller problem inside!'],
    example: 'def add(a, b):\n    if b == 0:\n        return a\n    return add(a + 1, b - 1)\n\nprint(add(5, 3))',
    exampleShows: '8',
    task: ['The program asks for two whole numbers, 0 or more. Multiply them with recursion. Do not use `*`.', 'For 6 and 3, it should show:'],
    shows: '18',
    hint: 'Base case: `if b == 0: return 0`. Then `return a + multiply(a, b - 1)`',
    starter: '# Write multiply(a, b), then read two numbers and print the answer\n\n',
    cases: [{ input: '6\n3', expected: '18' }, { input: '7\n0', expected: '0' }, { input: '5\n1', expected: '5' }],
    sampleInput: '6\n3',
    advise: (script, output, expected) => output === expected && has(script, /\*/) ? 'It works, but do it without `*`. Add a again and again, with recursion.' : recursive(script, output, expected),
    learned: ['Multiplying is adding many times.', 'The base case is 0, because anything times 0 is 0.'],
    quiz: [
      {
        ask: 'What if the base case returned `a` instead of 0?',
        options: [
          { text: 'The answer would be too big by a', why: 'Yes. It would add a one time too many.', right: true },
          { text: 'Nothing would change', why: 'Try 6 and 0. The answer should be 0.' },
        ],
      },
    ],
    exam: {
      question: 'Trace multiply(5, 3), where multiply(a, b) returns 0 if b is 0, and otherwise a + multiply(a, b - 1).',
      marks: 3,
      points: ['The calls are `multiply(5, 3)`, `multiply(5, 2)`, `multiply(5, 1)` and `multiply(5, 0)`', 'The base case returns 0.', 'Coming back: 5 + 0 = 5, then 5 + 5 = 10, then 5 + 10 = 15.'],
    },
  },
  {
    id: 'lab-gcd',
    topic: 'Recursion',
    title: 'Greatest common divisor',
    intro: ['The GCD of a and b is the same as the GCD of b and `a % b`. When b is 0, the answer is a.'],
    example: 'print(48 % 18)\nprint(18 % 12)\nprint(12 % 6)',
    exampleShows: '12\n6\n0',
    task: ['The program asks for two numbers. Find their GCD with recursion.', 'For 48 and 18, it should show:'],
    shows: '6',
    hint: 'Base case: `if b == 0: return a`. Then `return gcd(b, a % b)`',
    starter: '# Write gcd(a, b), then read two numbers and print the answer\n\n',
    cases: [{ input: '48\n18', expected: '6' }, { input: '7\n5', expected: '1' }, { input: '12\n36', expected: '12' }],
    sampleInput: '48\n18',
    advise: recursive,
    learned: ['The numbers get smaller very quickly, so this method is fast.', 'It works even if the smaller number comes first. The first call swaps them.', 'If the GCD is 1, the two numbers are called **coprime**.'],
    quiz: [
      {
        ask: 'What is the next call after `gcd(12, 36)`?',
        options: [
          { text: '`gcd(36, 12)`', why: 'Yes. `12 % 36` is 12, so they swap places.', right: true },
          { text: '`gcd(36, 0)`', why: '12 divided by 36 is 0, but 12 is left over.' },
        ],
      },
    ],
    exam: {
      question: 'Trace gcd(84, 36) with Euclid’s method.',
      marks: 3,
      points: ['`gcd(84, 36)` calls `gcd(36, 12)`, because 84 % 36 is 12.', '`gcd(36, 12)` calls `gcd(12, 0)`, because 36 % 12 is 0.', 'Now b is 0, so the answer is 12.'],
    },
  },
  {
    id: 'lab-right-triangle',
    topic: 'Functions and modules',
    title: 'Right triangle',
    intro: ['In a right triangle, the squares of the two short sides add up to the square of the longest side. 3 × 3 + 4 × 4 = 5 × 5.', 'The user can type the sides in any order. `sorted()` puts them from small to large.'],
    example: 'a, b, c = sorted([9, 2, 5])\nprint(a)\nprint(c)',
    exampleShows: '2\n9',
    task: ['The program asks for three sides, in any order. Use a function to check them. Print `Yes` if it is a right triangle, and `No` if it is not.', 'For 5, 3 and 4, it should show:'],
    shows: 'Yes',
    hint: 'In the function, sort the sides: `a, b, c = sorted([a, b, c])`. Then `return a*a + b*b == c*c`',
    starter: 'def is_right(a, b, c):\n    # Return True or False\n    \n\na = int(input())\nb = int(input())\nc = int(input())\n\n# Call the function, then print Yes or No\n\n',
    cases: [{ input: '5\n3\n4', expected: 'Yes' }, { input: '2\n3\n4', expected: 'No' }, { input: '5\n12\n13', expected: 'Yes' }, { input: '8\n17\n15', expected: 'Yes' }],
    sampleInput: '5\n3\n4',
    advise: (script, output, expected) => {
      if (output === expected) return has(script, /\bdef\b/) ? undefined : 'It works, but the experiment asks for a function. Use `def`.';
      return expected === 'Yes' && output === 'No' && !has(script, /sort/) ? 'The longest side is not always the last one. Use `sorted()` first.' : undefined;
    },
    learned: ['A function can return `True` or `False`. Then you can write `if is_right(a, b, c):`', 'Sort first, and you do not need to check which side is the longest.'],
    quiz: [
      {
        ask: 'What does `return a > b` give back?',
        options: [
          { text: '`True` or `False`', why: 'Yes. A comparison is always one of the two.', right: true },
          { text: 'The larger number', why: 'It only answers a yes-or-no question.' },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between a local and a global variable?',
      marks: 3,
      points: ['A local variable is made inside a function. It works only there, and it is gone when the function ends.', 'A global variable is made outside all functions. It can be read everywhere.', 'To change a global variable inside a function, write `global x` first.'],
    },
  },
  {
    id: 'lab-make-a-module',
    topic: 'Functions and modules',
    title: 'Make your own module',
    intro: ['A module is just a Python file with functions in it. Other programs can import it.', 'This time you write the file `series.py`. The main program is ready. It imports your module and calls your function.'],
    example: 'import series\n\nn = int(input())\nprint(series.fibonacci(n))',
    exampleTitle: 'main.py',
    task: ['In `series.py`, write a function `fibonacci(n)`. It should return a **list** of the first n Fibonacci numbers. They start with 0 and 1, and each one is the sum of the two before it.', 'When main.py gets 7, it should show:'],
    shows: '[0, 1, 1, 2, 3, 5, 8]',
    hint: 'Start with `result = []` and `a, b = 0, 1`. Repeat n times: `result.append(a)`, and then `a, b = b, a + b`. At the end, `return result`.',
    starter: 'def fibonacci(n):\n    # Return a list of the first n Fibonacci numbers\n    \n',
    file: { name: 'series.py', main: 'import series\n\nn = int(input())\nprint(series.fibonacci(n))\n' },
    cases: [{ input: '7', expected: '[0, 1, 1, 2, 3, 5, 8]' }, { input: '1', expected: '[0]' }, { input: '2', expected: '[0, 1]' }],
    sampleInput: '7',
    advise: (_, output, expected) => output === expected ? undefined : /None/.test(output) ? 'Your function gives nothing back. Use `return result` at the end.' : /^\[1, 1/.test(output) ? 'The series starts with 0, not with 1.' : undefined,
    learned: ['Any `.py` file is a module. Its name is the file name without `.py`.', '`import series`, and then `series.fibonacci(7)`: the name of the module, a dot, and the function.', '`a, b = b, a + b` changes both variables at the same time.'],
    quiz: [
      {
        ask: 'Your file is `shapes.py`. How do you import it?',
        options: [
          { text: '`import shapes.py`', why: 'Leave out the `.py`.' },
          { text: '`import shapes`', why: 'Yes. Only the name, without `.py`.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is a module in Python? How do you make one and use it?',
      marks: 3,
      points: ['A module is a `.py` file with functions and variables that other programs can use.', 'Make it: write `def fibonacci(n): ...` in a file called `series.py`.', 'Use it: `import series`, and then `series.fibonacci(10)`.'],
    },
  },
  {
    id: 'lab-import-one-function',
    topic: 'Functions and modules',
    title: 'Import one function',
    intro: ['A module can have many functions. If you need only one, import only that one. Then you can use it without the name of the module.', 'The file `shapes.py` is ready for you. Here it is:'],
    example: 'def area(l, w):\n    return l * w\n\ndef perimeter(l, w):\n    return 2 * (l + w)',
    exampleTitle: 'shapes.py',
    task: ['The program asks for the length and the width. Import **only** `area` from `shapes`, and print the area.', 'For 5 and 4, it should show:'],
    shows: '20',
    hint: 'The first line is `from shapes import area`. Then you can just write `print(area(l, w))`.',
    starter: '# Import area from shapes\n\n\nl = int(input())\nw = int(input())\n\n# Print the area\n\n',
    files: { 'shapes.py': 'def area(l, w):\n    return l * w\n\ndef perimeter(l, w):\n    return 2 * (l + w)\n' },
    cases: [{ input: '5\n4', expected: '20' }, { input: '9\n3', expected: '27' }],
    sampleInput: '5\n4',
    advise: (script, output, expected) => output === expected && !has(script, /from\s+shapes\s+import\s+area\b/) ? 'It works, but import only the one function: `from shapes import area`' : undefined,
    learned: ['`from shapes import area` brings in one function. Then write `area(5, 4)`.', '`import shapes` brings in the whole module. Then write `shapes.area(5, 4)`.', '`from shapes import area as a` gives it a shorter name.'],
    quiz: [
      {
        ask: 'After `from shapes import area`, what happens with `perimeter(5, 4)`?',
        options: [
          { text: 'It works', why: 'We imported only `area`.' },
          { text: 'An error', why: 'Yes. Python does not know `perimeter` here.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between import math and from math import sqrt?',
      marks: 3,
      points: ['`import math` brings in the whole module. You write `math.sqrt(9)`.', '`from math import sqrt` brings in only one function. You write `sqrt(9)`.', 'The first one makes it clear where a function comes from. The second one is shorter.'],
    },
  },
  {
    id: 'lab-check-a-number',
    topic: 'Functions and modules',
    title: 'Check a mobile number',
    intro: ['When you type a mobile number in an app, it checks it first. It looks for simple rules.', '`len(s)` is how long the text is. `s.isdigit()` is true if everything is a digit. `s[0]` is the first one.'],
    example: 'pin = "68250"\nprint(len(pin) == 6)\nprint(pin.isdigit())\nprint(pin[0] in "67")',
    exampleShows: 'False\nTrue\nTrue',
    task: ['Use a function to check the number. Print `Valid` if it has exactly 10 digits, has only digits, and starts with 7, 8 or 9. If not, print `Invalid`.', 'For 9876543210, it should show:'],
    shows: 'Valid',
    hint: 'Join the three checks with `and`: `len(s) == 10 and s.isdigit() and s[0] in "789"`',
    starter: 'def is_valid(s):\n    # Return True or False\n    \n\ns = input()\n\n# Call the function, then print Valid or Invalid\n\n',
    cases: [{ input: '9876543210', expected: 'Valid' }, { input: '12345', expected: 'Invalid' }, { input: '5876543210', expected: 'Invalid' }, { input: '98765abcde', expected: 'Invalid' }, { input: '7000000000', expected: 'Valid' }, { input: '98765432101', expected: 'Invalid' }],
    sampleInput: '9876543210',
    advise: (script, output, expected) => output === expected && !has(script, /\bdef\b/) ? 'It works, but the experiment asks for a function. Use `def`.' : undefined,
    learned: ['Keep a phone number as text, not as a number. You never do maths with it.', '`and` joins the checks. All of them have to be true.', 'Test wrong numbers too: too short, too long, with letters, and with a wrong start.'],
    quiz: [
      {
        ask: 'Why do we not use `int(input())` here?',
        options: [
          { text: 'Letters would give an error, and we could not check the digits so easily', why: 'Yes. Text is easier to check.', right: true },
          { text: 'Numbers with 10 digits are too big for Python', why: 'Python can hold very big numbers.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python function that checks if a PIN code has 6 digits and does not start with 0.',
      marks: 3,
      points: ['Make a function that takes the PIN as text: `def valid(pin):`', 'Check all three at once: `return len(pin) == 6 and pin.isdigit() and pin[0] != "0"`', 'Use it: `print("Valid" if valid(input()) else "Invalid")`'],
    },
  },
];

export const lab: Lesson[] = experiments.map((experiment, i) => ({ ...experiment, kind: 'code', module: 5, concept: `Experiment ${i + 1}` }));
