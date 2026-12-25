import { expect, test } from '@playwright/test';

const first = '/#/learn/workshop/send-a-signal';
const lanterns = '/#/learn/workshop/set-the-lanterns';

test('complete the workshop, compare cases, and resume after refresh', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Start learning' }).click();
  await expect(page.getByRole('heading', { name: 'Send a signal' })).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Your Python code' });
  const run = page.getByRole('button', { name: 'Run', exact: true });
  const check = page.getByRole('button', { name: 'Check answer' });

  await editor.fill('print("Wrong signal")');
  await check.click();
  await expect(page.getByText('Not quite yet.', { exact: false })).toBeVisible();
  await expect(page.getByText('Expected:', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next lesson' })).toBeDisabled();

  await editor.fill("message = 'Workshop online!'\nprint(message)");
  await run.click();
  await expect(page.locator('.output pre')).toHaveText('Workshop online!');
  await expect(page.getByRole('button', { name: 'Next lesson' })).toBeDisabled();
  await check.click();
  await expect(page.getByText('Nice work! All checks passed.')).toBeVisible();
  await page.reload();
  await expect(editor).toContainText('print(message)');
  await page.getByRole('link', { name: 'Next lesson' }).click();

  await expect(page.getByRole('heading', { name: 'Read the gauge' })).toBeVisible();
  await editor.fill('print(12)');
  await check.click();
  await expect(page.getByText('3 cells × 4 units — Passed')).toBeVisible();
  await expect(page.getByText('5 cells × 2 units — Needs a change')).toBeVisible();
  await editor.fill('print(cells * units_per_cell)');
  await check.click();
  await expect(page.getByText('5 cells × 2 units — Passed')).toBeVisible();
  await page.getByRole('link', { name: 'Next lesson' }).click();

  await expect(page.getByRole('heading', { name: 'Set the lanterns' })).toBeVisible();
  await editor.fill('lanterns = int(input())\nprint(lanterns * 2)');
  await page.getByRole('textbox', { name: 'Program input' }).fill('7');
  await run.click();
  await expect(page.locator('.output pre')).toHaveText('14');
  await check.click();
  await expect(page.getByText('3 lanterns — Passed')).toBeVisible();
  await expect(page.getByText('5 lanterns — Passed')).toBeVisible();
  await page.getByRole('link', { name: 'See recap' }).click();
  await expect(page.getByRole('heading', { name: 'Workshop online!' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to the map' }).click();
  await expect(page.getByText('3 of 3 complete')).toBeVisible();
  await expect(page.getByText('Planned', { exact: true })).toHaveCount(3);
  await page.getByRole('link', { name: 'ATP Adventure home' }).click();
  await page.getByRole('link', { name: 'Continue learning' }).click();
  await expect(page.getByRole('heading', { name: 'Set the lanterns' })).toBeVisible();
});

test('explain Python errors and recover from an infinite loop', async ({ page }) => {
  await page.goto(lanterns);
  const editor = page.getByRole('textbox', { name: 'Your Python code' });
  const run = page.getByRole('button', { name: 'Run', exact: true });
  await editor.fill('  print(9)');
  await run.click();
  await expect(page.getByText(/Line 1 · IndentationError/)).toBeVisible();
  await editor.fill('int(input())');
  await page.getByRole('textbox', { name: 'Program input' }).clear();
  await run.click();
  await expect(page.getByText(/EOFError.*Add a value in Program input/)).toBeVisible();
  await editor.fill('while True:\n    pass');
  await run.click();
  await expect(page.getByText(/Run stopped after 4 seconds/)).toBeVisible();
  await expect(editor).toContainText('while True:');
  await editor.fill('print(20 + 1)');
  await run.click();
  await expect(page.locator('.output pre')).toHaveText('21');
});

test('uses a phone-sized layout and can retry a failed runtime without losing edits', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const runtime = '**/runtime/pyodide.mjs';
  await page.route(runtime, (route) => route.abort());
  await page.goto(first);
  await expect(page.getByRole('button', { name: 'Retry Python' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  await page.setViewportSize({ width: 540, height: 812 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(540);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole('button', { name: 'Jump to code' }).click();
  await expect(page).toHaveURL(new RegExp(`${first.slice(1)}$`));
  const editor = page.getByRole('textbox', { name: 'Your Python code' });
  await editor.fill('print("Workshop online!")');
  await page.unroute(runtime);
  await page.getByRole('button', { name: 'Retry Python' }).click();
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByText('Nice work! All checks passed.')).toBeVisible();
});
