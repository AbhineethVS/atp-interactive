import { useMemo, useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Choice, Stage } from '../stage';
import { StepPlayer, type Step } from '../step-player';

type Node = 'start' | 'input' | 'ask' | 'child' | 'adult' | 'print' | 'stop';
type FlowStep = Step & { node: Node; age?: number; price?: number; output?: number };

function followTicket(age: number): FlowStep[] {
  const child = age < 12;
  const price = child ? 10 : 20;
  return [
    { node: 'start', say: 'An **oval** is where we start.' },
    { node: 'input', age, say: `A **slanted box** is for input or output. Here we read the age: ${age}.` },
    {
      node: 'ask', age,
      say: 'A **diamond** asks a yes or no question.',
      ask: { prompt: `The age is ${age}. Is ${age} less than 12?`, options: ['Yes', 'No'], answer: child ? 'Yes' : 'No', hint: child ? `${age} comes before 12 when you count, so it is less.` : `${age} comes after 12 when you count, so it is not less.` },
    },
    { node: child ? 'child' : 'adult', age, price, say: `${child ? 'Yes, so we go left' : 'No, so we go right'}. A **rectangle** does some work. It sets the price to ${price}.` },
    {
      node: 'print', age, price,
      say: 'Another **slanted box**. This time it is output, so it shows the price.',
      ask: { prompt: 'What will it show?', answer: String(price), hint: 'Look at the value of `price`.' },
    },
    { node: 'stop', age, price, output: price, say: `Another **oval**, so we stop. A person aged ${age} pays ${price} rupees.` },
  ];
}

const shapes: Record<Node, { path: string; x: number; y: number; text: string }> = {
  start: { path: 'M320 6h80a18 18 0 0 1 0 36h-80a18 18 0 0 1 0-36z', x: 360, y: 24, text: 'Start' },
  input: { path: 'M298 68h140l-16 40H282z', x: 360, y: 88, text: 'Input age' },
  ask: { path: 'M360 132l110 40-110 40-110-40z', x: 360, y: 172, text: 'age < 12 ?' },
  child: { path: 'M95 226h170v40H95z', x: 180, y: 246, text: 'price = 10' },
  adult: { path: 'M455 226h170v40H455z', x: 540, y: 246, text: 'price = 20' },
  print: { path: 'M298 292h140l-16 40H282z', x: 360, y: 312, text: 'Print price' },
  stop: { path: 'M320 358h80a18 18 0 0 1 0 36h-80a18 18 0 0 1 0-36z', x: 360, y: 376, text: 'Stop' },
};

const arrows: { to: Node; from: Node; path: string }[] = [
  { from: 'start', to: 'input', path: 'M360 42v24' },
  { from: 'input', to: 'ask', path: 'M360 108v22' },
  { from: 'ask', to: 'child', path: 'M250 172h-70v52' },
  { from: 'ask', to: 'adult', path: 'M470 172h70v52' },
  { from: 'child', to: 'print', path: 'M180 266v46h108' },
  { from: 'adult', to: 'print', path: 'M540 266v46h-108' },
  { from: 'print', to: 'stop', path: 'M360 332v24' },
];

const ages = [8, 30] as const;

export function FlowchartActivity({ onPass }: { onPass: () => void }) {
  const [age, setAge] = useState<(typeof ages)[number]>(8);
  const [at, setAt] = useState(0);
  const [finished, setFinished] = useState<number[]>([]);
  const steps = useMemo(() => followTicket(age), [age]);
  const now = steps[at];
  const visited = steps.slice(0, at + 1).map(({ node }) => node);
  const other = ages.find((value) => value !== age)!;

  function move(to: number) {
    setAt(to);
    if (to !== steps.length - 1) return;
    const all = new Set([...finished, age]);
    setFinished([...all]);
    if (all.size === ages.length) onPass();
  }

  function choose(value: (typeof ages)[number]) {
    setAge(value);
    setAt(0);
  }

  return (
    <Stage
      asks
      title="Bus ticket"
      options={<Choice label="Age" values={ages} value={age} onChange={choose} />}
      picture={(
        <div className="flow">
          <svg viewBox="80 0 560 400" role="img" aria-label="Flowchart: start, input age, is age less than 12? Yes: price is 10. No: price is 20. Print price, stop.">
            <defs>
              <marker id="arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l8 4-8 4z" fill="context-stroke" /></marker>
            </defs>
            {arrows.map(({ from, to, path }) => {
              const used = visited.some((node, i) => node === from && visited[i + 1] === to);
              return <path key={path} d={path} className={used ? 'arrow used' : 'arrow'} markerEnd="url(#arrow)" />;
            })}
            <text x="214" y="162" className="branch">Yes</text>
            <text x="506" y="162" className="branch">No</text>
            {(Object.keys(shapes) as Node[]).map((node) => {
              const { path, x, y, text } = shapes[node];
              const state = node === now.node ? 'now' : visited.includes(node) ? 'visited' : '';
              return <g key={node} className={`shape ${state}`}><path d={path} /><text x={x} y={y}>{text}</text></g>;
            })}
          </svg>
          <dl className="values">
            <div><dt>age</dt><dd>{now.age ?? '–'}</dd></div>
            <div><dt>price</dt><dd>{now.price ?? '–'}</dd></div>
            <div><dt>Output</dt><dd>{now.output ?? '–'}</dd></div>
          </dl>
        </div>
      )}
    >
      <StepPlayer
        key={age}
        steps={steps}
        at={at}
        onMove={move}
        done={finished.length === ages.length ? <QuickCheckButton /> : <button type="button" className="button blue" onClick={() => choose(other)}>Now try age {other}</button>}
      />
    </Stage>
  );
}
