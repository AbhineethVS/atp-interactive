import type { Lesson } from './types';

export const module4: Lesson[] = [
  {
    id: 'greedy-choices',
    module: 4,
    topic: 'Greedy choices',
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
