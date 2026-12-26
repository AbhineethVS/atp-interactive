import type { SceneLesson, Tone } from '../lessons';
import { boxes, choice, listText, show, typed } from '../show';
import type { Ask } from '../step-player';

type Run = SceneLesson['scene']['runs'][number];

export function rangeRun(start: number, stop: number, step: number, name: string): Run {
  const inside: number[] = [];
  for (let i = start; step > 0 ? i < stop : i > stop; i += step) inside.push(i);
  const [low, high] = [Math.min(start, stop), Math.max(start, stop)];
  const line = Array.from({ length: high - low + 1 }, (_, i) => low + i);
  if (step < 0) line.reverse();
  return {
    name,
    code: `for i in ${name}:\n    print(i)`,
    steps: show((s) => {
      const paint = (now?: number) => {
        s.rows = [{ boxes: line.map((n) => ({ text: String(n), tone: n === now ? 'now' as const : s.output.includes(String(n)) ? 'done' as const : n === stop ? 'dim' as const : undefined })) }];
      };
      paint();
      s.at(0, `It starts at ${start} and stops **before** ${stop}.${Math.abs(step) > 1 ? ` It moves ${step} at a time.` : step < 0 ? ' It counts down.' : ''}`,
        typed('What is the first value of `i`?', start, name.includes(',') ? 'The first number in the brackets is the start.' : 'When there is only one number in the brackets, we start from 0.'));
      inside.forEach((value, k) => {
        s.set('i', value);
        paint(value);
        s.at(0, k === 0 ? `Yes. \`i\` is ${value}.` : `\`i\` is now ${value}.`);
        s.print(value).at(1, `It prints ${value}.`, k === 1 ? typed('What is the next value of `i`?', inside[2], step === 1 ? 'Add 1.' : `Go ${step > 0 ? 'up' : 'down'} by ${Math.abs(step)}.`) : undefined);
      });
      paint();
      s.at(0, 'What about the last number in the brackets?', choice(`Will it print ${stop}?`, ['Yes', 'No'], 'No', 'Remember: it stops **before** that number.'));
      s.say(`Right. ${stop} is never printed. We got ${inside.length} numbers: ${inside.join(', ')}.`);
    }),
  };
}

export function skipRun(word: 'break' | 'continue' | 'pass'): Run {
  const effects = { break: 'We leave the loop', continue: 'We skip to the next number', pass: 'Nothing. We just go on' };
  const whys = {
    break: '`break` ends the loop at once. 3, 4 and 5 are never printed.',
    continue: '`continue` skips the rest of this round. So 3 is not printed, but the loop goes on.',
    pass: '`pass` does nothing at all. It only fills a place where Python needs a line.',
  };
  return {
    name: word,
    code: `for i in range(1, 6):\n    if i == 3:\n        ${word}\n    print(i)\nprint("Done")`,
    steps: show((s) => {
      for (let i = 1; i < 6; i++) {
        s.set('i', i).at(0, i === 1 ? 'The loop will count from 1 to 5.' : `\`i\` is now ${i}.`);
        if (i !== 3) s.at(1, `Is \`i\` 3? No. So we skip the line inside.`);
        else {
          s.at(1, 'Is `i` 3? Yes. So we do the line inside.');
          s.at(2, `We are at \`${word}\`.`, choice('What happens now?', Object.values(effects), effects[word], { break: 'Think of breaking out of a room.', continue: 'It means: go on with the next one.', pass: 'It is the laziest word in Python.' }[word]));
          s.at(2, whys[word]);
          if (word === 'break') break;
          if (word === 'continue') continue;
        }
        s.print(i).at(3, `It prints ${i}.`);
      }
      s.print('Done').at(4, 'The loop is over, so we go on with the line below it. That is the end.');
    }),
  };
}

