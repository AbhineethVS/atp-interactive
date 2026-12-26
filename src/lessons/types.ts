// Text in `backticks` is shown as code, and text in **stars** is shown as bold.

export type PythonCase = { input?: string; expected: string };
export type Question = { ask: string; code?: string; options: { text: string; why: string; right?: true }[] };

type Base = {
  id: string;
  module: number;
  /** Groups lessons inside a long module on the course map. */
  topic?: string;
  title: string;
  concept: string;
  intro: string[];
  example?: string;
  /** What the example prints. */
  exampleShows?: string;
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

/** Cards that belong in one of a few groups. */
export type SortLesson = Base & {
  kind: 'sort';
  sort: {
    title: string;
    groups: string[];
    cards: { text: string; group: number; why: string; hint: string }[];
    done: string;
  };
};

/** Expressions the student works out by picking the operator that goes first. */
export type ExpressionLesson = Base & {
  kind: 'expression';
  puzzle: { order: string[]; rounds: { tokens: string[]; after: string }[] };
};

export type PlainLesson = Base & {
  kind: 'trace' | 'flowchart' | 'greedy' | 'keys' | 'trip' | 'guess' | 'backwards' | 'towers' | 'maze' | 'computer' | 'six-steps' | 'bits';
};

export type Lesson = CodeLesson | SortLesson | ExpressionLesson | PlainLesson;
