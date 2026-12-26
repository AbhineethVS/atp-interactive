import type { Box, SceneLesson, Tone } from '../lessons';
import { boxes, choice, listText, show, typed } from '../show';

type Run = SceneLesson['scene']['runs'][number];

const range = (from: number, to: number) => Array.from({ length: Math.max(to - from, 0) }, (_, i) => from + i);
const paint = (positions: number[], tone: Tone): Record<number, Tone> => Object.fromEntries(positions.map((i) => [i, tone]));

/** Every password of two letters, in the order a brute force search makes them. */
export function passwordRun(letters: string[]): Run {
  const total = letters.length ** 2;
  return {
    name: letters.join(' '),
    code: `letters = [${letters.map((letter) => `"${letter}"`).join(', ')}]\nfor first in letters:\n    for second in letters:\n        print(first + second)`,
    steps: show((s) => {
      s.rows = [{ label: 'Letters we can use', boxes: boxes(letters) }];
      s.at(0, `A password has 2 letters. Each one is ${letters.slice(0, -1).join(', ')} or ${letters[letters.length - 1]}. We forgot it, so we list **every** possible password.`);
      letters.forEach((first, i) => {
        s.set('first', first).at(1, `The first letter is ${first}.`, i === 1 ? typed(`How many passwords start with ${first}?`, letters.length, `The second letter can be any of the ${letters.length} letters.`) : undefined);
        letters.forEach((second) => { s.set('second', second).print(first + second).at(3, `Try ${first + second}.`); });
      });
      s.at(1, 'That was all of them.', typed('How many passwords did we list?', total, 'Count the lines of the output.'));
      s.say(`Yes, ${total}. There are ${letters.length} choices for the first letter and ${letters.length} for the second, so ${letters.length} × ${letters.length} = ${total}. With 10 digits and 4 places, it is 10 × 10 × 10 × 10 = 10000.`);
    }),
  };
}

/** Checks every pair of numbers. */
export function pairsRun(numbers: number[], goal: number): Run {
  const n = numbers.length;
  const total = n * (n - 1) / 2;
  return {
    name: String(n),
    code: `a = ${listText(numbers)}\nn = len(a)\nfor i in range(n):\n    for j in range(i + 1, n):\n        if a[i] + a[j] == ${goal}:\n            print(a[i], a[j])`,
    steps: show((s) => {
      s.rows = [{ boxes: boxes(numbers, {}, true) }];
      s.set('Checks', 0).at(0, `Which two numbers add up to ${goal}? Brute force checks **every** pair.`);
      let checks = 0;
      for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
          const [a, b] = [numbers[i], numbers[j]];
          checks++;
          s.rows = [{ boxes: boxes(numbers, { ...paint(range(0, i), 'dim'), [i]: 'now', [j]: 'now' }, true) }];
          s.set('Checks', checks);
          if (a + b === goal) {
            s.at(4, `${a} and ${b}.`, choice(`Do they add up to ${goal}?`, ['Yes', 'No'], 'Yes', `Add them: ${a} + ${b}.`));
            s.rows = [{ boxes: boxes(numbers, { ...paint(range(0, i), 'dim'), [i]: 'good', [j]: 'good' }, true) }];
            s.print(`${a} ${b}`).at(5, `Yes! ${a} + ${b} = ${goal}. We print them, and go on. There may be more.`);
          } else s.at(4, `${a} + ${b} is ${a + b}. No.`);
        }
      }
      s.rows = [{ boxes: boxes(numbers, {}, true) }];
      s.at(2, `Done. We made ${total} checks for ${n} numbers. For n numbers it is n × (n − 1) ÷ 2. So 100 numbers need 4950 checks. It always works, but it gets slow.`);
    }),
  };
}

