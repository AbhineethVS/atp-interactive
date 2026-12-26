import { expect, test } from '@playwright/test';
import { lessons, topicsOf } from '../src/lessons';
import { answers } from './answers';
import { button, playScene, says, sortCards, submit } from './play';

const module3 = lessons.filter(({ module }) => module === 3);

test('finish Module 3 in order', async ({ page }) => {
  test.setTimeout(300_000);
  await page.goto(`/#/learn/${module3[0].id}`);
  for (const lesson of module3) {
    await test.step(lesson.id, async () => {
      await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
      await expect(button(page, 'Next')).toBeDisabled();
      if (lesson.kind === 'scene') await playScene(page, lesson);
      else if (lesson.kind === 'sort') await sortCards(page, lesson);
      else {
        await submit(page, answers[lesson.id]);
        await expect(page.getByText('Correct! Well done.')).toBeVisible({ timeout: 30_000 });
      }
      await button(page, 'Quick check').click();
      await page.getByRole('link', { name: 'Next', exact: true }).click();
    });
  }
  await page.goto('/');
  await expect(page.getByText(`${module3.length} of ${module3.length} complete`)).toBeVisible();
});

const mistakes: [lesson: string, code: string, says: string][] = [
  ['if-in-python', 'mark = int(input())\nif mark > 50:\n    print("Pass")\nelse:\n    print("Fail")', '50 is also a pass'],
  ['if-in-python', 'mark = int(input())\nif mark >= 50\n    print("Pass")', 'needs a colon'],
  ['if-in-python', 'mark = int(input())\nif mark >= 50:\nprint("Pass")', 'belongs inside the line above'],
  ['if-in-python', 'mark = int(input())\nif mark = 50:\n    print("Pass")', 'use two of them: =='],
  ['elif-in-python', 'n = int(input())\nif n > 0:\n    print("Positive")\nelse if n < 0:\n    print("Negative")', 'Write elif'],
  ['add-with-a-loop', 'n = int(input())\nt = 0\nfor i in range(n):\n    t += i\nprint(t)', 'range(1, n + 1)'],
  ['add-with-a-loop', 'n = int(input())\nt = 0\nfor i in range(1, n + 1):\n    t += i\n    print(t)', 'printing inside the loop'],
  ['change-a-list', 'bag = ["pen", "book"]\nbag.add("bottle")', 'use append()'],
  ['change-a-list', 'bag = ["pen", "book"]\nbag[2] = "bottle"', 'position is not in the list'],
  ['largest-in-a-list', 'print(max([int(x) for x in input().split()]))', 'not allowed here'],
  ['make-a-phone-book', 'book = {"Asha": 100, "Rahul": 200}\nprint(book[input()])', 'key is not in the dictionary'],
  ['write-a-function', 'def larger(a, b):\n    # Return the larger number\n    \n\nprint(larger(int(input()), int(input())))\n', 'function above this line is empty'],
  ['write-a-function', 'def larger(a, b):\n    print(a)\n\nprint(larger(int(input()), int(input())))', 'gives nothing back'],
  ['never-ending-calls', 'def list_sum(numbers):\n    return numbers[0] + list_sum(numbers[0:])\n\nprint(list_sum([1, 2, 3, 4]))', 'never stops'],
];

test('explain mistakes in loops, lists and functions', async ({ page }) => {
  test.setTimeout(120_000);
  for (const [lesson, code, message] of mistakes) {
    await page.goto(`/#/learn/${lesson}`);
    await submit(page, code);
    await expect(says(page), code).toContainText(message, { timeout: 30_000 });
    await expect(button(page, 'Next')).toBeDisabled();
  }
});

test('the course page opens one drop-down at a time', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: /: The pile of calls$/ });
  await expect(page.locator('.topic, .exercise-title').filter({ visible: true })).toHaveCount(0);
  await page.getByText('Loops, functions & recursion').click();
  await expect(page.locator('.topic').filter({ visible: true })).toHaveCount(topicsOf(3).length);
  await expect(link).toBeHidden();
  await page.getByText('Recursion', { exact: true }).filter({ visible: true }).click();
  await link.click();
  await expect(page.getByRole('heading', { name: 'The pile of calls' })).toBeVisible();
  await button(page, 'All exercises').click();
  await expect(page.locator('#exercise-menu').getByRole('link', { name: 'The pile of calls' })).toBeVisible();
  await expect(page.locator('#exercise-menu').getByText('Print a message')).toBeHidden();
  // Coming back opens the place where you stopped.
  await page.goto('/');
  await expect(link).toBeVisible();
  await expect(page.locator('.topic[open]')).toHaveCount(1);
});
