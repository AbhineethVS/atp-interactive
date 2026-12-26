import type { SceneLesson, SceneStep } from '../lessons';
import { QuickCheckButton } from '../quick-check';
import { Choice, CodeLine, Stage } from '../stage';
import { StepPlayer } from '../step-player';
import { useEffect, useRef, useState } from 'react';

/** Plays an algorithm one step at a time, with its code, lists, calls or tree. */
export function SceneActivity({ lesson, onPass }: { lesson: SceneLesson; onPass: () => void }) {
  const { title, label, runs, all } = lesson.scene;
  const [index, setIndex] = useState(0);
  const [at, setAt] = useState(0);
  const [finished, setFinished] = useState<number[]>([]);
  const { steps, code } = runs[index];
  const step = steps[at];
  const names = runs.map(({ name }) => name);
  const left = runs.findIndex((_, i) => !finished.includes(i));

  function choose(to: number) {
    setIndex(to);
    setAt(0);
  }

  function move(to: number) {
    setAt(to);
    if (to !== steps.length - 1 || finished.includes(index)) return;
    const now = [...finished, index];
    setFinished(now);
    if (!all || now.length === runs.length) onPass();
  }

  return (
    <Stage
      asks
      title={title}
      options={runs.length > 1 && <Choice label={label} values={names} value={names[index]} onChange={(name) => choose(names.indexOf(name))} />}
      picture={(
        <div className={!code ? 'scene' : step.stack.length ? 'scene with-code with-stack' : 'scene with-code'}>
          {step.rows.length > 0 && <Rows rows={step.rows} levels={steps[steps.length - 1].rows.length > 3} />}
          {code && <ol className="pseudocode">{code.split('\n').map((text, i) => <li key={i} aria-current={i === step.line ? 'step' : undefined}><CodeLine>{text}</CodeLine></li>)}</ol>}
          <Scene step={step} steps={steps} />
        </div>
      )}
    >
      <StepPlayer
        key={index}
        steps={steps}
        at={at}
        onMove={move}
        done={all && left >= 0 ? <button type="button" className="button blue" onClick={() => choose(left)}>Now try {names[left]}</button> : <QuickCheckButton />}
      />
    </Stage>
  );
}

/** Lists of squares. With `levels`, each new line is one more level of the same list. */
function Rows({ rows, levels }: { rows: SceneStep['rows']; levels: boolean }) {
  return (
    <div className={levels ? 'scene-rows levels' : 'scene-rows'}>
      {rows.map(({ label, boxes }, i) => (
        <div className={levels && i === rows.length - 1 ? 'cells newest' : 'cells'} key={i}>
          {label && <h3>{label}</h3>}
          <ol>
            {boxes.map(({ text, tone = '', above, below, gap }, k) => (
              <li key={k} className={gap ? 'gap' : undefined}>
                {above !== undefined && <small>{above}</small>}
                <span className={`cell ${tone}`}>{text}</span>
                {below !== undefined && <small>{below}</small>}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Scene({ step: { stack, tree, values, output }, steps }: { step: SceneStep; steps: SceneStep[] }) {
  // Everything that shows up later has its place from the start, so the picture does not jump.
  const names = [...new Set(steps.flatMap((step) => Object.keys(step.values)))];
  const prints = steps.some((step) => step.output.length);
  const calls = steps.some((step) => step.stack.length);
  if (!tree.length && !calls && !names.length && !prints) return null;
  const grown = steps[steps.length - 1].tree;
  return (
    <div className="scene-side">
      {tree.length > 0 && <Tree nodes={tree} all={grown.length > tree.length ? grown : tree} />}
      {calls && (
        <div className="stack">
          <h3>Waiting calls</h3>
          {/* The newest call sits on top, like a pile of plates. */}
          <ol>{stack.map(({ text, note, tone = '' }, i) => <li key={i} className={tone}><code>{text}</code>{note && <span>{note}</span>}</li>).reverse()}</ol>
        </div>
      )}
      {names.length > 0 && <dl className="values">{names.map((name) => <div key={name}><dt>{name}</dt><dd className={values[name] === '?' ? 'unknown' : undefined}>{values[name] ?? '–'}</dd></div>)}</dl>}
      {prints && <p className="screen"><span>Output</span><code>{output.join('\n')}</code></p>}
    </div>
  );
}

function Tree({ nodes, all }: { nodes: SceneStep['tree']; all: SceneStep['tree'] }) {
  const [width, height] = [Math.max(...all.map(({ x }) => x)) + 40, Math.max(...all.map(({ y }) => y)) + 20];
  const left = Math.min(...all.map(({ x }) => x)) - 40;
  const box = useRef<HTMLDivElement>(null);
  // On a phone a big tree scrolls sideways, so keep the current call in the middle.
  useEffect(() => {
    const now = box.current!.querySelector('.now')?.getBoundingClientRect();
    const area = box.current!.getBoundingClientRect();
    if (now) box.current!.scrollLeft += now.left + now.width / 2 - area.left - area.width / 2;
  }, [nodes]);
  return (
    <div className="tree-box" ref={box}>
    <svg className="tree" style={{ minWidth: (width - left) * .8 }} viewBox={`${left} -20 ${width - left} ${height + 20}`} role="img" aria-label={`Tree of calls: ${nodes.map(({ text }) => text).join(', ')}`}>
      {nodes.map(({ from, x, y }, i) => from !== undefined && <line key={i} x1={nodes[from].x} y1={nodes[from].y + 15} x2={x} y2={y - 15} />)}
      {nodes.map(({ text, x, y, tone = '' }, i) => <g key={i} className={tone} transform={`translate(${x} ${y})`}><rect x="-38" y="-15" width="76" height="30" /><text>{text}</text></g>)}
    </svg>
    </div>
  );
}