export function starsRun(n: number): Run {
  return {
    name: String(n),
    code: `n = ${n}\nfor i in range(1, n + 1):\n    for j in range(i):\n        print("*", end=" ")\n    print()`,
    steps: show((s) => {
      s.set('n', n).at(0, `We want ${n} rows of stars.`);
      for (let i = 1; i <= n; i++) {
        s.set('i', i).at(1, i === 1 ? 'The outer loop picks the row. This is row 1.' : `Back to the outer loop. This is row ${i}.`, i > 1 ? typed('How many stars will this row have?', i, 'Look at `range(i)`. It repeats i times.') : undefined);
        s.output.push('');
        for (let j = 0; j < i; j++) {
          s.set('j', j).output[i - 1] += '* ';
          s.at(3, i === 1 ? 'The inner loop repeats once, so we get 1 star. `end=" "` keeps us on the same line.' : `Star ${j + 1} of ${i}.`);
        }
        s.at(4, 'The empty `print()` starts a new line.');
      }
      s.at(1, `Done! For every single row, the inner loop runs from the start again. We printed ${n * (n + 1) / 2} stars.`);
    }),
  };
}

const marks = [40, 75, 60, 90, 55];
const marksRow = (tones: Record<number, Tone> = {}) => [{ label: 'marks', boxes: boxes(marks, tones, true).map((box, i) => ({ ...box, below: String(i - marks.length) })) }];

export const listRuns: Run[] = [
  {
    name: 'One item',
    code: `marks = ${listText(marks)}\nprint(marks[0])\nprint(marks[3])\nprint(marks[-1])`,
    steps: show((s) => {
      s.rows = marksRow();
      s.at(0, 'This list has 5 numbers. The small number above each one is its **position**. Python starts counting from 0.', typed('Which mark is at position 0?', 40, 'Look for the small 0 above the squares.'));
      s.rows = marksRow({ 0: 'now' });
      s.print(40).at(1, 'Yes. `marks[0]` is the first one, 40.');
      s.rows = marksRow();
      s.at(2, 'The next line asks for position 3.', typed('What is `marks[3]`?', 90, 'Look for the small 3 above the squares. It is the fourth number.'));
      s.rows = marksRow({ 3: 'now' });
      s.print(90).at(2, 'Yes. Position 3 is the **fourth** number, because we started from 0.');
      s.rows = marksRow();
      s.at(3, 'The numbers below the squares count from the end. -1 is the last one.', typed('What is `marks[-1]`?', 55, 'Look for -1 below the squares.'));
      s.rows = marksRow({ 4: 'now' });
      s.print(55).at(3, 'Yes. `-1` is a quick way to get the last item, even if you do not know how long the list is.');
    }),
  },
  {
    name: 'A slice',
    code: `marks = ${listText(marks)}\nprint(marks[1:4])\nprint(marks[:2])\nprint(marks[3:])\nprint(marks[::-1])`,
    steps: show((s) => {
      const slice = (line: number, text: string, from: number, to: number, why: string) => {
        s.rows = marksRow(Object.fromEntries(marks.slice(from, to).map((_, i) => [from + i, 'now'])));
        s.print(text).at(line, why);
      };
      s.rows = marksRow();
      s.at(0, 'A **slice** takes a part of a list. `[1:4]` starts at position 1 and stops **before** position 4.', choice('What is `marks[1:4]`?', ['[40, 75, 60]', '[75, 60, 90]', '[75, 60, 90, 55]'], '[75, 60, 90]', 'Take positions 1, 2 and 3.'));
      slice(1, '[75, 60, 90]', 1, 4, 'Yes. Positions 1, 2 and 3. Position 4 is left out, just like in `range()`.');
      slice(2, '[40, 75]', 0, 2, 'With no first number, it begins at the start.');
      s.rows = marksRow();
      s.at(3, 'Now there is no last number. So it goes on to the end.', choice('What is `marks[3:]`?', ['[90, 55]', '[60, 90, 55]', '[90]'], '[90, 55]', 'Begin at position 3 and take everything after it too.'));
      slice(3, '[90, 55]', 3, 5, 'Yes. From position 3 to the end.');
      s.rows = [{ label: 'marks[::-1]', boxes: boxes([...marks].reverse(), {}) }];
      s.print('[55, 90, 60, 75, 40]').at(4, '`[::-1]` gives the whole list **backwards**. It works for text too.');
    }),
  },
];

