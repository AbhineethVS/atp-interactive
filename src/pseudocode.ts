import type { Chart } from './lessons';
import type { Step } from './step-player';

/** Runs small pseudocode programs and flowcharts, and explains every step in plain words. */

export type Value = number | string;
export type Row = Record<string, Value>;
export type RunStep = Step & { at: number | string; rows: Row[]; output: string[] };

const words = ['AND', 'OR', 'NOT', 'MOD', 'DIV'];
const tokenPattern = /"[^"]*"|\d+(?:\.\d+)?|[A-Za-z_]\w*|<=|>=|==|!=|[-+*/()<>]/g;
const isName = (token: string) => /^[A-Za-z_]/.test(token) && !words.includes(token);

const levels: Record<string, number> = { OR: 1, AND: 2, '<': 3, '>': 3, '<=': 3, '>=': 3, '==': 3, '!=': 3, '+': 4, '-': 4, '*': 5, '/': 5, MOD: 5, DIV: 5 };

function apply(a: Value, operator: string, b: Value): Value | boolean {
  const [x, y] = [Number(a), Number(b)];
  switch (operator) {
    case '==': return a === b;
    case '!=': return a !== b;
    case '<': return x < y;
    case '>': return x > y;
    case '<=': return x <= y;
    case '>=': return x >= y;
    case '+': return x + y;
    case '-': return x - y;
    case '*': return x * y;
    case '/': return x / y;
    case 'MOD': return x % y;
    case 'DIV': return Math.floor(x / y);
    default: throw new Error(`Unknown operator ${operator}`);
  }
}

export function evaluate(expression: string, vars: Row): Value | boolean {
  const tokens = expression.match(tokenPattern) ?? [];
  let at = 0;

  function single(): Value | boolean {
    const token = tokens[at++];
    if (token === '(') {
      const value = level(1);
      at++;
      return value;
    }
    if (token === 'NOT') return !single();
    if (token === '-') return -Number(single());
    if (token.startsWith('"')) return token.slice(1, -1);
    if (!isName(token)) return Number(token);
    if (!(token in vars)) throw new Error(`${token} has no value in: ${expression}`);
    return vars[token];
  }

  function level(lowest: number): Value | boolean {
    let left = single();
    while (at < tokens.length && levels[tokens[at]] >= lowest) {
      const operator = tokens[at++];
      const right = level(levels[operator] + 1);
      if (operator === 'AND') left = Boolean(left) && Boolean(right);
      else if (operator === 'OR') left = Boolean(left) || Boolean(right);
      else left = apply(left as Value, operator, right as Value);
    }
    return left;
  }

  return level(1);
}

/** Replaces names with their values, so `total + i` reads `3 + 2`. */
const fill = (expression: string, vars: Row) =>
  expression.replace(tokenPattern, (token) => isName(token) && token in vars ? (typeof vars[token] === 'string' ? `"${vars[token]}"` : String(vars[token])) : token);

/** States the fact, and leaves the yes or no to the student. */
function compareHint(condition: string, vars: Row): string {
  if (/\bAND\b/.test(condition)) return 'With `AND`, both parts must be true.';
  if (/\bOR\b/.test(condition)) return 'With `OR`, one true part is enough.';
  const [left, right] = condition.split(/<=|>=|==|!=|<|>/).map((side) => Number(evaluate(side, vars)));
  return `${left} is ${left < right ? 'smaller than' : left > right ? 'bigger than' : 'equal to'} ${right}.`;
}

const listOf = (items: (string | number)[]) => items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : String(items[0]);

class Machine {
  steps: RunStep[] = [];
  at: number | string = 0;
  /** Said before the next step. */
  before = '';
  /** Set when a loop starts another round, so the next change goes on a new row. */
  newRow = false;
  private vars: Row = {};
  private rows: Row[] = [{}];
  private output: string[] = [];
  private inputs: Value[];

  constructor(inputs: readonly Value[]) { this.inputs = [...inputs]; }

  value(expression: string) { return evaluate(expression, this.vars); }

  say(text: string, ask?: Step['ask'], rows = this.rows) {
    this.steps.push({ at: this.at, say: `${this.before}${text}`, ask, rows, output: this.output });
    this.before = '';
  }

  private withChange(name: string, value: Value): Row[] {
    return this.newRow
      ? [...this.rows, { ...this.vars, [name]: value }]
      : [...this.rows.slice(0, -1), { ...this.rows[this.rows.length - 1], [name]: value }];
  }

  assign(name: string, value: Value) {
    this.rows = this.withChange(name, value);
    this.vars = { ...this.vars, [name]: value };
    this.newRow = false;
  }

