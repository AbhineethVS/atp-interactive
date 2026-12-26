import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { loadPyodide } from 'pyodide';
import { allQuestions, keyOf, paperLink, papers, partB, questionLink, topicLink, topicOf, topics, type Block } from '../src/exam';
import { lessons } from '../src/lessons';
import { newExam } from '../src/mock-exam';
import { runChart, runProgram } from '../src/pseudocode';

const written: [where: string, block: Block][] = [
  ...allQuestions.flatMap(({ paper, question }) => [...question.text, ...question.answer.flatMap(({ blocks }) => blocks)].map((block): [string, Block] => [`${paper.id} ${question.id}`, block])),
  ...lessons.flatMap((lesson) => lesson.kind === 'cards' ? lesson.cards.flatMap(({ from, front, back }) => [...front, ...back].map((block): [string, Block] => [`card ${from[0]}`, block])) : []),
  ...topics.flatMap(({ id, notes }) => notes.map((block): [string, Block] => [id, block])),
];

test('papers have the right questions and marks', () => {
  const sum = (list: { marks: number }[]) => list.reduce((total, { marks }) => total + marks, 0);
  for (const paper of papers) {
    const partA = paper.questions.filter(({ module }) => !module);
    expect(partA.map(({ id, marks }) => `${id}: ${marks}`), paper.id).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${n}: 3`));
    expect(partB(paper).map(({ choices }) => choices.map(sum)), paper.id).toEqual(Array(4).fill([9, 9]));
    for (const { id, marks, answer } of paper.questions) expect(sum(answer), `${paper.id} ${id}`).toBe(marks);
  }
});

test('topics and lessons that are named do exist', () => {
  for (const { question, paper } of allQuestions) for (const id of question.topics) expect(topics.some((topic) => topic.id === id), `${paper.id} ${question.id}: ${id}`).toBe(true);
  for (const topic of topics) {
    expect(allQuestions.some(({ question }) => question.topics.includes(topic.id)), topic.id).toBe(true);
    for (const id of topic.lessons) expect(lessons.some((lesson) => lesson.id === id), `${topic.id}: ${id}`).toBe(true);
  }
});

test('flashcards come from past questions of their module', () => {
  for (const lesson of lessons) {
    if (lesson.kind !== 'cards') continue;
    for (const { from } of lesson.cards) {
      for (const key of from) {
        const asked = allQuestions.find((one) => keyOf(one) === key);
        expect(asked, key).toBeTruthy();
        expect(asked!.question.topics.map((id) => topicOf(id).module), key).toContain(Number(lesson.id.slice(-1)));
      }
    }
  }
});

test('a mock exam has the marks and topics of a real paper', () => {
  const marks = (keys: string[]) => keys.reduce((sum, key) => sum + allQuestions.find((one) => keyOf(one) === key)!.question.marks, 0);
  const topic = (key: string) => allQuestions.find((one) => keyOf(one) === key)!.question.topics[0];
  for (let i = 0; i < 200; i++) {
    const exam = newExam('full');
    expect(marks(exam.partA)).toBe(24);
    expect(new Set(exam.partA.map(topic)).size).toBe(8);
    expect(exam.partB.map((choices) => choices.map(marks))).toEqual(Array(4).fill([9, 9]));
    for (const [first, second] of exam.partB) expect(first).not.toEqual(second);
  }
  expect(newExam('part-a').partB).toEqual([]);
});

test('take a mock exam and mark it', async ({ page }) => {
  await page.goto('/#/practice');
  await page.getByRole('link', { name: /^Full exam/ }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('timer')).toContainText('2:29:');
  await expect(page.locator('.answer-part')).toHaveCount(0);
  const first = await page.locator('.paper-question').first().locator('.prose').textContent();
  await page.reload();
  await expect(page.locator('.paper-question').first().locator('.prose')).toHaveText(first!);
  await page.getByRole('button', { name: 'Check my answers' }).click();
  await expect(page.getByRole('status')).toHaveText('0 of 60 marks');
  await page.getByRole('button', { name: 'Question 10', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Question 9', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.mock-result .quick-topics a')).toHaveCount(5);
  for (const box of await page.getByRole('checkbox').all()) await box.check();
  await expect(page.getByRole('status')).toHaveText('60 of 60 marks');
  await expect(page.locator('.mock-result .quick-topics a')).toHaveCount(0);
  for (const width of [360, 1024]) {
    await page.setViewportSize({ width, height: 740 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await page.getByRole('button', { name: 'New exam' }).click();
  await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});

test('pseudocode and flowcharts in the answers give the right output', () => {
  for (const [where, block] of written) {
    if (typeof block === 'string') continue;
    if (!('pseudo' in block || 'chart' in block)) continue;
    for (const [inputs, output] of block.tries ?? []) {
      const steps = 'pseudo' in block ? runProgram(block.pseudo.split('\n'), inputs, [], '') : runChart(block.chart, inputs, [], '');
      expect(steps[steps.length - 1].output.join(' '), `${where}: ${inputs}`).toBe(output);
    }
    if ('chart' in block) {
      expect(block.tries, where).toBeTruthy();
      const { nodes, edges } = block.chart;
      expect(nodes.filter(({ id }) => !edges.some(({ from }) => from === id)).map(({ text }) => text), `${where}: shapes with no way out`).toEqual(['Stop']);
      expect(nodes.filter(({ id }) => !edges.some(({ to }) => to === id)).map(({ text }) => text), `${where}: shapes with no way in`).toEqual(['Start']);
    }
  }
});

test('Python in the answers gives the right output', async () => {
  test.setTimeout(60_000);
  const python = await loadPyodide({ indexURL: path.resolve('node_modules/pyodide') + path.sep });
  await python.loadPackage(path.resolve('vendor/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl').replaceAll(path.sep, '/'), { messageCallback: () => {} });
  const run = (code: string, input = '') => {
    const lines = input.split('\n');
    const printed: string[] = [];
    python.setStdin({ stdin: () => lines.shift() ?? null, isatty: false });
    python.setStdout({ batched: (line) => printed.push(line) });
    const globals = python.toPy({ __name__: '__main__' });
    // The last print() ends an open line. The prompts are not part of the output that the page shows.
    try { python.runPython(code.replace(/input\(".*?"\)/g, 'input()') + '\nprint()', { globals }); }
    finally { globals.destroy(); }
    return printed.join('\n').split('\n').map((line) => line.trimEnd()).join('\n').trimEnd();
  };
  for (const [where, block] of written) if (typeof block !== 'string' && 'python' in block && block.shows) expect(run(block.python, block.input), where).toBe(block.shows);

  // Answers in words and pseudocode with lists, checked with the same steps in Python.
  expect(run(`
def two(a):
    if len(a) == 1: return a[0], float("inf")
    mid = len(a) // 2
    return tuple(sorted(two(a[:mid]) + two(a[mid:]))[:2])
print(two([9, 7]), two([12, 8]), sum(two([9, 7, 12, 8])))
on = [False] * 501
for step in range(2, 501):
    for bulb in range(step, 501, step): on[bulb] = not on[bulb]
off = [b for b in range(1, 501) if not on[b]]
print(sum(on), off == [i * i for i in range(1, 23)])
items = [("Fish", .5, 200), ("Rice", 2.5, 800), ("Payasam", 2, 300), ("Potato", .5, 50), ("Buttermilk", 1, 98), ("Sambar", 1.5, 140)]
space = 6; total = 0; order = sorted(items, key=lambda i: -i[2] / i[1])
for name, cups, value in order:
    take = min(cups, space); total += take * value / cups; space -= take
print(order == items, round(total, 6), space)
from itertools import product
print([sum("PP" not in "".join(c) for c in product("PL", repeat=n)) for n in range(1, 6)])
def abc(n, m): return m if n == 2 else abc(m, n % m)
print(abc(2, 4))
try: abc(9, 6)
except ZeroDivisionError: print("error")
a = [3, 5, 3, 7, 3]
print([a.count(x) for x in a])
weight = count = 0
for w in sorted([3, 2, 5, 1, 4, 6]):
    if weight + w > 10: break
    weight += w; count += 1
print(count, weight)
print(2**3**2)
def ways(n): return n if n <= 2 else ways(n - 1) + ways(n - 2)
print([ways(n) for n in range(1, 6)])
`)).toBe('(7, 9) (8, 12) 15\n478 True\nTrue 1399.0 0.0\n[2, 3, 5, 8, 13]\n4\nerror\n[3, 1, 3, 1, 3]\n4 10\n512\n[1, 2, 3, 5, 8]');
});

test('open a paper, show an answer and mark it as known', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /^December 2024/ }).click();
  await expect(page.locator('.paper-question')).toHaveCount(24);
  await page.getByRole('link', { name: 'Answer to question 9 a', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Question 9 a' })).toBeVisible();
  await expect(page.locator('.answer-part')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(page.locator('.answer-part').first()).toBeVisible();
  await page.getByRole('button', { name: 'I can answer this' }).click();
  await page.getByRole('link', { name: 'Next', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Question 9 b' })).toBeVisible();
  await expect(page.locator('.answer-part')).toHaveCount(0);
  await page.reload();
  await page.getByRole('link', { name: 'Revise', exact: true }).click();
  await expect(page.getByText('1 of 24 done')).toBeVisible();
});

test('download the question paper and the answer key', async ({ page }) => {
  for (const paper of papers) {
    await page.goto(`/${paperLink(paper.id)}`);
    await expect(page.locator('main h1')).toHaveText(paper.title);
    for (const [name, file] of [['Download PDF', paper.pdf], ['Answer key', paper.keyPdf]] as const) {
      const link = page.getByRole('link', { name, exact: true });
      if (!file) { await expect(link).toHaveCount(0); continue; }
      const waiting = page.waitForEvent('download');
      await link.click();
      const download = await waiting;
      expect(download.suggestedFilename()).toBe(file);
      expect(readFileSync(await download.path()).subarray(0, 5).toString(), file).toBe('%PDF-');
    }
  }
});

test('open a topic from its module and come back to it', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: /^Call stack/ });
  await expect(link).toBeHidden();
  await page.getByText('Loops, functions & recursion').click();
  await link.click();
  await expect(page.locator('#topic-title')).toHaveText('Call stack');
  await page.getByRole('region', { name: 'Past questions and concepts' }).getByRole('link', { name: /^The call stack/ }).click();
  await expect(page.locator('#lesson-title')).toHaveText('The call stack');
  await page.getByRole('link', { name: 'Revise', exact: true }).click();
  await expect(link).toBeVisible();
});

test('every paper, question and topic fits a phone and small laptops', async ({ page }) => {
  test.setTimeout(240_000);
  const routes = ['#/', '#/concepts', '#/practice', ...papers.map(({ id }) => paperLink(id)), ...topics.map(({ id }) => topicLink(id)), ...allQuestions.map(questionLink)];
  await page.goto('/');
  for (const [width, height] of [[360, 740], [1024, 600], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      await page.goto(`/${route}`);
      await expect(page.locator('main h1')).toBeVisible();
      const show = page.getByRole('button', { name: 'Show answer' });
      if (await show.count()) await show.click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} at ${width}`).toBe(width);
      const wide = await page.locator('.brief, .sheet-body').evaluateAll((panes) => panes.some((pane) => pane.scrollWidth > pane.clientWidth));
      expect(wide, `${route} at ${width}`).toBe(false);
    }
  }
});