/** Finds the largest number by splitting the list into halves. */
export function largestRun(numbers: number[]): Run {
  return {
    name: numbers.join(' '),
    steps: show((s) => {
      let level: number[][] = [numbers];
      const draw = (label: string, tones: (group: number, i: number) => Tone | undefined = () => undefined) => {
        s.rows.push({ label, boxes: level.flatMap((group, g) => group.map((n, i): Box => ({ text: String(n), gap: g > 0 && i === 0, tone: tones(g, i) }))) });
      };
      draw('The list');
      s.say('We want the largest number. Finding it among many is work. Finding it among **one** is free. So let us cut the list in half until each part has one number.', choice('Which part comes first?', ['Divide', 'Add', 'Sort'], 'Divide', 'We want to cut it. Look at the name of this topic.'));
      while (level.some((group) => group.length > 1)) {
        level = level.flatMap((group) => group.length > 1 ? [group.slice(0, group.length / 2), group.slice(group.length / 2)] : [group]);
        draw(level[0].length > 1 ? 'Divide' : 'Divide again');
        s.say(level[0].length > 1 ? 'Now there are two smaller lists.' : 'Every part has only one number, so it is the largest in its part. This is the **base case**. We stop dividing.');
      }
      while (level.length > 1) {
        const next: number[][] = [];
        for (let i = 0; i < level.length; i += 2) {
          const [[a], [b]] = [level[i], level[i + 1]];
          const row = s.rows.length - 1;
          const old = s.rows[row].boxes.map(({ tone }) => tone);
          s.rows[row].boxes[i].tone = 'now';
          s.rows[row].boxes[i + 1].tone = 'now';
          s.say('Now we put two parts together. The larger one wins.', typed(`Which is larger, ${a} or ${b}?`, Math.max(a, b), 'Pick the bigger of the two.'));
          s.rows[row].boxes.forEach((box, k) => { box.tone = old[k]; });
          s.rows[row].boxes[i + (a > b ? 0 : 1)].tone = 'good';
          s.rows[row].boxes[i + (a > b ? 1 : 0)].tone = 'dim';
          next.push([Math.max(a, b)]);
        }
        level = next;
        draw(level.length > 1 ? 'Combine' : 'The largest', () => level.length > 1 ? undefined : 'good');
        s.say(level.length > 1 ? 'These are the winners.' : `${level[0][0]} is the largest. The three steps are always the same: **divide**, **conquer** the small parts, and **combine** the answers.`);
      }
    }),
  };
}

/** Merge sort, drawn as levels going down and coming back up. */
export function mergeSortRun(numbers: number[]): Run {
  return {
    name: String(numbers.length),
    steps: show((s) => {
      const draw = (label: string, groups: number[][], tone?: Tone) => {
        s.rows.push({ label, boxes: groups.flatMap((group, g) => group.map((n, i): Box => ({ text: String(n), gap: g > 0 && i === 0, tone }))) });
      };
      const levels: number[][][] = [[numbers]];
      draw('Start', levels[0]);
      const middle = Math.floor(numbers.length / 2);
      s.say('We want to sort this list. First we **divide** it in the middle.', choice('What is the left half?', [numbers.slice(0, middle), numbers.slice(0, middle + 1), numbers.slice(0, 1)].map(listText), listText(numbers.slice(0, middle)), `There are ${numbers.length} numbers. ${numbers.length % 2 ? `Half is ${numbers.length / 2}, so take ${middle}.` : `Take ${middle}.`}`));
      while (levels[levels.length - 1].some((group) => group.length > 1)) {
        const next = levels[levels.length - 1].flatMap((group) => {
          const half = Math.floor(group.length / 2);
          return group.length > 1 ? [group.slice(0, half), group.slice(half)] : [group];
        });
        levels.push(next);
        draw('Divide', next);
        s.say(next.some((group) => group.length > 1) ? 'We cut every part in half again.' : 'Now every part has one number. A list with one number is always sorted. So we can stop dividing.');
      }
      for (let depth = levels.length - 2; depth >= 0; depth--) {
        const sorted = levels[depth].map((group) => [...group].sort((a, b) => a - b));
        const biggest = [...sorted].sort((a, b) => b.length - a.length)[0];
        const at = sorted.indexOf(biggest);
        const half = Math.floor(biggest.length / 2);
        const parts = [levels[depth][at].slice(0, half), levels[depth][at].slice(half)].map((part) => [...part].sort((a, b) => a - b));
        const wrong = [...parts[0], ...parts[1]];
        const options = [listText(biggest), listText(String(wrong) === String(biggest) ? [...biggest].reverse() : wrong)];
        s.say(`Now we **merge**. We join two sorted parts into one, and always take the smaller front number first.`, choice(`Merge ${listText(parts[0])} and ${listText(parts[1])}. What do you get?`, biggest[0] % 2 ? options : options.reverse(), listText(biggest), 'The result must go from small to large.'));
        draw('Merge', sorted, depth === 0 ? 'good' : 'done');
        s.say(depth === 0 ? `Sorted! **Divide** until the parts are tiny, then **merge** them back in order. This is **merge sort**.` : 'Every part on this line is sorted now.');
      }
    }),
  };
}

