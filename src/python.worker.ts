import type { loadPyodide as load } from 'pyodide';
import type { PythonCase } from './lessons';
import type { CaseResult, PythonReply, PythonRequest } from './python-protocol';

const worker = self as DedicatedWorkerGlobalScope;
let python: Awaited<ReturnType<typeof load>>;
const maxBytes = 16_000;

const normalize = (text: string) => text.replace(/\r\n/g, '\n').replace(/\n$/, '');
const reply = (message: PythonReply) => worker.postMessage(message);

function execute(script: string, test: PythonCase): CaseResult {
  const stdout: number[] = [];
  const stderr: number[] = [];
  let truncated = false;
  const collect = (target: number[]) => (byte: number) => {
    if (target.length < maxBytes) target.push(byte);
    else truncated = true;
  };
  const decode = (bytes: number[]) => new TextDecoder().decode(Uint8Array.from(bytes));

  const lines = test.input ? test.input.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n') : [];
  python.setStdin({ stdin: () => lines.shift() ?? null, isatty: false });
  python.setStdout({ raw: collect(stdout) });
  python.setStderr({ raw: collect(stderr) });
  const globals = python.toPy({ __name__: '__main__', ...test.values });

  let error: string | undefined;
  try {
    python.runPython(script, { globals, filename: 'main.py', dedent: false });
  } catch (issue) {
    const trace = String(issue).trim();
    const message = trace.split('\n').at(-1) ?? trace;
    const line = Array.from(trace.matchAll(/File "main\.py", line (\d+)/g)).at(-1)?.[1];
    error = line ? `Line ${line} · ${message}` : message;
    if (message.startsWith('EOFError')) error += ' Add a value in Program input for each call to input().';
  } finally {
    globals.destroy();
  }

  const output = normalize(decode(stdout));
  const stderrText = normalize(decode(stderr));
  if (truncated) error = 'Output was too long. Try printing fewer lines.';
  if (stderrText) error = [error, stderrText].filter(Boolean).join('\n');
  return { label: test.label, expected: test.expected, output, error, passed: !error && output === test.expected };
}

worker.onmessage = async ({ data }: MessageEvent<PythonRequest>) => {
  if (data.kind === 'load') {
    try {
      const url = new URL('pyodide.mjs', data.indexURL).href;
      const { loadPyodide }: { loadPyodide: typeof load } = await import(/* @vite-ignore */ url);
      python = await loadPyodide({ indexURL: data.indexURL });
      reply({ kind: 'ready' });
    } catch (issue) {
      console.error('Could not start Python:', issue);
      reply({ kind: 'unavailable' });
    }
    return;
  }

  try {
    const { script, mode, cases } = data.job;
    reply({ kind: 'result', mode, results: cases.map((test) => execute(script, test)) });
  } catch (issue) {
    console.error('Python worker stopped:', issue);
    reply({ kind: 'unavailable' });
  }
};
