import { expect, test, type Page } from '@playwright/test';
import { lessons } from '../src/lessons';
import { nextOperator, workOut } from '../src/python-order';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });
const says = (page: Page) => page.locator('.player-body, .terminal-body');

test('every lesson is complete and has sound questions', () => {
  expect(new Set(lessons.map(({ id }) => id)).size).toBe(lessons.length);
  for (const lesson of lessons) {
    expect(lesson.quiz.length, lesson.id).toBeGreaterThan(0);
    expect(lesson.exam, lesson.id).toBeTruthy();
    for (const { ask, options } of lesson.quiz) {
      expect(options.filter(({ right }) => right), ask).toHaveLength(1);
      expect(new Set(options.map(({ text }) => text)).size, ask).toBe(options.length);
    }
    if (lesson.kind === 'sort') {
      const { groups, cards } = lesson.sort;
      expect(new Set(cards.map(({ group }) => group)).size, lesson.id).toBe(groups.length);
    }
  }
});

const answers: Record<string, string> = {
  'print-a-message': 'print("Hello")',
  'use-variables': 'price = 10\nquantity = 3\nprint(price * quantity)',
  'ask-for-a-number': 'n = int(input("Number? "))\nprint(n * 2)',
  'print-many-things': 'day = 15\nmonth = 8\nyear = 1947\nprint(day, month, year, sep="-")',
  'divide-and-remainder': 'm = int(input())\nprint(m // 60)\nprint(m % 60)',
  'use-math-tools': 'import math\narea = int(input())\nprint(math.sqrt(area))',
  'find-the-bug': 'a = int(input())\nb = int(input())\naverage = (a + b) / 2\nprint(average)',
};

const play: Record<string, (page: Page) => Promise<void>> = {
  'trial-and-error': async (page) => {
    for (const key of [1, 2, 6]) await button(page, `Key ${key}`).click();
    await expect(says(page)).toContainText('It took 3 tries');
    await button(page, 'Now a number lock').click();
    await button(page, '30').click();
    await expect(says(page)).toContainText('10 times more');
    await button(page, '1000').click();
  },
  'rule-of-thumb': async (page) => {
    await button(page, /^Station/).click();
    await expect(says(page)).toContainText('something else is closer');
    for (const place of ['Shop', 'Bank', 'Library', 'Station']) await button(page, new RegExp(`^${place}`)).click();
    await expect(says(page)).toContainText('23 km');
    await button(page, 'Show the shortest trip').click();
    await expect(says(page)).toContainText('only 19 km');
  },
  'guess-and-check': async (page) => {
    await button(page, 'Check').click();
    await expect(says(page)).toContainText('36 legs is too many');
    for (let i = 0; i < 5; i++) await button(page, 'One more hen').click();
    await button(page, 'Check').click();
    await expect(says(page)).toContainText('26 legs is too few');
    await button(page, 'One less hen').click();
    await button(page, 'Check').click();
    await expect(says(page)).toContainText('You found it!');
  },
  'work-backwards': async (page) => {
    await button(page, 'Next step').click();
    await button(page, '9:40').click();
    await expect(says(page)).toContainText('Go back 40 minutes from 9:00');
    for (const time of ['8:20', '8:00', '7:30']) {
      await button(page, time).click();
      if (time !== '7:30') await button(page, 'Next step').click();
    }
  },
  'close-the-gap': async (page) => {
    const move = async (from: string, to: string) => {
      await button(page, new RegExp(`^Rod ${from}`)).click();
      await button(page, new RegExp(`^Rod ${to}`)).click();
    };
    await move('A', 'C');
    await move('A', 'C');
    await expect(says(page)).toContainText('A bigger disk cannot go on a smaller one');
    for (const [from, to] of ['AB', 'CB', 'AC', 'BA', 'BC', 'AC']) await move(from, to);
    await expect(says(page)).toContainText('Solved in 7 moves');
  },
  'go-back-and-try-again': async (page) => {
    const back = button(page, 'Go back');
    await expect(back).toBeDisabled();
    await button(page, 'Room C').click();
    await expect(says(page)).toContainText('no door from here to C');
    await button(page, 'Room B').click();
    await button(page, 'Room F').click();
    await expect(says(page)).toContainText('dead end');
    await back.click();
    await button(page, 'Room E').click();
    await back.click();
    await expect(says(page)).toContainText('go back once more');
    await back.click();
    await button(page, 'Room A').click();
    await button(page, 'Room D').click();
    await expect(says(page)).toContainText('You found the way out: Start, A, D');
  },
  'inside-a-computer': async (page) => {
    const next = button(page, 'Next step');
    for (let i = 0; i < 6; i++) await next.click();
    await button(page, 'Memory').click();
    await expect(says(page)).toContainText('the part that does the maths');
    await button(page, 'ALU').click();
    await page.locator('#ask-answer').fill('8');
    await page.locator('#ask-answer').press('Enter');
    for (let i = 0; i < 4; i++) await next.click();
  },
  'six-steps': async (page) => {
    await button(page, 'Write the program').click();
    await expect(says(page)).toContainText('Not yet.');
    for (const name of ['Understand the problem', 'Formulate a model', 'Develop an algorithm', 'Write the program', 'Test the program', 'Evaluate the solution']) await button(page, name).click();
  },
  'work-with-bits': async (page) => {
    await button(page, 'Check').click();
    await expect(says(page)).toContainText('column for 1');
    const rounds = [[1], [4, 2, 1], [4, 2], [8, 2]];
    for (const [i, places] of rounds.entries()) {
      for (const place of places) await button(page, `Bit for ${place}: 0`).click();
      await button(page, 'Check').click();
      if (i < rounds.length - 1) await button(page, 'Next one').click();
    }
  },
};

