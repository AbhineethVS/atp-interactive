import { expect, test, type Page } from '@playwright/test';

const open = (page: Page, id: string) => page.goto(`/#/learn/${id}`);
const editor = (page: Page) => page.getByRole('textbox', { name: 'Your Python code' });
const terminal = (page: Page) => page.locator('.terminal-body');

async function submit(page: Page, code: string) {
  await editor(page).fill(code);
  await page.getByRole('button', { name: 'Submit answer' }).click();
}

test('finish all six lessons in order and keep progress after a refresh', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Coming later')).toHaveCount(1);
  await page.getByRole('link', { name: 'Start learning' }).click();
  const next = page.getByRole('link', { name: 'Next', exact: true });

  await expect(page.getByRole('heading', { name: 'Print a message' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await submit(page, 'print("Hello")');
  await expect(page.getByText('Correct! Well done.')).toBeVisible();
  await page.getByRole('button', { name: 'Quick check' }).click();
  const question = page.getByRole('group', { name: /Good night/ });
  await question.getByRole('button', { name: 'print(Good night)' }).click();
  await expect(question.getByRole('status')).toContainText('quotes are missing');
  await question.getByRole('button', { name: 'print("Good night")' }).first().click();
  await expect(question.getByRole('status')).toContainText('Yes.');
  await page.reload();
  await expect(editor(page)).toContainText('print("Hello")');
  await next.click();

  await expect(page.getByRole('heading', { name: 'Use variables' })).toBeVisible();
  await submit(page, 'price = 10\nquantity = 3\ntotal = price * quantity\nprint(total)');
  await expect(page.getByText('Correct! Well done.')).toBeVisible();
  await next.click();

  await expect(page.getByRole('heading', { name: 'Ask for a number' })).toBeVisible();
  await editor(page).fill('n = int(input("How many? "))\nprint(n * 2)');
  await page.getByRole('textbox', { name: 'Input' }).fill('7');
  await page.getByRole('button', { name: 'Run', exact: true }).click();
  await expect(page.locator('.screen-output')).toHaveText('How many? 7\n14');
  await page.getByRole('button', { name: 'Submit answer' }).click();
  await expect(page.getByText('Correct! Well done.')).toBeVisible();
  await next.click();

  await expect(page.getByRole('heading', { name: 'Follow the steps' })).toBeVisible();
  const step = page.getByRole('button', { name: 'Next step' });
  const answer = page.locator('#ask-answer');
  await step.click(); await step.click(); await step.click();
  await expect(step).toHaveAttribute('aria-disabled', 'true');
  await answer.fill('5');
  await answer.press('Enter');
  await expect(page.getByText('Not quite. Add them: 0 + 1.')).toBeVisible();
  for (const total of ['1', '3', '6']) {
    await answer.fill(total);
    await answer.press('Enter');
    await step.click(); await step.click();
  }
  await answer.fill('6');
  await answer.press('Enter');
  await expect(page.getByText('Done! The answer is 6.')).toBeVisible();
  await next.click();

  await expect(page.getByRole('heading', { name: 'Read a flowchart' })).toBeVisible();
  await step.click(); await step.click();
  await page.getByRole('button', { name: 'No', exact: true }).click();
  await expect(page.getByText('Not quite. 8 comes before 12 when you count, so it is less.')).toBeVisible();
  await page.getByRole('button', { name: 'Yes', exact: true }).click();
  await step.click();
  await answer.fill('10');
  await answer.press('Enter');
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Now try age 30' }).click();
  await step.click(); await step.click();
  await page.getByRole('button', { name: 'No', exact: true }).click();
  await step.click();
  await answer.fill('20');
  await answer.press('Enter');
  await next.click();

  await expect(page.getByRole('heading', { name: 'Pick the best one now' })).toBeVisible();
  await page.getByRole('button', { name: 'Task of 6 hours' }).click();
  await page.getByRole('button', { name: 'Task of 3 hours' }).click();
  await expect(page.getByText('That task needs 3 hours, but you have only 2 hours left.')).toBeVisible();
  await page.getByRole('button', { name: 'Check my plan' }).click();
  await expect(page.getByText('more is possible', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Clear' }).click();
  for (const hours of ['1 hour', '2 hours', '3 hours']) await page.getByRole('button', { name: `Task of ${hours}` }).click();
  await page.getByRole('button', { name: 'Check my plan' }).click();
  await page.getByRole('button', { name: 'Try the coin puzzle' }).click();
  await page.getByRole('button', { name: 'Coin of 3' }).click();
  await expect(page.getByText('3 fits, but greedy wants the biggest coin')).toBeVisible();
  for (const coin of [4, 1, 1]) await page.getByRole('button', { name: `Coin of ${coin}` }).click();
  await page.getByRole('button', { name: 'Try to beat greedy' }).click();
  await page.getByRole('button', { name: 'Coin of 3' }).click();
  await page.getByRole('button', { name: 'Coin of 3' }).click();
  await expect(page.getByText('You beat greedy!', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Finish' }).click();
  await expect(page.getByText('3 of 3 complete')).toBeVisible();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
});

const mistakes: Record<string, [code: string, says: string, suggests: string][]> = {
  'print-a-message': [
    ['# nothing yet', 'There is no code yet.', 'Write your code'],
    ['print(Good day)', 'Text needs quotes around it.', 'print("Good day")'],
    ['print(Hello)', 'Python thinks Hello is a variable', 'print("Hello")'],
    ['Hello there', 'Python does not know what to do with these words.', 'print("Hello there")'],
    ['Print("Hello")', 'Capital letters matter.', 'Change Print to print'],
    ['print("Hello"', 'You opened a bracket but did not close it.', 'Add )'],
    ['print("Hello)', 'no closing quote', 'Add a quote'],
    ['print(“Hello”)', 'curly quotes', 'straight quotes'],
    ['print "Hello"', 'print needs brackets.', 'print("Hello")'],
    ['  print("Hello")', 'spaces at the start of this line are wrong', 'Remove the extra spaces'],
    ['print("hello")', 'Only the capital letters are different.', 'Hello'],
    ['print("Hello!")', 'Only a space or a symbol is different.', 'Hello'],
    ['x = "Hello"', 'it did not show anything', 'Use print()'],
    ['print("Bye")', 'the answer is different', 'Compare the two boxes'],
  ],
  'use-variables': [
    ['price = 10\nquantity = 3\nprint(30)', 'Almost there.', 'price * quantity'],
    ['price = 10\nquantity = 3\nprint(price + quantity)', 'the answer is different', 'Compare the two boxes'],
    ['price = 10\nquantity = 3\nprint("Total", price * quantity)', 'so is something extra', 'Print only 30'],
    ['price = 10\nprint(price * quantty)', 'does not know the name quantty', 'Check the spelling'],
  ],
  'ask-for-a-number': [
    ['n = input()\nprint(n * 2)', 'When the user types 4', 'Put int() around input()'],
    ['n = int(input())\nprint(n)', 'When the user types 4', 'Multiply it by 2'],
    ['print(8)', 'When the user types 10', 'Use input()'],
    ['n = input()\nprint(n + 2)', 'maths with text', 'int()'],
  ],
};

for (const [lesson, cases] of Object.entries(mistakes)) {
  test(`explain common mistakes in plain words: ${lesson}`, async ({ page }) => {
    await open(page, lesson);
    for (const [code, says, suggests] of cases) {
      await submit(page, code);
      await expect(terminal(page), code).toContainText(says);
      await expect(terminal(page).locator('.fix'), code).toContainText(suggests);
      await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
    }
  });
}

test('recover from missing input and an infinite loop', async ({ page }) => {
  await open(page, 'ask-for-a-number');
  const run = page.getByRole('button', { name: 'Run', exact: true });
  await editor(page).fill('int(input())');
  await page.getByRole('textbox', { name: 'Input' }).clear();
  await run.click();
  await expect(page.getByText('the Input box is empty', { exact: false })).toBeVisible();
  await editor(page).fill('while True:\n    pass');
  await run.click();
  await expect(page.getByText(/Run stopped after 4 seconds/)).toBeVisible();
  await expect(editor(page)).toContainText('while True:');
  await editor(page).fill('print(20 + 1)');
  await run.click();
  await expect(page.locator('.screen-output')).toHaveText('21');
});

test('play runs the steps and stops at a question', async ({ page }) => {
  await open(page, 'follow-the-steps');
  await page.getByRole('button', { name: 'Play' }).click();
  await expect(page.getByText('What is the new total?')).toBeVisible();
  await expect(page.getByText('Step 4 of')).toBeVisible();
  await page.getByRole('button', { name: '5', exact: true }).click();
  await expect(page.getByText('Step 1 of')).toBeVisible();
  await expect(page.getByText('FOR i = 1 TO 5')).toBeVisible();
});

test('fits a phone and can retry a failed runtime without losing edits', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const width = () => page.evaluate(() => document.documentElement.scrollWidth);
  for (const id of ['follow-the-steps', 'read-a-flowchart', 'greedy-choices']) {
    await open(page, id);
    await expect(page.locator('#activity .picture')).toBeVisible();
    await expect.poll(width).toBe(375);
  }
  const runtime = '**/runtime/pyodide.mjs';
  await page.route(runtime, (route) => route.abort());
  await open(page, 'print-a-message');
  await expect(page.getByRole('button', { name: 'Retry Python' })).toBeVisible();
  await expect.poll(width).toBe(375);
  await page.getByRole('button', { name: 'Jump to activity' }).click();
  await editor(page).fill('print("Hello")');
  await page.unroute(runtime);
  await page.getByRole('button', { name: 'Retry Python' }).click();
  await page.getByRole('button', { name: 'Submit answer' }).click();
  await expect(page.getByText('Correct! Well done.')).toBeVisible();
});