const fruits = ['apple', 'mango', 'apple', 'kiwi', 'apple'];
export const countRun: Run = {
  name: 'fruits',
  code: `fruits = [${fruits.map((fruit) => `"${fruit}"`).join(', ')}]\ncount = {}\nfor fruit in fruits:\n    count[fruit] = count.get(fruit, 0) + 1\nprint(count)`,
  steps: show((s) => {
    const seen: Record<string, number> = {};
    const paint = (now?: number) => { s.rows = [{ label: 'fruits', boxes: boxes(fruits, Object.fromEntries(fruits.slice(0, now ?? 0).map((_, i) => [i, 'done'])) ) }]; if (now !== undefined && now < fruits.length) s.rows[0].boxes[now].tone = 'now'; };
    paint();
    s.at(1, 'We want to know how many of each fruit there are. `count` is an empty dictionary.');
    fruits.forEach((fruit, i) => {
      paint(i);
      const before = seen[fruit] ?? 0;
      s.at(2, `The next fruit is ${fruit}.`, i === 0 || i > 1 && before === 1 ? typed(`What will \`count["${fruit}"]\` be?`, before + 1, before ? `It was ${before}. Add 1.` : '`count.get(fruit, 0)` gives 0 when the fruit is not there yet. Then we add 1.') : undefined);
      seen[fruit] = before + 1;
      s.set(fruit, seen[fruit]).at(3, before ? `${fruit} is there already with ${before}. We add 1, so it is now ${before + 1}.` : `${fruit} is new. We start from 0 and add 1.`);
    });
    paint(fruits.length);
    s.print("{'apple': 3, 'mango': 1, 'kiwi': 1}").at(4, 'Done! A dictionary keeps a **value** for each **key**. Here the key is the fruit, and the value is how many.');
  }),
};

export function topThreeRun(numbers: number[]): Run {
  return {
    name: numbers.join(' '),
    steps: show((s) => {
      let top = [0, 0, 0];
      const places = ['First', 'Second', 'Third', 'Nowhere'];
      const paint = (at: number, changed?: number) => {
        s.rows = [
          { label: 'Big job: look at every number', boxes: boxes(numbers, Object.fromEntries(numbers.slice(0, Math.max(at, 0)).map((_, i) => [i, 'done']))) },
          { label: 'Small job: put one number in its place', boxes: top.map((n, i) => ({ text: String(n), above: places[i], tone: i === changed ? 'good' as const : undefined })) },
        ];
        if (at >= 0 && at < numbers.length) s.rows[0].boxes[at].tone = 'now';
      };
      paint(-1);
      s.say('We want the three largest numbers. That sounds hard. So we split it into a **big job** and a **small job**. The top three start at 0.');
      numbers.forEach((x, i) => {
        paint(i);
        const spot = [...top, -1].findIndex((n) => x > n);
        s.say(`Now it is the turn of ${x}.`, choice(`Where does ${x} go?`, places, places[spot], `Compare ${x} with ${listText(top)}, from left to right. It takes the place of the first smaller number.`));
        const before = top;
        top = [...top.slice(0, spot), x, ...top.slice(spot)].slice(0, 3);
        if (spot === 3) top = before;
        paint(i, spot);
        s.say(spot === 3 ? `${x} is not bigger than any of them, so nothing changes.` : `${x} goes to ${places[spot].toLowerCase()} place.${spot < 2 ? ' The ones after it move down.' : ''}`);
      });
      paint(numbers.length);
      s.say(`Done! The top three are ${top.join(', ')}. The small job is easy, and the big job just uses it again and again. This is called **decomposition**.`);
    }),
  };
}

