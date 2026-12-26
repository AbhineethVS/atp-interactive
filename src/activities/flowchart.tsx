import { useMemo } from 'react';
import { FlowChart } from '../chart';
import type { FlowLesson } from '../lessons';
import { runChart } from '../pseudocode';
import { Stage } from '../stage';
import { StepPlayer } from '../step-player';
import { useRuns } from '../use-runs';

/** Moves through a flowchart one shape at a time, with the values beside it. */
export function FlowchartActivity({ lesson, onPass }: { lesson: FlowLesson; onPass: () => void }) {
  const { chart, ask, title } = lesson.flow;
  const { run, index, at, move, options, done } = useRuns(lesson.flow, onPass);
  const steps = useMemo(() => runChart(chart, run.inputs, ask, run.done), [chart, ask, run]);
  const { rows, output } = steps[at];
  const values = rows[rows.length - 1];
  const names = [...new Set(steps.flatMap((step) => step.rows.flatMap((row) => Object.keys(row))))];
  const path = steps.slice(0, at + 1).map((step) => String(step.at)).filter((id, i, all) => id !== all[i - 1]);

  return (
    <Stage
      asks
      title={title}
      options={options}
      picture={(
        <div className="flow">
          <FlowChart chart={chart} path={path} />
          <dl className="values">
            {names.map((name) => <div key={name}><dt>{name}</dt><dd className={values[name] === '?' ? 'unknown' : undefined}>{values[name] ?? '–'}</dd></div>)}
            <div><dt>Output</dt><dd>{output.length ? output.join(' ') : '–'}</dd></div>
          </dl>
        </div>
      )}
    >
      <StepPlayer key={index} steps={steps} at={at} onMove={(to) => move(to, steps.length - 1)} done={done} />
    </Stage>
  );
}
