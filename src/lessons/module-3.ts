import { addRun, countdownRun, countRun, digitsRun, factorialRun, fibRun, gcdRun, listRuns, rangeRun, skipRun, squareRun, starsRun, topThreeRun } from '../scenes/module-3';
import type { Lesson } from './types';

const has = (code: string, pattern: RegExp) => pattern.test(code.replace(/#.*$/gm, ''));

const loops: Lesson[] = [
  {
    id: 'if-in-python',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'code',
    title: 'if and else',
    concept: 'Pass or fail',
    intro: ['You already know `IF` and `ELSE` from pseudocode. In Python they are almost the same.', 'Two rules: put a colon `:` at the end of the line, and move the lines inside **4 spaces** to the right. There is no `ENDIF`.'],
    example: 'age = 20\nif age >= 18:\n    print("You can vote")\nelse:\n    print("Too young")',
    exampleShows: 'You can vote',
    task: ['The program asks for a mark. If it is 50 or more, print `Pass`. If not, print `Fail`.', 'For 72, it should show:'],
    shows: 'Pass',
    hint: 'Start with `if mark >= 50:` and put the `print` on the next line, with 4 spaces before it.',
    starter: 'mark = int(input())\n\n# Print Pass or Fail below\n\n',
    cases: [{ input: '72', expected: 'Pass' }, { input: '31', expected: 'Fail' }, { input: '50', expected: 'Pass' }],
    sampleInput: '72',
    advise: (code, output, expected) => output !== expected && has(code, /mark\s*>\s*50/) ? '50 is also a pass. Use `>=` instead of `>`.' : undefined,
    learned: ['`if`, `else` and loops need a colon `:` at the end of the line.', 'Python uses spaces to know which lines are inside. Use 4 spaces.', '`>=` means “more than or equal to”.'],
    quiz: [
      {
        ask: 'What is wrong here?',
        code: 'if mark >= 50\n    print("Pass")',
        options: [
          { text: 'The colon is missing', why: 'Yes. It should be `if mark >= 50:`', right: true },
          { text: 'The brackets are missing around the condition', why: 'Python does not need brackets there. Look at the end of the line.' },
          { text: 'Nothing', why: 'Compare the first line with the example.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program that reads a number and prints whether it is even or odd.',
      marks: 3,
      points: ['Read the number: `n = int(input())`', 'Check what is left: `if n % 2 == 0:` then `print("Even")`', 'Otherwise: `else:` then `print("Odd")`'],
    },
  },
  {
    id: 'elif-in-python',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'code',
    title: 'if, elif and else',
    concept: 'Above, below or zero',
    intro: ['`elif` is short for “else if”. It adds another path.', 'Python checks from the top, and runs only the **first** one that is true.'],
    example: 'time = 14\nif time < 12:\n    print("Morning")\nelif time < 17:\n    print("Afternoon")\nelse:\n    print("Evening")',
    exampleShows: 'Afternoon',
    task: ['The program asks for a number. Print `Positive`, `Negative` or `Zero`.', 'For -5, it should show:'],
    shows: 'Negative',
    hint: 'You need three parts: `if n > 0:`, then `elif n < 0:`, then `else:`',
    starter: 'n = int(input())\n\n# Print Positive, Negative or Zero below\n\n',
    cases: [{ input: '-5', expected: 'Negative' }, { input: '8', expected: 'Positive' }, { input: '0', expected: 'Zero' }],
    sampleInput: '-5',
    learned: ['`elif` adds more paths between `if` and `else`.', 'Only one path runs, even if more than one is true.', 'You can use as many `elif` parts as you like.'],
    quiz: [
      {
        ask: 'What does this print?',
        code: 'x = 20\nif x > 5:\n    print("A")\nelif x > 10:\n    print("B")',
        options: [
          { text: 'A', why: 'Yes. `x > 5` is true, so Python never looks at the `elif`.', right: true },
          { text: 'B', why: 'Python stops at the first true one. Is 20 more than 5?' },
          { text: 'A and then B', why: 'Only one path can run.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to check whether a year is a leap year.',
      marks: 6,
      points: ['Read it: `year = int(input())`', 'A year that divides by 400 is a leap year: `if year % 400 == 0:` print "Leap year"', 'If not, a year that divides by 100 is not: `elif year % 100 == 0:` print "Not a leap year"', 'If not, a year that divides by 4 is: `elif year % 4 == 0:` print "Leap year"', '`else:` print "Not a leap year"', 'The order matters. 2000 is a leap year, but 1900 is not.'],
    },
  },
  {
    id: 'numbers-from-range',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'scene',
    title: 'for loop and range()',
    concept: 'Count with range',
    intro: ['A `for` loop repeats lines. `range()` says which numbers to count through.', 'You can give it one, two or three numbers: where to **start**, where to **stop**, and how big each **step** is.', 'The stop number is never included. This is the most common mistake with loops.'],
    task: ['Press **Next step** and answer the questions.', 'Do all three, so you see every way to use `range()`.'],
    scene: {
      title: 'What does range give?',
      label: 'Try',
      all: true,
      runs: [rangeRun(0, 5, 1, 'range(5)'), rangeRun(2, 9, 3, 'range(2, 9, 3)'), rangeRun(5, 0, -1, 'range(5, 0, -1)')],
    },
    learned: ['`range(5)` gives 0, 1, 2, 3, 4. It starts from 0.', '`range(2, 6)` gives 2, 3, 4, 5. The stop number is left out.', '`range(2, 9, 3)` goes up by 3. A step of -1 counts down.'],
    quiz: [
      {
        ask: 'Which one counts 1, 2, 3, 4, 5?',
        options: [
          { text: '`range(5)`', why: 'That gives 0, 1, 2, 3, 4.' },
          { text: '`range(1, 5)`', why: 'That stops before 5, so 5 is missing.' },
          { text: '`range(1, 6)`', why: 'Yes. It starts at 1 and stops before 6.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is printed by (i) for i in range(10, -1, -2): print(i, end=" ") and (ii) print(list(range(3, 15, 4)))?',
      marks: 3,
      points: ['(i) `10 8 6 4 2 0`. It goes down by 2 and stops before -1, so 0 is included.', '(ii) `[3, 7, 11]`. It goes up by 4.', '15 is not included, because the stop number never is.'],
    },
  },
  {
    id: 'add-with-a-loop',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'code',
    title: 'Sum of N numbers',
    concept: 'Add up with a loop',
    intro: ['In Module 2 you added the numbers from 1 to n by hand. Now let Python do it.', 'Make a total before the loop. In every round, add one number to it. Print it **after** the loop.'],
    example: 'result = 1\nfor i in range(1, 5):\n    result = result * i\nprint(result)',
    exampleShows: '24',
    task: ['The program asks for n. Add all the numbers from 1 to n and print only the total.', 'For 5, it should show:'],
    shows: '15',
    hint: 'Start with `total = 0`. The loop is `for i in range(1, n + 1):`. Inside it, write `total = total + i`',
    starter: 'n = int(input())\n\n# Add the numbers from 1 to n below\n\n',
    cases: [{ input: '5', expected: '15' }, { input: '100', expected: '5050' }, { input: '1', expected: '1' }],
    sampleInput: '5',
    advise: (code, output, expected) => {
      if (output === expected) return undefined;
      if (output.includes('\n')) return 'You are printing inside the loop. Move `print` back to the left, so it runs once at the end.';
      return has(code, /range\(\s*(1\s*,\s*)?n\s*\)/) ? '`range` stops before the last number. Use `range(1, n + 1)`.' : undefined;
    },
    learned: ['Set the total to 0 before the loop.', '`total = total + i` adds the next number. You can also write `total += i`', 'To include n, write `n + 1` in `range()`.'],
    quiz: [
      {
        ask: 'We write `total = 0` **inside** the loop by mistake. What happens?',
        options: [
          { text: 'The total goes back to 0 in every round', why: 'Yes. So at the end it only holds the last number.', right: true },
          { text: 'Nothing changes', why: 'Lines inside the loop run again in every round.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to find the sum of the even numbers from N given numbers.',
      marks: 3,
      points: ['Read N and start the total: `n = int(input())`, `total = 0`', 'Repeat N times: `for i in range(n):` and read each number: `x = int(input())`', 'Add only even ones: `if x % 2 == 0: total += x`. After the loop, `print(total)`'],
    },
  },
  {
    id: 'while-in-python',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'code',
    title: 'while loop',
    concept: 'Count down',
    intro: ['A `while` loop repeats as long as its condition is true.', 'Use it when you do not know how many times to repeat. Something inside must change, or it never stops.'],
    example: 'money = 100\nwhile money > 20:\n    money = money - 30\n    print(money)',
    exampleShows: '70\n40\n10',
    task: ['The program asks for n. Count down from n to 1, then print `Go!`', 'For 3, it should show:'],
    shows: '3\n2\n1\nGo!',
    hint: 'Use `while n > 0:`. Inside, print n and then write `n = n - 1`. The last `print` is outside the loop.',
    starter: 'n = int(input())\n\n# Count down below\n\n',
    cases: [{ input: '3', expected: '3\n2\n1\nGo!' }, { input: '1', expected: '1\nGo!' }],
    sampleInput: '3',
    advise: (_, output, expected) => output !== expected && (output.match(/Go!/g)?.length ?? 0) > 1 ? '`Go!` is printed in every round. Move that `print` back to the left, so it is outside the loop.' : undefined,
    learned: ['`while` checks first, and then runs the lines inside.', 'If the condition is false at the start, the loop does not run at all.', 'If your code never stops, press Stop and check what changes inside the loop.'],
    quiz: [
      {
        ask: 'Which loop fits “keep asking until the password is right”?',
        options: [
          { text: '`for`', why: '`for` is best when you know how many times.' },
          { text: '`while`', why: 'Yes. You do not know how many tries it will take.', right: true },
        ],
      },
      {
        ask: 'What does this print?',
        code: 'x = 1\nwhile x < 20:\n    x = x * 3\nprint(x)',
        options: [
          { text: '9', why: '9 is less than 20, so the loop goes on once more.' },
          { text: '27', why: 'Yes. x becomes 3, 9 and then 27. Now it is not less than 20.', right: true },
          { text: '20', why: 'x only changes by multiplying by 3.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to find the sum of the digits of a number.',
      marks: 3,
      points: ['Read n and start the total: `n = int(input())`, `total = 0`', 'While there are digits left, add the last one: `while n > 0:` `total += n % 10`', 'Then remove it: `n = n // 10`. After the loop, `print(total)`'],
    },
  },
  {
    id: 'leave-or-skip',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'scene',
    title: 'break, continue and pass',
    concept: 'Leave a loop or skip a round',
    intro: ['Three small words change what a loop does.', '`break` leaves the loop. `continue` skips to the next round. `pass` does nothing.'],
    task: ['The loop below counts from 1 to 5, but something happens at 3.', 'Do it with all three words, and compare what is printed.'],
    scene: { title: 'What happens at 3?', label: 'Word', all: true, runs: [skipRun('break'), skipRun('continue'), skipRun('pass')] },
    learned: ['`break` ends the loop at once.', '`continue` skips the rest of this round and goes on with the next one.', '`pass` does nothing. Use it where Python needs a line but you have nothing to write yet.'],
    quiz: [
      {
        ask: 'You search a list for a name. You find it. Which word saves time?',
        options: [
          { text: '`break`', why: 'Yes. There is no need to look at the rest.', right: true },
          { text: '`continue`', why: 'That would keep searching.' },
          { text: '`pass`', why: 'That does nothing, so the loop would go on.' },
        ],
      },
    ],
    exam: {
      question: 'Explain break, continue and pass with a small example of each.',
      marks: 3,
      points: ['`break` leaves the loop. Example: `if i == 3: break` stops the loop at 3.', '`continue` skips the rest of this round. Example: `if i % 2 == 0: continue` skips even numbers.', '`pass` does nothing. It fills a place where Python needs a statement, like an empty `if`.'],
    },
  },
  {
    id: 'loop-inside-a-loop',
    module: 3,
    topic: 'Conditions and loops in Python',
    kind: 'scene',
    title: 'Nested loops',
    concept: 'A loop inside a loop',
    intro: ['You can put one loop inside another. The **outer** loop picks the row. The **inner** loop fills that row.', 'For every round of the outer loop, the inner loop runs from start to end.'],
    task: ['Watch how the stars are printed. Guess how many each row will have.'],
    scene: { title: 'Star pattern', label: 'Rows', runs: [starsRun(3), starsRun(4)] },
    learned: ['The inner loop finishes completely before the outer loop moves on.', '`print("*", end=" ")` stays on the same line. An empty `print()` starts a new one.', 'Nested loops are used for patterns, tables and grids.'],
    quiz: [
      {
        ask: 'How many times does this print “hi”?',
        code: 'for i in range(3):\n    for j in range(4):\n        print("hi")',
        options: [
          { text: '7', why: 'Do not add them. For each of the 3 rounds, the inner loop runs 4 times.' },
          { text: '12', why: 'Yes. 3 rounds of 4.', right: true },
          { text: '4', why: 'The inner loop starts again for every round of the outer loop.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to print all prime numbers less than 20.',
      marks: 6,
      points: ['Go through each number: `for n in range(2, 20):`', 'Guess that it is prime: `prime = True`', 'Try to divide it by every smaller number: `for d in range(2, n):`', 'If something divides it, it is not prime: `if n % d == 0:` `prime = False` and `break`', 'After the inner loop: `if prime:` `print(n)`', 'It prints 2, 3, 5, 7, 11, 13, 17 and 19.'],
    },
  },
];

const data: Lesson[] = [
  {
    id: 'positions-in-a-list',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'scene',
    title: 'Lists: index and slice',
    concept: 'Find things in a list',
    intro: ['A **list** keeps many values under one name, in order. You write it with square brackets: `[40, 75, 60]`', 'Each value has a **position**, also called an index. Python counts from 0, so the first one is at position 0.'],
    task: ['Follow the code and find the values yourself.', 'Do **One item** first, then **A slice**.'],
    scene: { title: 'Marks of five students', label: 'Take', all: true, runs: listRuns },
    learned: ['The first item is at position 0. The last one is at -1.', '`marks[1:4]` takes positions 1, 2 and 3. Position 4 is left out.', '`marks[::-1]` gives the list backwards.', 'All of this works for text too: `"KTU"[0]` is `"K"`.'],
    quiz: [
      {
        ask: 'The list is `a = [5, 6, 7]`. What is `a[3]`?',
        options: [
          { text: '7', why: '7 is at position 2, because we start from 0.' },
          { text: 'An error', why: 'Yes. The positions are 0, 1 and 2. There is no position 3.', right: true },
        ],
      },
      {
        ask: 'What is `"PYTHON"[0:2]`?',
        options: [
          { text: 'PY', why: 'Yes. Positions 0 and 1.', right: true },
          { text: 'PYT', why: 'It stops before position 2.' },
        ],
      },
    ],
    exam: {
      question: 'If t = [9, 41, 12, 3, 74, 15], what are t[1:3], t[:4] and t[-2:]?',
      marks: 3,
      points: ['`t[1:3]` is `[41, 12]`', '`t[:4]` is `[9, 41, 12, 3]`', '`t[-2:]` is `[74, 15]`, the last two'],
    },
  },
  {
    id: 'change-a-list',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'code',
    title: 'List methods',
    concept: 'append, insert, remove',
    intro: ['You can change a list after you make it. We say that lists are **mutable**.', '`append` adds to the end. `insert` adds at a position. `remove` takes a value out. `len` tells you how many there are.'],
    example: 'pets = ["cat", "dog"]\npets.append("fish")\npets[0] = "hen"\npets.remove("dog")\nprint(pets)',
    exampleShows: "['hen', 'fish']",
    task: ['The bag has a pen and a book. Do three things: add `"bottle"` to the end, change `"pen"` to `"pencil"`, and print the list.', 'It should show:'],
    shows: "['pencil', 'book', 'bottle']",
    hint: 'Use `bag.append("bottle")`. The pen is at position 0, so write `bag[0] = "pencil"`. Then print `bag`.',
    starter: 'bag = ["pen", "book"]\n\n# Change the bag, then print it\n\n',
    cases: [{ expected: "['pencil', 'book', 'bottle']" }],
    advise: (code, output, expected) => {
      if (output === expected && !has(code, /append|insert|extend|\+/)) return 'Do not type the whole list again. Use `bag.append("bottle")`';
      return output === "['pen', 'pencil', 'bottle']" ? 'You changed the book. The pen is at position 0, not 1.' : undefined;
    },
    learned: ['`append(x)` adds x to the end. `insert(0, x)` adds it at the front.', '`remove(x)` takes out the first x. `pop()` takes out the last item and gives it to you.', '`a[0] = x` replaces an item.', '`sort()` puts the list in order. `len(a)` counts the items.'],
    quiz: [
      {
        ask: 'What does this print?',
        code: 'a = [3, 1, 2]\na.append(5)\na.sort()\nprint(a[0], len(a))',
        options: [
          { text: '1 4', why: 'Yes. In order it is 1, 2, 3, 5. The first is 1, and there are 4.', right: true },
          { text: '3 4', why: '`sort()` puts the smallest first.' },
          { text: '1 3', why: 'We added one item, so count again.' },
        ],
      },
    ],
    exam: {
      question: 'Explain any three list methods in Python with examples.',
      marks: 3,
      points: ['`append(x)` adds to the end. If `a = [1, 2]`, then `a.append(3)` gives `[1, 2, 3]`.', '`insert(i, x)` adds at a position. `a.insert(0, 9)` puts 9 in front.', '`remove(x)` deletes the first x. `a.remove(2)` takes 2 out.'],
    },
  },
  {
    id: 'largest-in-a-list',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'code',
    title: 'Largest in a list',
    concept: 'Loop through a list',
    intro: ['A `for` loop can go through a list directly. In each round, the variable holds the next item.', 'To find the largest, remember the best so far. You did this in pseudocode.'],
    example: 'names = ["Anu", "Ben"]\nfor name in names:\n    print("Hi", name)',
    exampleShows: 'Hi Anu\nHi Ben',
    task: ['The program reads some numbers into a list. Print the largest one. Do not use `max()`. The exam wants you to do it yourself.', 'For 12 75 34 99 45, it should show:'],
    shows: '99',
    hint: 'Start with `largest = numbers[0]`. Then loop: `for n in numbers:` and inside it, `if n > largest:` change `largest`.',
    starter: 'numbers = [int(x) for x in input().split()]\n\n# Find the largest number below\n\n',
    cases: [{ input: '12 75 34 99 45', expected: '99' }, { input: '-5 -2 -9', expected: '-2' }, { input: '7', expected: '7' }],
    sampleInput: '12 75 34 99 45',
    advise: (code, output, expected) => {
      if (output === expected) return has(code, /\bmax\(|sort/) ? 'It works, but try it with a loop. Python’s `max()` and `sort()` are not allowed here.' : undefined;
      return output === '0' ? 'Start with `largest = numbers[0]`, not 0. All the numbers could be below 0.' : undefined;
    },
    learned: ['`for n in numbers:` goes through a list, one item at a time.', 'Start with the first item, not with 0.', '`input().split()` cuts a line of text into parts.'],
    quiz: [
      {
        local: true,
        ask: 'How do you change this to find the **smallest**?',
        options: [
          { text: 'Change `>` to `<`', why: 'Yes. Then we remember any smaller number.', right: true },
          { text: 'Start from the last item', why: 'The starting item does not decide what we look for.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to find the second largest number in a list without sorting it.',
      marks: 6,
      points: ['Read the numbers into a list.', 'Keep two values, both very small at first: `first = second = float("-inf")`', 'Go through the list: `for n in numbers:`', 'A new largest pushes the old one down: `if n > first:` `second = first` and `first = n`', 'Something in between: `elif n > second and n != first:` `second = n`', 'After the loop, `print(second)`'],
    },
  },
  {
    id: 'same-both-ways',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'code',
    title: 'Strings and palindromes',
    concept: 'The same both ways',
    intro: ['Text in Python is called a **string**. It works like a list of letters, so positions and slices work too.', 'There is one difference: you cannot change a letter inside a string. Strings are **immutable**. You have to make a new one.'],
    example: 'word = "KERALA"\nprint(word[0], word[-1])\nprint(word[::-1])\nprint(word.lower())',
    exampleShows: 'K A\nALAREK\nkerala',
    task: ['A **palindrome** is a word that is the same backwards, like level. Print `Yes` if the word is one, and `No` if it is not.', 'For level, it should show:'],
    shows: 'Yes',
    hint: '`word[::-1]` is the word backwards. Compare it with `word`, using `==`',
    starter: 'word = input()\n\n# Print Yes or No below\n\n',
    cases: [{ input: 'level', expected: 'Yes' }, { input: 'python', expected: 'No' }, { input: 'malayalam', expected: 'Yes' }],
    sampleInput: 'level',
    learned: ['A string works like a list of letters. `s[0]` is the first letter.', '`s[::-1]` turns it around.', 'You cannot write `s[0] = "x"`. Make a new string instead.', '`+` joins strings, and `*` repeats them: `"ha" * 3` is `"hahaha"`.'],
    quiz: [
      {
        ask: 'What happens here?',
        code: 's = "Banana"\ns[0] = "b"',
        options: [
          { text: 's becomes “banana”', why: 'That would work for a list, but not for a string.' },
          { text: 'An error', why: 'Yes. A string cannot be changed. `s = s.lower()` makes a new one.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program that counts the vowels, consonants and digits in a string.',
      marks: 6,
      points: ['Read it: `s = input()`', 'Start three counters at 0.', 'Go through each letter: `for c in s.lower():`', 'Vowel: `if c in "aeiou":` add 1 to vowels', 'Other letters: `elif c.isalpha():` add 1 to consonants. Digits: `elif c.isdigit():` add 1 to digits', 'Print the three counters.'],
    },
  },
  {
    id: 'count-with-a-dictionary',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'scene',
    title: 'Dictionary: counting',
    concept: 'Keys and values',
    intro: ['In a real dictionary, you look up a word and find its meaning. A Python **dictionary** is the same: you look up a **key** and find its **value**.', 'You write it with curly brackets: `{"apple": 3, "kiwi": 1}`'],
    task: ['Count the fruits with the program. Say what the new count will be.'],
    scene: { title: 'How many of each fruit?', label: '', runs: [countRun] },
    learned: ['A dictionary stores pairs: a key and its value.', '`count["apple"]` looks up a value. `count["apple"] = 3` sets it.', '`count.get("apple", 0)` gives 0 when the key is not there, so there is no error.', 'Every key can appear only once.'],
    quiz: [
      {
        ask: 'The dictionary is `age = {"Anu": 18, "Ben": 19}`. How do you get 19?',
        options: [
          { text: '`age[1]`', why: 'A dictionary has no positions. Use the key.' },
          { text: '`age["Ben"]`', why: 'Yes. Look it up with the key.', right: true },
          { text: '`age[19]`', why: '19 is the value, not the key.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program that reads a sentence and prints how many times each word occurs.',
      marks: 6,
      points: ['Read and split it: `words = input().lower().split()`', 'Start with an empty dictionary: `count = {}`', 'Go through the words: `for word in words:`', 'Add 1: `count[word] = count.get(word, 0) + 1`', 'Go through the pairs: `for word, times in count.items():`', '`print(word, times)`'],
    },
  },
  {
    id: 'make-a-phone-book',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'code',
    title: 'Dictionary: add, change, look up',
    concept: 'Make a phone book',
    intro: ['A phone book is perfect for a dictionary. The key is the name, and the value is the number.', 'If the key is new, `book["Meera"] = 300` **adds** it. If it is there already, the same line **changes** it.'],
    example: 'stock = {"pen": 10}\nstock["book"] = 5\nstock["pen"] = 8\nprint(stock)\nprint(stock.get("bag", "Not found"))',
    exampleShows: "{'pen': 8, 'book': 5}\nNot found",
    task: ['Two people are in the book. The program asks for a name. Print the number of that person. If the name is not there, print `Not found`.', 'For Rahul, it should show:'],
    shows: '200',
    hint: '`book.get(name, "Not found")` does both jobs. You can also use `if name in book:`',
    starter: 'book = {"Asha": 100, "Rahul": 200}\nname = input()\n\n# Print the number, or Not found\n\n',
    cases: [{ input: 'Rahul', expected: '200' }, { input: 'Asha', expected: '100' }, { input: 'Zoya', expected: 'Not found' }],
    sampleInput: 'Rahul',
    learned: ['`book[name]` gives an error if the name is not there. `book.get(name, ...)` does not.', '`name in book` checks if a key is there.', '`book.pop(name)` removes a person.', '`book.items()` gives every pair, so you can print the whole book in a loop.'],
    quiz: [
      {
        local: true,
        ask: 'What does `book["Asha"] = 500` do now?',
        options: [
          { text: 'Adds a second Asha', why: 'A key can appear only once.' },
          { text: 'Changes Asha’s number to 500', why: 'Yes. The key is there already, so its value is replaced.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write a menu-driven Python program for a telephone directory: add, search, delete and display.',
      marks: 6,
      points: ['Start with an empty dictionary: `book = {}`', 'Repeat the menu until the user exits: `while True:` and read `choice`', 'Add: `book[name] = number`', 'Search: `print(book.get(name, "Not found"))`', 'Delete: `book.pop(name, None)`', 'Display: `for name, number in book.items():` print them. Exit: `break`'],
    },
  },
  {
    id: 'pick-a-collection',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'sort',
    title: 'List, tuple, set or dictionary?',
    concept: 'Which one do you need?',
    intro: ['Python has four ways to keep values together.', '**List** `[1, 2]`: keeps the order, and you can change it.', '**Tuple** `(1, 2)`: keeps the order, but you cannot change it.', '**Set** `{1, 2}`: no order, and no repeats.', '**Dictionary** `{"a": 1}`: finds a value by its key.'],
    task: ['Read the card. Which one fits best? Press the button for your answer.'],
    sort: {
      title: 'Pick the right one',
      groups: ['List', 'Tuple', 'Set', 'Dictionary'],
      cards: [
        { text: 'A to-do list. You add and remove things all day.', group: 0, why: 'It has an order, and it changes often.', hint: 'You need to change it often. Which one keeps an order and can change?' },
        { text: 'The date you were born: day, month, year', group: 1, why: 'It never changes, so a tuple keeps it safe.', hint: 'Will it ever change?' },
        { text: 'Find a student’s mark by their name', group: 3, why: 'The name is the key, and the mark is the value.', hint: 'You look something up by a name.' },
        { text: 'All the different cities your friends come from', group: 2, why: 'A set keeps each city only once.', hint: 'Each city should be there only once.' },
        { text: 'The meaning of each word', group: 3, why: 'It is a real dictionary: look up the word, get the meaning.', hint: 'You look up a word and find something.' },
        { text: 'The runners, in the order they finish the race', group: 0, why: 'The order matters, and you add each runner as they finish.', hint: 'The order matters, and it grows during the race.' },
        { text: 'The fixed position of a building on a map: `(8.5, 76.9)`', group: 1, why: 'Two values that belong together and never change.', hint: 'Look at the brackets. And does a building move?' },
        { text: 'Find who joined both clubs', group: 2, why: 'Sets can be compared. `A & B` gives everyone who is in both.', hint: 'This one has special tools for comparing groups, like `&`.' },
      ],
      done: 'The difference between a list and a tuple is a common exam question.',
    },
    learned: ['List `[ ]`: ordered, can change.', 'Tuple `( )`: ordered, cannot change. One item needs a comma: `(5,)`', 'Set `{ }`: no repeats, no positions. `A | B` joins, `A & B` finds what is in both, `A - B` takes away.', 'Dictionary `{key: value}`: finds a value by its key.'],
    quiz: [
      {
        ask: 'What is `len({1, 2, 2, 3, 3, 3})`?',
        options: [
          { text: '6', why: 'A set does not keep repeats.' },
          { text: '3', why: 'Yes. Only 1, 2 and 3 are kept.', right: true },
        ],
      },
      {
        ask: '`t = (10, 20, 30)`. What does `t[1] = 99` do?',
        options: [
          { text: 'Changes 20 to 99', why: 'That works for a list. A tuple is different.' },
          { text: 'Gives an error', why: 'Yes. A tuple cannot be changed.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between a list and a tuple in Python?',
      marks: 3,
      points: ['A list uses square brackets: `[1, 2]`. A tuple uses round ones: `(1, 2)`.', 'A list can be changed (mutable). A tuple cannot (immutable).', 'Use a list for things that change, like a to-do list. Use a tuple for fixed values, like a date. A tuple can also be a dictionary key.'],
    },
  },
  {
    id: 'numbers-in-a-grid',
    module: 3,
    topic: 'Lists, strings and dictionaries',
    kind: 'code',
    title: 'NumPy arrays',
    concept: 'Numbers in a grid',
    intro: ['**NumPy** is a module for working with many numbers at once. We usually give it the short name `np`.', 'With a normal list you need a loop to change every number. A NumPy **array** does it in one step.', 'An array can also have rows and columns. Then we call it a **matrix**.'],
    example: 'import numpy as np\n\na = np.array([1, 2, 3])\nprint(a * 10)\n\nm = np.array([[1, 2], [3, 4]])\nprint(m.shape)\nprint(m[0, 1])',
    exampleShows: '[10 20 30]\n(2, 2)\n2',
    task: ['Two shops sold some items on two days. Add the two matrices and print the result. NumPy may take a few seconds to load the first time.', 'It should show:'],
    shows: '[[ 6  8]\n [10 12]]',
    hint: 'Write `print(np.add(a, b))`. `print(a + b)` works too.',
    starter: 'import numpy as np\n\na = np.array([[1, 2], [3, 4]])\nb = np.array([[5, 6], [7, 8]])\n\n# Add them and print the result\n\n',
    packages: ['numpy'],
    cases: [{ expected: '[[ 6  8]\n [10 12]]' }],
    learned: ['`np.array([...])` makes an array. All its items have the same type.', '`a.shape` tells you the rows and columns. `a.reshape(2, 3)` changes them.', '`np.add(a, b)` adds. `np.multiply(a, b)` multiplies item by item. `np.matmul(a, b)` is real matrix multiplication.', '`m[0, 1]` is row 0, column 1.'],
    quiz: [
      {
        ask: 'What does `np.array([1, 2, 3]) + 5` give?',
        options: [
          { text: '`[6 7 8]`', why: 'Yes. It adds 5 to every number at once.', right: true },
          { text: '`[1 2 3 5]`', why: 'To add an item at the end, use `np.append`.' },
          { text: 'An error', why: 'A normal list would give an error. An array is made for this.' },
        ],
      },
      {
        ask: 'An array has 6 numbers. Which shape is **not** possible?',
        options: [
          { text: '2 rows, 3 columns', why: '2 × 3 is 6, so this fits.' },
          { text: '4 rows, 2 columns', why: 'Yes. 4 × 2 is 8, but there are only 6 numbers.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is NumPy? Give two ways a NumPy array differs from a Python list.',
      marks: 3,
      points: ['NumPy is a Python library for fast maths on large sets of numbers. We load it with `import numpy as np`.', 'All items in an array have the same type. A list can mix types.', 'An array does maths on all items at once: `a * 2`. With a list, you need a loop. An array also has a fixed size.'],
    },
  },
];

const functions: Lesson[] = [
  {
    id: 'big-job-small-jobs',
    module: 3,
    topic: 'Functions and decomposition',
    kind: 'scene',
    title: 'Problem decomposition',
    concept: 'Big job, small jobs',
    intro: ['When a problem looks too hard, split it into smaller ones. This is called **decomposition**.', 'We want the three largest numbers in a list. Doing it all at once is confusing. But putting **one** number in its place is easy.'],
    task: ['You do the small job. For each number, say where it goes.'],
    scene: { title: 'Top three numbers', label: 'List', runs: [topThreeRun([12, 75, 34, 99, 45]), topThreeRun([30, 10, 50, 20, 40])] },
    learned: ['Decomposition means breaking a big problem into small ones that are easy to solve.', 'Each small part can be written, tested and fixed by itself.', 'Different people can work on different parts.'],
    quiz: [
      {
        ask: 'You want to make a calculator program. What is a good way to start?',
        options: [
          { text: 'Write everything in one long piece', why: 'That gets hard to read, and hard to fix.' },
          { text: 'Split it: read the numbers, do the maths, show the answer', why: 'Yes. Each part is small and easy.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Break the problem “withdraw cash from an ATM” into smaller parts, and say what each one does.',
      marks: 3,
      points: ['Check the card: read the card and compare the PIN.', 'Check the amount: read how much is needed, and see if the account has enough.', 'Give the cash: take the amount from the balance, give the money, and print a receipt.'],
    },
  },
  {
    id: 'why-use-modules',
    module: 3,
    topic: 'Functions and decomposition',
    kind: 'sort',
    title: 'Modularization',
    concept: 'Why split a program?',
    intro: ['A **module** is a part of a program that does one job. It can be a function, or a whole file.', 'Building a program from such parts is called **modularization**. There are four good reasons to do it.'],
    task: ['Read what happened. Which good reason does it show?'],
    sort: {
      title: 'Which reason is it?',
      groups: ['Easy to read', 'Use it again', 'Work as a team', 'Easy to fix'],
      cards: [
        { text: 'You wrote `factorial()` last week. Today another program needs it, so you just import it.', group: 1, why: 'Write it once, and use it everywhere.', hint: 'You did not write it a second time.' },
        { text: 'Anu writes the login part while Ben writes the payment part.', group: 2, why: 'Separate parts can be made at the same time.', hint: 'Two people are working.' },
        { text: 'The emails are wrong, so you only look inside `send_email()`.', group: 3, why: 'You know where to look, and you do not touch the rest.', hint: 'Something is broken.' },
        { text: 'The main program says `read_marks()`, `find_average()`, `show_result()`. You understand it at once.', group: 0, why: 'Good names tell the story without the details.', hint: 'You understood it just by looking at it.' },
        { text: 'You test `is_prime()` alone, before you use it anywhere.', group: 3, why: 'A small part is easy to test, so mistakes are found early.', hint: 'Testing helps you find mistakes.' },
        { text: 'The same `is_valid()` check is used in five programs.', group: 1, why: 'One function, five uses.', hint: 'It is one function, but how many programs use it?' },
      ],
      done: 'A program made of small parts can also grow easily. You just add one more part.',
    },
    learned: ['A module does one job, and can be used by other parts.', 'It makes programs easier to read, test, fix and grow.', 'It lets you use code again, and share work in a team.', 'In Python, any `.py` file is a module. `import` brings it in.'],
    quiz: [
      {
        ask: 'The file `shapes.py` has a function `area()`. How do you use only that one?',
        options: [
          { text: '`from shapes import area`', why: 'Yes. Then you can just write `area()`.', right: true },
          { text: '`import area`', why: '`area` is not a file. It lives inside `shapes`.' },
        ],
      },
    ],
    exam: {
      question: 'What is modularization? Give four advantages.',
      marks: 6,
      points: ['Modularization means dividing a program into small, independent parts called modules. Each does one job.', 'Readable: each part has a clear name and purpose.', 'Reusable: the same module can be used in many programs.', 'Easy to maintain and test: a mistake can be found and fixed in one place.', 'Teamwork: different people can build different modules.', 'Example: a shop program with `add_item()`, `remove_item()` and `search_item()`.'],
    },
  },
  {
    id: 'jump-into-a-function',
    module: 3,
    topic: 'Functions and decomposition',
    kind: 'scene',
    title: 'Function calls and return',
    concept: 'What a function call does',
    intro: ['A **function** is a small machine. You put something in, it does its job, and it gives something back.', '`def` makes the function. The name with brackets, like `square(4)`, **calls** it. `return` gives the answer back.'],
    task: ['Follow Python as it jumps into the function and comes back.'],
    scene: { title: 'square(n)', label: 'Number', runs: [squareRun(4), squareRun(7)] },
    learned: ['`def` only makes a function. Nothing runs until you call it.', 'The name in the brackets of `def` is a **parameter**. The value you send in is an **argument**.', '`return` sends a value back and ends the function.', 'Variables made inside a function disappear when it ends.'],
    quiz: [
      {
        ask: 'What does this print?',
        code: 'def greet():\n    print("Hello")\n\nprint("Bye")',
        options: [
          { text: 'Hello, then Bye', why: 'Did anyone call `greet()`?' },
          { text: 'Only Bye', why: 'Yes. `greet` is made, but it is never called.', right: true },
        ],
      },
      {
        ask: 'A function has no `return`. What does it give back?',
        options: [
          { text: '0', why: 'Python has a special value for “nothing”.' },
          { text: '`None`', why: 'Yes. It means “nothing”.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is a function? Explain parameter, argument and return value with an example.',
      marks: 3,
      points: ['A function is a named block of code that does one job. It runs when it is called.', 'In `def square(n):`, `n` is the parameter. In `square(4)`, 4 is the argument.', '`return n * n` sends back the result, 16. It is the return value.'],
    },
  },
  {
    id: 'write-a-function',
    module: 3,
    topic: 'Functions and decomposition',
    kind: 'code',
    title: 'Write a function',
    concept: 'Your own tool',
    intro: ['Now make your own function. Give it a name that says what it does.', 'Inside, work out the answer and `return` it. Do not print it there. The code below the function will print it.'],
    example: 'def double(n):\n    return n * 2\n\nprint(double(5))\nprint(double(20))',
    exampleShows: '10\n40',
    task: ['Finish the function `larger(a, b)`. It should return the larger of the two numbers. Do not change the last line.', 'For 8 and 3, it should show:'],
    shows: '8',
    hint: 'Inside the function: `if a > b:` then `return a`. After that, `return b`',
    starter: 'def larger(a, b):\n    # Return the larger number\n    \n\nprint(larger(int(input()), int(input())))\n',
    cases: [{ input: '8\n3', expected: '8' }, { input: '4\n9', expected: '9' }, { input: '5\n5', expected: '5' }],
    sampleInput: '8\n3',
    advise: (code, output, expected) => {
      if (output === expected) return undefined;
      return /None/.test(output) ? 'Your function gives nothing back. Use `return` inside it, not `print`.' : undefined;
    },
    learned: ['`return` gives the answer to the code that called the function. `print` only shows it on the screen.', 'After `return`, the function ends. Lines below it do not run.', 'One function should do one job.'],
    quiz: [
      {
        ask: 'What does this print?',
        code: 'def f(x):\n    return x + 1\n    print("Done")\n\nprint(f(2))',
        options: [
          { text: '3', why: 'Yes. The function ends at `return`, so “Done” is never printed.', right: true },
          { text: 'Done, then 3', why: 'Nothing after `return` runs.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python function to check whether three sides form a right triangle.',
      marks: 6,
      points: ['Make the function: `def is_right(a, b, c):`', 'Put the sides in order, so the longest is last: `a, b, c = sorted([a, b, c])`', 'Use Pythagoras: `return a*a + b*b == c*c`', 'Read the three sides as numbers.', 'Call the function: `if is_right(x, y, z):` print "Right triangle"', '`else:` print "Not a right triangle". Example: 3, 4, 5 is a right triangle.'],
    },
  },
  {
    id: 'return-two-things',
    module: 3,
    topic: 'Functions and decomposition',
    kind: 'code',
    title: 'Return more than one value',
    concept: 'Return two things',
    intro: ['A function can give back more than one value. Put a comma between them.', 'Python packs them into a **tuple**. You can unpack them into separate names.'],
    example: 'def split_minutes(m):\n    return m // 60, m % 60\n\nhours, minutes = split_minutes(85)\nprint(hours)\nprint(minutes)',
    exampleShows: '1\n25',
    task: ['Finish the function `rectangle(l, w)`. It should return the **area** and then the **perimeter**. Do not change the lines below it.', 'For 5 and 3, it should show:'],
    shows: '15\n16',
    hint: 'The area is `l * w`. The perimeter is `2 * (l + w)`. Return both with a comma between them.',
    starter: 'def rectangle(l, w):\n    # Return the area and the perimeter\n    \n\narea, perimeter = rectangle(int(input()), int(input()))\nprint(area)\nprint(perimeter)\n',
    cases: [{ input: '5\n3', expected: '15\n16' }, { input: '10\n2', expected: '20\n24' }],
    sampleInput: '5\n3',
    advise: (_, output, expected) => output !== expected && output.split('\n').reverse().join('\n') === expected ? 'The order is wrong. Return the area first.' : undefined,
    learned: ['`return a, b` sends back two values, packed in a tuple.', '`x, y = f()` unpacks them, in the same order.', 'You can also return a list, or a dictionary with names for each value.'],
    quiz: [
      {
        ask: 'A function ends with `return 4, 7`. What does `print(f())` show?',
        options: [
          { text: '`(4, 7)`', why: 'Yes. It is a tuple.', right: true },
          { text: '`4`', why: 'Both values come back together.' },
          { text: '`11`', why: 'The comma does not add them.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python function that returns both the smallest and the largest number in a list.',
      marks: 3,
      points: ['Start with the first item: `def min_max(a):` `small = large = a[0]`', 'Go through the list: `if n < small: small = n` and `if n > large: large = n`', 'Give back both: `return small, large`. Use it like this: `low, high = min_max([4, 9, 1])`'],
    },
  },
];

const recursion: Lesson[] = [
  {
    id: 'call-itself',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'What is recursion?',
    concept: 'A function that calls itself',
    intro: ['You are in a long line and want to know your place. You ask the person in front: “What is your place?” They ask the next one, and so on. The first person says “1”. Then the answers come back.', 'A function can do this too. It calls **itself** with a smaller problem. This is called **recursion**.', 'It needs a **base case**: the point where it stops.'],
    task: ['Follow the countdown. Watch the calls pile up.'],
    scene: { title: 'Countdown', label: 'Start from', runs: [countdownRun(3), countdownRun(2)] },
    learned: ['Recursion is when a function calls itself with a smaller problem.', 'The **base case** stops it. The **recursive case** calls again.', 'Every call must move closer to the base case.'],
    quiz: [
      {
        ask: 'What is the base case for?',
        options: [
          { text: 'It makes the function faster', why: 'It has a more important job than that.' },
          { text: 'It stops the function from calling itself forever', why: 'Yes. Without it, the calls never end.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is recursion? What is the role of the base case?',
      marks: 3,
      points: ['Recursion is a method where a function calls itself to solve a smaller version of the same problem.', 'The base case is the simplest version. It is answered directly, with no more calls.', 'Without a base case, the calls would never end, and the program would crash. Example: `factorial(1)` returns 1.'],
    },
  },
  {
    id: 'pile-of-calls',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'The call stack',
    concept: 'The pile of calls',
    intro: ['When a function calls itself, the old call has to **wait**. Python keeps the waiting calls in a pile, called the **call stack**.', 'It is like a pile of plates. You add to the top, and you take from the top. The last one in is the first one out.'],
    task: ['Find the factorial of 4. First the pile grows. After the base case, it shrinks, and the answers come back.'],
    scene: { title: 'Factorial', label: 'n', runs: [factorialRun(4), factorialRun(5)] },
    learned: ['Each call waits on the stack until the one above it is finished.', 'The stack is **LIFO**: last in, first out.', 'The pile grows until the base case. Then it shrinks, and the answers are put together.', 'Each waiting call uses some memory.'],
    quiz: [
      {
        ask: 'We call `factorial(4)`. Which call finishes first?',
        options: [
          { text: '`factorial(4)`', why: 'It has to wait for all the others.' },
          { text: '`factorial(1)`', why: 'Yes. It is the last to start, and the first to finish.', right: true },
        ],
      },
      {
        ask: 'How many calls are in the pile when it is at its highest, for `factorial(4)`?',
        options: [
          { text: '4', why: 'Yes: for 4, 3, 2 and 1.', right: true },
          { text: '1', why: 'The earlier calls are still waiting.' },
          { text: '24', why: 'That is the answer, not the number of calls.' },
        ],
      },
    ],
    exam: {
      question: 'sum_upto(n) returns 0 if n is 0, and otherwise n + sum_upto(n - 1). Trace it for n = 4, and show how the call stack changes.',
      marks: 6,
      points: ['`sum_upto(4)` waits for `sum_upto(3)`. The stack has 1 waiting call.', '`sum_upto(3)`, `sum_upto(2)` and `sum_upto(1)` wait in the same way. Each one is added on top.', '`sum_upto(0)` is the base case. It returns 0. The stack is at its highest, with 5 calls.', 'Now they finish from the top: `sum_upto(1)` gives 1 + 0 = 1', '`sum_upto(2)` gives 2 + 1 = 3, and `sum_upto(3)` gives 3 + 3 = 6', '`sum_upto(4)` gives 4 + 6 = 10. The stack is empty, and the answer is 10.'],
    },
  },
  {
    id: 'never-ending-calls',
    module: 3,
    topic: 'Recursion',
    kind: 'code',
    title: 'Circularity in recursion',
    concept: 'Fix the endless calls',
    intro: ['If a function calls itself forever, Python stops it with a `RecursionError`. This is called **circularity**, or infinite recursion.', 'There are two causes: the base case is **missing**, or the calls **never get closer** to it.'],
    example: '# This is safe\ndef count(n):\n    if n == 0:\n        return\n    print(n)\n    count(n - 1)\n\ncount(2)',
    exampleShows: '2\n1',
    task: ['This function should add all the items in a list. It never stops. Press **Run** to see, then find the problem and fix it.', 'For the list in the code, it should show:'],
    shows: '10',
    hint: 'Two things are wrong. There is no base case: if the list is empty, return 0. And `numbers[0:]` is the whole list again. Use `numbers[1:]`',
    starter: 'def list_sum(numbers):\n    return numbers[0] + list_sum(numbers[0:])\n\nprint(list_sum([1, 2, 3, 4]))\n',
    cases: [{ expected: '10' }],
    advise: (code, output, expected) => {
      if (output === expected) return has(code, /return\s+(sum\(|10)/) ? 'It works, but fix the recursion instead of going around it.' : undefined;
      return undefined;
    },
    learned: ['Always write the base case first.', 'Check that every call makes the problem smaller: `n - 1`, or a shorter list.', 'Try small inputs like 0, 1 and an empty list.'],
    quiz: [
      {
        ask: 'What is wrong here?',
        code: 'def f(n):\n    if n == 0:\n        return 0\n    return f(n + 1)\n\nf(5)',
        options: [
          { text: 'There is no base case', why: 'There is one: `n == 0`. But do we ever reach it?' },
          { text: 'n moves away from the base case', why: 'Yes. 5, 6, 7 and so on never becomes 0.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Find the problem in this function and correct it: def fact(n): return n * fact(n - 1)',
      marks: 3,
      points: ['There is no base case, so it never stops. It goes on to 0, -1, -2 and so on.', 'Python gives a `RecursionError`, because the call stack is full.', 'Correct it by adding a base case first: `if n <= 1: return 1`, and then `return n * fact(n - 1)`'],
    },
  },
  {
    id: 'add-the-digits',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'Sum of digits by recursion',
    concept: 'Add the digits',
    intro: ['What do the digits of 472 add up to? Take off the last digit, 2. Now we need the digits of 47, which is a smaller problem.', '`n % 10` is the last digit. `n // 10` is the number without it.', 'When only one digit is left, that is the answer. This is the base case.'],
    task: ['Press **Next step** and answer the questions. The kept digits are added on the way back.'],
    scene: { title: 'Sum of digits', label: 'n', runs: [digitsRun(472), digitsRun(4729)] },
    learned: ['The base case is a number with one digit.', '`n % 10` keeps the last digit, and `n // 10` makes the problem smaller.', 'The adding happens on the way back, when the stack shrinks.'],
    quiz: [
      {
        ask: 'What is the base case for `sum_digits(n)`?',
        options: [
          { text: '`n < 10`', why: 'Yes. One digit is already its own sum.', right: true },
          { text: '`n == 10`', why: '10 has two digits. When is there nothing left to split?' },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive function for the sum of the digits of a number. Trace it for 4729.',
      marks: 6,
      points: ['Base case: `if n < 10: return n`', 'Recursive case: `return n % 10 + sum_digits(n // 10)`', 'Calls: `sum_digits(4729)` waits with 9, `sum_digits(472)` waits with 2, `sum_digits(47)` waits with 7', '`sum_digits(4)` is the base case and returns 4', 'Coming back: 7 + 4 = 11, then 2 + 11 = 13, then 9 + 13 = 22', 'The answer is 22. The stack grew to 4 calls, then emptied.'],
    },
  },
  {
    id: 'add-with-ones',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'Addition by recursion',
    concept: 'Add using only 1',
    intro: ['Imagine two piles of coins. Move one coin at a time from pile b to pile a. When b is empty, all the coins are in a.', 'So `add(5, 3)` is the same as `add(6, 2)`, which is the same as `add(7, 1)`.'],
    task: ['Say what the next call is. Stop when b is 0.'],
    scene: { title: 'Two piles', label: 'a, b', runs: [addRun(5, 3), addRun(4, 2)] },
    learned: ['The base case is `b == 0`. Then a is the answer.', 'Each call makes b smaller by 1, so it must reach 0.', 'Multiplying works in the same way: `a * b` is `a + a * (b - 1)`.'],
    quiz: [
      {
        local: true,
        ask: 'How many calls does `add(10, 4)` make in total?',
        options: [
          { text: '4', why: 'Close. Do not forget the last call, where b is 0.' },
          { text: '5', why: 'Yes: for b = 4, 3, 2, 1 and 0.', right: true },
          { text: '10', why: 'It is b that counts down, not a.' },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive function to multiply two positive numbers using only addition.',
      marks: 3,
      points: ['Base case: anything times 0 is 0. `if b == 0: return 0`', 'Recursive case: `return a + multiply(a, b - 1)`', 'Example: `multiply(6, 3)` is 6 + 6 + 6 + 0 = 18'],
    },
  },
  {
    id: 'largest-divider',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'GCD by recursion',
    concept: 'The largest divider',
    intro: ['The **GCD** of two numbers is the largest number that divides both of them. For 12 and 8, it is 4.', 'There is a clever trick, more than 2000 years old, called **Euclid’s method**: the GCD of a and b is the same as the GCD of b and `a % b`.', 'Keep going until b is 0. Then a is the answer.'],
    task: ['Work out what is left over each time. The numbers get small very quickly.'],
    scene: { title: 'GCD', label: 'a, b', runs: [gcdRun(48, 18), gcdRun(84, 36)] },
    learned: ['`gcd(a, b)` is the same as `gcd(b, a % b)`.', 'The base case is `b == 0`. Then the answer is a.', 'Nothing is left to do on the way back. The answer is just passed down.', 'LCM is easy after this: `a * b // gcd(a, b)`'],
    quiz: [
      {
        ask: 'What is the next call after `gcd(20, 8)`?',
        options: [
          { text: '`gcd(8, 4)`', why: 'Yes. 20 divided by 8 leaves 4.', right: true },
          { text: '`gcd(8, 2)`', why: '2 is how many times 8 fits. We need what is left over.' },
          { text: '`gcd(12, 8)`', why: 'We do not subtract. We use `20 % 8`.' },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive Python program to find the GCD of two numbers, and use it to find their LCM.',
      marks: 6,
      points: ['`def gcd(a, b):`', 'Base case: `if b == 0: return a`', 'Recursive case: `return gcd(b, a % b)`', 'Read the two numbers.', 'The two are linked: LCM × GCD = a × b. So `lcm = a * b // gcd(a, b)`', 'Example: for 12 and 8, the GCD is 4 and the LCM is 96 // 4 = 24.'],
    },
  },
  {
    id: 'one-call-makes-two',
    module: 3,
    topic: 'Recursion',
    kind: 'scene',
    title: 'Fibonacci by recursion',
    concept: 'One call makes two',
    intro: ['The Fibonacci numbers are 0, 1, 1, 2, 3, 5, 8 and so on. Each one is the sum of the **two** before it.', 'So `fib(4)` needs `fib(3)` and `fib(2)`. One call makes two more, and the calls grow like a tree.', 'The base cases are `fib(0)` = 0 and `fib(1)` = 1.'],
    example: 'def fib(n):\n    if n <= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)',
    task: ['Watch the tree grow. Add the two answers each time they come back.'],
    scene: { title: 'Tree of calls', label: 'n', runs: [fibRun(3, 'plain'), fibRun(4, 'plain')] },
    learned: ['`fib(n)` calls itself twice, so the calls form a tree.', 'It needs two base cases: 0 and 1.', 'The same small ones are worked out again and again. In Module 4 you will fix this.'],
    quiz: [
      {
        ask: 'What is `fib(6)`? The numbers are 0, 1, 1, 2, 3, 5, …',
        options: [
          { text: '8', why: 'Yes. 5 + 3 = 8. We count from `fib(0)`.', right: true },
          { text: '5', why: 'That is `fib(5)`. We count from `fib(0)`.' },
          { text: '11', why: 'Add only the two before it: 5 and 3.' },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive Python program to print the first n Fibonacci numbers.',
      marks: 6,
      points: ['`def fib(n):`', 'Base cases: `if n <= 1: return n`', 'Recursive case: `return fib(n - 1) + fib(n - 2)`', 'Read how many: `n = int(input())`', 'Print each one: `for i in range(n): print(fib(i), end=" ")`', 'For n = 6 it prints 0 1 1 2 3 5.'],
    },
  },
  {
    id: 'write-with-recursion',
    module: 3,
    topic: 'Recursion',
    kind: 'code',
    title: 'Factorial by recursion',
    concept: 'Write a recursive function',
    intro: ['Every recursive function has the same two parts.', '**1. The base case:** when is the answer so easy that no more calls are needed?', '**2. The recursive case:** how does a smaller answer help?'],
    example: 'def multiply(a, b):\n    if b == 0:\n        return 0\n    return a + multiply(a, b - 1)\n\nprint(multiply(6, 3))',
    exampleShows: '18',
    task: ['Finish `factorial(n)` with recursion. Do not use a loop.', 'For 5, it should show:'],
    shows: '120',
    hint: 'Base case: `if n <= 1:` `return 1`. Then `return n * factorial(n - 1)`',
    starter: 'def factorial(n):\n    # Base case first, then the recursive case\n    \n\nprint(factorial(int(input())))\n',
    cases: [{ input: '5', expected: '120' }, { input: '1', expected: '1' }, { input: '7', expected: '5040' }],
    sampleInput: '5',
    advise: (code, output, expected) => {
      if (output === expected) return has(code, /\bfor\b|\bwhile\b|math\./) ? 'It works, but do it with recursion this time. The function should call itself.' : undefined;
      return /None/.test(output) ? 'Your function gives nothing back. Use `return` in both parts.' : output === '0' ? 'Your base case gives 0, and anything times 0 is 0. It should give 1.' : undefined;
    },
    learned: ['Write the base case first.', 'Then use the answer of a smaller problem to build this one.', 'Use `return` in both parts.'],
    quiz: [
      {
        ask: '`g(n)` returns 1 if n is 1 or less. Otherwise it returns `n * g(n - 2)`. What is `g(5)`?',
        options: [
          { text: '15', why: 'Yes. 5 × 3 × 1 = 15.', right: true },
          { text: '120', why: 'That would be right if it went down by 1. It goes down by 2.' },
          { text: '8', why: 'It multiplies, not adds: 5 × `g(3)`.' },
        ],
      },
    ],
    exam: {
      question: 'Write a recursive function to reverse the digits of a number. Trace it for 123.',
      marks: 6,
      points: ['Carry the answer along: `def reverse(n, answer=0):`', 'Base case: when no digits are left, `if n == 0: return answer`', 'Recursive case: move the last digit over: `return reverse(n // 10, answer * 10 + n % 10)`', 'Trace: `reverse(123, 0)` calls `reverse(12, 3)`', 'That calls `reverse(1, 32)`, which calls `reverse(0, 321)`', 'This is the base case, so 321 is passed back through every waiting call.'],
    },
  },
  {
    id: 'loop-or-recursion',
    module: 3,
    topic: 'Recursion',
    kind: 'sort',
    title: 'Recursion or a loop?',
    concept: 'Comparing the two',
    intro: ['Anything you do with recursion can also be done with a loop. So when should you use which?', 'A **loop** is faster and uses less memory. **Recursion** is shorter and clearer when a problem is made of smaller copies of itself.'],
    task: ['Read the card. Is it about a loop, or about recursion?'],
    sort: {
      title: 'Which one is it?',
      groups: ['Loop', 'Recursion'],
      cards: [
        { text: 'It keeps waiting calls on the stack.', group: 1, why: 'Every call waits for the next one.', hint: 'Which one makes calls?' },
        { text: 'It stops when its condition is false.', group: 0, why: 'A loop checks a condition. Recursion stops at a base case.', hint: 'Think of `while`.' },
        { text: 'It stops at the base case.', group: 1, why: 'The base case makes no more calls.', hint: 'Where did you hear about base cases?' },
        { text: 'It uses very little memory.', group: 0, why: 'There are no waiting calls to remember.', hint: 'Which one has nothing waiting?' },
        { text: 'Search a folder, and the folders inside it, and the folders inside those.', group: 1, why: 'Each folder is a smaller copy of the same problem.', hint: 'Every folder can have more folders inside. It is the same problem, but smaller.' },
        { text: 'Print the numbers from 1 to 1000.', group: 0, why: 'It is simple counting. With recursion, a thousand calls would be waiting.', hint: 'This is simple counting.' },
      ],
      done: 'If you forget to stop, a loop runs forever, and recursion fills the stack and crashes.',
    },
    learned: ['Loops are faster and use less memory.', 'Recursion is clearer for problems made of smaller copies of themselves, like folders, trees and merge sort.', 'A loop ends when its condition is false. Recursion ends at the base case.'],
    quiz: [
      {
        ask: 'Why is recursion usually slower than a loop?',
        options: [
          { text: 'Every call takes some time and memory', why: 'Yes. Python has to set up each call and keep it on the stack.', right: true },
          { text: 'It gives less exact answers', why: 'The answer is the same.' },
        ],
      },
    ],
    exam: {
      question: 'Compare iteration and recursion on any three points.',
      marks: 3,
      points: ['How they repeat: iteration uses a loop. In recursion, a function calls itself.', 'How they stop: a loop stops when its condition is false. Recursion stops at the base case.', 'Memory and speed: a loop needs little memory and is faster. Recursion keeps every waiting call on the stack, so it is slower.'],
    },
  },
];

export const module3: Lesson[] = [...loops, ...data, ...functions, ...recursion];
