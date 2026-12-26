import type { Ask } from '../step-player';

// Text in `backticks` is shown as code, and text in **stars** is shown as bold.

export type PythonCase = { input?: string; expected: string };
/** `local` marks a question that only makes sense inside its own lesson. */
export type Question = { ask: string; local?: true; code?: string; options: { text: string; why: string; right?: true }[] };

type Base = {
  id: string;
  module: number;
  /** Groups the lessons of a module on the course page. */
  topic: string;
  title: string;
  concept: string;
  intro: string[];
  example?: string;
  /** Shown above the example instead of “Example”, like a file name. */
  exampleTitle?: string;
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
  /** Python packages to load first. */
  packages?: string[];
  /** Other Python files that the code can import. */
  files?: Record<string, string>;
  /** Set when the student writes a module. `main` is the program that imports it. */
  file?: { name: string; main: string };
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

export type Tone = 'now' | 'good' | 'done' | 'dim' | 'bad';
/** One square in a row. `gap` leaves space before it. */
export type Box = { text: string; tone?: Tone; above?: string; below?: string; gap?: boolean };
export type SceneStep = {
  say: string;
  ask?: Ask;
  /** The line of code we are on, counting from 0. */
  line?: number;
  rows: { label?: string; boxes: Box[] }[];
  /** Function calls that are still waiting. The newest is last. */
  stack: { text: string; note?: string; tone?: Tone }[];
  tree: { text: string; x: number; y: number; from?: number; tone?: Tone }[];
  values: Record<string, string>;
  output: string[];
};

/** An algorithm shown one step at a time with lists, a stack of calls, or a tree. */
export type SceneLesson = Base & {
  kind: 'scene';
  scene: {
    title: string;
    label: string;
    runs: { name: string; code?: string; steps: SceneStep[] }[];
    all?: boolean;
  };
};

export type DeckLesson = Base & { kind: 'cards'; cards: { front: string; back: string }[] };
/** Questions taken from the lessons of one module. */
export type MixLesson = Base & { kind: 'mix'; from: number; count: number };
/** A practice paper. Each question has one or two choices, and each choice is a list of lessons whose exam questions it uses. */
export type PaperLesson = Base & { kind: 'paper'; parts: { title: string; note: string; questions: string[][][] }[] };

export type PlainLesson = Base & {
  kind: 'greedy' | 'keys' | 'trip' | 'guess' | 'backwards' | 'towers' | 'maze' | 'computer' | 'six-steps' | 'bits' | 'shapes' | 'lock' | 'merge' | 'coupons' | 'hats' | 'darts';
};

export type Lesson = CodeLesson | SortLesson | ExpressionLesson | TraceLesson | FlowLesson | BuildLesson | SceneLesson | DeckLesson | MixLesson | PaperLesson | PlainLesson;