export function squareRun(n: number): Run {
  return {
    name: String(n),
    code: `def square(n):\n    result = n * n\n    return result\n\nprint("Start")\nanswer = square(${n})\nprint(answer)`,
    steps: show((s) => {
      s.at(0, 'Python reads from the top. `def` **makes** a function called `square`.', choice('Does Python run the lines inside it now?', ['Yes', 'No'], 'No', 'Making a function is like writing down a recipe. Have you cooked anything yet?'));
      s.at(0, 'Right. It only remembers the function. The lines inside wait until someone **calls** it.');
      s.print('Start').at(4, 'So this is the first line that really does something.');
      s.at(5, `Here we call the function. The value ${n} goes in.`, choice('Where does Python go next?', ['Up to line 1', 'Down to line 7'], 'Up to line 1', 'We cannot finish this line until `square` gives us an answer.'));
      s.stack = [{ text: `square(${n})`, tone: 'now' }];
      s.set('n', n).at(0, `We jump into the function. Inside it, \`n\` is ${n}.`);
      s.at(1, `Now the lines inside run.`, typed('What is `result`?', n * n, `Work out ${n} * ${n}.`));
      s.set('result', n * n).at(1, `\`result\` is ${n * n}.`);
      s.at(2, `\`return\` sends ${n * n} back to the place that called it. The function is finished.`);
      s.stack = [];
      delete s.values.n; delete s.values.result;
      s.set('answer', n * n).at(5, `We are back on line 6. \`square(${n})\` became ${n * n}, and we keep it in \`answer\`.`);
      s.print(n * n).at(6, `It prints ${n * n}. You can now call \`square\` with any number, as many times as you like.`);
    }),
  };
}

export function countdownRun(from: number): Run {
  return {
    name: String(from),
    code: `def countdown(n):\n    if n == 0:\n        print("Go!")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(${from})`,
    steps: show((s) => {
      s.stack = [{ text: `countdown(${from})`, tone: 'now' }];
      s.at(7, `We call \`countdown(${from})\`.`);
      for (let n = from; n > 0; n--) {
        s.at(1, `Is ${n} equal to 0? No. So we go on.`);
        s.print(n).at(4, `It prints ${n}.`);
        s.at(5, 'Now the function calls **itself**, with a smaller number.', typed('What number goes into the next call?', n - 1, `Work out ${n} - 1.`));
        s.stack[s.stack.length - 1] = { text: `countdown(${n})`, note: 'waiting' };
        s.stack.push({ text: `countdown(${n - 1})`, tone: 'now' });
        s.at(0, `A new \`countdown(${n - 1})\` begins. The old one waits below it.`);
      }
      s.at(1, 'Is 0 equal to 0?', choice('What happens now?', ['It calls itself again', 'It prints Go! and stops'], 'It prints Go! and stops', 'Look at the lines inside the `if`.'));
      s.print('Go!').at(2, 'Yes. This is the **base case**. It does not call itself any more.');
      s.stack = [];
      s.at(3, 'The last call ends, then the one below it, and so on, until none are waiting. Done!');
    }),
  };
}

type Recursion = {
  code: string;
  name: string;
  args: number[];
  /** Lines of the check, the base return and the recursive return. */
  lines: [check: number, base: number, again: number, call: number];
  isBase: (args: number[]) => boolean;
  check: (args: number[]) => string;
  baseValue: (args: number[]) => number;
  next: (args: number[]) => number[];
  /** What is left to do when the answer comes back, like `4 * `. Leave it out when nothing is left. */
  pending?: (args: number[]) => string;
  combine?: (args: number[], value: number) => number;
  askNext?: (args: number[]) => Ask;
  sayNext?: (args: number[]) => string;
  end: (value: number) => string;
};

