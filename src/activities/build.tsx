import { useState } from 'react';
import { FlowChart, ShapeIcon, shapeNames } from '../chart';
import type { BuildLesson } from '../lessons';
import { QuickCheckButton } from '../quick-check';
import { CodeLine, Happening, Stage, type Note } from '../stage';

/** The student writes pseudocode or draws a flowchart by picking what comes next. */
export function BuildActivity({ lesson, onPass }: { lesson: BuildLesson; onPass: () => void }) {
  const { title, pieces, extras, done, chart } = lesson.build;
  const opening: Note = { text: `${pieces[0].hint} Pick the piece that comes first. Some pieces do not belong.` };
  const [placed, setPlaced] = useState<number[]>([]);
  const [note, setNote] = useState(opening);
  const finished = placed.length === pieces.length;

  const all = [...pieces.map(({ text }, i) => ({ text, shape: chart?.nodes[i].shape, why: undefined })), ...extras];
  // A fixed shuffle, so the answer is never simply the order on the screen.
  const shuffled = all.map((_, i) => i).sort((a, b) => ((a * 7 + 5) % 17) - ((b * 7 + 5) % 17));

  /** What fits in the next place. Pieces in one group can go in any order. */
  function wanted(): number[] {
    const { group } = pieces[placed.length];
    if (group === undefined) return [placed.length];
    return pieces.map((_, i) => i).filter((i) => pieces[i].group === group && !placed.includes(i));
  }

  function pick(chosen: number) {
    const { text, why } = all[chosen];
    if (why) return setNote({ tone: 'warning', text: why });
    // Two pieces can look the same on their buttons, so either one is right.
    const i = wanted().find((want) => pieces[want].text.trim() === text.trim());
    if (i === undefined) return setNote({ tone: 'warning', text: `Not yet. ${pieces[placed.length].hint}` });
    const next = [...placed, i];
    setPlaced(next);
    if (next.length === pieces.length) {
      setNote({ tone: 'success', text: `${pieces[i].why} ${done}` });
      onPass();
    } else setNote({ text: `${pieces[i].why} **What comes next?**` });
  }

  return (
    <Stage
      title={title}
      picture={(
        <div className={`build${chart ? ' with-chart' : ''}${finished ? ' finished' : ''}`}>
          {chart ? <FlowChart chart={chart} placed={placed.length} /> : (
            <ol className="pseudocode">
              <li><code>START</code></li>
              {placed.map((i) => <li key={i}><CodeLine>{pieces[i].text}</CodeLine></li>)}
              {!finished && <li className="next"><code>?</code></li>}
              {finished && <li><code>STOP</code></li>}
            </ol>
          )}
          {!finished && (
            <div className="choices" role="group" aria-label="Pieces">
              {shuffled.filter((i) => !placed.includes(i)).map((i) => {
                const { text, shape } = all[i];
                return (
                  <button type="button" className="piece" key={i} onClick={() => pick(i)} aria-label={shape ? `${text.trim()}, ${shapeNames[shape].toLowerCase()}` : undefined}>
                    {shape && <ShapeIcon shape={shape} />}
                    <code>{text.trim()}</code>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    >
      <Happening note={note} count={`${placed.length} of ${pieces.length} placed`}>
        {finished
          ? <><button type="button" className="button" onClick={() => { setPlaced([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>
          : placed.length > 0 && <button type="button" className="button" onClick={() => { setPlaced([]); setNote(opening); }}>Start again</button>}
      </Happening>
    </Stage>
  );
}
