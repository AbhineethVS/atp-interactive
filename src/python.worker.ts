import type { loadPyodide as load } from 'pyodide';
import type { PythonCase } from './lessons';
import type { CaseResult, PythonError, PythonJob, PythonReply, PythonRequest } from './python-protocol';

const worker = self as DedicatedWorkerGlobalScope;
let python: Awaited<ReturnType<typeof load>>;
const maxBytes = 16_000;

const normalize = (text: string) => text.replace(/\r\n/g, '\n').replace(/\n$/, '');
const reply = (message: PythonReply) => worker.postMessage(message);

// Keeps input() prompts apart from printed output, so a friendly prompt never makes a right answer wrong.
const inputSetup = `
def make_input(prompting, echo):
    import builtins, sys
    def input(prompt="", /):
        sys.stdout.flush()
        prompting(True)
        try:
            sys.stdout.write(str(prompt))
            sys.stdout.flush()
        finally:
            prompting(False)
        line = builtins.input()
        echo(line)
        return line
    return input
make_input
`;

/** Finds the last line of the student’s own file in the error. */
function readError(issue: unknown, file: string): PythonError {
  const trace = String(issue).trim();
  const last = trace.split('\n').at(-1) ?? trace;
  const [, type = 'Error', message = last] = last.match(/^(?:[\w.]*\.)?(\w+)(?:: (.*))?$/) ?? [];
  const line = Array.from(trace.matchAll(/File "(?:[^"]*\/)?(\w+\.py)", line (\d+)/g)).filter(([, name]) => name === file).at(-1)?.[2];
  return { type, message, line: line ? Number(line) : undefined };
}

/** Saves modules next to the program, and makes Python forget any older version of them. */
function saveFiles(files: Record<string, string>) {
  const names = Object.keys(files);
  if (!names.length) return;
  for (const name of names) python.FS.writeFile(name, files[name]);
  const globals = python.toPy({ names: names.map((name) => name.replace('.py', '')) });
  python.runPython(`
import importlib, os, sys
sys.dont_write_bytecode = True
if os.getcwd() not in sys.path: sys.path.insert(0, os.getcwd())
importlib.invalidate_caches()
for name in names: sys.modules.pop(name, None)
`, { globals });
  globals.destroy();
}

const tidy = (text: string) => text.split('\n').map((line) => line.trimEnd()).join('\n').trimEnd();

function execute({ script, files, file }: PythonJob, test: PythonCase): CaseResult {
  const output: number[] = [];
  const screen: number[] = [];
  let prompting = false;
  let truncated = false;
  const collect = (byte: number) => {
    if (screen.length >= maxBytes) { truncated = true; return; }
    screen.push(byte);
    if (!prompting) output.push(byte);
  };
  const decode = (bytes: number[]) => normalize(new TextDecoder().decode(Uint8Array.from(bytes)));

  const lines = test.input ? normalize(test.input).split('\n') : [];
  python.setStdin({ stdin: () => lines.shift() ?? null, isatty: false });
  python.setStdout({ raw: collect });
  python.setStderr({ raw: () => {} });

  const makeInput = python.runPython(inputSetup, { globals: python.toPy({}) });
  const input = makeInput(
    (on: boolean) => { prompting = on; },
    (line: string) => { screen.push(...new TextEncoder().encode(`${line}\n`)); },
  );
  const globals = python.toPy({ __name__: '__main__' });
  globals.set('input', input);

  let error: PythonError | undefined;
  try {
    saveFiles({ ...files, ...(file && { [file.name]: script }) });
    python.runPython(file ? file.main : script, { globals, filename: file ? 'main.py' : 'script.py', dedent: false });
  } catch (issue) {
    error = readError(issue, file?.name ?? 'script.py');
  } finally {
    globals.destroy();
    input.destroy();
    makeInput.destroy();
  }

  if (truncated) error = { type: 'TooMuchOutput', message: '' };
  const printed = decode(output);
  return { ...test, output: printed, screen: decode(screen), error, passed: !error && tidy(printed) === test.expected };
}

worker.onmessage = async ({ data }: MessageEvent<PythonRequest>) => {
  if (data.kind === 'load') {
    try {
      const url = new URL('pyodide.mjs', data.indexURL).href;
      const { loadPyodide }: { loadPyodide: typeof load } = await import(/* @vite-ignore */ url);
      python = await loadPyodide({ indexURL: data.indexURL });
      if (data.packages.length) await python.loadPackage(data.packages, { messageCallback: () => {} });
      reply({ kind: 'ready' });
    } catch (issue) {
      console.error('Could not start Python:', issue);
      reply({ kind: 'unavailable' });
    }
    return;
  }

  try {
    const { script, mode, cases } = data.job;
    reply({ kind: 'result', mode, script, results: cases.map((test) => execute(data.job, test)) });
  } catch (issue) {
    console.error('Python worker stopped:', issue);
    reply({ kind: 'unavailable' });
  }
};
