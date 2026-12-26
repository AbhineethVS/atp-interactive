import type { Lesson } from './types';

/** True when the code uses every name, ignoring comments, text in quotes, and the lines that set those names. */
function uses(code: string, names: string[]) {
  const rest = code
    .replace(/#.*$/gm, '')
    .replace(/"[^"\n]*"|'[^'\n]*'/g, '')
    .replace(new RegExp(`^\\s*(${names.join('|')})\\s*=(?!=)[^=].*$`, 'gm'), '');
  return names.every((name) => new RegExp(`\\b${name}\\b`).test(rest));
}

const strategies: Lesson[] = [
  {
    id: 'what-is-a-problem',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'sort',
    title: 'Well-defined and ill-defined problems',
    concept: 'Clear and unclear problems',
    intro: [
      'A problem has four parts: **where you are now**, **where you want to be**, **what you can use**, and **the will to solve it**.',
      'A **well-defined** problem has a clear goal. You can tell when it is solved.',
      'An **ill-defined** problem has a vague goal. People can disagree about the answer.',
    ],
    task: ['Read the card. Is the problem well-defined or ill-defined? Press the button for your answer.'],
    sort: {
      title: 'Clear or unclear?',
      groups: ['Well-defined', 'Ill-defined'],
      cards: [
        { text: 'Solve x + 4 = 9', group: 0, why: 'There is one answer, and you can check it.', hint: 'Can you find an answer and check that it is right?' },
        { text: 'Design a beautiful garden', group: 1, why: 'People do not agree on what is beautiful, so there is no single right answer.', hint: 'Would everyone agree on which garden is beautiful?' },
        { text: 'Find the shortest of three ropes', group: 0, why: 'The goal is clear, and you can measure the ropes to check.', hint: 'Could you measure the ropes and be sure of the answer?' },
        { text: 'Make the college a better place', group: 1, why: '“Better” can mean many things. The goal is not clear.', hint: 'What does “better” mean? Would everyone say the same thing?' },
        { text: 'Find the total of a shop bill', group: 0, why: 'You have all the prices, and there is one correct total.', hint: 'You have the prices. Is there one correct total?' },
        { text: 'Write a song everyone will love', group: 1, why: 'You cannot measure this, and many different songs could work.', hint: 'How would you know that you are done?' },
      ],
      done: 'All sorted. A computer can only help once the goal is clear, so the first job is always to **make the problem clear**.',
    },
    learned: ['A problem has a starting point, a goal, resources, and the will to solve it.', 'Well-defined: a clear goal and an answer you can check.', 'Ill-defined: a vague goal and many possible answers.'],
    quiz: [
      {
        ask: 'Which of these is well-defined?',
        options: [
          { text: 'Plan a fun weekend', why: 'Fun means different things to different people.' },
          { text: 'Find the average of 5 marks', why: 'Yes. The goal is clear, and there is one right answer.', right: true },
          { text: 'Draw a nice picture', why: 'There is no way to check if a picture is “nice”.' },
        ],
      },
      {
        ask: 'How can “Make the college better” become clearer?',
        options: [
          { text: 'Ask people to work harder', why: 'The goal is still vague. We would not know when it is solved.' },
          { text: 'Say exactly what to change, like “add 20 seats to the library”', why: 'Yes. Now you can tell when it is done.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between a well-defined and an ill-defined problem? Give one example of each.',
      marks: 3,
      points: ['Well-defined: the goal is clear, the needed data is available, and the answer can be checked. Example: find the largest of three numbers.', 'Ill-defined: the goal is vague, data may be missing, and many answers are possible. Example: design a beautiful garden.'],
    },
  },
  {
    id: 'trial-and-error',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'keys',
    title: 'Trial and error',
    concept: 'Try until it works',
    intro: ['Sometimes you have no clue what the answer is. You can still try one thing, see if it works, and try the next.', 'This is called **trial and error**. Each failed try is useful: you know not to try it again.'],
    task: ['Only one of these 8 keys opens the door. Press a key to try it.', 'Then work out how many tries a number lock could need.'],
    learned: ['Trial and error: try one option, check it, cross it out, and try the next.', 'It needs no special knowledge.', 'It is good when there are few options. With many options, it is very slow.'],
    quiz: [
      {
        ask: 'When is trial and error a good choice?',
        options: [
          { text: 'There are only a few things to try', why: 'Yes. You will get through them quickly.', right: true },
          { text: 'There are millions of things to try', why: 'It would work in the end, but it would take far too long.' },
        ],
      },
      {
        ask: 'A key does not fit. What should you do next?',
        options: [
          { text: 'Keep that key out and try a different one', why: 'Yes. That way you never repeat a failed try.', right: true },
          { text: 'Put it back in the bunch and pick any key', why: 'You might pick the same wrong key again.' },
        ],
      },
    ],
    exam: {
      question: 'Your printer does not print. Explain how you would find the cause using trial and error. Give one drawback of this method.',
      marks: 3,
      points: ['List the possible causes: no paper, no ink, a loose cable.', 'Fix one thing, then try to print. If it still fails, rule that cause out and move to the next one. Stop when it prints.', 'Drawback: it is slow when there are many possible causes.'],
    },
  },
  {
    id: 'rule-of-thumb',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'trip',
    title: 'Heuristics',
    concept: 'Use a simple rule',
    intro: ['Checking every possible answer can take too long. A **heuristic** is a simple rule that gets you a good answer quickly.', 'It is also called a **rule of thumb**. It does not promise the best answer.'],
    task: ['You are at home and must visit four places, in any order. You do not have to come back.', 'Follow this rule: **always go to the nearest place you have not visited**. Press a place to go there.'],
    learned: ['A heuristic is a simple rule that gives a good answer quickly.', 'It helps when you have little time or little information.', 'It does not always give the best answer. An algorithm that is correct always gives a right answer, but it can take longer.'],
    quiz: [
      {
        ask: 'You are new in a city and pick the restaurant with the most people in it. What is this?',
        options: [
          { text: 'A heuristic', why: 'Yes. “Busy means good” is a quick rule. It is often right, but not always.', right: true },
          { text: 'A sure way to find the best food', why: 'A busy place is often good, but it may not be the best one.' },
        ],
      },
      {
        ask: 'Why use a heuristic if it can miss the best answer?',
        options: [
          { text: 'It is always correct', why: 'It is not. Our trip was 4 km longer than it had to be.' },
          { text: 'It is quick, and the answer is often good enough', why: 'Yes. That is a fair trade when time is short.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between an algorithm and a heuristic? Give an example where a heuristic is faster.',
      marks: 3,
      points: ['An algorithm is a fixed list of steps that leads to a correct answer.', 'A heuristic is a rule of thumb. It is quick, but it does not promise the best answer.', 'Example: to visit 10 cities, checking every order takes very long. Always going to the nearest city next gives a good route quickly.'],
    },
  },
  {
    id: 'guess-and-check',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'guess',
    title: 'Guess and check',
    concept: 'Guess, check, improve',
    intro: ['Make a guess and check it. If it is wrong, look at **how** it is wrong, and use that to make a better guess.', 'This is different from plain trial and error: every guess teaches you which way to go.'],
    task: ['A farm has hens and goats. There are **10 animals** and **28 legs** in total. A hen has 2 legs and a goat has 4.', 'How many hens are there? Change the number, then press **Check**.'],
    learned: ['Guess, check, then use the result to make a better guess.', '“Too many” or “too few” tells you which way to go.', 'It is one kind of heuristic.'],
    quiz: [
      {
        ask: 'You want x so that 15 + x = 32. You guess 20 and get 35. What is a good next guess?',
        options: [
          { text: '25', why: '35 was already too big. A bigger guess makes it worse.' },
          { text: '18', why: 'Yes. 35 was a little too big, so go a little smaller.', right: true },
        ],
      },
    ],
    exam: {
      question: 'A shop sells 15-rupee and 25-rupee stamps. Someone buys 8 stamps for 150 rupees. Find how many of each they bought, using guess and check.',
      marks: 3,
      points: ['Guess 4 and 4: 4 × 15 + 4 × 25 = 160. Too much, so use fewer 25-rupee stamps.', 'Guess 5 and 3: 5 × 15 + 3 × 25 = 75 + 75 = 150. Correct.', 'Answer: five 15-rupee stamps and three 25-rupee stamps.'],
    },
  },
  {
    id: 'work-backwards',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'backwards',
    title: 'Working backwards',
    concept: 'Start from the end',
    intro: ['Sometimes you know the end but not the start. Then begin at the end and undo one step at a time.'],
    task: ['Class starts at 9:00. Work out when to wake up.', 'Press **Next step** and answer each question.'],
    learned: ['Working backwards: start from the goal and undo each step.', 'Undo the last step first.', 'At the end, go forwards once to check your answer.'],
    quiz: [
      {
        ask: 'I think of a number, double it, then add 6. I get 20. What was my number?',
        options: [
          { text: '7', why: 'Yes. Undo the last step first: 20 − 6 = 14. Then halve it: 7.', right: true },
          { text: '4', why: 'You halved first. Undo the last step first, which was adding 6.' },
          { text: '13', why: 'Take away 6 first, and then halve all of it.' },
        ],
      },
    ],
    exam: {
      question: 'You are running a coding contest at 2:00 pm. Setting up the lab takes 1 hour. Before that, registration takes 45 minutes. Use working backwards to find when registration must start.',
      marks: 3,
      points: ['Start from the goal: the contest begins at 2:00 pm.', 'Undo the lab set-up: 2:00 − 1 hour = 1:00 pm.', 'Undo registration: 1:00 − 45 minutes = 12:15 pm. Registration must start at 12:15 pm.'],
    },
  },
  {
    id: 'close-the-gap',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'towers',
    title: 'Means-ends analysis',
    concept: 'Close the gap',
    intro: ['Look at where you are and where you want to be. Find the biggest gap between them. Set a small goal that closes it. Then look again.', 'This is called **means-ends analysis**. We will use it on a famous puzzle, the Tower of Hanoi.'],
    task: ['Move all three disks from rod A to rod C. Press a rod to pick up its top disk, then press another rod to put it down.', '**Two rules:** move one disk at a time, and never put a bigger disk on a smaller one.', 'If you get stuck, press **Show me**.'],
    learned: ['Means-ends analysis: compare now with the goal, find the biggest gap, and close it with a small goal. Repeat.', 'In the puzzle, the small goals were: free the big disk, move it to C, then bring the others.', 'With n disks, the fewest moves is 2ⁿ − 1. For 3 disks, that is 7.'],
    quiz: [
      {
        ask: 'What do you do first in means-ends analysis?',
        options: [
          { text: 'Compare where you are with where you want to be', why: 'Yes. You must see the gap before you can close it.', right: true },
          { text: 'Try things in any order', why: 'That is closer to trial and error.' },
        ],
      },
      {
        local: true,
        ask: 'What is the fewest moves for 4 disks?',
        options: [
          { text: '8', why: 'Use the formula 2ⁿ − 1. For 4 disks, 2⁴ is 16.' },
          { text: '15', why: 'Yes. 2⁴ − 1 = 16 − 1 = 15.', right: true },
          { text: '16', why: 'Close. Remember to take away 1.' },
        ],
      },
    ],
    exam: {
      question: 'Your department will hold a tech fest in four weeks. Explain how you would plan it using means-ends analysis.',
      marks: 6,
      points: ['Current state: no venue, no money, no team. Goal state: the fest runs well on the day.', 'Find the gaps: venue, money, events, volunteers, publicity.', 'Take the biggest gap first. Money and venue come first, because the other work depends on them.', 'Set a small goal for each gap: get the budget approved, book the hall, fix the events, form teams, put up posters.', 'After each small goal, compare with the final goal again and pick the next gap.', 'Stop when there is no gap left.'],
    },
  },
  {
    id: 'go-back-and-try-again',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'maze',
    title: 'Backtracking',
    concept: 'Go back, try another way',
    intro: ['When you have choices, pick one and keep going. If you reach a dead end, go back to your last choice and pick something else.', 'This is called **backtracking**.'],
    task: ['Find the way out of the maze. Press a room next to you to walk into it.', 'At a dead end, press **Go back**.'],
    learned: ['Backtracking: choose, go on, and undo the last choice when you get stuck.', 'Go back only as far as the last place that still has a new choice.', 'It is used for mazes and Sudoku.'],
    quiz: [
      {
        ask: 'You reach a dead end. Where do you go?',
        options: [
          { text: 'All the way back to the start', why: 'That wastes work. The last choice may still have another path.' },
          { text: 'Back to the last place with a choice you have not tried', why: 'Yes. You undo as little as possible.', right: true },
        ],
      },
      {
        ask: 'How is backtracking different from trial and error?',
        options: [
          { text: 'It undoes only the last choice and keeps the earlier ones', why: 'Yes. In trial and error, each try is a fresh one.', right: true },
          { text: 'It never makes a wrong choice', why: 'It does. The point is that it can undo it.' },
        ],
      },
    ],
    exam: {
      question: 'Explain how backtracking can be used to solve a Sudoku puzzle.',
      marks: 3,
      points: ['Find an empty box and write a number that breaks no rule.', 'Move to the next empty box and do the same.', 'If no number fits, go back to the last box you filled, change its number, and go on. Repeat until the grid is full.'],
    },
  },
  {
    id: 'choose-a-strategy',
    module: 1,
    topic: 'Problem-solving strategies',
    kind: 'sort',
    title: 'Choosing a strategy',
    concept: 'Which way fits?',
    intro: ['You now know four main ways to solve a problem. No single one is best for everything.', 'If you know more than one, you can pick a good one, and switch when it does not work.'],
    task: ['Read the card. Which way of solving is being used? Press the button for your answer.'],
    sort: {
      title: 'Match the strategy',
      groups: ['Trial and error', 'Heuristic', 'Means-ends analysis', 'Backtracking'],
      cards: [
        { text: 'You have 5 chargers. You plug in each one until your phone charges.', group: 0, why: 'You try each option and rule out the ones that fail.', hint: 'You are just testing the options one by one.' },
        { text: 'You are late, so you join the shortest line in the canteen.', group: 1, why: '“The shortest line is the fastest” is a quick rule. It is often right, but not always.', hint: 'You used one quick rule to decide.' },
        { text: 'You fill in a Sudoku. A number causes a clash, so you rub it out and try another.', group: 3, why: 'You undo the last choice and try a different one.', hint: 'You undid your last choice. Which way does that?' },
        { text: 'You want to run 5 km but can only run 2. You plan to reach 3 km first, then 4.', group: 2, why: 'You compare now with the goal, and close the gap with small goals.', hint: 'There is a gap between now and the goal, and small goals to close it.' },
        { text: 'You walk into a dead end in a maze, so you return to the last turn and go the other way.', group: 3, why: 'You go back to the last choice and pick another path.', hint: 'You went back to your last choice.' },
        { text: 'You plan a family trip. First you fix the budget, then the tickets, then the hotel.', group: 2, why: 'Each small goal closes one gap between “no plan” and “ready to go”.', hint: 'Each step is a small goal that brings you closer to the final one.' },
      ],
      done: 'Well done. In the exam, name the strategy **and** say why it fits.',
    },
    learned: ['Few options and no clue: trial and error.', 'Need a quick, good answer: a heuristic.', 'A big goal with clear gaps: means-ends analysis.', 'A chain of choices that can go wrong: backtracking.'],
    quiz: [
      {
        ask: 'Why should you know more than one strategy?',
        options: [
          { text: 'You can switch when one does not work', why: 'Yes. Different problems need different ways.', right: true },
          { text: 'You must use all of them on every problem', why: 'Usually one good fit is enough.' },
        ],
      },
    ],
    exam: {
      question: 'Name the best strategy for each and say why: (a) finding which of 4 keys opens a cupboard, (b) planning a family trip on a fixed budget.',
      marks: 6,
      points: ['(a) Trial and error.', 'There are only 4 keys, so at most 4 tries are needed. Each failed key is ruled out.', '(b) Means-ends analysis.', 'Now: no plan. Goal: a complete trip within the budget.', 'Close the gaps with small goals: choose the place, book tickets, book a room, plan each day.', 'After each one, compare the money spent with the budget.'],
    },
  },
];

const process: Lesson[] = [
  {
    id: 'inside-a-computer',
    module: 1,
    topic: 'Problem-solving process',
    kind: 'computer',
    title: 'How a computer runs a program',
    concept: 'Inside a computer',
    intro: [
      'A computer takes **input**, works on it, and gives **output**.',
      'The program and its data wait in **memory**. The **CPU** does the work. It takes one instruction at a time.',
      'Inside the CPU, the **control unit** decides what to do, the **ALU** does the maths, and **registers** hold the values in use right now.',
    ],
    task: ['Watch the computer add two numbers. Press **Next step**, or press play.', 'It will stop and ask you what comes next.'],
    learned: ['For each instruction: fetch it, decode it, execute it, and store the result.', '`PC` holds the address of the next instruction. `IR` holds the current instruction. `ACC` holds the result of the maths.', 'Keeping the program and the data in the same memory is called the **Von Neumann model**.'],
    quiz: [
      {
        ask: 'Which part of the CPU adds two numbers?',
        options: [
          { text: 'The ALU', why: 'Yes. ALU means arithmetic and logic unit. It does maths and comparisons.', right: true },
          { text: 'The control unit', why: 'It decides what to do, but it does not do the maths.' },
          { text: 'The memory', why: 'Memory only keeps the program and the data.' },
        ],
      },
      {
        local: true,
        ask: 'What is the correct order?',
        options: [
          { text: 'Decode, fetch, execute, store', why: 'The CPU cannot understand an instruction before it gets it.' },
          { text: 'Fetch, decode, execute, store', why: 'Yes. Get it, understand it, do it, save the result.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Explain the instruction cycle of a computer.',
      marks: 3,
      points: ['Fetch: the CPU gets the next instruction from memory. The PC holds its address.', 'Decode: the control unit works out what the instruction means.', 'Execute and store: the CPU does the work, using the ALU for maths, and saves the result. Then the cycle repeats for the next instruction.'],
    },
  },
  {
    id: 'six-steps',
    module: 1,
    topic: 'Problem-solving process',
    kind: 'six-steps',
    title: 'The six problem-solving steps',
    concept: 'Six steps to a program',
    intro: ['Good programmers do not start by typing code. They follow six steps, from understanding the problem to checking the answer.', 'We will use them to find the area of a triangle.'],
    task: ['Put the six steps in the right order. Press the step that should come next.'],
    learned: ['Understand, model, algorithm, program, test, evaluate.', 'Understanding means knowing the input, the output, and the work in between.', 'The model is usually a formula.'],
    quiz: [
      {
        ask: 'In which step do you find the formula?',
        options: [
          { text: 'Formulate a model', why: 'Yes. The model says how to get from the input to the output.', right: true },
          { text: 'Test the program', why: 'By then the formula is already in your program.' },
          { text: 'Understand the problem', why: 'Here you only find out what goes in and what should come out.' },
        ],
      },
      {
        ask: 'Your program gives a wrong answer in testing. What now?',
        options: [
          { text: 'Go back, find the mistake in the program or the algorithm, and fix it', why: 'Yes. Then test it again.', right: true },
          { text: 'Go on to the next step', why: 'A wrong program has to be fixed first.' },
        ],
      },
    ],
    exam: {
      question: 'Show the six problem-solving steps for finding the area of a circle.',
      marks: 6,
      points: ['Understand the problem: the input is the radius r. The output is the area.', 'Formulate a model: area = 3.14 × r × r.', 'Develop an algorithm: Start. Read r. Set area = 3.14 × r × r. Print area. Stop.', 'Write the program: `r = float(input())`, then `print(3.14 * r * r)`', 'Test the program: r = 1 should give 3.14, and r = 0 should give 0.', 'Evaluate the solution: check that the answer makes sense, and that it solves the problem we were asked.'],
    },
  },
];

const python: Lesson[] = [
  {
    id: 'print-a-message',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'print() and text',
    concept: 'Show text on the screen',
    intro: ['`print()` shows something on the screen.', 'When you want to show text, put it inside quotes.'],
    example: 'print("Good morning")',
    exampleShows: 'Good morning',
    task: ['Write one line of code that shows this word:'],
    shows: 'Hello',
    hint: 'Copy the example, then change the words inside the quotes.',
    starter: '# Type your code below\n\n',
    cases: [{ expected: 'Hello' }],
    learned: ['`print()` shows something on the screen.', 'Text always goes inside quotes.', 'A line that starts with `#` is a comment. It is a note for people, and Python skips it.', 'Python runs your code one line at a time, from top to bottom.'],
    quiz: [
      {
        ask: 'Which line shows Good night on the screen?',
        options: [
          { text: '`print(Good night)`', why: 'The quotes are missing, so Python does not know this is text.' },
          { text: '`print("Good night")`', why: 'Yes. The text is inside quotes, and `print` is in small letters.', right: true },
          { text: '`Print("Good night")`', why: 'Python only knows `print` with a small p.' },
        ],
      },
      {
        ask: 'What does this show?',
        code: '# print("Tea")\nprint("Coffee")',
        options: [
          { text: 'Coffee', why: 'Yes. The first line starts with `#`, so Python skips it.', right: true },
          { text: 'Tea, then Coffee', why: 'The first line starts with `#`. What does Python do with it?' },
        ],
      },
    ],
    exam: {
      question: 'What is the difference between a compiler and an interpreter?',
      marks: 3,
      points: ['A compiler translates the whole program first, and then it runs. Example: C.', 'An interpreter translates and runs the program one line at a time. Example: Python.', 'A compiler shows errors after checking the whole program. An interpreter stops at the line with the error.'],
    },
  },
  {
    id: 'use-variables',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'Variables',
    concept: 'Give a value a name',
    intro: ['A variable is a name for a value. You can use the name instead of the value.', 'In Python, `*` means multiply.'],
    example: 'length = 5\nwidth = 2\nprint(length * width)',
    exampleShows: '10',
    task: ['One pen costs 10 rupees, and you buy 3. The code already has these as `price` and `quantity`.', 'Multiply them and print the total. You should see:'],
    shows: '30',
    hint: 'Look at the last line of the example. Do the same with `price` and `quantity`.',
    starter: 'price = 10\nquantity = 3\n\n# Print the total below\n\n',
    cases: [{ expected: '30' }],
    advise: (code, output, expected) => output === expected && !uses(code, ['price', 'quantity'])
      ? '30 is correct, but you worked it out yourself. Let Python do it with `price * quantity`. Then it still works if the price changes.'
      : undefined,
    learned: ['A variable is a name for a value.', 'If the value changes, the rest of the code still works.', 'A name can have letters, digits and `_`. It cannot start with a digit, have a space, or be a Python word like `for`.'],
    quiz: [
      {
        ask: 'What does this show?',
        code: 'price = 5\nprice = 8\nprint(price)',
        options: [
          { text: '5', why: 'That was the first value. The second line replaced it.' },
          { text: '8', why: 'Yes. A variable keeps only its newest value.', right: true },
          { text: '13', why: 'Python does not add them. The new value replaces the old one.' },
        ],
      },
      {
        ask: 'Which name is allowed for a variable?',
        options: [
          { text: '`2nd_mark`', why: 'A name cannot start with a digit.' },
          { text: '`total marks`', why: 'A name cannot have a space. Use `total_marks`.' },
          { text: '`total_marks`', why: 'Yes. Letters and `_` are fine.', right: true },
          { text: '`for`', why: '`for` already has a meaning in Python. Words like this are called keywords.' },
        ],
      },
    ],
    exam: {
      question: 'What is a variable in Python? Write the rules for naming one.',
      marks: 3,
      points: ['A variable is a name that refers to a value. It is created when you first give it a value: `age = 18`', 'A name can use letters, digits and `_`, but it cannot start with a digit.', 'A name cannot have spaces or be a keyword. Capital letters matter: `Age` and `age` are different.'],
    },
  },
  {
    id: 'kinds-of-values',
    module: 1,
    topic: 'Python basics',
    kind: 'sort',
    title: 'Data types',
    concept: 'int, float, str and bool',
    intro: [
      'Every value in Python has a type.',
      '`int` is a whole number. `float` is a number with a decimal point. `str` is text, which always has quotes. `complex` is a number with a `j` part.',
    ],
    task: ['Look at the value on the card. What is its type? Press the button for your answer.'],
    sort: {
      title: 'Find the type',
      groups: ['`int`', '`float`', '`str`', '`complex`'],
      cards: [
        { text: '`25`', group: 0, why: 'It is a whole number.', hint: 'It has no decimal point and no quotes.' },
        { text: '`"25"`', group: 2, why: 'The quotes make it text, even though it looks like a number.', hint: 'Look at the quotes.' },
        { text: '`3.5`', group: 1, why: 'It has a decimal point.', hint: 'Look at the decimal point.' },
        { text: '`"Kerala"`', group: 2, why: 'It is text inside quotes.', hint: 'Look at the quotes.' },
        { text: '`4.0`', group: 1, why: 'It has a decimal point, so it is a `float`, even though the part after the point is 0.', hint: 'It equals 4, but look at how it is written.' },
        { text: '`-7`', group: 0, why: 'Whole numbers can be below zero too.', hint: 'It is below zero, but does it have a decimal point?' },
        { text: '`2+3j`', group: 3, why: 'The `j` part makes it a complex number.', hint: 'Look at the letter `j`.' },
      ],
      done: 'All sorted. If you are not sure of a type, ask Python: `print(type(4.0))`',
    },
    learned: ['`int`: whole number. `float`: has a decimal point. `str`: text in quotes. `complex`: has a `j` part.', '`type()` tells you the type of a value.', '`int()`, `float()` and `str()` change a value from one type to another.'],
    quiz: [
      {
        ask: 'What does `int(2.8)` give?',
        options: [
          { text: '3', why: '`int()` does not round. It drops everything after the point.' },
          { text: '2', why: 'Yes. `int()` just drops the part after the point.', right: true },
          { text: '2.8', why: 'An `int` cannot have a decimal point.' },
        ],
      },
      {
        ask: 'What does `"2" + "3"` give?',
        options: [
          { text: '5', why: 'The quotes make both of them text, so Python does not add them as numbers.' },
          { text: '"23"', why: 'Yes. With text, `+` joins the two pieces.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What are the basic data types in Python? Give an example of each.',
      marks: 3,
      points: ['Numbers: `int` for whole numbers like `10`, `float` for decimals like `3.5`, and `complex` like `2+3j`', 'Text: `str`, like `"hello"`', 'True or false: `bool`, which is `True` or `False`'],
    },
  },
  {
    id: 'ask-for-a-number',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'input() and int()',
    concept: 'Let the user type a number',
    intro: ['`input()` waits for the user to type something.', 'Python treats what they type as text. `int()` turns it into a whole number, so you can do maths with it.'],
    example: 'age = int(input("Your age? "))\nprint(age + 1)',
    exampleShows: 'Your age? 18\n19',
    task: ['Ask the user for a number, then print double that number.', 'If the user types 4, the answer is:'],
    shows: '8',
    hint: 'Start with `number = int(input())`. On the next line, print `number * 2`.',
    starter: '# Ask for a number, then print double\n\n',
    sampleInput: '4',
    cases: [{ input: '4', expected: '8' }, { input: '10', expected: '20' }],
    advise: (code, output, expected) => {
      if (output === expected) return;
      if (Number(output) * 2 === Number(expected)) return 'You printed the number itself. Multiply it by 2 first.';
      if (output.length % 2 === 0 && output.slice(output.length / 2).repeat(2) === output && !/\bint\s*\(/.test(code)) {
        return 'Python treated the number as text, so it wrote it twice. Put `int()` around `input()` to turn it into a number.';
      }
      if (!/\binput\s*\(/.test(code)) return 'Your answer is always the same. Use `input()` to get the number the user types.';
    },
    learned: ['`input()` gets what the user types.', '`int()` turns it into a whole number. Use `float()` for decimals.', 'Most programs do three things: take input, work on it, show output.'],
    quiz: [{
      ask: 'The user types 5. What does this show?',
      code: 'n = input()\nprint(n + n)',
      options: [
        { text: '10', why: 'It would, if the code used `int()`. Without it, the 5 is text.' },
        { text: '55', why: 'Yes. Without `int()`, the 5 is text, so Python joins the two together.', right: true },
      ],
    }],
    exam: {
      question: 'Write a Python program to read two numbers and print their sum.',
      marks: 3,
      points: ['Read the first number: `a = int(input())`', 'Read the second number: `b = int(input())`', 'Add and show them: `print(a + b)`'],
    },
  },
  {
    id: 'print-many-things',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'print() with sep and end',
    concept: 'Print many things',
    intro: ['You can give `print()` many things, with commas between them. It puts a space between each one.', 'To put something else between them, add `sep=` at the end.'],
    example: 'print("tea", "coffee", "milk", sep=" / ")',
    exampleShows: 'tea / coffee / milk',
    task: ['The code already has a `day`, a `month` and a `year`. Print them as a date, with a `-` between them:'],
    shows: '15-8-1947',
    hint: 'Write `print(day, month, year, sep=...)` and put `"-"` in place of the dots.',
    starter: 'day = 15\nmonth = 8\nyear = 1947\n\n# Print the date below\n\n',
    cases: [{ expected: '15-8-1947' }],
    advise: (code, output, expected) => {
      if (output === expected) {
        return uses(code, ['day', 'month', 'year']) ? undefined : 'That is the right date, but you typed it yourself. Use `day`, `month` and `year` in `print()`.';
      }
      if (output === '15 8 1947') return 'Python put spaces between them. Add `sep="-"` at the end, before the closing bracket.';
      if (output === '15 8 1947 -') return 'Python printed the `-` as one more thing. Write `sep="-"` so it goes between them.';
      if (output === '15 - 8 - 1947') return 'There are extra spaces. Remove the `"-"` pieces and add `sep="-"` at the end.';
      if (output === String(15 - 8 - 1947)) return 'Python took the numbers away from each other. Put commas between the names, and add `sep="-"` at the end.';
    },
    learned: ['Commas in `print()` separate the things to show.', '`sep` sets what goes between them. If you leave it out, it is a space.', '`end` sets what goes after the last one. If you leave it out, it is a new line.'],
    quiz: [
      {
        ask: 'What does this show?',
        code: 'print("Hi", end="!")\nprint("Bye")',
        options: [
          { text: 'Hi!Bye', why: 'Yes. `end="!"` puts a `!` there instead of a new line.', right: true },
          { text: 'Hi, then Bye on a new line', why: '`end="!"` replaces the new line, so Bye stays on the same line.' },
        ],
      },
      {
        ask: 'What does `\\n` do inside text, like `print("Hi\\nBye")`?',
        options: [
          { text: 'It shows `\\n` on the screen', why: 'Python gives `\\n` a special meaning.' },
          { text: 'It starts a new line', why: 'Yes. Hi and Bye appear on two lines. Codes like this are called escape sequences.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Explain `sep` and `end` in the `print()` function, with an example of each.',
      marks: 3,
      points: ['`sep` is what `print()` puts between items. It is a space if you do not set it.', 'Example: `print(1, 2, 3, sep="-")` shows 1-2-3.', '`end` is what `print()` puts at the end. It is a new line if you do not set it. Example: `print("Hi", end="!")` shows Hi! and stays on the same line.'],
    },
  },
  {
    id: 'divide-and-remainder',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'Division: // and %',
    concept: 'Divide, and what is left',
    intro: ['Share 17 sweets among 5 friends. Each gets 3, and 2 are left.', '`//` tells you how many each one gets. `%` tells you how many are left.'],
    example: 'print(17 // 5)\nprint(17 % 5)',
    exampleShows: '3\n2',
    task: ['Ask the user for a number of minutes. Print the full hours, then the minutes left, on two lines.', 'If the user types 85, that is 1 hour and 25 minutes:'],
    shows: '1\n25',
    hint: 'One hour is 60 minutes. Read the number with `m = int(input())`, print `m // 60`, then do the same with `%`.',
    starter: '# Ask for the minutes\n\n\n# Print the hours, then the minutes left\n\n',
    sampleInput: '85',
    cases: [{ input: '85', expected: '1\n25' }, { input: '200', expected: '3\n20' }],
    advise: (code, output, expected) => {
      if (output === expected) return;
      const [hours, left] = expected.split('\n');
      if (output.trim().split(/\s+/).join('\n') === expected) return 'The numbers are right. Put each one on its own line by using two `print()` lines.';
      if (output === `${left}\n${hours}`) return 'The order is wrong. Print the hours first, then the minutes left.';
      if (/\d\.\d/.test(output)) return '`/` gives a decimal number. Use `//` to get only the full hours.';
      if (output === hours) return 'The hours are right. Now print the minutes left, using `%`.';
      if (output === left) return 'The minutes left are right. Print the hours before them, using `//`.';
      if (!/\binput\s*\(/.test(code)) return 'Your answer is always the same. Use `input()` to get the minutes.';
    },
    learned: ['`/` divides and always gives a decimal: `7 / 2` is `3.5`.', '`//` divides and drops the part after the point: `7 // 2` is `3`.', '`%` gives what is left over: `7 % 2` is `1`.', '`**` means power: `2 ** 3` is `8`.'],
    quiz: [
      {
        ask: 'What does `20 % 6` give?',
        options: [
          { text: '3', why: 'That is `20 // 6`. The `%` asks what is left over.' },
          { text: '2', why: 'Yes. 6 goes into 20 three times, which is 18, and 2 is left.', right: true },
          { text: '3.33', why: 'That is close to `20 / 6`. The `%` asks what is left over.' },
        ],
      },
      {
        ask: 'What does this show?',
        code: 'x = 10\nx += 5\nprint(x)',
        options: [
          { text: '15', why: 'Yes. `x += 5` is a short way to write `x = x + 5`.', right: true },
          { text: '5', why: '`+=` adds to the old value. It does not replace it.' },
        ],
      },
    ],
    exam: {
      question: 'Write a Python program to reverse a three-digit number without using a loop.',
      marks: 3,
      points: ['Read the number: `n = int(input())`', 'Take out each digit: `last = n % 10`, `middle = n // 10 % 10`, `first = n // 100`', 'Build it the other way round: `print(last * 100 + middle * 10 + first)`. For 123, this shows 321.'],
    },
  },
  {
    id: 'what-goes-first',
    module: 1,
    topic: 'Python basics',
    kind: 'expression',
    title: 'Operator precedence',
    concept: 'What goes first?',
    intro: ['Python does not just read a sum from left to right. Some operators go before others. This is called **precedence**.', 'The list next to the puzzle shows the order. The top one goes first.'],
    task: ['Press the operator that Python works out first. Keep going until one value is left.'],
    puzzle: {
      order: ['( )', '**', '*   /   //   %', '+   -'],
      rounds: [
        { tokens: ['2', '+', '3', '*', '4'], after: 'Multiplying went before adding, so the answer is 14 and not 20.' },
        { tokens: ['(', '2', '+', '3', ')', '*', '4'], after: 'The same numbers, but brackets changed the order.' },
        { tokens: ['10', '-', '4', '+', '3'], after: '`-` and `+` are on the same level, so we went from left to right.' },
        { tokens: ['20', '-', '8', '//', '2', '**', '2'], after: 'Power first, then divide, then take away.' },
        { tokens: ['2', '**', '3', '**', '2'], after: 'This one is special. `**` goes from **right to left**. It is a favourite in exams.' },
      ],
    },
    learned: ['The order is: brackets, then `**`, then `*` `/` `//` `%`, then `+` `-`.', 'On the same level, go from left to right.', '`**` is the exception. It goes from right to left.', 'If you are not sure, use brackets.'],
    quiz: [
      {
        ask: 'What is `10 - 2 * 3`?',
        options: [
          { text: '4', why: 'Yes. `2 * 3` is 6, and then `10 - 6` is 4.', right: true },
          { text: '24', why: 'You took away first. `*` goes before `-`.' },
        ],
      },
      {
        ask: 'What is `(50 - 5 * 6) // 4`?',
        options: [
          { text: '5', why: 'Yes. `5 * 6` is 30, `50 - 30` is 20, and `20 // 4` is 5.', right: true },
          { text: '67', why: 'Inside the brackets, `*` still goes before `-`.' },
        ],
      },
    ],
    exam: {
      question: 'Work out each one, showing the steps: (a) `2 + 3 * 4 ** 2` (b) `10 // 3 ** 2 + 5 % 3` (c) `2 ** 2 ** 3`',
      marks: 3,
      points: ['(a) `4 ** 2` is 16, `3 * 16` is 48, `2 + 48` is **50**.', '(b) `3 ** 2` is 9, `10 // 9` is 1, `5 % 3` is 2, `1 + 2` is **3**.', '(c) `**` goes from right to left. `2 ** 3` is 8, and `2 ** 8` is **256**.'],
    },
  },
  {
    id: 'true-or-false',
    module: 1,
    topic: 'Python basics',
    kind: 'expression',
    title: 'Relational and logical operators',
    concept: 'Comparing values',
    intro: [
      'When you compare two values, Python answers `True` or `False`. For example, `5 > 3` is `True`.',
      '`==` asks “are they equal?” and `!=` asks “are they different?”',
      'You can join answers. `and` is true when **both** sides are true. `or` is true when **at least one** side is true. `not` flips the answer.',
    ],
    task: ['Press the operator that Python works out first. Keep going until only `True` or `False` is left.'],
    puzzle: {
      order: ['+   -   *   /', '>   <   >=   <=   ==   !=', 'not', 'and', 'or'],
      rounds: [
        { tokens: ['4', '+', '1', '>', '3'], after: 'Maths goes first, then the comparison.' },
        { tokens: ['not', '5', '==', '3'], after: 'The comparison gave False, and `not` flipped it to True.' },
        { tokens: ['8', '>', '5', 'and', '2', '>', '6'], after: 'One side is false, so `and` gives False.' },
        { tokens: ['True', 'or', 'False', 'and', 'False'], after: '`and` goes before `or`, just like `*` goes before `+`.' },
      ],
    },
    learned: ['Comparing gives `True` or `False`.', 'The order is: maths, then comparing, then `not`, then `and`, then `or`.', '`=` gives a value to a variable. `==` checks if two values are equal.', '`in` checks if something is inside something else: `"a" in "tea"` is `True`. `is` checks if two names mean the very same object.'],
    quiz: [
      {
        ask: 'What is `(5 > 3) and (8 < 6) or (7 == 7)`?',
        options: [
          { text: 'True', why: 'Yes. `True and False` is False. Then `False or True` is True.', right: true },
          { text: 'False', why: 'The `and` part is False, but look at the `or` part after it.' },
        ],
      },
      {
        ask: 'What is the difference between `=` and `==`?',
        options: [
          { text: 'They mean the same', why: 'They do very different jobs.' },
          { text: '`=` gives a value, and `==` compares two values', why: 'Yes. `x = 5` sets x. `x == 5` asks if x is 5.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write the output of any three comparison operators using a = 5 and b = 3.',
      marks: 3,
      points: ['`a > b` gives `True`, because 5 is greater than 3.', '`a == b` gives `False`, because they are not equal.', '`a != b` gives `True`, because they are different.'],
    },
  },
  {
    id: 'use-math-tools',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'The math module',
    concept: 'Borrow maths tools',
    intro: ['Python keeps extra tools in **modules**. The `math` module has maths tools, like square root.', 'Write `import math` once at the top. Then use a tool with `math.` before its name.'],
    example: 'import math\nprint(math.sqrt(25))',
    exampleShows: '5.0',
    task: ['A garden is a square. Ask the user for its area, then print the length of one side.', 'The side is the square root of the area. If the user types 144, the answer is:'],
    shows: '12.0',
    hint: 'Write `import math`, then `area = int(input())`, then print `math.sqrt(area)`.',
    starter: '# Bring in the math module\n\n\n# Ask for the area, then print one side\n\n',
    sampleInput: '144',
    cases: [{ input: '144', expected: '12.0' }, { input: '49', expected: '7.0' }],
    advise: (code, output, expected) => {
      if (output === expected) return;
      if (`${output}.0` === expected) return 'The number is right. Print what `math.sqrt()` gives you as it is, without `int()`.';
      if (!/\binput\s*\(/.test(code)) return 'Your answer is always the same. Use `input()` to get the area.';
      if (!/sqrt/.test(code)) return 'Use `math.sqrt()` to get the square root.';
    },
    learned: ['`import math` lets you use the maths tools.', '`math.sqrt(x)`: square root. `math.pi`: 3.14159…', '`math.ceil(x)` goes up to the next whole number. `math.floor(x)` goes down.', '`math.factorial(5)` is 120. `math.gcd(12, 18)` is 6.'],
    quiz: [
      {
        ask: 'One bus holds 40 students. 90 students need `90 / 40 = 2.25` buses. Which tool gives the real number of buses?',
        options: [
          { text: '`math.floor(2.25)`', why: 'That gives 2 buses, and some students would be left behind.' },
          { text: '`math.ceil(2.25)`', why: 'Yes. It goes up to 3, so everyone gets a seat.', right: true },
        ],
      },
      {
        ask: 'What is wrong here?',
        code: 'print(math.sqrt(16))',
        options: [
          { text: '`import math` is missing', why: 'Yes. Python does not know `math` until you import it.', right: true },
          { text: '16 has no square root', why: 'It does: 4. Look for a missing line.' },
        ],
      },
    ],
    exam: {
      question: 'The area of a circle is given. Write a Python program to find its radius using the math module.',
      marks: 3,
      points: ['Area = π × r × r, so r is the square root of area ÷ π.', 'Bring in the module and read the area: `import math`, then `area = float(input())`', 'Work it out and show it: `print(math.sqrt(area / math.pi))`'],
    },
  },
  {
    id: 'work-with-bits',
    module: 1,
    topic: 'Python basics',
    kind: 'bits',
    title: 'Bitwise operators',
    concept: 'Work with bits',
    intro: [
      'A computer stores every number as 1s and 0s, called **bits**. Each place is worth double the one on its right: 8, 4, 2, 1.',
      'So 5 is `0101`, because 4 + 1 = 5.',
      'Bitwise operators work on two numbers one column at a time.',
    ],
    task: ['Fill in the answer row. Press a bit to switch it between 0 and 1, then press **Check**.'],
    learned: ['`&` (and): 1 when both bits are 1.', '`|` (or): 1 when at least one bit is 1.', '`^` (xor): 1 when the bits are different.', '`<<` moves the bits left, and `>>` moves them right. One place left doubles the number.', '`~x` flips every bit. The answer is always `-(x + 1)`, so `~5` is `-6`.'],
    quiz: [
      {
        ask: 'What is `2 & 3`? In bits, that is `10 & 11`.',
        options: [
          { text: '2', why: 'Yes. Only the left column has two 1s, so the answer is `10`, which is 2.', right: true },
          { text: '3', why: 'That is `2 | 3`. The `&` needs a 1 in both rows.' },
          { text: '5', why: 'That is `2 + 3`. The `&` works on bits.' },
        ],
      },
      {
        ask: 'What is `8 >> 1`?',
        options: [
          { text: '16', why: 'That is `8 << 1`. Moving right makes the number smaller.' },
          { text: '4', why: 'Yes. `1000` becomes `0100`, which is 4.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Write the output of any three bitwise operators using a = 2 and b = 3.',
      marks: 3,
      points: ['In bits, a is `10` and b is `11`.', '`a & b` is `10`, which is 2. `a | b` is `11`, which is 3.', '`a ^ b` is `01`, which is 1.'],
    },
  },
  {
    id: 'find-the-bug',
    module: 1,
    topic: 'Python basics',
    kind: 'code',
    title: 'Testing and debugging',
    concept: 'Find the bug',
    intro: ['A mistake in a program is called a **bug**. Finding and fixing it is called **debugging**.', 'To find a bug, test with numbers where you already know the answer. The average of 4 and 8 is 6.'],
    task: ['This program should print the average of two numbers, but it has a bug. Press **Run** to see what it shows for 4 and 8.', 'Then fix the code so that it shows:'],
    shows: '6.0',
    hint: 'Look at the line with `average`. Which goes first, `+` or `/`? Brackets can change that.',
    starter: 'a = int(input())\nb = int(input())\naverage = a + b / 2\nprint(average)\n',
    sampleInput: '4\n8',
    cases: [{ input: '4\n8', expected: '6.0' }, { input: '10\n5', expected: '7.5' }],
    advise: (code, output, expected) => {
      if (output === expected) return;
      if (/a\s*\+\s*b\s*\/\s*2/.test(code)) return '`/` goes before `+`, so Python only halves `b`. Put brackets around the part that should go first.';
      if (/\/\/\s*2/.test(code)) return '`//` drops the part after the point. Use `/`.';
      if (!/\binput\s*\(/.test(code)) return 'Your answer is always the same. Keep the two `input()` lines.';
    },
    learned: ['A bug is a mistake that makes a program give a wrong answer.', 'Test with numbers where you already know the answer.', 'Test more than once, with different numbers.', 'A program can run without any error and still be wrong.'],
    quiz: [
      {
        ask: 'A program runs with no error message. Is it correct?',
        options: [
          { text: 'Yes, always', why: 'Our average program had no error message, but its answer was wrong.' },
          { text: 'Not always. We still have to test it', why: 'Yes. Python cannot know what you wanted. Only testing shows that.', right: true },
        ],
      },
    ],
    exam: {
      question: 'What is a bug? What is debugging? How does testing help?',
      marks: 3,
      points: ['A bug is a mistake that makes a program give wrong results.', 'Debugging is finding that mistake and fixing it.', 'Testing runs the program with inputs whose answers we already know. A different answer tells us there is a bug.'],
    },
  },
];

export const module1: Lesson[] = [...strategies, ...process, ...python];
