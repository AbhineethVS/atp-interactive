import type { Lesson } from './types';

export const module2: Lesson[] = [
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
];