export function searchRun(numbers: number[], key: number): Run {
  return {
    name: String(key),
    code: `a = ${listText(numbers)}\nkey = ${key}\nlow, high = 0, len(a) - 1\nfound = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if a[mid] == key:\n        found = mid\n        break\n    elif a[mid] < key:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(found)`,
    steps: show((s) => {
      let [low, high, looks] = [0, numbers.length - 1, 0];
      const draw = (mid?: number, tone: Tone = 'now') => {
        s.rows = [{ boxes: boxes(numbers, { ...paint(range(0, low), 'dim'), ...paint(range(high + 1, numbers.length), 'dim'), ...(mid !== undefined && { [mid]: tone }) }, true) }];
      };
      draw();
      s.set('low', low).set('high', high).at(2, `We look for ${key}. The list is **sorted**, and that is what makes this work. \`low\` and \`high\` mark the part where it could be.`);
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        s.at(5, 'Look at the middle of this part.', typed('What is `mid`?', mid, `Work out (${low} + ${high}) // 2.`));
        looks++;
        draw(mid);
        s.set('mid', mid).at(5, `\`mid\` is ${mid}, and the number there is ${numbers[mid]}.`);
        if (numbers[mid] === key) {
          draw(mid, 'good');
          s.at(6, `Is ${numbers[mid]} equal to ${key}? Yes!`);
          s.at(7, `We found it at position ${mid}, after only ${looks} ${looks === 1 ? 'look' : 'looks'}.`);
          s.print(mid).at(13, 'Each look throws away half of the list. A million numbers need only about 20 looks.');
          return;
        }
        const right = numbers[mid] < key;
        s.at(6, `${numbers[mid]} is not ${key}.`, choice('Which half can we throw away?', ['The left half', 'The right half'], right ? 'The left half' : 'The right half', `${key} is ${right ? 'bigger' : 'smaller'} than ${numbers[mid]}, and the list goes from small to large.`));
        if (right) low = mid + 1; else high = mid - 1;
        draw();
        s.set('low', low).set('high', high).at(right ? 10 : 12, right ? `${key} is bigger, so it must be on the right. \`low\` moves to ${low}.` : `${key} is smaller, so it must be on the left. \`high\` moves to ${high}.`);
      }
      s.at(4, `Now \`low\` is ${low} and \`high\` is ${high}. Nothing is left to search.`, choice(`Is ${key} in the list?`, ['Yes', 'No'], 'No', 'We threw away every number.'));
      s.print(-1).at(13, `Right. ${key} is not there, so it prints -1. It took only ${looks} looks to be sure.`);
    }),
  };
}