test('finish Module 1 in order', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await page.getByRole('link', { name: 'Start learning' }).click();
  for (const lesson of lessons.filter(({ module }) => module === 1)) {
    await test.step(lesson.id, async () => {
      await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
      await expect(button(page, 'Next')).toBeDisabled();
      if (lesson.kind === 'code') {
        await page.getByRole('textbox', { name: 'Your Python code' }).fill(answers[lesson.id]);
        await button(page, 'Submit answer').click();
        await expect(page.getByText('Correct! Well done.')).toBeVisible();
      } else if (lesson.kind === 'sort') {
        const { groups, cards } = lesson.sort;
        const group = (index: number) => page.locator('.group').nth(index).getByRole('button');
        await group((cards[0].group + 1) % groups.length).click();
        await expect(says(page)).toContainText('Not quite.');
        for (const [i, card] of cards.entries()) {
          await group(card.group).click();
          if (i < cards.length - 1) await button(page, 'Next card').click();
        }
      } else if (lesson.kind === 'expression') {
        for (const [i, { tokens: first }] of lesson.puzzle.rounds.entries()) {
          for (let tokens = first; tokens.length > 1;) {
            const at = nextOperator(tokens);
            await page.locator('.lines li').last().locator(':scope > *').nth(at).click();
            tokens = workOut(tokens, at).tokens;
          }
          if (i < lesson.puzzle.rounds.length - 1) await button(page, 'Next one').click();
        }
      } else await play[lesson.id](page);

      await button(page, 'Quick check').click();
      await expect(page.locator('#after')).toBeInViewport();
      await page.getByRole('link', { name: 'Next', exact: true }).click();
    });
  }
  await page.goto('/');
  await expect(page.getByText('21 of 21 complete')).toBeVisible();
});

test('expressions give the same answers as Python', async ({ page }) => {
  const rounds = lessons.flatMap((lesson) => lesson.kind === 'expression' ? lesson.puzzle.rounds : []);
  await page.goto('/#/learn/print-a-message');
  await page.getByRole('textbox', { name: 'Your Python code' }).fill(rounds.map(({ tokens }) => `print(${tokens.join(' ')})`).join('\n'));
  await button(page, 'Run').click();
  const ours = rounds.map(({ tokens }) => {
    while (tokens.length > 1) tokens = workOut(tokens, nextOperator(tokens)).tokens;
    return tokens[0];
  });
  await expect(page.locator('.screen-output')).toHaveText(ours.join('\n'));
});

test('a wrong operator is explained', async ({ page }) => {
  await page.goto('/#/learn/what-goes-first');
  await button(page, '+').click();
  await expect(says(page)).toContainText('* goes before +');
  await button(page, '*').click();
  await button(page, '+').click();
  await expect(says(page)).toContainText('the answer is 14');
});

test('watch the tower puzzle, then try it', async ({ page }) => {
  await page.goto('/#/learn/close-the-gap');
  await page.clock.install();
  await button(page, 'Show me').click();
  for (let i = 0; i < 8; i++) await page.clock.runFor(2300);
  await expect(says(page)).toContainText('Done in 7 moves');
  await expect(button(page, 'Next')).toBeDisabled();
  await button(page, 'Try it myself').click();
  await expect(button(page, 'Rod A: small, middle, big, from the top')).toBeEnabled();
});

test('every lesson fits a phone and small laptops', async ({ page }) => {
  test.setTimeout(120_000);
  for (const [width, height] of [[360, 740], [1024, 600], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    for (const { id } of lessons) {
      await page.goto(`/#/learn/${id}`);
      await expect(page.locator('#activity .bar, #activity .tabs').first()).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth), id).toBe(width);
      const picture = page.locator('.picture');
      if (!await picture.count()) continue;
      expect(await picture.evaluate((box) => box.scrollWidth - box.clientWidth), `${id} at ${width}`).toBe(0);
      // Anything above the top edge can never be scrolled into view.
      const hidden = await picture.evaluate((box) => [...box.querySelectorAll('button, li, svg')].filter((item) => item.getBoundingClientRect().top < box.getBoundingClientRect().top - 1).length);
      expect(hidden, `${id} at ${width}: hidden above the picture`).toBe(0);
    }
  }
});
