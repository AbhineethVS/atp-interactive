import type { PythonCase } from './lessons';

export type PythonJob = {
  script: string;
  mode: 'run' | 'check';
  cases: readonly PythonCase[];
  /** Other files that the script can import. */
  files?: Record<string, string>;
  /** The script is saved as this module, and `main` runs instead. */
  file?: { name: string; main: string };
};

export type PythonError = { type: string; message: string; line?: number };

export type CaseResult = PythonCase & {
  /** What the program printed, without input() prompts. This is what gets checked. */
  output: string;
  /** What a real terminal would show, with prompts and typed input. */
  screen: string;
  error?: PythonError;
  passed: boolean;
};

export type PythonReply =
  | { kind: 'ready' }
  | { kind: 'unavailable' }
  | { kind: 'result'; mode: PythonJob['mode']; script: string; results: CaseResult[] };

export type PythonRequest =
  | { kind: 'load'; indexURL: string; packages: string[] }
  | { kind: 'execute'; job: PythonJob };
