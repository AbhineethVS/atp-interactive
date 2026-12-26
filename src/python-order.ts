/** Works out small Python expressions one operator at a time, in the order Python uses. */

const levels: Record<string, number> = {
  or: 1, and: 2, not: 3,
  '<': 4, '>': 4, '<=': 4, '>=': 4, '==': 4, '!=': 4,
  '+': 5, '-': 5, '*': 6, '/': 6, '//': 6, '%': 6, '**': 7,
};

export const isOperator = (token: string) => token in levels;

function depths(tokens: string[]) {
  let depth = 0;
  return tokens.map((token) => {
    if (token === '(') return ++depth;
    if (token === ')') return depth--;
    return depth;
  });
}

/** The position of the operator that goes first. */
export function nextOperator(tokens: string[]): number {
  const depth = depths(tokens);
  let best = -1;
  tokens.forEach((token, i) => {
    if (!isOperator(token)) return;
    if (best < 0) { best = i; return; }
    const deeper = depth[i] - depth[best];
    const higher = levels[token] - levels[tokens[best]];
    if (deeper > 0 || (deeper === 0 && (higher > 0 || (higher === 0 && token === '**')))) best = i;
  });
  return best;
}

export function whyNot(tokens: string[], picked: number): string {
  const right = nextOperator(tokens);
  const depth = depths(tokens);
  const [a, b] = [tokens[right], tokens[picked]];
  if (depth[right] > depth[picked]) return 'Look inside the brackets first.';
  if (levels[a] === levels[b]) return a === '**' ? '`**` is special: start from the right.' : `\`${a}\` and \`${b}\` are on the same level, so start from the left.`;
  return `\`${a}\` goes before \`${b}\`. Check the list.`;
}

function calculate(a: string, operator: string, b: string): string {
  const bool = (value: boolean) => value ? 'True' : 'False';
  if (operator === 'not') return bool(b === 'False');
  if (operator === 'and') return bool(a === 'True' && b === 'True');
  if (operator === 'or') return bool(a === 'True' || b === 'True');
  const [x, y] = [Number(a), Number(b)];
  switch (operator) {
    case '<': return bool(x < y);
    case '>': return bool(x > y);
    case '<=': return bool(x <= y);
    case '>=': return bool(x >= y);
    case '==': return bool(x === y);
    case '!=': return bool(x !== y);
  }
  const value = operator === '+' ? x + y : operator === '-' ? x - y : operator === '*' ? x * y
    : operator === '/' ? x / y : operator === '//' ? Math.floor(x / y) : operator === '%' ? x - y * Math.floor(x / y) : x ** y;
  const decimal = operator === '/' || a.includes('.') || b.includes('.');
  return decimal && Number.isInteger(value) ? `${value}.0` : String(value);
}

/** Replaces one operator and its values with the result, and drops brackets that are no longer needed. */
export function workOut(tokens: string[], at: number): { tokens: string[]; say: string } {
  const start = tokens[at] === 'not' ? at : at - 1;
  const result = calculate(tokens[at - 1] ?? '', tokens[at], tokens[at + 1]);
  const next = [...tokens.slice(0, start), result, ...tokens.slice(at + 2)];
  if (next[start - 1] === '(' && next[start + 1] === ')') next.splice(start - 1, 3, result);
  return { tokens: next, say: `\`${tokens.slice(start, at + 2).join(' ')}\` is \`${result}\`.` };
}