export function recursionRun({ code, name, args, lines: [check, base, again, callLine], isBase, check: condition, baseValue, next, pending, combine, askNext, sayNext, end }: Recursion): Run {
  const call = (values: number[]) => `${name}(${values.join(', ')})`;
  return {
    name: args.join(', '),
    code: `${code}\n\nprint(${call(args)})`,
    steps: show((s) => {
      const waiting: number[][] = [];
      let now = args;
      s.stack = [{ text: call(now), tone: 'now' }];
      s.at(callLine, `We call \`${call(now)}\`.`);
      while (!isBase(now)) {
        const following = next(now);
        s.at(check, `\`${condition(now)}\`? No. So this is not the base case yet.`);
        s.at(again, sayNext?.(now) ?? `\`${call(now)}\` cannot finish yet. It first needs \`${call(following)}\`.`, askNext?.(now));
        s.stack[s.stack.length - 1] = { text: call(now), note: pending ? `waits for ${pending(now)}?` : 'waiting' };
        s.stack.push({ text: call(following), tone: 'now' });
        s.at(0, `So \`${call(following)}\` goes on top, and \`${call(now)}\` waits.`);
        waiting.push(now);
        now = following;
      }
      s.at(check, `\`${condition(now)}\`?`, choice('Is this the base case?', ['Yes', 'No'], 'Yes', 'Check the numbers again. Is the condition true?'));
      let value = baseValue(now);
      s.stack[s.stack.length - 1] = { text: call(now), note: `gives back ${value}`, tone: 'good' };
      s.at(base, `Yes. It gives back ${value} without calling itself. **The pile stops growing.**`);
      if (!combine || !pending) {
        s.stack = [{ text: call(args), note: `gives back ${value}`, tone: 'good' }];
        s.at(again, `Every waiting call just passes ${value} down to the one below it.`);
      } else {
        while (waiting.length) {
          const back = waiting.pop()!;
          s.stack.pop();
          s.stack[s.stack.length - 1] = { text: call(back), note: `now has ${pending(back)}${value}`, tone: 'now' };
          s.at(again, `The top one is gone. \`${call(back)}\` can go on now, with ${value}.`, typed(`What does \`${call(back)}\` give back?`, combine(back, value), `Work out ${pending(back)}${value}.`));
          value = combine(back, value);
          s.stack[s.stack.length - 1] = { text: call(back), note: `gives back ${value}`, tone: 'good' };
          s.at(again, `It gives back ${value}.`);
        }
      }
      s.stack = [];
      s.print(value).at(callLine, end(value));
    }),
  };
}

export const factorialRun = (n: number) => recursionRun({
  code: 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)', name: 'factorial', args: [n], lines: [1, 2, 3, 5],
  isBase: ([x]) => x === 1, check: ([x]) => `${x} == 1`, baseValue: () => 1, next: ([x]) => [x - 1], pending: ([x]) => `${x} * `, combine: ([x], value) => x * value,
  end: (value) => `Done! The answer is ${value}. The last call to start was the first to finish. This pile is called the **call stack**.`,
});

export const digitsRun = (n: number) => recursionRun({
  code: 'def sum_digits(n):\n    if n < 10:\n        return n\n    return n % 10 + sum_digits(n // 10)', name: 'sum_digits', args: [n], lines: [1, 2, 3, 5],
  isBase: ([x]) => x < 10, check: ([x]) => `${x} < 10`, baseValue: ([x]) => x, next: ([x]) => [Math.floor(x / 10)], pending: ([x]) => `${x % 10} + `, combine: ([x], value) => x % 10 + value,
  askNext: ([x]) => typed(`What is \`${x} // 10\`?`, Math.floor(x / 10), 'It removes the last digit.'),
  sayNext: ([x]) => `We take off the last digit, ${x % 10}, and keep it for later.`,
  end: (value) => `Done! ${String(n).split('').join(' + ')} = ${value}.`,
});

export const addRun = (a: number, b: number) => recursionRun({
  code: 'def add(a, b):\n    if b == 0:\n        return a\n    return add(a + 1, b - 1)', name: 'add', args: [a, b], lines: [1, 2, 3, 5],
  isBase: ([, y]) => y === 0, check: ([, y]) => `${y} == 0`, baseValue: ([x]) => x, next: ([x, y]) => [x + 1, y - 1],
  askNext: ([x, y]) => choice('What is the next call?', [`add(${x + 1}, ${y - 1})`, `add(${x - 1}, ${y + 1})`, `add(${x + 1}, ${y})`], `add(${x + 1}, ${y - 1})`, 'a goes up by 1, and b goes down by 1.'),
  sayNext: () => 'Move 1 from `b` to `a`. The total stays the same, but `b` gets smaller.',
  end: (value) => `Done! ${a} + ${b} = ${value}. We only ever added 1 or took away 1.`,
});

export const gcdRun = (a: number, b: number) => recursionRun({
  code: 'def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)', name: 'gcd', args: [a, b], lines: [1, 2, 3, 5],
  isBase: ([, y]) => y === 0, check: ([, y]) => `${y} == 0`, baseValue: ([x]) => x, next: ([x, y]) => [y, x % y],
  askNext: ([x, y]) => typed(`What is \`${x} % ${y}\`?`, x % y, `Divide ${x} by ${y}. What is left over?`),
  sayNext: ([x, y]) => `The next call uses ${y}, and what is left when ${x} is divided by ${y}.`,
  end: (value) => `Done! ${value} is the largest number that divides both ${a} and ${b}.`,
});

