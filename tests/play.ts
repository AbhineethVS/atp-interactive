import { expect, type Page } from '@playwright/test';
import type { SceneLesson, SortLesson } from '../src/lessons';
import type { Step } from '../src/step-player';

/** A button outside the quick check, which can have answers with the same text. */
export const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' }).and(page.locator('button:not(#after *)'));
/** The last link in the footer turns yellow when the activity is finished. */
export const forward = (page: Page) => page.locator('.lesson-footer .actions > *').last();
export const notDone = (page: Page) => expect(forward(page)).not.toHaveClass(/yellow/);
export const says = (page: Page) => page.locator('.player-body, .terminal-body');

/** Plays one run, and gives a wrong answer first at every question. */
export async function follow(page: Page, steps: readonly Step[]) {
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

export async function playScene(page: Page, { scene: { runs, all } }: SceneLesson) {
  for (const [i, { name, steps }] of runs.entries()) {
    if (i > 0 && !all) break;
    if (i > 0) {
      await notDone(page);
      await button(page, `Now try ${name}`).click();
    }
    await follow(page, steps);
  }
}

export async function sortCards(page: Page, { sort: { cards } }: SortLesson) {
  for (const [i, card] of cards.entries()) {
    await page.locator('.group').nth(card.group).getByRole('button').click();
    if (i < cards.length - 1) await button(page, 'Next card').click();
  }
}

export async function submit(page: Page, code: string) {
  await page.getByRole('textbox', { name: 'Your Python code' }).fill(code);
  await button(page, 'Submit answer').click();
}
