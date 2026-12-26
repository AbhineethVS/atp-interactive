import { expect, test, type Page } from '@playwright/test';
import { lessons, type BuildLesson, type FlowLesson, type TraceLesson } from '../src/lessons';
import { runChart, runProgram, type RunStep } from '../src/pseudocode';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });
const says = (page: Page) => page.locator('.player-body, .terminal-body');
const module2 = lessons.filter(({ module }) => module === 2);

const stepsOf = (lesson: TraceLesson | FlowLesson) => lesson.kind === 'trace'
  ? lesson.trace.runs.map(({ inputs, done }) => runProgram(lesson.trace.program, inputs, lesson.trace.ask, done))
  : lesson.flow.runs.map(({ inputs, done }) => runChart(lesson.flow.chart, inputs, lesson.flow.ask, done));

test('every traced program and flowchart gives the right output', () => {
  const outputs = Object.fromEntries(module2.flatMap((lesson) => lesson.kind === 'trace' || lesson.kind === 'flowchart'
    ? [[lesson.id, stepsOf(lesson).map((steps) => steps[steps.length - 1].output.join(' '))]] : []));
  expect(outputs).toEqual({
    'one-step-after-another': ['100', '150'],
    'choose-a-path': ['8', '9'],
    'many-paths': ['A', 'B', 'C'],
    'pick-a-case': ['Coffee', 'Not on the menu'],
    'follow-the-steps': ['6', '10', '15'],
    'repeat-while-true': ['3 2 1 Go!', 'Go!'],
    'repeat-until': ['3 2 1 Go!', '0 Go!'],
    'reverse-a-number': ['54', '321'],
    'read-a-flowchart': ['10', '20'],
    'loop-in-a-flowchart': ['6', '24'],
  });
});

test('the pseudocode that students build really works', () => {
  const run = (id: string, inputs: number[]) => {
    const { build } = lessons.find((lesson): lesson is BuildLesson => lesson.id === id)!;
    const steps = runProgram(['START', ...build.pieces.map(({ text }) => text), 'STOP'], inputs, [], 'Done');
    return steps[steps.length - 1].output.join(' ');
  };
  for (const numbers of [[1, 2, 3], [3, 1, 2], [2, 3, 1], [1, 3, 2], [4, 4, 4], [2, 2, 1], [1, 1, 2]]) {
    expect(run('write-smallest-of-three', numbers), String(numbers)).toBe(String(Math.min(...numbers)));
  }
  expect([0, 1, 5].map((n) => run('write-factorial', [n]))).toEqual(['1', '1', '120']);
  expect(run('write-largest-of-many', [4, 3, 9, 2, 5])).toBe('9');
  expect(run('write-largest-of-many', [3, -5, -2, -9])).toBe('-2');
  expect(run('write-largest-of-many', [1, 7])).toBe('7');
  expect(run('write-stop-at-zero', [18, 20, 0])).toBe('19');
});

test('flowcharts to build match their pieces', () => {
  for (const lesson of module2) {
    if (lesson.kind !== 'build' || !lesson.build.chart) continue;
    const { pieces, chart } = lesson.build;
    expect(pieces.map(({ text }) => text), lesson.id).toEqual(chart.nodes.map(({ text }) => text));
  }
});

/** Plays one run, and gives a wrong answer first at every question. */
async function follow(page: Page, steps: RunStep[]) {
  for (const { ask } of steps.slice(0, -1)) {
    if (!ask) { await button(page, 'Next step').click(); continue; }
    const answer = async (text: string) => {
      if (ask.options) return page.locator('.ask').getByRole('button', { name: text, exact: true }).click();
      await page.locator('#ask-answer').fill(text);
      await page.locator('#ask-answer').press('Enter');
    };
    await answer(ask.options?.find((option) => option !== ask.answer) ?? '-1');
    await expect(page.locator('.ask .warning')).toContainText('Not quite.');
    await answer(ask.answer);
  }
}

test('finish Module 2 in order', async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto(`/#/learn/${module2[0].id}`);
  for (const lesson of module2) {
    await test.step(lesson.id, async () => {
      await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
      await expect(button(page, 'Next')).toBeDisabled();
      if (lesson.kind === 'trace' || lesson.kind === 'flowchart') {
        const { all, runs } = lesson.kind === 'trace' ? lesson.trace : lesson.flow;
        for (const [i, steps] of stepsOf(lesson).entries()) {
          if (i > 0 && !all) break;
          if (i > 0) {
            await expect(button(page, 'Next')).toBeDisabled();
            await button(page, `Now try ${runs[i].name}`).click();
          }
          await follow(page, steps);
        }
      } else if (lesson.kind === 'build') {
        const { pieces, extras, chart } = lesson.build;
        const choices = page.getByRole('group', { name: 'Pieces' }).getByRole('button');
        await expect(choices).toHaveCount(pieces.length + extras.length);
        const icons = { oval: 'oval', slanted: 'slanted box', box: 'rectangle', diamond: 'diamond', hexagon: 'hexagon', module: '', circle: '', pentagon: '' };
        // The last of two pieces that look the same, to prove that either one works.
        const pick = (text: string, shape?: keyof typeof icons) => choices.and(button(page, shape ? `${text}, ${icons[shape]}` : text.trim())).last().click();
        for (const { text, shape, why } of extras) {
          await pick(text, shape);
          await expect(says(page), `${lesson.id}: ${text}`).toContainText(why.replace(/[`*]/g, ''));
        }
        for (const [i, { text }] of pieces.entries()) await pick(text, chart?.nodes[i].shape);
        await expect(page.locator('.player .bar')).toContainText(`${pieces.length} of ${pieces.length} placed`);
      } else if (lesson.kind === 'sort') {
        const { cards } = lesson.sort;
        for (const [i, card] of cards.entries()) {
          await page.locator('.group').nth(card.group).getByRole('button').click();
          if (i < cards.length - 1) await button(page, 'Next card').click();
        }
      } else {
        await button(page, /^Circle/).click();
        await expect(says(page)).toContainText('round ends');
        for (const shape of ['Oval', 'Slanted box', 'Rectangle', 'Diamond', 'Slanted box', 'Hexagon', 'Box with double sides', 'Circle', 'Pentagon']) {
          await button(page, new RegExp(`^${shape}`)).click();
          if (shape !== 'Pentagon') await button(page, 'Next one').click();
        }
      }
      await button(page, 'Quick check').click();
      await expect(page.locator('#after')).toBeInViewport();
      await page.getByRole('link', { name: 'Next', exact: true }).click();
    });
  }
  await page.goto('/');
  await expect(page.getByText(`${module2.length} of ${module2.length} complete`)).toBeVisible();
});
