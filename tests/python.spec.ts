import path from 'node:path';
import { expect, test } from '@playwright/test';
import { loadPyodide } from 'pyodide';
import { lessons } from '../src/lessons';
import { answers } from './answers';

// Runs the Python in the lessons with real Python, so no page can show a wrong result.
let python: Awaited<ReturnType<typeof loadPyodide>>;

test.beforeAll(async () => {
  python = await loadPyodide({ indexURL: path.resolve('node_modules/pyodide') + path.sep });
  await python.loadPackage(path.resolve('vendor/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl').replaceAll(path.sep, '/'), { messageCallback: () => {} });
});

const tidy = (text: string) => text.split('\n').map((line) => line.trimEnd()).join('\n').trimEnd();

function run(code: string, input = '', files: Record<string, string> = {}) {
  for (const [name, text] of Object.entries(files)) python.FS.writeFile(name, text);
  const lines = input.split('\n');
  const printed: string[] = [];
  python.setStdin({ stdin: () => lines.shift() ?? null, isatty: false });
  python.setStdout({ batched: (line) => printed.push(line) });
  const globals = python.toPy({ __name__: '__main__' });
  try { python.runPython(code, { globals }); }
  finally { globals.destroy(); }
  return tidy(printed.join('\n'));
}

test('every step-by-step scene ends with what Python prints', () => {
  for (const lesson of lessons) {
    if (lesson.kind !== 'scene') continue;
    for (const { name, code, steps } of lesson.scene.runs) {
      const last = steps[steps.length - 1];
      expect(last.ask, `${lesson.id} ${name}: the last step cannot ask`).toBeUndefined();
      for (const { ask } of steps) if (ask?.options) expect(ask.options, `${lesson.id} ${name}: ${ask.prompt}`).toContain(ask.answer);
      if (code) expect(tidy(last.output.join('\n')), `${lesson.id} ${name}`).toBe(run(code));
    }
  }
});

test('examples print what the page says', () => {
  for (const { id, example, exampleShows } of lessons) {
    if (example && exampleShows && !example.includes('input(')) expect(run(example), id).toBe(exampleShows);
  }
});

test('every coding exercise can be solved', () => {
  for (const lesson of lessons) {
    if (lesson.kind !== 'code') continue;
    expect(answers[lesson.id], lesson.id).toBeTruthy();
    expect(lesson.shows, lesson.id).toBe(lesson.cases[0].expected);
    for (const { input, expected } of lesson.cases) {
      const answer = answers[lesson.id].replace(/input\(".*?"\)/, 'input()');
      expect(lesson.file ? run(lesson.file.main, input, { [lesson.file.name]: answer }) : run(answer, input, lesson.files), lesson.id).toBe(expected);
      expect(lesson.advise?.(answers[lesson.id], expected, expected), lesson.id).toBeUndefined();
    }
  }
});