  input(names: string[]) {
    const values = names.map((name) => {
      const value = this.inputs.shift();
      if (value === undefined) throw new Error(`No input left for ${name}`);
      this.assign(name, value);
      return value;
    });
    this.say(`The user types ${listOf(values)}. We keep ${names.length > 1 ? 'them' : 'it'} in ${listOf(names.map((name) => `\`${name}\``))}.`);
  }

  set(name: string, expression: string, asked: boolean) {
    const value = this.value(expression) as Value;
    const filled = fill(expression, this.vars);
    if (filled === expression) {
      this.assign(name, value);
      this.say(`\`${name}\` is now ${value}.`);
      return;
    }
    const simple = !/[-+*/]|MOD|DIV/.test(expression);
    if (asked) {
      this.say(`Put in the values: \`${filled}\`.`, { prompt: name in this.vars ? `What is the new \`${name}\`?` : `What is \`${name}\`?`, answer: String(value), hint: `Work out \`${filled}\`.` }, this.withChange(name, '?'));
    }
    this.assign(name, value);
    this.say(simple ? `We copy ${value} into \`${name}\`.` : `\`${filled}\` is ${value}. So \`${name}\` is now ${value}.`);
  }

  print(items: string, asked: boolean) {
    const text = (items.match(/"[^"]*"|[^,]+/g) ?? []).map((item) => item.trim()).filter(Boolean).map((item) => this.value(item)).join(' ');
    if (asked) this.say('This shows something on the screen.', { prompt: 'What will it show?', answer: text, hint: `Look at the value of \`${items}\`.` });
    this.output = [...this.output, text];
    this.say(`It shows **${text}** on the screen.`);
  }

  decide(condition: string, asked: boolean, yes: string, no: string): boolean {
    const answer = this.value(condition) as boolean;
    const filled = fill(condition, this.vars);
    if (asked) this.say('We check the condition.', { prompt: `Is \`${filled}\` true?`, options: ['Yes', 'No'], answer: answer ? 'Yes' : 'No', hint: compareHint(condition, this.vars) });
    this.say(`${asked ? '' : `\`${filled}\`? `}${answer ? `Yes. ${yes}` : `No. ${no}`}`);
    return answer;
  }

  /** INPUT, SET and PRINT work the same way in pseudocode and in flowcharts. */
  basic(line: string, asked: boolean) {
    const [, verb, rest] = line.match(/^(INPUT|SET|PRINT) (.+)$/) ?? [];
    if (verb === 'INPUT') this.input(rest.split(',').map((name) => name.trim()));
    else if (verb === 'PRINT') this.print(rest, asked);
    else if (verb === 'SET') {
      const [, name, expression] = rest.match(/^(\w+) = (.+)$/) ?? [];
      this.set(name, expression, asked);
    } else throw new Error(`Cannot run: ${line}`);
  }
}

const indentOf = (line: string) => line.length - line.trimStart().length;

export function runProgram(program: readonly string[], inputs: readonly Value[], ask: readonly number[], done: string): RunStep[] {
  const machine = new Machine(inputs);
  const text = (i: number) => program[i].trim();
  const endOfBlock = (i: number) => {
    let end = i + 1;
    while (end < program.length && indentOf(program[end]) > indentOf(program[i])) end++;
    return end;
  };
  const visit = (i: number) => { machine.at = i; };

  function choose(i: number): number {
    for (;;) {
      const end = endOfBlock(i);
      visit(i);
      const condition = text(i).match(/IF (.+?) THEN$/)?.[1];
      const after = text(end).startsWith('ELSE') ? 'So we skip down to the next part.' : 'So we skip the lines inside.';
      if (condition === undefined || machine.decide(condition, ask.includes(i), 'So we do the lines inside.', after)) {
        if (condition === undefined) machine.say('Nothing above was true, so we do the `ELSE` part.');
        run(i + 1, end);
        i = end;
        while (text(i) !== 'ENDIF') i = endOfBlock(i);
        break;
      }
      i = end;
      if (text(i) === 'ENDIF') break;
    }
    visit(i);
    machine.say('This is the end of the choice. We go on.');
    return i + 1;
  }

  function match(i: number): number {
    const name = text(i).slice('SWITCH '.length);
    const end = endOfBlock(i);
    const value = String(machine.value(name));
    const cases = program.slice(i + 1, end).map((line, k) => {
      const [, label, action] = line.trim().match(/^(CASE .+?|DEFAULT): (.+)$/) ?? [];
      return { at: i + 1 + k, label: label.replace('CASE ', ''), action };
    });
    const found = cases.find(({ label }) => label === value) ?? cases.find(({ label }) => label === 'DEFAULT')!;
    visit(i);
    machine.say(`\`${name}\` is ${value}. We look for the case with ${value}.`, ask.includes(i) ? {
      prompt: 'Which line will run?',
      options: cases.map(({ label }) => label === 'DEFAULT' ? label : `CASE ${label}`),
      answer: found.label === 'DEFAULT' ? 'DEFAULT' : `CASE ${found.label}`,
      hint: found.label === 'DEFAULT' ? 'No case has this number. Which line is for everything else?' : `Find the case with ${value}.`,
    } : undefined);
    visit(found.at);
    machine.before = found.label === 'DEFAULT' ? 'Nothing matched, so `DEFAULT` runs. ' : 'This one matches, and only this one runs. ';
    machine.basic(found.action, false);
    visit(end);
    machine.say('This is the end of the choice. We go on.');
    return end + 1;
  }

  function loop(i: number): number {
    const end = endOfBlock(i);
    const line = text(i);
    const [, name, from, way, to] = line.match(/^FOR (\w+) = (.+) (TO|DOWNTO) (.+)$/) ?? [];
    if (name) {
      const [first, last] = [Number(machine.value(from)), Number(machine.value(to))];
      const step = way === 'TO' ? 1 : -1;
      for (let value = first; step * (last - value) >= 0; value += step) {
        visit(i);
        machine.newRow = true;
        machine.assign(name, value);
        machine.say(value === first ? `The loop starts. \`${name}\` is ${first}. It will count ${way === 'TO' ? 'up' : 'down'} to ${last}.` : `Back to the top of the loop. \`${name}\` is now ${value}.`);
        run(i + 1, end);
      }
      visit(end);
      machine.say(step * (last - first) >= 0 ? `\`${name}\` has reached ${last}, so the loop ends.` : 'There is nothing to count, so the loop does not run.');
      return end + 1;
    }
    if (line === 'REPEAT') {
      visit(i);
      machine.say('The loop starts. It does not check anything yet.');
      for (;;) {
        machine.newRow = true;
        run(i + 1, end);
        visit(end);
        if (machine.decide(text(end).slice('UNTIL '.length), ask.includes(end), 'So the loop stops.', 'So we go back up to `REPEAT`.')) return end + 1;
      }
    }
    for (;;) {
      visit(i);
      if (!machine.decide(line.slice('WHILE '.length), ask.includes(i), 'So we go into the loop.', 'So we leave the loop.')) return end + 1;
      machine.newRow = true;
      run(i + 1, end);
      visit(end);
      machine.say('Go back up and check again.');
    }
  }

  function run(start: number, end: number) {
    let i = start;
    while (i < end) {
      const line = text(i);
      if (machine.steps.length > 400) throw new Error('This program does not stop.');
      if (line.startsWith('IF ')) i = choose(i);
      else if (line.startsWith('SWITCH ')) i = match(i);
      else if (/^(FOR|WHILE|REPEAT)\b/.test(line)) i = loop(i);
      else {
        visit(i);
        if (line === 'START') machine.say('Start at the top. We go down one line at a time.');
        else if (line === 'STOP') machine.say(done);
        else machine.basic(line, ask.includes(i));
        i++;
      }
    }
  }

  run(0, program.length);
  return machine.steps;
}