/** Fibonacci from the bottom up, in a table. */
export function tableRun(n: number): Run {
  return {
    name: String(n),
    code: `n = ${n}\ntable = [0, 1]\nfor i in range(2, n + 1):\n    table.append(table[i-1] + table[i-2])\nprint(table[n])`,
    steps: show((s) => {
      const table = [0, 1];
      const draw = (tones: Record<number, Tone> = {}) => {
        s.rows = [{ label: 'table', boxes: range(0, n + 1).map((i): Box => ({ text: i < table.length ? String(table[i]) : ' ', above: String(i), tone: tones[i] ?? (i < table.length ? undefined : 'dim') })) }];
      };
      draw();
      s.at(1, `We want \`fib(${n})\`. This time we start with the small answers. We know the first two: 0 and 1.`);
      for (let i = 2; i <= n; i++) {
        draw({ [i - 1]: 'now', [i - 2]: 'now' });
        const value = table[i - 1] + table[i - 2];
        s.set('i', i).at(3, `Fill place ${i}. Add the two before it.`, i !== 3 ? typed(`What goes in place ${i}?`, value, `Add ${table[i - 2]} + ${table[i - 1]}.`) : undefined);
        table.push(value);
        draw({ [i]: 'good' });
        s.at(3, `${table[i - 2]} + ${table[i - 1]} = ${value}.`);
      }
      draw({ [n]: 'good' });
      s.print(table[n]).at(4, `Done! \`fib(${n})\` is ${table[n]}. There was no recursion and no repeated work. Filling a table from the bottom up is called **tabulation**.`);
    }),
  };
}

/** Ways to climb stairs, taking 1 or 2 at a time. */
export function stairsRun(n: number): Run {
  return {
    name: String(n),
    code: `n = ${n}\nways = [1, 1]\nfor i in range(2, n + 1):\n    ways.append(ways[i-1] + ways[i-2])\nprint(ways[n])`,
    steps: show((s) => {
      const ways = [1, 1];
      const draw = (tones: Record<number, Tone> = {}) => {
        s.rows = [{ label: 'Ways to reach each stair', boxes: range(0, n + 1).map((i): Box => ({ text: i < ways.length ? String(ways[i]) : ' ', below: i ? String(i) : 'floor', tone: tones[i] ?? (i < ways.length ? undefined : 'dim') })) }];
      };
      draw();
      s.at(0, `You climb ${n} stairs. With each move, you go up **1 or 2** stairs. How many different ways are there?`);
      s.at(1, 'Start small. There is 1 way to be on the floor: do nothing. There is 1 way to reach stair 1.', typed('How many ways are there to reach stair 2?', 2, 'You can go 1 and then 1. Or you can go up 2 at once.'));
      for (let i = 2; i <= n; i++) {
        draw({ [i - 1]: 'now', [i - 2]: 'now' });
        const value = ways[i - 1] + ways[i - 2];
        s.set('i', i).at(3, i === 2 ? 'Your last move came from stair 1, or from the floor. So we **add** the ways to reach those two: 1 + 1.' : `You reach stair ${i} from stair ${i - 1} or from stair ${i - 2}.`, i > 2 ? typed(`How many ways to reach stair ${i}?`, value, `Add ${ways[i - 1]} + ${ways[i - 2]}.`) : undefined);
        ways.push(value);
        draw({ [i]: 'good' });
        s.at(3, `There are ${value} ways to reach stair ${i}. We save it in the table.`);
      }
      s.print(ways[n]).at(4, `Done! There are ${ways[n]} ways. Each answer was built from two smaller answers that we had saved. That is **dynamic programming**.`);
    }),
  };
}

export function coinsRun(amount: number): Run {
  const coins = [10, 5, 2, 1];
  return {
    name: `₹${amount}`,
    code: `coins = ${listText(coins)}\nleft = ${amount}\nfor coin in coins:\n    while coin <= left:\n        print(coin)\n        left = left - coin`,
    steps: show((s) => {
      let left = amount;
      const taken: number[] = [];
      const draw = (now?: number) => {
        s.rows = [{ label: 'Coins', boxes: coins.map((coin, i): Box => ({ text: `₹${coin}`, tone: i === now ? 'now' : now !== undefined && i < now ? 'dim' : undefined })) }];
        if (taken.length) s.rows.push({ label: 'You give', boxes: boxes(taken.map((coin) => `₹${coin}`), paint(range(0, taken.length), 'good')) });
      };
      draw();
      s.set('left', left).at(1, `You must give back ₹${amount}, with as few coins as you can. The greedy rule: always take the **biggest coin that fits**. You can use a coin more than once.`);
      coins.forEach((coin, i) => {
        if (!left) return;
        draw(i);
        if (coin > left) { s.at(3, `₹${coin} is more than ₹${left}. It does not fit, so we go to the next coin.`); return; }
        while (coin <= left) {
          s.at(3, `₹${coin} fits in ₹${left}.`, typed('How much is left after we take it?', left - coin, `Work out ${left} - ${coin}.`));
          left -= coin;
          taken.push(coin);
          draw(i);
          s.set('left', left).print(coin).at(5, left ? `Take ₹${coin}. Now ₹${left} is left.` : `Take ₹${coin}. Nothing is left.`);
        }
      });
      s.at(2, `Done with ${taken.length} coins: ${taken.join(' + ')} = ${amount}. For these coins, greedy always gives the fewest. Remember that with coins of 1, 3 and 4 it did not!`);
    }),
  };
}

