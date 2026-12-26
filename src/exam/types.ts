import type { Chart } from '../lessons';

// Text in `backticks` is shown as code, and text in **stars** is shown as bold.

type Value = number | string;

export type Block =
  | string
  | { list: string[] }
  | { steps: string[] }
  | { table: string[][] }
  /** `shows` is what it prints when the user types `input`. A test runs it. */
  | { python: string; input?: string; shows?: string }
  /** `tries` are inputs and the output they must give. A test runs them. */
  | { pseudo: string; tries?: [inputs: Value[], output: string][] }
  | { chart: Chart; tries?: [inputs: Value[], output: string][] };

/** One part of a model answer, and the marks it is worth. */
export type Part = { marks: number; title: string; blocks: Block[] };

export type PastQuestion = {
  /** The number in the paper, like `4` or `9a`. */
  id: string;
  marks: number;
  /** Only for Part B. */
  module?: number;
  /** The first one is the main topic. */
  topics: [string, ...string[]];
  text: Block[];
  answer: Part[];
  /** How the official KTU answer key gives the marks. */
  key?: string;
};

export type PastPaper = {
  id: string;
  /** A short name for labels, like “Dec 2024”. */
  short: string;
  title: string;
  about: string;
  /** Files in `public/papers`. */
  pdf?: string;
  keyPdf?: string;
  questions: PastQuestion[];
};

export type Topic = {
  id: string;
  module: number;
  name: string;
  /** The definition, ready to write in the exam. */
  what: string;
  notes: Block[];
  /** How to write it in the exam. */
  write: string[];
  /** Lessons that show the idea step by step. */
  lessons: string[];
};
