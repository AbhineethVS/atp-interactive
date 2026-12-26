import type { Lesson } from './types';

const pseudocode: Lesson[] = [
  {
    id: 'what-is-pseudocode',
    module: 2,
    topic: 'Pseudocode',
    kind: 'sort',
    title: 'Write steps in simple words',
    concept: 'What is pseudocode?',
    intro: [
      'An **algorithm** is a list of steps that solves a problem.',
      '**Pseudocode** is a way to write those steps in short, clear lines. It is for people to read, so it does not have strict rules like Python.',
      'A good line does one thing, and there is only one way to understand it.',
    ],
    task: ['Read the line on the card. Is it pseudocode, real Python, or too vague to follow? Press the button for your answer.'],
    sort: {
      title: 'What kind of line is it?',
      groups: ['Pseudocode', 'Python', 'Too vague'],
      cards: [
        { text: '`SET total = a + b`', group: 0, why: 'It says exactly what to do, in simple words. `SET` gives a value to a name.', hint: 'It is clear, but `SET` is not a Python word.' },
        { text: '`total = int(input())`', group: 1, why: 'Only someone who knows Python can read `int(input())`.', hint: 'You used these brackets in Module 1.' },
        { text: 'Do the maths', group: 2, why: 'Which maths? Two people would do two different things.', hint: 'Would you know exactly what to do?' },
        { text: '`INPUT age`', group: 0, why: '`INPUT` gets a value from the user and keeps it as `age`.', hint: 'It is clear, and it has no Python brackets.' },
        { text: 'Print something nice', group: 2, why: '“Nice” can mean anything. A step must be exact.', hint: 'What exactly should be printed?' },
        { text: '`print("Hello")`', group: 1, why: 'The small letters, brackets and quotes are Python’s own rules.', hint: 'You wrote a line just like this in Module 1.' },
        { text: '`PRINT "Hello"`', group: 0, why: '`PRINT` shows something on the screen. No brackets are needed.', hint: 'It looks close to Python, but where are the brackets?' },
      ],
      done: 'Now you know the three main words: `INPUT` gets a value, `SET` stores one, and `PRINT` shows one.',
    },
    learned: ['Pseudocode is an algorithm written in short, clear lines.', '`INPUT` gets a value, `SET` stores one, and `PRINT` shows one.', 'It lets you think about the steps without worrying about the rules of a language.', 'It is easy to turn into Python or any other language. But a computer cannot run it.'],
    quiz: [
      {
        ask: 'Why write pseudocode before real code?',
        options: [
          { text: 'You can get the steps right first, without thinking about Python’s rules', why: 'Yes. It is also easier to find mistakes at this stage.', right: true },
          { text: 'The computer runs it faster', why: 'A computer cannot run pseudocode at all. It is for people.' },
        ],
      },
      {
        ask: 'Which is the best line of pseudocode?',
        options: [
          { text: '`SET area = length * width`', why: 'Yes. It does one thing, and it is clear.', right: true },
          { text: '`Find the area somehow`', why: 'It does not say how to find it.' },
        ],
      },
    ],
    exam: {
      question: 'What is pseudocode? Give two reasons for using it.',
      marks: 3,
      points: ['Pseudocode is an algorithm written in simple, structured words. It is not tied to any programming language.', 'It lets you focus on the logic without worrying about syntax.', 'It is easy to turn into code in any language.'],
    },
  },
  {
    id: 'one-step-after-another',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'One step after another',
    concept: 'Sequence',
    intro: ['The simplest algorithms go straight down, one line after another. Nothing is skipped and nothing repeats. This is called **sequence**.', 'This one finds simple interest. That is the extra money you pay when you borrow. `P` is the amount, `R` is the rate, and `T` is the number of years.'],
    task: ['Press **Next step** and be the computer: do one line at a time.', 'When a box shows **?**, work out the value.'],
    trace: {
      title: 'Simple interest',
      label: 'Try',
      program: ['START', 'INPUT P, R, T', 'SET SI = P * R * T / 100', 'PRINT SI', 'STOP'],
      ask: [2],
      runs: [
        { name: '1000, 5%, 2 years', inputs: [1000, 5, 2], done: 'Done! Borrowing 1000 rupees for 2 years costs 100 rupees extra. You just ran an algorithm by hand.' },
        { name: '500, 10%, 3 years', inputs: [500, 10, 3], done: 'Done! Borrowing 500 rupees for 3 years costs 150 rupees extra.' },
      ],
    },
    learned: ['Sequence means one step after another, from top to bottom.', 'Most small programs have three parts: input, work, output.', 'Every algorithm begins with `START` and ends with `STOP`.'],
    quiz: [
      {
        ask: 'What is wrong with this order?',
        code: 'START\nPRINT area\nSET area = length * width\nINPUT length, width\nSTOP',
        options: [
          { text: 'It uses values before it has them', why: 'Yes. You must read the values first, then work out the area, then print it.', right: true },
          { text: 'Nothing. The order does not matter', why: 'We go from top to bottom. At the first `PRINT`, does `area` have a value yet?' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to work out d = a + b × c.',
      marks: 3,
      points: ['Start, and read the values: `INPUT a, b, c`', 'Work it out: `SET d = a + b * c`', 'Show it, and stop: `PRINT d`'],
    },
  },
  {
    id: 'choose-a-path',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Choose a path',
    concept: 'IF and ELSE',
    intro: ['Sometimes an algorithm must choose. This is called **selection**.', '`IF` checks something. If it is true, we do the lines inside `IF`. If not, we do the lines inside `ELSE`. We never do both.', 'This one prints the larger of two numbers.'],
    task: ['Press **Next step** and answer the questions.', 'Do it for both pairs of numbers, so you see both paths.'],
    trace: {
      title: 'Larger of two numbers',
      label: 'Numbers',
      program: ['START', 'INPUT a, b', 'IF a > b THEN', '    PRINT a', 'ELSE', '    PRINT b', 'ENDIF', 'STOP'],
      ask: [2, 3, 5],
      all: true,
      runs: [
        { name: '8 and 3', inputs: [8, 3], done: 'Done! We used the `IF` part, and we never touched the `ELSE` part.' },
        { name: '4 and 9', inputs: [4, 9], done: 'Done! This time we skipped the `IF` part and used `ELSE`.' },
      ],
    },
    learned: ['`IF` does its lines only when the condition is true.', '`ELSE` is for when it is not true. You can leave `ELSE` out.', 'Lines that belong inside are moved a little to the right. This is called indentation.', '`ENDIF` shows where the choice ends.'],
    quiz: [
      {
        ask: 'What does this print when the mark is 50?',
        code: 'IF mark >= 50 THEN\n    PRINT "Pass"\nELSE\n    PRINT "Fail"\nENDIF',
        options: [
          { text: 'Pass', why: 'Yes. `>=` means “more than or equal to”, and 50 is equal to 50.', right: true },
          { text: 'Fail', why: '`>=` also includes 50 itself.' },
          { text: 'Pass, and then Fail', why: 'Only one of the two parts ever runs.' },
        ],
      },
      {
        ask: 'What does our algorithm print for 5 and 5?',
        options: [
          { text: 'Nothing', why: '`5 > 5` is not true, but `ELSE` catches everything that is not true.' },
          { text: '5', why: 'Yes. `5 > 5` is not true, so `ELSE` prints b, which is 5.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to check if a number is even or odd.',
      marks: 3,
      points: ['Read the number: `INPUT n`', 'Check what is left after dividing by 2: `IF n MOD 2 == 0 THEN`', 'If it is 0, `PRINT "Even"`. Otherwise, in the `ELSE` part, `PRINT "Odd"`. End with `ENDIF`.'],
    },
  },
  {
    id: 'many-paths',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'More than two paths',
    concept: 'ELSE IF',
    intro: ['When there are more than two paths, use `ELSE IF`.', 'We check from the top. At the first one that is true, we do its lines and skip all the rest.'],
    task: ['Give a grade for each of the three marks. Press **Next step** and answer the questions.'],
    trace: {
      title: 'Grades',
      label: 'Mark',
      program: ['START', 'INPUT mark', 'IF mark >= 90 THEN', '    PRINT "A"', 'ELSE IF mark >= 75 THEN', '    PRINT "B"', 'ELSE', '    PRINT "C"', 'ENDIF', 'STOP'],
      ask: [2, 4],
      all: true,
      runs: [
        { name: '95', inputs: [95], done: 'Done! 95 is also more than 75, but we stopped at the first check that was true.' },
        { name: '80', inputs: [80], done: 'Done! The first check failed, and the second one was true.' },
        { name: '40', inputs: [40], done: 'Done! No check was true, so `ELSE` caught it.' },
      ],
    },
    learned: ['`ELSE IF` adds more paths.', 'Only the first true one runs.', 'So the order matters. Put the hardest check first.'],
    quiz: [
      {
        ask: 'We swap the checks, so `mark >= 75` comes first. What does a mark of 95 get?',
        options: [
          { text: 'A', why: 'We stop at the first check that is true. Is 95 more than 75?' },
          { text: 'B', why: 'Yes. `95 >= 75` is true, so we stop there and never check for 90.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode that reads a number and prints if it is positive, negative or zero.',
      marks: 3,
      points: ['Read it: `INPUT n`', '`IF n > 0 THEN` print "Positive". `ELSE IF n < 0 THEN` print "Negative".', '`ELSE` print "Zero". End with `ENDIF`.'],
    },
  },
  {
    id: 'pick-a-case',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Pick from a list',
    concept: 'The CASE structure',
    intro: ['When you compare **one** value with a list of fixed choices, `SWITCH` is easier to read than many `ELSE IF` lines.', 'Each choice is a `CASE`. If nothing matches, `DEFAULT` runs.'],
    task: ['A drinks machine has numbered buttons. See what happens for button 2 and for button 7.'],
    trace: {
      title: 'Drinks machine',
      label: 'Button',
      program: ['START', 'INPUT button', 'SWITCH button', '    CASE 1: PRINT "Tea"', '    CASE 2: PRINT "Coffee"', '    CASE 3: PRINT "Juice"', '    DEFAULT: PRINT "Not on the menu"', 'ENDSWITCH', 'STOP'],
      ask: [2],
      all: true,
      runs: [
        { name: '2', inputs: [2], done: 'Done! We went straight to the case that matched.' },
        { name: '7', inputs: [7], done: 'Done! No case matched, so `DEFAULT` ran.' },
      ],
    },
    learned: ['`SWITCH` picks one path by comparing one value with fixed choices.', '`DEFAULT` runs when nothing matches.', 'Use `IF` for ranges like `mark >= 90`. Use `SWITCH` for exact values like 1, 2 and 3.', 'Some books write `BREAK` after each case. It means “stop here”.'],
    quiz: [
      {
        ask: 'Which problem suits `SWITCH` best?',
        options: [
          { text: 'Print the day for a number from 1 to 7', why: 'Yes. One value, with seven fixed choices.', right: true },
          { text: 'Check if a person is older than 18', why: 'This is a range, not a list of exact values. Use `IF`.' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode using a CASE structure to give a grade: 90 to 100 is A, 80 to 89 is B, 70 to 79 is C, and below 70 is F.',
      marks: 6,
      points: ['Read the mark: `INPUT mark`', 'Turn a range into one number: `SET band = mark DIV 10`. So 85 becomes 8.', '`SWITCH band`', '`CASE 10: PRINT "A"` and `CASE 9: PRINT "A"`', '`CASE 8: PRINT "B"` and `CASE 7: PRINT "C"`', '`DEFAULT: PRINT "F"`, and then `ENDSWITCH`'],
    },
  },
  {
    id: 'follow-the-steps',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Repeat a number of times',
    concept: 'The FOR loop',
    intro: ['A **loop** repeats some lines. Use `FOR` when you know how many times to repeat.', '`FOR i = 1 TO 3` repeats three times. `i` becomes 1, then 2, then 3.', 'This one adds up all the numbers from 1 to n.'],
    task: ['Press **Next step** and answer the questions.', 'Watch the table. It gets a new row each time the loop repeats.'],
    trace: {
      title: 'Sum of 1 to n',
      label: 'n',
      program: ['START', 'INPUT n', 'SET total = 0', 'FOR i = 1 TO n', '    SET total = total + i', 'ENDFOR', 'PRINT total', 'STOP'],
      ask: [4, 6],
      runs: [
        { name: '3', inputs: [3], done: 'Done! 1 + 2 + 3 = 6. The table you filled in is called a **trace table**.' },
        { name: '4', inputs: [4], done: 'Done! 1 + 2 + 3 + 4 = 10.' },
        { name: '5', inputs: [5], done: 'Done! 1 + 2 + 3 + 4 + 5 = 15.' },
      ],
    },
    learned: ['A `FOR` loop repeats the lines inside it a known number of times.', '`FOR i = 50 DOWNTO 1` counts down.', 'Writing down each value as you go is called tracing, or a dry run. It is the best way to understand any algorithm.'],
    quiz: [
      {
        ask: 'How many times does `FOR i = 1 TO 4` repeat?',
        options: [
          { text: '3 times', why: 'Count them: 1, 2, 3, 4. The last number is included.' },
          { text: '4 times', why: 'Yes. `i` becomes 1, 2, 3 and then 4.', right: true },
          { text: '5 times', why: 'It starts at 1, not 0. So it is 1, 2, 3, 4.' },
        ],
      },
      {
        ask: 'Why do we write `SET total = 0` first?',
        options: [
          { text: 'So there is a value to start adding to', why: 'Yes. The first time round, we need an old total to add 1 to.', right: true },
          { text: 'So the loop stops at the right time', why: 'The `FOR` line decides when to stop, not `total`.' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to find the sum of all even numbers from 1 to N.',
      marks: 3,
      points: ['Read N and start the total: `INPUT N`, then `SET total = 0`', 'Go through every number: `FOR i = 1 TO N`. Inside it, `IF i MOD 2 == 0 THEN`, `SET total = total + i`, `ENDIF`', 'End the loop with `ENDFOR`, and then `PRINT total`'],
    },
  },
  {
    id: 'repeat-while-true',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Repeat while it is true',
    concept: 'The WHILE loop',
    intro: ['`WHILE` repeats as long as something is true. You do not need to know how many times.', 'It checks **before** each round. If the answer is no, it leaves the loop.'],
    task: ['This is a countdown. Do it for 3, and then for 0.', 'Look closely at what happens with 0.'],
    trace: {
      title: 'Countdown',
      label: 'n',
      program: ['START', 'INPUT n', 'WHILE n > 0', '    PRINT n', '    SET n = n - 1', 'ENDWHILE', 'PRINT "Go!"', 'STOP'],
      ask: [2],
      all: true,
      runs: [
        { name: '3', inputs: [3], done: 'Done! The loop ran 3 times. It stopped when `n > 0` was no longer true.' },
        { name: '0', inputs: [0], done: 'Done! `n > 0` was never true, so the loop ran **zero** times.' },
      ],
    },
    learned: ['`WHILE` checks first, then runs. So it may run zero times.', 'This is called an **entry-controlled** loop.', 'Something inside the loop must change, or it will never stop.'],
    quiz: [
      {
        ask: 'We forget the line `SET n = n - 1`. What happens?',
        options: [
          { text: 'It prints 3 forever', why: 'Yes. `n` stays 3, so `n > 0` is always true. This is an infinite loop.', right: true },
          { text: 'It prints 3 once and stops', why: 'What would make `n > 0` become false?' },
        ],
      },
      {
        ask: 'When does a `WHILE` loop check its condition?',
        options: [
          { text: 'Before each round', why: 'Yes. That is why it can run zero times.', right: true },
          { text: 'After each round', why: 'Think of the run with 0. Did it print 0 first?' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode using a WHILE loop to print all odd numbers from 499 down to 1.',
      marks: 3,
      points: ['Start at the top: `SET n = 499`', 'Repeat while there are numbers left: `WHILE n >= 1`', 'Inside the loop, `PRINT n` and then `SET n = n - 2`. End with `ENDWHILE`.'],
    },
  },
  {
    id: 'repeat-until',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Do it, then check',
    concept: 'The REPEAT-UNTIL loop',
    intro: ['`REPEAT` runs its lines first and checks at the **end**. So it always runs at least once.', 'Be careful: `UNTIL` says when to **stop**. `WHILE` says when to **go on**.'],
    task: ['This is the same countdown, but with `REPEAT`. Do it for 3, and then for 0.', 'Compare what happens with 0 this time.'],
    trace: {
      title: 'Countdown with REPEAT',
      label: 'n',
      program: ['START', 'INPUT n', 'REPEAT', '    PRINT n', '    SET n = n - 1', 'UNTIL n <= 0', 'PRINT "Go!"', 'STOP'],
      ask: [5],
      all: true,
      runs: [
        { name: '3', inputs: [3], done: 'Done! For 3, it prints the same as the `WHILE` loop.' },
        { name: '0', inputs: [0], done: 'Done! This time it printed 0 before it checked. `REPEAT` always runs **at least once**.' },
      ],
    },
    learned: ['`REPEAT` runs first, then checks. It always runs at least once.', 'This is called an **exit-controlled** loop.', '`UNTIL` stops when its condition is true. `WHILE` stops when its condition is false.'],
    quiz: [
      {
        ask: 'Which loop always runs at least once?',
        options: [
          { text: '`WHILE`', why: 'It checks first, so it can run zero times.' },
          { text: '`REPEAT-UNTIL`', why: 'Yes. It checks only at the end.', right: true },
        ],
      },
      {
        ask: '`WHILE x < 10` goes on while x is less than 10. Which `UNTIL` stops at the same point?',
        options: [
          { text: '`UNTIL x < 10`', why: '`UNTIL` says when to stop. This would stop while x is still small.' },
          { text: '`UNTIL x >= 10`', why: 'Yes. It is the opposite of `x < 10`.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between a WHILE loop and a REPEAT-UNTIL loop?',
      marks: 3,
      points: ['`WHILE` checks the condition before each round (entry-controlled). `REPEAT-UNTIL` checks it after each round (exit-controlled).', '`WHILE` can run zero times. `REPEAT-UNTIL` runs at least once.', '`WHILE` goes on while the condition is true. `REPEAT-UNTIL` stops when the condition becomes true.'],
    },
  },
  {
    id: 'which-loop',
    module: 2,
    topic: 'Pseudocode',
    kind: 'sort',
    title: 'Which loop fits?',
    concept: 'FOR, WHILE or REPEAT',
    intro: ['Ask yourself two questions.', '**1. Do I know how many times?** If yes, use `FOR`.', '**2. If not, must it run at least once?** If yes, use `REPEAT-UNTIL`. If it might not run at all, use `WHILE`.'],
    task: ['Read the card. Which loop fits best? Press the button for your answer.'],
    sort: {
      title: 'Pick the loop',
      groups: ['FOR', 'WHILE', 'REPEAT-UNTIL'],
      cards: [
        { text: 'Print the numbers from 1 to 100', group: 0, why: 'You know it repeats 100 times.', hint: 'Do you know how many times it repeats?' },
        { text: 'Ask for the password until it is right', group: 2, why: 'You must ask at least once before you can check it.', hint: 'You must ask once before you can check anything.' },
        { text: 'Read the marks of 60 students', group: 0, why: 'You know there are 60.', hint: 'The number is on the card.' },
        { text: 'There may be dirty plates. Wash until none are left.', group: 1, why: 'There might be no plates at all, so check first.', hint: 'What if there are no dirty plates at all?' },
        { text: 'Roll a dice until you get a 6', group: 2, why: 'You do not know how many rolls it takes, but you must roll at least once.', hint: 'Can you get a 6 without rolling even once?' },
        { text: 'Some people may be waiting in line. Serve them one by one.', group: 1, why: 'The line may be empty, so check before you serve.', hint: 'What if nobody is waiting?' },
      ],
      done: 'In the exam, a question often tells you which loop to use. Read it carefully.',
    },
    learned: ['Known number of times: `FOR`. This is called **definite** repetition.', 'Unknown, and may not run at all: `WHILE`.', 'Unknown, but runs at least once: `REPEAT-UNTIL`.'],
    quiz: [
      {
        ask: 'You want to print a times table from 1 to 10. Which loop is simplest?',
        options: [
          { text: '`FOR`', why: 'Yes. You know it runs 10 times.', right: true },
          { text: '`WHILE`', why: 'It would work, but you would have to count by yourself.' },
        ],
      },
    ],
    exam: {
      question: 'Name the three repetition structures in pseudocode, and say when you would use each one.',
      marks: 3,
      points: ['`FOR`: when the number of repeats is known. Example: print 1 to 10.', '`WHILE`: when it is not known, and the loop may not run at all. Example: serve people while someone is waiting.', '`REPEAT-UNTIL`: when it is not known, but the loop must run at least once. Example: ask for a password until it is right.'],
    },
  },
  {
    id: 'write-smallest-of-three',
    module: 2,
    topic: 'Pseudocode',
    kind: 'build',
    title: 'Write it: smallest of three',
    concept: 'Your first pseudocode',
    intro: ['Now it is your turn to write. This is what the exam asks for.', 'We want the smallest of three numbers: `a`, `b` and `c`.', '`AND` means both sides must be true.'],
    task: ['Pick the lines in the right order. Two of them do not belong.'],
    build: {
      title: 'Smallest of three',
      pieces: [
        { text: 'INPUT a, b, c', why: 'Now we have three numbers to compare.', hint: 'First, get the numbers from the user.' },
        { text: 'IF a < b AND a < c THEN', why: 'If a is smaller than both others, it is the smallest.', hint: 'Now check if a is the smallest of all three.' },
        { text: '    PRINT a', why: 'This runs only when a is the smallest.', hint: 'The check was true, so a is the smallest. What do we show?' },
        { text: 'ELSE IF b < c THEN', why: 'It is not a. So we only need to compare b and c.', hint: 'If it is not a, compare the other two.' },
        { text: '    PRINT b', why: 'b is the smallest.', hint: 'b is smaller than c. What do we show?' },
        { text: 'ELSE', why: 'It is not a, and it is not b.', hint: 'Only one number is left. No check is needed for the last path.' },
        { text: '    PRINT c', why: 'So it must be c.', hint: 'It is not a or b. What do we show?' },
        { text: 'ENDIF', why: 'The choice ends here.', hint: 'Close the choice.' },
      ],
      extras: [
        { text: 'IF a > b AND a > c THEN', why: 'That checks if a is the **largest**. We want the smallest.' },
        { text: 'IF a < b THEN', why: 'That is not enough. a could be smaller than b, and still be bigger than c.' },
      ],
      done: 'You wrote a full algorithm. In the exam, write `START` and `STOP` too, and keep the lines indented.',
    },
    learned: ['Start with the input, then the work, then the output.', 'Use `AND` when two things must both be true.', 'Once a is ruled out, you only need to compare b and c.'],
    quiz: [
      {
        ask: 'How do you change this to find the **largest** of three?',
        options: [
          { text: 'Change every `<` to `>`', why: 'Yes. Everything else stays the same.', right: true },
          { text: 'Change `AND` to `OR`', why: 'Then a could be printed when it is bigger than only one of them.' },
        ],
      },
    ],
    exam: {
      question: 'The three sides of a triangle are given. Write pseudocode to check if it is equilateral, isosceles or scalene.',
      marks: 6,
      points: ['Read the sides: `INPUT a, b, c`', 'All three are equal: `IF a == b AND b == c THEN`', '`PRINT "Equilateral"`', 'Any two are equal: `ELSE IF a == b OR b == c OR a == c THEN`, then `PRINT "Isosceles"`', 'None are equal: `ELSE`, then `PRINT "Scalene"`', 'Close it with `ENDIF`. Check for equilateral first, because its sides also pass the isosceles check.'],
    },
  },
  {
    id: 'write-factorial',
    module: 2,
    topic: 'Pseudocode',
    kind: 'build',
    title: 'Write it: factorial',
    concept: 'Multiply in a loop',
    intro: ['The **factorial** of a number is that number multiplied by all the whole numbers below it, down to 1.', 'Factorial of 4 is 4 × 3 × 2 × 1 = 24. We write it as 4!'],
    task: ['Pick the lines in the right order. Two of them do not belong.'],
    build: {
      title: 'Factorial of n',
      pieces: [
        { text: 'INPUT n', why: 'Now we know which number to use.', hint: 'First, get the number from the user.' },
        { text: 'SET fact = 1', why: 'We start at 1, because multiplying by 1 changes nothing.', hint: 'We need a value to start multiplying from.' },
        { text: 'FOR i = 1 TO n', why: 'i will be 1, 2, 3, up to n.', hint: 'We must multiply by every number from 1 to n. What repeats?' },
        { text: '    SET fact = fact * i', why: 'Each round multiplies the result by the next number.', hint: 'Inside the loop, multiply the result by i.' },
        { text: 'ENDFOR', why: 'The loop ends here.', hint: 'Close the loop before you show the answer.' },
        { text: 'PRINT fact', why: 'This is outside the loop, so it shows only the final answer.', hint: 'Now show the answer.' },
      ],
      extras: [
        { text: 'SET fact = 0', why: 'Anything multiplied by 0 is 0. The answer would always be 0.' },
        { text: 'SET fact = fact + i', why: 'That adds the numbers. For factorial, we multiply them.' },
      ],
      done: 'Factorial is one of the most common exam questions.',
    },
    learned: ['To add things up, start at 0. To multiply things, start at 1.', 'Print after the loop, not inside it, if you want only the final answer.'],
    quiz: [
      {
        ask: 'What is the factorial of 5?',
        options: [
          { text: '15', why: 'That is 5 + 4 + 3 + 2 + 1. For factorial, multiply.' },
          { text: '120', why: 'Yes. 5 × 4 × 3 × 2 × 1 = 120.', right: true },
          { text: '25', why: 'That is 5 × 5. Multiply by every number below it instead.' },
        ],
      },
      {
        ask: 'We move `PRINT fact` inside the loop. What changes?',
        options: [
          { text: 'It prints a number in every round', why: 'Yes. For n = 3, it prints 1, 2 and 6.', right: true },
          { text: 'Nothing changes', why: 'Lines inside a loop run again in every round.' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to find xⁿ, where n is more than 0.',
      marks: 3,
      points: ['Read both, and start at 1: `INPUT x, n`, then `SET result = 1`', 'Multiply by x, n times: `FOR i = 1 TO n`, then `SET result = result * x`, then `ENDFOR`', 'Show the answer: `PRINT result`'],
    },
  },
  {
    id: 'write-largest-of-many',
    module: 2,
    topic: 'Pseudocode',
    kind: 'build',
    title: 'Write it: largest of many',
    concept: 'Remember the best so far',
    intro: ['How do you find the tallest person in a line? Remember the first one. Then look at each next person. If someone is taller, remember that one instead.', 'We do the same with numbers. `n` tells us how many numbers there are.'],
    task: ['Pick the lines in the right order. Two of them do not belong.'],
    build: {
      title: 'Largest of n numbers',
      pieces: [
        { text: 'INPUT n', why: 'Now we know how many numbers will come.', hint: 'First, we need to know how many numbers there are.' },
        { text: 'INPUT largest', why: 'The first number is the largest **so far**.', hint: 'Read the first number and remember it as the largest so far.' },
        { text: 'FOR i = 2 TO n', why: 'We already have number 1, so we go from 2 to n.', hint: 'We have the first number. Now go through the rest.' },
        { text: '    INPUT x', why: 'x is the next number.', hint: 'In each round, read the next number.' },
        { text: '    IF x > largest THEN', why: 'Is the new number bigger than the best so far?', hint: 'Compare the new number with the largest so far.' },
        { text: '        SET largest = x', why: 'Then we remember the new one instead.', hint: 'The new number is bigger. What must we remember now?' },
        { text: '    ENDIF', why: 'The check ends here.', hint: 'Close the check first. It is inside the loop.' },
        { text: 'ENDFOR', why: 'Every number has been seen.', hint: 'Now close the loop.' },
        { text: 'PRINT largest', why: 'This is the largest of all.', hint: 'Show the answer.' },
      ],
      extras: [
        { text: 'FOR i = 1 TO n', why: 'We already read the first number. Starting from 1 would ask for one number too many.' },
        { text: 'IF x < largest THEN', why: 'That finds a **smaller** number. We want the largest.' },
      ],
      done: 'This “best so far” idea works for the smallest number too.',
    },
    learned: ['Remember the best so far, and replace it when you find a better one.', 'Start with the first number, not with 0. If all the numbers are below 0, starting at 0 gives a wrong answer.', 'For the smallest, change `>` to `<`.'],
    quiz: [
      {
        ask: 'The numbers are -5, -2 and -9. What goes wrong if we start with `SET largest = 0`?',
        options: [
          { text: 'The answer is 0, which is not in the list', why: 'Yes. No number is bigger than 0, so it never changes.', right: true },
          { text: 'Nothing', why: 'Is any of these numbers bigger than 0?' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to find both the largest and the smallest of N numbers.',
      marks: 6,
      points: ['Read how many: `INPUT N`', 'Read the first number and use it for both: `INPUT x`, `SET largest = x`, `SET smallest = x`', 'Go through the rest: `FOR i = 2 TO N`, and then `INPUT x`', '`IF x > largest THEN`, `SET largest = x`, `ENDIF`', '`IF x < smallest THEN`, `SET smallest = x`, `ENDIF`', '`ENDFOR`, and then `PRINT largest, smallest`. Both are found in one pass, so it is quick.'],
    },
  },
  {
    id: 'write-stop-at-zero',
    module: 2,
    topic: 'Pseudocode',
    kind: 'build',
    title: 'Write it: stop at zero',
    concept: 'Read until a special value',
    intro: ['Sometimes the user does not say how many numbers will come. They type a special value to stop.', 'Here we find the average age of a class. The user types **0** when there are no more ages.', 'Average = total ÷ how many. So we need to keep two things: the total and the count.'],
    task: ['Pick the lines in the right order. Two of them do not belong.'],
    build: {
      title: 'Average age',
      pieces: [
        { text: 'SET total = 0', why: 'We will add the ages to this.', hint: 'Before the loop, we need a total, a count, and the first age.', group: 1 },
        { text: 'SET count = 0', why: 'This counts how many ages we have seen.', hint: 'Before the loop, we need a total, a count, and the first age.', group: 1 },
        { text: 'INPUT age', why: 'We need one age before the loop, so there is something to check.', hint: 'Before the loop, we need a total, a count, and the first age.', group: 1 },
        { text: 'WHILE age != 0', why: '`!=` means “is not equal to”. We go on until the user types 0.', hint: 'Everything is ready. When should we go on?' },
        { text: '    SET total = total + age', why: 'This adds the age to the total.', hint: 'Inside the loop, first use the age we have: add it and count it.', group: 2 },
        { text: '    SET count = count + 1', why: 'One more age has been counted.', hint: 'Inside the loop, use the age we have: add it and count it.', group: 2 },
        { text: '    INPUT age', why: 'Now we read the next one. If it is 0, the loop stops.', hint: 'We are done with this age. Get the next one.' },
        { text: 'ENDWHILE', why: 'Go back up and check the new age.', hint: 'Close the loop.' },
        { text: 'PRINT total / count', why: 'That is the average.', hint: 'Now work out the average and show it.' },
      ],
      extras: [
        { text: 'WHILE age == 0', why: 'That goes on only when the age **is** 0. We want the opposite.' },
        { text: 'FOR i = 1 TO n', why: 'We do not know how many ages will come, so `FOR` does not fit.' },
      ],
      done: 'This pattern comes up often in exams. The special value that stops the loop is called a **sentinel**.',
    },
    learned: ['When you do not know how many values will come, use `WHILE` and a special stop value.', 'Read once before the loop, and once more at the end of each round.', 'If the user types 0 first, `count` is 0, and you cannot divide by 0. A careful answer checks `IF count > 0` before dividing.'],
    quiz: [
      {
        ask: 'We forget the `INPUT age` inside the loop. What happens?',
        options: [
          { text: 'The loop never stops', why: 'Yes. `age` never changes, so it never becomes 0.', right: true },
          { text: 'The loop runs once and stops', why: 'What would change `age` to 0?' },
        ],
      },
      {
        ask: 'The user types 18, 20, 0. What is printed?',
        options: [
          { text: '19', why: 'Yes. The total is 38 and the count is 2, so 38 / 2 = 19.', right: true },
          { text: '12.67', why: 'The 0 only means stop. It is not counted as an age.' },
        ],
      },
    ],
    exam: {
      question: 'Write pseudocode to find the average of the numbers that can be divided by 4. Input ends when the user types -5555.',
      marks: 6,
      points: ['Set up: `SET total = 0`, `SET count = 0`, and read the first number: `INPUT x`', 'Go on until the stop value: `WHILE x != -5555`', 'Use only the right numbers: `IF x MOD 4 == 0 THEN`', '`SET total = total + x`, `SET count = count + 1`, `ENDIF`', 'Read the next one and close the loop: `INPUT x`, `ENDWHILE`', 'Avoid dividing by 0: `IF count > 0 THEN`, `PRINT total / count`, `ENDIF`'],
    },
  },
  {
    id: 'reverse-a-number',
    module: 2,
    topic: 'Pseudocode',
    kind: 'trace',
    title: 'Turn a number around',
    concept: 'Taking digits apart',
    intro: ['We want to turn 45 into 54. The trick is to take off the **last digit** again and again.', '`n MOD 10` gives the last digit: 45 MOD 10 is 5. It is what is left after dividing by 10.', '`n DIV 10` removes the last digit: 45 DIV 10 is 4. It is the whole part only.'],
    task: ['Press **Next step** and answer the questions. Watch how `reverse` grows while `n` gets shorter.'],
    trace: {
      title: 'Reverse the digits',
      label: 'n',
      program: ['START', 'INPUT n', 'SET reverse = 0', 'WHILE n > 0', '    SET digit = n MOD 10', '    SET reverse = reverse * 10 + digit', '    SET n = n DIV 10', 'ENDWHILE', 'PRINT reverse', 'STOP'],
      ask: [4, 5],
      runs: [
        { name: '45', inputs: [45], done: 'Done! 45 became 54. The last digit came off first, so it ended up in front.' },
        { name: '123', inputs: [123], done: 'Done! 123 became 321.' },
      ],
    },
    learned: ['`MOD 10` gives the last digit. `DIV 10` removes it.', '`reverse * 10 + digit` puts a digit at the end of `reverse`.', 'In Python, `MOD` is `%` and `DIV` is `//`.', 'A number is a **palindrome** if it is the same after you reverse it, like 121.'],
    quiz: [
      {
        ask: 'What is `678 MOD 10`?',
        options: [
          { text: '67', why: 'That is `678 DIV 10`. `MOD` gives what is left over.' },
          { text: '8', why: 'Yes. It is always the last digit.', right: true },
        ],
      },
      {
        ask: 'Which number is a palindrome?',
        options: [
          { text: '1221', why: 'Yes. It is the same from both sides.', right: true },
          { text: '1212', why: 'Reversed, it is 2121. That is a different number.' },
        ],
      },
    ],
    exam: {
      question: 'Write an algorithm to check if a number is a palindrome.',
      marks: 6,
      points: ['Read the number and keep a copy, because n will change: `INPUT n`, `SET original = n`', 'Start the reverse: `SET reverse = 0`', '`WHILE n > 0`', '`SET digit = n MOD 10`, `SET reverse = reverse * 10 + digit`, `SET n = n DIV 10`', '`ENDWHILE`', 'Compare with the copy: `IF reverse == original THEN PRINT "Palindrome"`, `ELSE PRINT "Not a palindrome"`, `ENDIF`'],
    },
  },
];

const flowcharts: Lesson[] = [
  {
    id: 'flowchart-shapes',
    module: 2,
    topic: 'Flowcharts',
    kind: 'shapes',
    title: 'Know the shapes',
    concept: 'Flowchart symbols',
    intro: ['A **flowchart** shows an algorithm as a picture. Shapes are joined by arrows, and each shape has its own job.', 'The arrows are called **flow lines**. They show which way to go.'],
    task: ['Read the job on the card, then press the shape that does it.', 'If you do not know, just try one. The hints will help you.'],
    learned: ['Oval: start or stop. Slanted box: input or output. Rectangle: work. Diamond: a yes or no question.', 'Hexagon: `FOR` loop. Box with double sides: another module.', 'Circle: join on the same page. Pentagon: join on another page.', 'Draw from top to bottom, and write Yes and No on the arrows of a diamond.'],
    quiz: [
      {
        ask: 'Which shape do you use to print the answer?',
        options: [
          { text: 'Slanted box', why: 'Yes. Printing is output, and input and output share one shape.', right: true },
          { text: 'Rectangle', why: 'A rectangle is for work, like maths.' },
          { text: 'Oval', why: 'An oval is only for the start and the stop.' },
        ],
      },
      {
        ask: 'How many arrows go **out** of a diamond?',
        options: [
          { text: 'One', why: 'Every other shape has one. A diamond asks a question, so it has more.' },
          { text: 'Two', why: 'Yes. One for Yes and one for No.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between an algorithm and a flowchart?',
      marks: 3,
      points: ['An algorithm is a list of steps in words. A flowchart shows the same steps as a picture.', 'A flowchart must use standard symbols. Written steps have no fixed symbols.', 'Choices and loops are easier to see in a flowchart. Written steps are easier to turn into code.'],
    },
  },
  {
    id: 'read-a-flowchart',
    module: 2,
    topic: 'Flowcharts',
    kind: 'flowchart',
    title: 'Read a flowchart',
    concept: 'A choice in a picture',
    intro: ['This flowchart finds the price of a bus ticket. Children under 12 pay 10 rupees. Everyone else pays 20.', 'Start at the top and follow the arrows.'],
    task: ['Press **Next step** to move through the flowchart.', 'Do it once for age 8 and once for age 30, so you see both paths.'],
    flow: {
      title: 'Bus ticket',
      label: 'Age',
      all: true,
      ask: ['ask', 'print'],
      runs: [
        { name: '8', inputs: [8], done: 'Another **oval**, so we stop. An 8-year-old pays 10 rupees.' },
        { name: '30', inputs: [30], done: 'Another **oval**, so we stop. A 30-year-old pays 20 rupees.' },
      ],
      chart: {
        nodes: [
          { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start', note: 'An **oval** is where we start.' },
          { id: 'input', shape: 'slanted', x: 0, y: 62, text: 'Input age', run: ['INPUT age'], note: 'A **slanted box** is for input or output.' },
          { id: 'ask', shape: 'diamond', x: 0, y: 142, text: 'age < 12 ?', run: ['age < 12'], note: 'A **diamond** asks a yes or no question.' },
          { id: 'child', shape: 'box', x: -150, y: 216, text: 'price = 10', run: ['SET price = 10'], note: 'A **rectangle** does some work.' },
          { id: 'adult', shape: 'box', x: 150, y: 216, text: 'price = 20', run: ['SET price = 20'], note: 'A **rectangle** does some work.' },
          { id: 'print', shape: 'slanted', x: 0, y: 280, text: 'Print price', run: ['PRINT price'], note: 'Another **slanted box**.' },
          { id: 'stop', shape: 'oval', x: 0, y: 342, text: 'Stop' },
        ],
        edges: [
          { from: 'start', to: 'input' },
          { from: 'input', to: 'ask' },
          { from: 'ask', to: 'child', out: 'left', label: 'Yes' },
          { from: 'ask', to: 'adult', out: 'right', label: 'No' },
          { from: 'child', to: 'print', in: 'left' },
          { from: 'adult', to: 'print', in: 'right' },
          { from: 'print', to: 'stop' },
        ],
      },
    },
    learned: ['Start at the oval and follow the arrows.', 'At a diamond, answer the question and take that arrow.', 'Both paths come back together before the end.'],
    quiz: [
      {
        ask: 'Which shape asks a yes or no question?',
        options: [
          { text: 'Rectangle', why: 'A rectangle does some work, like setting the price.' },
          { text: 'Diamond', why: 'Yes. It has one arrow for yes and one for no.', right: true },
          { text: 'Oval', why: 'An oval marks the start or the stop.' },
        ],
      },
      {
        ask: 'How much does a 12-year-old pay?',
        options: [
          { text: '10 rupees', why: 'Read the question in the diamond again. Is 12 less than 12?' },
          { text: '20 rupees', why: 'Yes. 12 is not less than 12, so we take the No path.', right: true },
        ],
      },
    ],
    exam: {
      question: 'A shop gives 10% off every mobile. If you give an old mobile, you get 1000 rupees more off. Describe a flowchart that finds the final price.',
      marks: 6,
      points: ['Oval: Start.', 'Slanted box: Input price.', 'Rectangle: price = price − price × 10 / 100.', 'Diamond: Old mobile given? If Yes, a rectangle: price = price − 1000. If No, go straight on.', 'Both paths join at a slanted box: Print price.', 'Oval: Stop. Write Yes and No on the arrows of the diamond.'],
    },
  },
  {
    id: 'loop-in-a-flowchart',
    module: 2,
    topic: 'Flowcharts',
    kind: 'flowchart',
    title: 'A loop in a flowchart',
    concept: 'An arrow that goes back',
    intro: ['In a flowchart, a loop is just an arrow that goes **back up**.', 'A diamond decides: go round once more, or leave.', 'This one finds a factorial. For 3, that is 1 × 2 × 3.'],
    task: ['Press **Next step** and answer the questions. Watch the arrow that goes back.'],
    flow: {
      title: 'Factorial',
      label: 'n',
      ask: ['ask', 'work'],
      runs: [
        { name: '3', inputs: [3], done: 'Done! 1 × 2 × 3 = 6. We went round the loop 3 times.' },
        { name: '4', inputs: [4], done: 'Done! 1 × 2 × 3 × 4 = 24. We went round the loop 4 times.' },
      ],
      chart: {
        nodes: [
          { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
          { id: 'input', shape: 'slanted', x: 0, y: 58, text: 'Input n', run: ['INPUT n'] },
          { id: 'set', shape: 'box', x: 0, y: 118, text: 'fact = 1, i = 1', run: ['SET fact = 1', 'SET i = 1'] },
          { id: 'ask', shape: 'diamond', x: 0, y: 196, text: 'i <= n ?', run: ['i <= n'], note: 'This diamond controls the loop.' },
          { id: 'work', shape: 'box', x: 0, y: 274, text: 'fact = fact * i', run: ['SET fact = fact * i'] },
          { id: 'count', shape: 'box', x: 0, y: 334, text: 'i = i + 1', run: ['SET i = i + 1'], note: 'We move on to the next number, and then the arrow goes back up.' },
          { id: 'print', shape: 'slanted', x: 200, y: 274, text: 'Print fact', run: ['PRINT fact'] },
          { id: 'stop', shape: 'oval', x: 200, y: 334, text: 'Stop' },
        ],
        edges: [
          { from: 'start', to: 'input' },
          { from: 'input', to: 'set' },
          { from: 'set', to: 'ask' },
          { from: 'ask', to: 'work', label: 'Yes' },
          { from: 'ask', to: 'print', out: 'right', label: 'No' },
          { from: 'work', to: 'count' },
          { from: 'count', to: 'ask', out: 'left', in: 'left', via: -120 },
          { from: 'print', to: 'stop' },
        ],
      },
    },
    learned: ['A loop is an arrow that goes back to an earlier shape.', 'A diamond decides when to leave the loop.', 'Something must change in each round, like `i = i + 1`. Without it, the loop never ends.'],
    quiz: [
      {
        ask: 'What happens if we remove the box `i = i + 1`?',
        options: [
          { text: 'The loop never ends', why: 'Yes. `i` stays 1, so the answer in the diamond is always Yes.', right: true },
          { text: 'The loop runs only once', why: 'What would make the answer in the diamond become No?' },
        ],
      },
      {
        ask: 'In which direction does the arrow of a loop go?',
        options: [
          { text: 'Back to an earlier shape', why: 'Yes. That is what makes the steps repeat.', right: true },
          { text: 'Straight to Stop', why: 'That arrow leaves the loop.' },
        ],
      },
    ],
    exam: {
      question: 'Describe a flowchart that prints the whole numbers from 1 to 49.',
      marks: 3,
      points: ['Oval: Start. Then a rectangle: n = 1.', 'Diamond: n < 50? If Yes, a slanted box: Print n. Then a rectangle: n = n + 1. An arrow goes back to the diamond.', 'If No, an oval: Stop.'],
    },
  },
  {
    id: 'draw-larger-of-two',
    module: 2,
    topic: 'Flowcharts',
    kind: 'build',
    title: 'Draw it: larger of two',
    concept: 'Your first flowchart',
    intro: ['Now you draw one. You wrote about this problem before: print the larger of two numbers.', 'Think about two things for each step: **what** it does, and which **shape** it needs.'],
    task: ['Pick the piece that goes in the box with the **?**.', 'Look at the shape as well as the words. Two pieces do not belong.'],
    build: {
      title: 'Larger of two numbers',
      pieces: [
        { text: 'Start', why: 'Every flowchart begins with an oval.', hint: 'Every flowchart begins the same way.' },
        { text: 'Input a, b', why: 'Input goes in a slanted box.', hint: 'Get the two numbers.' },
        { text: 'a > b ?', why: 'A question goes in a diamond.', hint: 'Now compare them. Which piece asks a question?' },
        { text: 'Print a', why: 'Yes means a is larger.', hint: 'This is the Yes path of “a > b ?”. Which number is larger?' },
        { text: 'Print b', why: 'No means b is larger, or they are equal.', hint: 'This is the No path. Which number do we show?' },
        { text: 'Stop', why: 'Both paths meet at one Stop.', hint: 'Both paths have come together. What is left?' },
      ],
      extras: [
        { text: 'Print a', shape: 'box', why: 'The words are right, but the shape is wrong. Output needs a **slanted box**.' },
        { text: 'a > b ?', shape: 'box', why: 'The words are right, but the shape is wrong. A question needs a **diamond**.' },
      ],
      done: 'You drew a full flowchart. On paper, remember to write Yes and No on the arrows.',
      chart: {
        nodes: [
          { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
          { id: 'input', shape: 'slanted', x: 0, y: 64, text: 'Input a, b' },
          { id: 'ask', shape: 'diamond', x: 0, y: 148, text: 'a > b ?' },
          { id: 'a', shape: 'slanted', x: -150, y: 226, text: 'Print a' },
          { id: 'b', shape: 'slanted', x: 150, y: 226, text: 'Print b' },
          { id: 'stop', shape: 'oval', x: 0, y: 290, text: 'Stop' },
        ],
        edges: [
          { from: 'start', to: 'input' },
          { from: 'input', to: 'ask' },
          { from: 'ask', to: 'a', out: 'left', label: 'Yes' },
          { from: 'ask', to: 'b', out: 'right', label: 'No' },
          { from: 'a', to: 'stop', in: 'left' },
          { from: 'b', to: 'stop', in: 'right' },
        ],
      },
    },
    learned: ['Begin with an oval and end with an oval.', 'Input and output use the same slanted box.', 'Write Yes and No on the two arrows of a diamond.'],
    quiz: [
      {
        ask: 'You draw a diamond with no words on its arrows. Why is that a mistake?',
        options: [
          { text: 'Nobody can tell which arrow is for Yes', why: 'Yes. Always label both arrows. You can lose marks for this.', right: true },
          { text: 'It is not a mistake', why: 'How would the reader know which way to go?' },
        ],
      },
    ],
    exam: {
      question: 'Draw a flowchart to find the larger of two numbers.',
      marks: 3,
      points: ['Oval: Start. Then a slanted box: Input a, b.', 'Diamond: is a > b? Label both arrows, Yes and No.', 'Yes: slanted box, Print a. No: slanted box, Print b. Both join at an oval: Stop.'],
    },
  },
  {
    id: 'draw-traffic-light',
    module: 2,
    topic: 'Flowcharts',
    kind: 'build',
    title: 'Draw it: traffic light',
    concept: 'Many paths in a flowchart',
    intro: ['A driver sees a colour: red, yellow or green. We want to show what to do.', 'A diamond has only two ways out. So for three choices, use one diamond after another.', 'This is how you draw a `CASE` structure.'],
    task: ['Pick the piece that goes in the box with the **?**. Two pieces do not belong.'],
    build: {
      title: 'Traffic light',
      pieces: [
        { text: 'Start', why: 'We begin with an oval.', hint: 'Every flowchart begins the same way.' },
        { text: 'Input colour', why: 'Now we know the colour.', hint: 'Find out which colour the light is.' },
        { text: 'Red ?', why: 'We check one colour at a time.', hint: 'Check the first colour. The Yes path will say “Stop here”.' },
        { text: 'Print "Stop here"', why: 'Red means stop.', hint: 'The light is red. What should the driver do?' },
        { text: 'Yellow ?', why: 'It is not red, so we check the next colour.', hint: 'It is not red. Check the next colour.' },
        { text: 'Print "Get ready"', why: 'Yellow means get ready to stop.', hint: 'The light is yellow. What should the driver do?' },
        { text: 'Print "Go"', why: 'It is not red or yellow, so it must be green. No third check is needed.', hint: 'It is not red and not yellow. So what does the driver do?' },
        { text: 'Stop', why: 'All three paths meet here.', hint: 'All the paths come together. What is left?' },
      ],
      extras: [
        { text: 'Red, yellow or green ?', shape: 'diamond', why: 'A diamond can only be answered with Yes or No. Ask about one colour at a time.' },
        { text: 'Input colour', shape: 'box', why: 'The words are right, but the shape is wrong. Input needs a **slanted box**.' },
      ],
      done: 'The same idea works for the days of the week: one diamond for each day.',
      chart: {
        nodes: [
          { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
          { id: 'input', shape: 'slanted', x: 0, y: 58, text: 'Input colour' },
          { id: 'red', shape: 'diamond', x: 0, y: 132, text: 'Red ?' },
          { id: 'halt', shape: 'slanted', x: 210, y: 132, text: 'Print "Stop here"' },
          { id: 'yellow', shape: 'diamond', x: 0, y: 224, text: 'Yellow ?' },
          { id: 'ready', shape: 'slanted', x: 210, y: 224, text: 'Print "Get ready"' },
          { id: 'go', shape: 'slanted', x: 0, y: 302, text: 'Print "Go"' },
          { id: 'stop', shape: 'oval', x: 0, y: 360, text: 'Stop' },
        ],
        edges: [
          { from: 'start', to: 'input' },
          { from: 'input', to: 'red' },
          { from: 'red', to: 'halt', out: 'right', in: 'left', label: 'Yes' },
          { from: 'red', to: 'yellow', label: 'No' },
          { from: 'halt', to: 'stop', out: 'right', in: 'right', via: 304 },
          { from: 'yellow', to: 'ready', out: 'right', in: 'left', label: 'Yes' },
          { from: 'yellow', to: 'go', label: 'No' },
          { from: 'ready', to: 'stop', in: 'right' },
          { from: 'go', to: 'stop' },
        ],
      },
    },
    learned: ['For many choices, put one diamond after another.', 'The last choice needs no diamond. It is what is left.', 'All paths should meet again before Stop.'],
    quiz: [
      {
        ask: 'You need to choose between 4 options. How many diamonds do you need?',
        options: [
          { text: '4', why: 'The last option needs no check. It is what is left.' },
          { text: '3', why: 'Yes. If it is not one of the first three, it must be the fourth.', right: true },
          { text: '1', why: 'One diamond can only split into two paths.' },
        ],
      },
    ],
    exam: {
      question: 'Describe a flowchart that finds a parking fee. A car costs 20 rupees an hour, a bike 10, and a truck 50.',
      marks: 6,
      points: ['Oval: Start. Then a slanted box: Input vehicle, hours.', 'Diamond: Car? If Yes, a rectangle: rate = 20.', 'If No, a diamond: Bike? If Yes, a rectangle: rate = 10.', 'If No, a rectangle: rate = 50.', 'All paths join at a rectangle: fee = rate × hours.', 'Slanted box: Print fee. Then an oval: Stop.'],
    },
  },
  {
    id: 'draw-largest-of-many',
    module: 2,
    topic: 'Flowcharts',
    kind: 'build',
    title: 'Draw it: largest of many',
    concept: 'A FOR loop in a flowchart',
    intro: ['You wrote this in pseudocode. Now draw it.', 'A `FOR` loop has its own shape: the **hexagon**. It does the counting for you, so you do not need a separate `i = i + 1` box.', 'After each round, an arrow goes back to the hexagon. When the counting is over, we leave from its side.'],
    task: ['Pick the piece that goes in the box with the **?**. Two pieces do not belong.'],
    build: {
      title: 'Largest of n numbers',
      pieces: [
        { text: 'Start', why: 'We begin with an oval.', hint: 'Every flowchart begins the same way.' },
        { text: 'Input n', why: 'Now we know how many numbers will come.', hint: 'First, find out how many numbers there are.' },
        { text: 'Input largest', why: 'The first number is the largest so far.', hint: 'Read the first number and remember it as the largest so far.' },
        { text: 'i = 2 to n', why: 'The hexagon counts from 2 to n.', hint: 'Now go through the rest of the numbers. Which shape is a `FOR` loop?' },
        { text: 'Input x', why: 'In each round, we read one more number.', hint: 'Inside the loop, read the next number.' },
        { text: 'x > largest ?', why: 'If No, we go straight back for the next number.', hint: 'Compare the new number with the largest so far.' },
        { text: 'largest = x', why: 'We remember the new one, and then go back to the hexagon.', hint: 'The new number is larger. What must we remember?' },
        { text: 'Print largest', why: 'The loop is over, so this is the largest of all.', hint: 'The counting is over. Show the answer.' },
        { text: 'Stop', why: 'And we are done.', hint: 'What does every flowchart end with?' },
      ],
      extras: [
        { text: 'i = i + 1', shape: 'box', why: 'The hexagon already counts for you, so this box is not needed.' },
        { text: 'x < largest ?', shape: 'diamond', why: 'That looks for a **smaller** number. We want the largest.' },
      ],
      done: 'This one has a loop and a choice inside it. If you can draw this, you can draw most exam questions.',
      chart: {
        nodes: [
          { id: 'start', shape: 'oval', x: 0, y: 0, text: 'Start' },
          { id: 'n', shape: 'slanted', x: 0, y: 54, text: 'Input n' },
          { id: 'first', shape: 'slanted', x: 0, y: 110, text: 'Input largest' },
          { id: 'loop', shape: 'hexagon', x: 0, y: 168, text: 'i = 2 to n' },
          { id: 'x', shape: 'slanted', x: 0, y: 226, text: 'Input x' },
          { id: 'ask', shape: 'diamond', x: 0, y: 300, text: 'x > largest ?' },
          { id: 'keep', shape: 'box', x: 0, y: 376, text: 'largest = x' },
          { id: 'print', shape: 'slanted', x: 200, y: 226, text: 'Print largest' },
          { id: 'stop', shape: 'oval', x: 200, y: 288, text: 'Stop' },
        ],
        edges: [
          { from: 'start', to: 'n' },
          { from: 'n', to: 'first' },
          { from: 'first', to: 'loop' },
          { from: 'loop', to: 'x' },
          { from: 'x', to: 'ask' },
          { from: 'ask', to: 'keep', label: 'Yes' },
          { from: 'ask', to: 'loop', out: 'left', in: 'left', via: -130, label: 'No' },
          { from: 'keep', to: 'loop', out: 'left', in: 'left', via: -130 },
          { from: 'loop', to: 'print', out: 'right', label: 'Done' },
          { from: 'print', to: 'stop' },
        ],
      },
    },
    learned: ['A hexagon is a `FOR` loop. It sets the start, the end, and does the counting.', 'After each round, the arrow goes back to the hexagon.', 'You can put a diamond inside a loop.'],
    quiz: [
      {
        ask: 'The answer to “x > largest ?” is No. Where do we go?',
        options: [
          { text: 'To Stop', why: 'There may be more numbers to look at.' },
          { text: 'Back to the hexagon, for the next number', why: 'Yes. Nothing needs to change, so we just go on.', right: true },
        ],
      },
      {
        ask: 'Why is there no `i = i + 1` box?',
        options: [
          { text: 'The hexagon does the counting', why: 'Yes. If you use a diamond for the loop instead, you do need that box.', right: true },
          { text: 'We forgot it', why: 'Look at the job of the hexagon.' },
        ],
      },
    ],
    exam: {
      question: 'Describe a flowchart that prints the first n Fibonacci numbers: 0, 1, 1, 2, 3, 5 and so on. Each number is the sum of the two before it.',
      marks: 6,
      points: ['Oval: Start. Then a slanted box: Input n.', 'Rectangle: a = 0, b = 1. These are the first two numbers.', 'Hexagon: i = 1 to n.', 'Inside the loop, a slanted box: Print a.', 'Then a rectangle: next = a + b, a = b, b = next. An arrow goes back to the hexagon.', 'When the loop is done, an oval: Stop.'],
    },
  },
];

export const module2: Lesson[] = [...pseudocode, ...flowcharts];
