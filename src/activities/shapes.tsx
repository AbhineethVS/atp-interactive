import { useState } from 'react';
import { ShapeIcon, shapeNames } from '../chart';
import type { Shape } from '../lessons';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const jobs: { shape: Shape; job: string; name: string; hint: string; why: string }[] = [
  { shape: 'oval', job: 'Start', name: 'Start or stop', hint: 'Look for the shape with round ends.', why: 'An **oval** marks the start and the stop.' },
  { shape: 'slanted', job: 'Read the age', name: 'Input or output', hint: 'Something comes in. Look for the box that leans to one side.', why: 'A **slanted box** is for anything that comes in or goes out.' },
  { shape: 'box', job: 'total = a + b', name: 'Do some work', hint: 'This is plain work, so it is the plainest shape.', why: 'A **rectangle** does some work, like maths.' },
  { shape: 'diamond', job: 'Is age less than 18?', name: 'Yes or no question', hint: 'A question needs a corner for Yes and a corner for No.', why: 'A **diamond** asks a question. Two arrows leave it: Yes and No.' },
  { shape: 'slanted', job: 'Show the total', name: 'Input or output', hint: 'Something goes out to the screen. You used this shape before.', why: 'Output uses the same **slanted box** as input.' },
  { shape: 'hexagon', job: 'Repeat for i = 1 to 10', name: 'FOR loop', hint: 'Look for the shape with six sides.', why: 'A **hexagon** is a `FOR` loop.' },
  { shape: 'module', job: 'Run another flowchart called FindMax', name: 'Use a module', hint: 'It is a box, but with an extra line on each side.', why: 'A **box with double sides** runs another flowchart, called a module.' },
  { shape: 'circle', job: 'Carry on somewhere else on this page', name: 'Same page', hint: 'It is small and round.', why: 'A **circle** joins two parts of a flowchart on the same page.' },
  { shape: 'pentagon', job: 'Carry on, on another page', name: 'Another page', hint: 'It has five sides and points down.', why: 'A **pentagon** joins to a part on another page.' },
];
const shapes: Shape[] = ['diamond', 'circle', 'box', 'hexagon', 'oval', 'pentagon', 'slanted', 'module'];
const opening: Note = { text: 'Which shape is used for this job? Press it.' };

export function ShapesActivity({ onPass }: { onPass: () => void }) {
  const [at, setAt] = useState(0);
  const [found, setFound] = useState(false);
  const [note, setNote] = useState(opening);
  const { shape, job, hint, why } = jobs[at];
  const last = at === jobs.length - 1;
  const known = jobs.slice(0, found ? at + 1 : at);

  function pick(choice: Shape) {
    if (choice !== shape) return setNote({ tone: 'warning', text: `Not quite. ${hint}` });
    setFound(true);
    setNote({ tone: 'success', text: last ? `${why} You know all the shapes now.` : why });
    if (last) onPass();
  }

  function show(index: number) {
    setAt(index);
    setFound(false);
    setNote(opening);
  }

  return (
    <Stage
      title="Find the shape"
      picture={(
        <div className="shapes">
          <p className={found ? 'card placed' : 'card'}>{job}</p>
          <div className="shape-grid" role="group" aria-label="Shapes">
            {shapes.map((item) => (
              <button type="button" key={item} disabled={found} className={found && item === shape ? 'right' : undefined} onClick={() => pick(item)}>
                <ShapeIcon shape={item} width={92} />
                <strong>{shapeNames[item]}</strong>
                <span>{known.find((done) => done.shape === item)?.name ?? '?'}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    >
      <Happening note={note} count={`${at + 1} of ${jobs.length}`}>
        {found && (last
          ? <><button type="button" className="button" onClick={() => show(0)}>Start again</button><QuickCheckButton /></>
          : <button type="button" className="button blue" autoFocus onClick={() => show(at + 1)}>Next one</button>)}
      </Happening>
    </Stage>
  );
}
