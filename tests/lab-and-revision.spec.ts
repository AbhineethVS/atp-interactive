import { expect, test } from '@playwright/test';
import { lessons } from '../src/lessons';
import { answers } from './answers';
import { button, forward, notDone, says, submit } from './play';

const inModule = (number: number) => lessons.filter(({ module }) => module === number);

test('finish all 18 lab experiments', async ({ page }) => {
  test.setTimeout(240_000);
  expect(inModule(5)).toHaveLength(18);
  await page.goto(`/#/learn/${inModule(5)[0].id}`);
  for (const lesson of inModule(5)) {
    await test.step(lesson.id, async () => {
      await expect(page.locator('#lesson-title')).toContainText(lesson.title);
      await notDone(page);
      await submit(page, answers[lesson.id]);
      await expect(page.getByText('Correct! Well done.')).toBeVisible({ timeout: 30_000 });
      await forward(page).click();
    });
  }
  await expect(page.getByText('18 of 18 done')).toBeVisible();
});

test('a module written by the student is explained and can be fixed', async ({ page }) => {
  await page.goto('/#/learn/lab-make-a-module');
  const cases: [string, string][] = [
    ['def fib(n):\n    return []', 'has nothing called fibonacci'],
    ['def fibonacci(n):\n    return [m]', 'Line 2: Python does not know the name m'],
    ['def fibonacci(n):\n    print(n)', 'Use return result'],
  ];
  for (const [code, message] of cases) {
    await submit(page, code);
    await expect(says(page), code).toContainText(message);
  }
  await submit(page, answers['lab-make-a-module']);
  await expect(page.getByText('Correct! Well done.')).toBeVisible();
  await page.goto('/#/learn/lab-import-one-function');
  await submit(page, 'import shapes\nprint(shapes.area(int(input()), int(input())))');
  await expect(says(page)).toContainText('from shapes import area');
});

test('finish the revision', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(`/#/learn/${inModule(6)[0].id}`);
  for (const lesson of inModule(6)) {
    await test.step(lesson.id, async () => {
      await expect(page.locator('#lesson-title')).toContainText(lesson.title);
      await notDone(page);
      if (lesson.kind === 'cards') {
        const total = lesson.cards.length;
        const card = page.locator('.flashcard');
        const front = await page.locator('.face:not(.back)').innerText();
        await card.click();
        await expect(card).toHaveClass(/turned/);
        await button(page, 'Show again later').click();
        await expect(card).not.toHaveClass(/turned/);
        await expect(page.locator('.deck .bar')).toContainText(`0 of ${total} known`);
        for (let i = 0; i < total; i++) {
          // The card that was not known comes back at the end.
          if (i === total - 1) await expect(page.locator('.face:not(.back)')).toHaveText(front);
          await button(page, 'Turn the card').click();
          await button(page, 'I knew it').click();
        }
        await expect(page.locator('.deck')).toContainText('All done!');
        await expect(page.locator('.deck .bar')).toContainText(`${total} of ${total} known`);
      } else if (lesson.kind === 'mix') {
        for (let i = 0; i < lesson.count; i++) {
          const options = page.locator('.sheet .option');
          await expect(page.locator('.sheet .bar')).toContainText(`Question ${i + 1} of`);
          // Press each option until the right one is found.
          for (let k = 0; await page.locator('.sheet .option.right').count() === 0; k++) await options.nth(k).click();
          await button(page, i === lesson.count - 1 ? 'See my result' : 'Next question').click();
        }
        await expect(page.locator('.sheet .result')).toContainText(`/ ${lesson.count}`);
      }
      await forward(page).click();
    });
  }
  await expect(page.locator('.tile-end', { hasText: 'Done' })).toHaveCount(inModule(6).length);
});
