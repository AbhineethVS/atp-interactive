import type { PythonCase } from './lessons';

export type PythonJob = {
  script: string;
  mode: 'run' | 'check';
  cases: readonly PythonCase[];
};

export type CaseResult = {
  label: string;
  expected: string;
  output: string;
  error?: string;
  passed: boolean;
};

export type PythonReply =
  | { kind: 'ready' }
  | { kind: 'unavailable' }
  | { kind: 'result'; mode: PythonJob['mode']; results: CaseResult[] };

export type PythonRequest =
  | { kind: 'load'; indexURL: string }
  | { kind: 'execute'; job: PythonJob };
