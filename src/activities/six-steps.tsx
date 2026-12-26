import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const steps = [
  { name: 'Understand the problem', triangle: 'Input: base and height. Output: area.', hint: 'You cannot solve something before you know what is being asked.' },
  { name: 'Formulate a model', triangle: 'area = base × height ÷ 2', hint: 'You know what goes in and what comes out. Now you need the formula that joins them.' },
  { name: 'Develop an algorithm', triangle: 'Read base and height, work out the area, print it.', hint: 'You have the formula. Before any code, write the steps in plain words.' },
  { name: 'Write the program', triangle: 'print(base * height / 2)', hint: 'The steps are ready. Now turn them into code.' },
  { name: 'Test the program', triangle: 'Base 4 and height 3 should give 6.', hint: 'The code is written. Now check it with numbers whose answer you know.' },
  { name: 'Evaluate the solution', triangle: 'Does it really solve what we were asked?', hint: 'The tests pass. Only one thing is left: look back at the first problem.' },
];
const shuffled = [3, 5, 1, 4, 0, 2];
const opening: Note = { text: 'We want a program that finds the area of a triangle. What should we do first?' };
const asides = [
  'We know what goes in and what comes out. What is next?',
  'Now we know how to get the answer. What is next?',
  'Now we have clear steps in plain words. What is next?',
  'Now we have code. What is next?',
  'Now we know that it works. What is last?',
];

export function SixStepsActivity({ onPass }: { onPass: () => void }) {
  const [done, setDone] = useState(0);
  const [note, setNote] = useState(opening);
  const finished = done === steps.length;

  function choose(index: number) {
    if (index !== done) {
      setNote({ tone: 'warning', text: `Not yet. ${steps[done].hint}` });
      return;
    }
    setDone(done + 1);
    if (index === steps.length - 1) {
      setNote({ tone: 'success', text: 'That is the whole process. Many mistakes happen when people jump straight to step 4.' });
      onPass();
    } else setNote({ text: asides[index] });
  }

  return (
    <Stage
      title="Area of a triangle"
      picture={(
        <div className="six">
          <ol>
            {steps.map(({ name, triangle }, i) => (
              <li key={name} className={i < done ? 'filled' : undefined}>
                {i < done && <><strong>{name}</strong><span>{triangle}</span></>}
              </li>
            ))}
          </ol>
          {!finished && (
            <div className="pieces" role="group" aria-label="Steps to place">
              {shuffled.filter((index) => index >= done).map((index) => <button type="button" className="button" key={index} onClick={() => choose(index)}>{steps[index].name}</button>)}
            </div>
          )}
        </div>
      )}
    >
      <Happening note={note} count={`${done} of ${steps.length} placed`}>
        {finished && <><button type="button" className="button" onClick={() => { setDone(0); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