/** Where each call of fib(n) goes in the tree, in the order Python makes them. */
function fibNodes(n: number, memo: boolean) {
  const nodes: { n: number; value: number; x: number; y: number; from?: number; again: boolean; children: number[] }[] = [];
  const known = new Set<number>();
  let column = 0;
  const visit = (k: number, depth: number, from?: number): number => {
    const index = nodes.length;
    const again = known.has(k) && k > 1;
    const node = { n: k, value: 0, x: 0, y: depth * 58, from, again, children: [] as number[] };
    nodes.push(node);
    if (k <= 1 || (memo && again)) node.x = column++ * 82;
    else {
      node.children = [visit(k - 1, depth + 1, index), visit(k - 2, depth + 1, index)];
      node.x = (nodes[node.children[0]].x + nodes[node.children[1]].x) / 2;
    }
    let [a, b] = [0, 1];
    for (let i = 0; i < k; i++) [a, b] = [b, a + b];
    node.value = a;
    known.add(k);
    return index;
  };
  visit(n, 0);
  return nodes;
}

export function fibRun(n: number, mode: 'plain' | 'count' | 'memo', name = String(n)): Run {
  const nodes = fibNodes(n, mode === 'memo');
  return {
    name,
    steps: show((s) => {
      s.set('Calls', 0);
      const visit = (i: number) => {
        const node = nodes[i];
        s.tree.push({ text: `fib(${node.n})`, x: node.x, y: node.y, from: node.from, tone: 'now' });
        s.set('Calls', s.tree.length);
        const me = s.tree[i];
        const quick = node.n <= 1 || (mode === 'memo' && node.again);
        if (mode === 'memo' && node.again) {
          s.say(`We need \`fib(${node.n})\`. But we worked that out before.`, choice('What should we do?', ['Work it out again', 'Use the saved answer'], 'Use the saved answer', 'Why do the same work twice?'));
        } else if (mode === 'count' && node.again) s.say(`\`fib(${node.n})\` **again**. We did this before, but plain recursion does not remember.`);
        else if (node.n <= 1) s.say(`\`fib(${node.n})\` is a base case. It gives back ${node.n}.`);
        else s.say(i === 0 ? `We want \`fib(${n})\`. It needs \`fib(${n - 1})\` and \`fib(${n - 2})\`.` : `\`fib(${node.n})\` is not a base case. It needs two more calls.`);
        if (quick) {
          me.text += `=${node.value}`;
          me.tone = mode === 'memo' && node.again ? 'good' : 'done';
          if (me.tone === 'good') s.say(`We just use the saved answer, ${node.value}. The whole branch below it is skipped.`);
          return;
        }
        me.tone = mode === 'count' && node.again ? 'bad' : undefined;
        node.children.forEach(visit);
        const [a, b] = node.children.map((child) => nodes[child].value);
        me.tone = 'now';
        if (mode === 'plain') s.say(`Both answers for \`fib(${node.n})\` are back: ${a} and ${b}.`, typed(`What is \`fib(${node.n})\`?`, a + b, `Add them: ${a} + ${b}.`));
        me.text += `=${node.value}`;
        me.tone = mode === 'count' && node.again ? 'bad' : 'done';
        if (mode === 'memo') { s.set(`fib(${node.n})`, node.value); s.say(`\`fib(${node.n})\` is ${node.value}. We **save** it, so we never have to work it out again.`); }
      };
      visit(0);
      const { value } = nodes[0];
      const total = nodes.length;
      if (mode === 'count') {
        const twos = nodes.filter((node) => node.n === 2).length;
        s.say('Now look at the whole tree. The pink ones are repeats.', typed('How many times did we work out `fib(2)`?', twos, 'Count every `fib(2)` in the picture.'));
        s.say(`Yes, ${twos} times. It took ${total} calls to find \`fib(${n})\` = ${value}. That is a lot of wasted work.`);
      } else if (mode === 'memo') s.say(`Done! It took only ${total} calls to find \`fib(${n})\` = ${value}.`);
      else s.say(`Done! \`fib(${n})\` is ${value}. It took ${total} calls, because every call makes two more.`);
    }),
  };
}
