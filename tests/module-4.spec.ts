import { expect, test, type Page } from '@playwright/test';
import { lessons } from '../src/lessons';
import { button, playScene, says, sortCards } from './play';

const module4 = lessons.filter(({ module }) => module === 4);

const play: Record<string, (page: Page) => Promise<void>> = {
  'try-every-code': async (page) => {
    await button(page, 'Try this code').click();
    await expect(says(page)).toContainText('10 is wrong');
    await button(page, 'Try this code').click();
    await expect(says(page)).toContainText('already tried 10');
    await page.getByRole('group', { name: 'First digit' }).getByRole('button', { name: 'One down' }).click();
    await page.getByRole('group', { name: 'Second digit' }).getByRole('button', { name: 'One down' }).click();
    await button(page, 'Try this code').click();
    await expect(says(page)).toContainText('09 is wrong');
    await button(page, 'Let the computer try').click();
    await expect(says(page)).toContainText('47 was try number 48');
    await button(page, 'Now a longer code').click();
    await button(page, '40').click();
    await expect(says(page)).toContainText('10 times more');
    await button(page, '10000').click();
  },
  'merge-two-lists': async (page) => {
    await button(page, '9').click();
    await expect(says(page)).toContainText('9 is bigger than 3');
    for (const n of [3, 9, 10, 27, 38]) await button(page, String(n)).click();
    await expect(page.locator('ol[aria-label="Sorted"] li')).toHaveText(['3', '9', '10', '27', '38', '43', '82']);
  },
  'greedy-choices': async (page) => {
    for (const hours of ['1 hour', '2 hours', '3 hours']) await button(page, `Task of ${hours}`).click();
    await button(page, 'Check my plan').click();
    await button(page, 'Try the coin puzzle').click();
    for (const coin of [4, 1, 1]) await button(page, `Coin of ${coin}`).click();
    await button(page, 'Try to beat greedy').click();
    for (const coin of [3, 3]) await button(page, `Coin of ${coin}`).click();
  },
  'collect-the-coupons': async (page) => {
    await button(page, 'Buy one').click();
    await expect(says(page)).toContainText('4 still missing');
    await button(page, 'Buy until I have all').click();
    await expect(says(page)).toContainText('You have all 5');
    await button(page, 'Do it 1000 times').click();
    await expect(page.locator('.grid tbody tr td:last-child')).toHaveText(['11.4', '29.3']);
    const averages = (await page.locator('.grid tbody tr td:nth-child(2)').allTextContents()).map(Number);
    expect(Math.abs(averages[0] - 11.4)).toBeLessThan(1.5);
    expect(Math.abs(averages[1] - 29.3)).toBeLessThan(3);
  },
  'mixed-up-hats': async (page) => {
    for (let i = 0; i < 3; i++) await button(page, 'Mix the hats').click();
    await button(page, 'Do it 1000 times').click();
    await button(page, 'About 20').click();
    await expect(says(page)).toContainText('1 in 100');
    await button(page, 'About 1').click();
    for (const average of await page.locator('.grid tbody tr td:last-child').allTextContents()) expect(Math.abs(Number(average) - 1)).toBeLessThan(0.3);
  },
  'find-pi': async (page) => {
    for (const many of [10, 100, 1000]) await button(page, `Throw ${many}`).click();
    const pi = Number(await page.locator('.values div').last().locator('dd').textContent());
    expect(Math.abs(pi - Math.PI)).toBeLessThan(0.35);
  },
};

test('finish Module 4 in order', async ({ page }) => {
  test.setTimeout(300_000);
  await page.goto(`/#/learn/${module4[0].id}`);
  for (const lesson of module4) {
    await test.step(lesson.id, async () => {
      await expect(page.locator('#lesson-title')).toContainText(lesson.title);
      const forward = page.locator('.lesson-footer .actions > *').last();
      await expect(forward).toBeDisabled();
      if (lesson.kind === 'scene') await playScene(page, lesson);
      else if (lesson.kind === 'sort') await sortCards(page, lesson);
      else await play[lesson.id](page);
      await button(page, 'Quick check').click();
      await forward.click();
    });
  }
  await page.goto('/');
  await expect(page.getByText(`${module4.length} of ${module4.length} complete`)).toBeVisible();
});