type Item = { name: string; kg: number; price: number };
const items: Item[] = [{ name: 'Rice', kg: 5, price: 100 }, { name: 'Nuts', kg: 2, price: 160 }, { name: 'Tea', kg: 4, price: 200 }];

export function bagRun(size: number): Run {
  return {
    name: `${size} kg`,
    steps: show((s) => {
      const order = [...items].sort((a, b) => b.price / b.kg - a.price / a.kg);
      let [left, worth] = [size, 0];
      const taken: Record<string, string> = {};
      const draw = (list: Item[], rates: string[], now?: string) => {
        s.rows = [{ label: 'What you can take', boxes: list.map((item, i): Box => ({ text: item.name, above: `${item.kg} kg ₹${item.price}`, below: taken[item.name] ?? rates[i] ?? '', tone: item.name === now ? 'now' : taken[item.name] ? 'good' : undefined, gap: i > 0 })) }];
      };
      draw(items, []);
      s.set('Space left', `${left} kg`).set('Worth', '₹0');
      s.say(`Your bag holds ${size} kg. You want to fill it so that it is worth the most. You may take **a part** of an item. To compare them, find the price of **1 kg** of each.`, typed('What does 1 kg of rice cost?', 20, 'Divide ₹100 by 5.'));
      const rates: string[] = [];
      items.forEach(({ name, kg, price }, i) => {
        rates.push(`₹${price / kg} a kg`);
        draw(items, rates, name);
        if (i === 0) s.say('Yes. Rice is ₹20 for 1 kg.');
        else s.say(`${name}: ₹${price} ÷ ${kg} is ₹${price / kg} for 1 kg.`);
      });
      draw(items, rates);
      s.say('The greedy rule: always take the item with the **highest price for 1 kg**.', choice('Which one is first?', items.map(({ name }) => name), order[0].name, 'Compare the price of 1 kg, not the full price.'));
      const sorted = order.map(({ price, kg }) => `₹${price / kg} a kg`);
      for (const { name, kg, price } of order) {
        if (!left) break;
        const amount = Math.min(kg, left);
        draw(order, sorted, name);
        const gain = amount * price / kg;
        if (amount < kg) s.say(`Next is ${name.toLowerCase()}. It weighs ${kg} kg, but only ${left} kg fits. So we take ${left} kg of it.`, typed(`How much is ${left} kg of ${name.toLowerCase()} worth, in rupees?`, gain, `1 kg is ₹${price / kg}. Multiply by ${left}.`));
        left -= amount;
        worth += gain;
        taken[name] = `took ${amount} kg`;
        draw(order, sorted);
        s.set('Space left', `${left} kg`).set('Worth', `₹${worth}`);
        s.say(`We take ${amount === kg ? `all ${kg} kg` : `${amount} kg`} of ${name.toLowerCase()}, worth ₹${gain}. The bag is worth ₹${worth}, with ${left} kg of space left.`);
      }
      s.say(`The bag is full, and it is worth ₹${worth}. That is the most you can get. This is the **fractional knapsack** problem, and greedy always solves it. If you could not cut the items, greedy could be wrong.`);
    }),
  };
}