export function runChart(chart: Chart, inputs: readonly Value[], ask: readonly string[], done: string): RunStep[] {
  const machine = new Machine(inputs);
  const told = new Set<string>();
  let node = chart.nodes[0];
  for (;;) {
    machine.at = node.id;
    if (node.note && !told.has(node.id)) machine.before = `${node.note} `;
    told.add(node.id);
    const next = chart.edges.filter(({ from }) => from === node.id);
    let edge = next[0];
    if (!edge) { machine.say(done); return machine.steps; }
    if (node.shape === 'diamond') {
      const answer = machine.decide(node.run![0], ask.includes(node.id), 'So we follow the Yes arrow.', 'So we follow the No arrow.');
      edge = next.find(({ label }) => label === (answer ? 'Yes' : 'No'))!;
    } else if (node.run) {
      node.run.forEach((line) => machine.basic(line, ask.includes(node.id)));
    } else machine.say(node.note ? '' : 'We start here and follow the arrows.');
    const from = chart.nodes.findIndex(({ id }) => id === node.id);
    const to = chart.nodes.findIndex(({ id }) => id === edge.to);
    if (to < from) machine.newRow = true;
    node = chart.nodes[to];
    if (machine.steps.length > 400) throw new Error('This flowchart does not stop.');
  }
}
