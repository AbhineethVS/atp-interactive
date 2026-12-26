import { useMemo } from 'react';
import type { TraceLesson } from '../lessons';
import { runProgram } from '../pseudocode';
import { CodeLine, Stage } from '../stage';
import { StepPlayer } from '../step-player';
import { useRuns } from '../use-runs';

/** Runs pseudocode one line at a time, with a table of values beside it. */
export function TraceActivity({ lesson, onPass }: { lesson: TraceLesson; onPass: () => void }) {
  const { program, ask, title } = lesson.trace;
  const { run, index, at, move, options, done } = useRuns(lesson.trace, onPass);
  const steps = useMemo(() => runProgram(program, run.inputs, ask, run.done), [program, ask, run]);
  const { at: line, rows, output } = steps[at];
  const names = [...new Set(steps.flatMap((step) => step.rows.flatMap((row) => Object.keys(row))))];

  return (
    <Stage
      asks
      title={title}
      options={options}
      picture={(
        <div className={at === steps.length - 1 ? 'trace finished' : 'trace'}>
          <ol className="pseudocode">
            {program.map((text, i) => <li key={i} aria-current={i === line ? 'step' : undefined}><CodeLine>{text}</CodeLine></li>)}
          </ol>
          <div className="trace-side">
            <table>
              <caption>Values</caption>
              <thead><tr>{names.map((name) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={i === rows.length - 1 ? 'now' : undefined}>
                    {names.map((name) => <td key={name} className={row[name] === '?' ? 'unknown' : undefined}>{row[name] ?? '–'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="screen"><span>Output</span><code>{output.join('\n')}</code></p>
          </div>
        </div>
      )}
    >
      <StepPlayer key={index} steps={steps} at={at} onMove={(to) => move(to, steps.length - 1)} done={done} />
    </Stage>
  );
}
