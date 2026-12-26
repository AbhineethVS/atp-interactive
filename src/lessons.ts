// Text in backticks is shown as code.

export type PythonCase = { input?: string; expected: string };
export type Question = { ask: string; code?: string; options: { text: string; why: string; right?: true }[] };

type Base = {
  id: string;
  module: number;
  title: string;
  concept: string;
  intro: string[];
  example?: string;
  task: string[];
  learned: string[];
  quiz: Question[];
  exam?: { question: string; marks: number; points: string[] };
};

export type CodeLesson = Base & {
  kind: 'code';
  shows: string;
  hint: string;
  starter: string;
  cases: readonly [PythonCase, ...PythonCase[]];
  sampleInput?: string;
  /** Advice for a mistake that is specific to this exercise. */
  advise?: (code: string, output: string, expected: string) => string | undefined;
};

export type ActivityLesson = Base & { kind: 'trace' | 'flowchart' | 'greedy' };
export type Lesson = CodeLesson | ActivityLesson;

/** Code without comments, text in quotes, or the lines that set the given names. */
function uses(code: string, names: string[]) {
  const rest = code
    .replace(/#.*$/gm, '')
    .replace(/"[^"\n]*"|'[^'\n]*'/g, '')
    .replace(new RegExp(`^\\s*(${names.join('|')})\\s*=(?!=)[^=].*$`, 'gm'), '');
  return names.every((name) => new RegExp(`\\b${name}\\b`).test(rest));
}

export const lessons: readonly Lesson[] = [
  {
    id: 'print-a-message',
    module: 1,
    kind: 'code',
    title: 'Print a message',
    concept: 'Show text on the screen',
    intro: ['`print()` shows something on the screen.', 'When you want to show text, put it inside quotes.'],
    example: 'print("Good morning")',
    task: ['Write one line of code that shows this word:'],
    shows: 'Hello',
    hint: 'Copy the example, then change the words inside the quotes.',
    starter: '# Type your code below\n\n',
    cases: [{ expected: 'Hello' }],
    learned: ['`print()` shows something on the screen.', 'Text always goes inside quotes.'],
    quiz: [{
      ask: 'Which line shows Good night on the screen?',
      options: [
        { text: '`print(Good night)`', why: 'The quotes are missing, so Python does not know this is text.' },
        { text: '`print("Good night")`', why: 'Yes. The text is inside quotes, and `print` is in small letters.', right: true },
        { text: '`Print("Good night")`', why: 'Python only knows `print` with a small p.' },
      ],
    }],
  },
  {
    id: 'use-variables',
    module: 1,
    kind: 'code',
    title: 'Use variables',
    concept: 'Give a value a name',
    intro: ['A variable is a name for a value. You can use the name instead of the value.', 'In Python, `*` means multiply.'],
    example: 'length = 5\nwidth = 2\nprint(length * width)',
    task: ['One pen costs 10 rupees, and you buy 3. The code already has these as `price` and `quantity`.', 'Multiply them and print the total. You should see:'],
    shows: '30',
    hint: 'Look at the last line of the example. Do the same with `price` and `quantity`.',
    starter: 'price = 10\nquantity = 3\n\n# Print the total below\n\n',
    cases: [{ expected: '30' }],
    advise: (code, output, expected) => output === expected && !uses(code, ['price', 'quantity'])
      ? '30 is correct, but you worked it out yourself. Let Python do it with `price * quantity`. Then it still works if the price changes.'
      : undefined,
    learned: ['A variable is a name for a value.', 'If the value changes, the rest of the code still works.'],
    quiz: [{
      ask: 'What does this show?',
      code: 'price = 5\nprice = 8\nprint(price)',
      options: [
        { text: '5', why: 'That was the first value. The second line replaced it.' },
        { text: '8', why: 'Yes. A variable keeps only its newest value.', right: true },
        { text: '13', why: 'Python does not add them. The new value replaces the old one.' },
      ],
    }],
  },
  {
    id: 'ask-for-a-number',
    module: 1,
    kind: 'code',
    title: 'Ask for a number',
    concept: 'Let the user type something',
    intro: ['`input()` waits for the user to type something.', 'Python treats what they type as text. `int()` turns it into a number, so you can do maths with it.'],
    example: 'age = int(input("Your age? "))\nprint(age + 1)',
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
    learned: ['`input()` gets what the user types.', '`int()` turns it into a whole number.', 'Most programs do three things: take input, work on it, show output.'],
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
    id: 'follow-the-steps',
    module: 2,
    kind: 'trace',
    title: 'Follow the steps',
    concept: 'Pseudocode',
    intro: ['An algorithm is a list of steps that solves a problem.', 'Pseudocode is a way to write those steps in simple words. It is for people to read, so there are no strict rules like in Python.', 'These steps add up the numbers 1, 2 and 3.'],
    task: ['Press **Next step** and be the computer: do one line at a time.', 'When a box shows **?**, work out the value.'],
    learned: ['Pseudocode is an algorithm written in simple words.', 'A `FOR` loop repeats the lines inside it.', 'Writing down each value as you go is called tracing, or a dry run. It is the best way to understand any algorithm.'],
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
      question: 'What is pseudocode? Give two reasons for using it.',
      marks: 3,
      points: ['Pseudocode is an algorithm written in simple, structured words. It is not tied to any programming language.', 'It lets you focus on the logic without worrying about syntax.', 'It is easy to turn into code in any language.'],
    },
  },
  {
    id: 'read-a-flowchart',
    module: 2,
    kind: 'flowchart',
    title: 'Read a flowchart',
    concept: 'An algorithm as a picture',
    intro: ['A flowchart shows the steps of an algorithm as shapes joined by arrows. Each shape has a meaning.', 'This one finds the price of a bus ticket. Children under 12 pay 10 rupees. Everyone else pays 20.'],
    task: ['Press **Next step** to move through the flowchart.', 'Do it once for age 8 and once for age 30, so you see both paths.'],
    learned: ['Oval: start or stop.', 'Slanted box: input or output.', 'Rectangle: do some work.', 'Diamond: ask a yes or no question. Two arrows come out of it.'],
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
      question: 'Draw a flowchart to find the larger of two numbers.',
      marks: 3,
      points: ['Oval: Start. Then a slanted box: Input a, b.', 'Diamond: is a > b? Label both arrows, Yes and No.', 'Yes: slanted box, Print a. No: slanted box, Print b. Both join at an oval: Stop.'],
    },
  },
  {
    id: 'greedy-choices',
    module: 4,
    kind: 'greedy',
    title: 'Pick the best one now',
    concept: 'The greedy approach',
    intro: ['Some problems have many possible answers, and you want the best one.', 'One simple way is to pick what looks best right now, then do the same again until you are done. Let us see when that works.'],
    task: ['**First, plan your day.** You have 8 hours. Pick tasks so that you finish as many as you can, then press **Check my plan**.', '**Then, make 6 rupees** using as few coins as you can. You can use the same coin more than once.'],
    learned: ['A greedy algorithm picks what looks best right now, and never goes back to change it.', 'It is fast and simple. For the tasks, picking the shortest first gives the best answer.', 'It is not always right. For the coins, it used 3 when 2 were enough.'],
    quiz: [
      {
        ask: 'What does a greedy algorithm do at each step?',
        options: [
          { text: 'Tries every possible choice', why: 'That is brute force. Greedy looks at one choice at a time.' },
          { text: 'Takes what looks best right now', why: 'Yes. Then it moves on and never changes that choice.', right: true },
        ],
      },
      {
        ask: 'Does greedy always give the best answer?',
        options: [
          { text: 'Yes', why: 'Think about the coins. Greedy used 3 coins, but you did it with 2.' },
          { text: 'No', why: 'Right. It works for some problems, like the tasks, but not for all.', right: true },
        ],
      },
    ],
    exam: {
      question: 'Tasks take 4, 1, 3 and 2 hours. You have 6 hours. Use the greedy approach to find the most tasks you can finish.',
      marks: 3,
      points: ['Greedy choice: always do the shortest task next. In order, they are 1, 2, 3, 4.', '1 + 2 + 3 = 6 hours, which fits. Adding 4 makes 10, which does not.', 'Answer: 3 tasks.'],
    },
  },
];

export const modules = [
  { number: 1, title: 'Problem solving & Python basics', topic: 'Ways to solve a problem, and your first Python programs' },
  { number: 2, title: 'Pseudocode & flowcharts', topic: 'Write and draw the steps before you code' },
  { number: 3, title: 'Loops, functions & recursion', topic: 'Make decisions, repeat work, and break big problems into small ones' },
  { number: 4, title: 'Smart ways to solve problems', topic: 'Brute force, divide and conquer, dynamic programming, greedy and random' },
] as const;

export const moduleOf = (lesson: Lesson) => modules[lesson.module - 1];
export const lessonLink = (id: string) => `#/learn/${id}`;
