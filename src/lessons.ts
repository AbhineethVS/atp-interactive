export type PythonCase = {
  label: string;
  input?: string;
  values?: Record<string, number>;
  expected: string;
};

export type Lesson = {
  id: string;
  title: string;
  time: number;
  introduction: string;
  concept: string;
  explanation: string;
  example: string;
  task: string;
  hint: string;
  starter: string;
  cases: readonly [PythonCase, ...PythonCase[]];
  sampleInput?: string;
  variables?: string[];
  prediction?: { question: string; answer: string };
};

export const lessons: readonly Lesson[] = [
  {
    id: 'send-a-signal',
    title: 'Send a signal',
    time: 4,
    introduction: 'The campus workshop has been quiet all evening. Your first job is to wake up its old terminal and send a message.',
    concept: 'Say hello with Python',
    explanation: 'Use print() to make Python display something in the terminal. To print text, put it inside quotation marks.',
    example: 'print("Hello, workshop!")',
    task: 'Write one line of Python that prints this exact message:',
    hint: 'Put the message between quotation marks inside print(...). The quotation marks won’t appear in the terminal.',
    starter: '# Send the workshop a message\n\n',
    cases: [{ label: 'The workshop signal', expected: 'Workshop online!' }],
  },
  {
    id: 'read-the-gauge',
    title: 'Read the gauge',
    time: 5,
    introduction: 'The terminal is awake. Before you turn on the workshop lights, find out how much power the battery cells can supply.',
    concept: 'Give numbers a name',
    explanation: 'A variable stores a value under a name. You can use those names in a calculation instead of writing the numbers again. In Python, * means multiply.',
    example: 'notebooks = 2\npages = 20\nprint(notebooks * pages)',
    task: 'Multiply the two variables in the Setup panel, then print the total. For the sample values, the terminal should show:',
    hint: 'The setup already supplies both values. Use cells and units_per_cell inside print(...).',
    starter: '# The Setup panel supplies the two variables.\n# Write your calculation below.\n\n',
    variables: ['cells', 'units_per_cell'],
    cases: [
      { label: '3 cells × 4 units', values: { cells: 3, units_per_cell: 4 }, expected: '12' },
      { label: '5 cells × 2 units', values: { cells: 5, units_per_cell: 2 }, expected: '10' },
    ],
    prediction: { question: 'If we have 4 cells at 4 units each, what would the total be?', answer: '16. The same calculation works with the new value.' },
  },
  {
    id: 'set-the-lanterns',
    title: 'Set the lanterns',
    time: 6,
    introduction: 'One last job: work out how many batteries we need for the lanterns along the path. The number of lanterns can change each night.',
    concept: 'Read a number',
    explanation: 'input() reads a line of text. Wrap it in int(...) to turn text like "3" into a whole number you can multiply.',
    example: 'boxes = int(input())\nprint(boxes * 4)',
    task: 'Read the number of lanterns. Each lantern needs two batteries. Print only the battery count. If the input is 3, your output should be:',
    hint: 'Save int(input()) in a variable first. Then multiply it by two and print the result. Enter a sample number in Program input to try it.',
    starter: '# Read the number of lanterns.\n# Print the total number of batteries.\n\n',
    sampleInput: '3',
    cases: [
      { label: '3 lanterns', input: '3', expected: '6' },
      { label: '5 lanterns', input: '5', expected: '10' },
    ],
  },
];

export const chapters = [
  { title: 'The Campus Workshop', topic: 'Problem solving & Python basics', icon: 'workshop' },
  { title: 'The Route Room', topic: 'Pseudocode & flowcharts', icon: 'route' },
  { title: 'The Control Room', topic: 'Control flow, functions & recursion', icon: 'control' },
  { title: 'The Strategy Lab', topic: 'Computational approaches', icon: 'strategy' },
] as const;

export const lessonLink = (id: string) => `#/learn/workshop/${id}`;
