import { useMemo, useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Choice, Stage } from '../stage';
import { StepPlayer, type Step } from '../step-player';

type Row = { i?: number; total: number | '?' };
type TraceStep = Step & { line: number; rows: Row[]; output?: number };

function traceSum(n: number): TraceStep[] {
  const steps: TraceStep[] = [
    { line: 0, rows: [], say: 'Start at the top. We go down one line at a time.' },
    { line: 1, rows: [{ total: 0 }], say: '`total` is 0. We have not added anything yet.' },
  ];
  let rows: Row[] = [{ total: 0 }];
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const before = total;
    total += i;
    steps.push(
      { line: 2, rows: [...rows, { i, total: before }], say: i === 1 ? `The loop starts. \`i\` is 1. It will count up to ${n}.` : `Back to the top of the loop. \`i\` is now ${i}.` },
      {
        line: 3,
        rows: [...rows, { i, total: '?' }],
        say: `This line adds \`i\` to \`total\`. Right now, \`total\` is ${before} and \`i\` is ${i}.`,
        ask: { prompt: 'What is the new `total`?', answer: String(total), hint: `Add them: ${before} + ${i}.` },
      },
    );
    rows = [...rows, { i, total }];
    steps.push({ line: 3, rows, say: `${before} + ${i} = ${total}. So \`total\` is now ${total}.` });
  }
  steps.push(
    { line: 4, rows, say: `\`i\` has reached ${n}, so the loop ends. We move on to the next line.` },
    { line: 5, rows, say: 'This line shows `total` on the screen.', ask: { prompt: 'What will it show?', answer: String(total), hint: 'Look at the last `total` in the table.' } },
    { line: 6, rows, output: total, say: `Done! The answer is ${total}. You just ran an algorithm by hand.` },
  );
  return steps;
}

const counts = [3, 4, 5] as const;

export function TraceActivity({ onPass }: { onPass: () => void }) {
  const [n, setN] = useState<(typeof counts)[number]>(3);
  const [at, setAt] = useState(0);
  const steps = useMemo(() => traceSum(n), [n]);
  const { line, rows, output } = steps[at];
  const lines = ['START', 'SET total = 0', `FOR i = 1 TO ${n}`, '    SET total = total + i', 'ENDFOR', 'PRINT total', 'STOP'];

  function move(to: number) {
    setAt(to);
    if (to === steps.length - 1) onPass();
  }

  return (
    <Stage
      asks
      title="Pseudocode"
      options={<Choice label="Add up to" values={counts} value={n} onChange={(value) => { setN(value); setAt(0); }} />}
      picture={(
        <div className="trace">
          <ol className="pseudocode">
            {lines.map((text, i) => <li key={i} aria-current={i === line ? 'step' : undefined}><code>{text}</code></li>)}
          </ol>
          <div className="trace-side">
            <table>
              <caption>Values</caption>
              <thead><tr><th scope="col">i</th><th scope="col">total</th></tr></thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={i === rows.length - 1 ? 'now' : undefined}>
                    <td>{row.i ?? '–'}</td><td className={row.total === '?' ? 'unknown' : undefined}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="screen"><span>Output</span><code>{output ?? ''}</code></p>
          </div>
        </div>
      )}
    >
      <StepPlayer key={n} steps={steps} at={at} onMove={move} done={<QuickCheckButton />} />
    </Stage>
  );
}
