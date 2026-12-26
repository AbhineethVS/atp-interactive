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

/** The different inputs a student can try, and what to say at the end of each. */
export type Runs = {
  title: string;
  /** Names the choice of input, like “Age”. */
  label: string;
  runs: { name: string; inputs: (number | string)[]; done: string }[];
  /** Every run has to be finished, for example to see both sides of a choice. */
  all?: boolean;
};

export type TraceLesson = Base & {
  kind: 'trace';
  /** `ask` lists the lines, counting from 0, where the student has to work something out. */
  trace: Runs & { program: string[]; ask: number[] };
};

export type Shape = 'oval' | 'slanted' | 'box' | 'diamond' | 'hexagon' | 'module' | 'circle' | 'pentagon';
export type Side = 'top' | 'bottom' | 'left' | 'right';

export type Chart = {
  nodes: {
    id: string;
    shape: Shape;
    x: number;
    y: number;
    text: string;
    /** What it does when the chart runs: INPUT, SET or PRINT lines, or the condition of a diamond. */
    run?: string[];
    /** Said the first time we get here. */
    note?: string;
  }[];
  /** `via` is the x position of a line that goes round the side. */
  edges: { from: string; to: string; label?: string; out?: Side; in?: Side; via?: number }[];
};

export type FlowLesson = Base & {
  kind: 'flowchart';
  flow: Runs & { chart: Chart; ask: string[] };
};

/** Lines or shapes the student puts in order. The first ones in the list go first. */
export type BuildLesson = Base & {
  kind: 'build';
  build: {
    title: string;
    /** `hint` is shown when something else was picked. Pieces in the same `group` can go in any order. */
    pieces: { text: string; why: string; hint: string; group?: number }[];
    /** Pieces that do not belong. */
    extras: { text: string; why: string; shape?: Shape }[];
    done: string;
    /** For flowcharts: one node for each piece, in the same order. */
    chart?: Chart;
  };
};

export type PlainLesson = Base & {
  kind: 'greedy' | 'keys' | 'trip' | 'guess' | 'backwards' | 'towers' | 'maze' | 'computer' | 'six-steps' | 'bits' | 'shapes';
};

export type Lesson = CodeLesson | SortLesson | ExpressionLesson | TraceLesson | FlowLesson | BuildLesson | PlainLesson;
