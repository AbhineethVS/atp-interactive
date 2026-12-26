import { useState } from 'react';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { lessons, type PaperLesson } from '../lessons';
import { Rich } from '../rich';
import { Choice } from '../stage';

const examOf = (id: string) => lessons.find((lesson) => lesson.id === id)!.exam!;
const marksOf = (ids: string[]) => ids.reduce((sum, id) => sum + examOf(id).marks, 0);

/** A practice paper. The student writes on paper, then ticks the points they had. */
export function PaperActivity({ lesson: { parts }, onPass }: { lesson: PaperLesson; onPass: () => void }) {
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  /** Which of the two questions was answered, for every question with a choice. */
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const scoreOf = (id: string) => {
    const { points, marks } = examOf(id);
    return Math.round(points.filter((_, i) => ticks[`${id} ${i}`]).length / points.length * marks);
  };
  const picked = parts.flatMap(({ questions }, p) => questions.flatMap((alternatives, q) => alternatives[chosen[`${p} ${q}`] ?? 0]));
  const score = picked.reduce((sum, id) => sum + scoreOf(id), 0);
  const total = marksOf(picked);
  let number = 0;

  return (
    <section className="workspace sheet" aria-label="Practice paper" id="activity" tabIndex={-1}>
      <div className="bar"><h2>Practice paper</h2><span>Your marks: {score} / {total}</span></div>
      <div className="sheet-body">
        {parts.map(({ title, note, questions }, p) => (
          <div className="prose part" key={title}>
            <h2>{title}</h2>
            <p>{note}</p>
            {questions.map((alternatives, q) => {
              const key = `${p} ${q}`;
              const at = chosen[key] ?? 0;
              const numbers = alternatives.map(() => ++number);
              const ids = alternatives[at];
              return (
                <div className="exam-question" key={key} role="group" aria-label={`Question ${numbers.join(' or ')}`}>
                  {alternatives.length > 1 && <Choice label="Answer one" values={numbers} value={numbers[at]} onChange={(value) => setChosen({ ...chosen, [key]: numbers.indexOf(value) })} />}
                  {ids.map((id, i) => {
                    const { question, marks, points } = examOf(id);
                    return (
                      <div key={id}>
                        <p className="asked"><strong>{numbers[at]}{ids.length > 1 && ` ${'abc'[i]}`}.</strong><span><Rich>{question}</Rich></span><span className="marks">{marks} marks</span></p>
                        <details>
                          <summary>Check my answer <ChevronDown width={20} height={20} aria-hidden="true" /></summary>
                          <p>Tick each point that you had.</p>
                          <ul className="ticks">
                            {points.map((text, k) => (
                              <li key={text}><label><input type="checkbox" checked={ticks[`${id} ${k}`] ?? false} onChange={(event) => setTicks({ ...ticks, [`${id} ${k}`]: event.target.checked })} /><span><Rich>{text}</Rich></span></label></li>
                            ))}
                          </ul>
                        </details>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}
        {finished && <p className="prose result-note" role="status"><strong>You gave yourself {score} out of {total}.</strong> {score >= total * .75 ? 'That is a strong result. Well done!' : score >= total * .4 ? 'Good work. Go back to the questions where you lost marks.' : 'Now you know what to revise. Open the lessons for the questions you missed, and try again.'}</p>}
      </div>
      <div className="toolbar"><div className="actions"><button type="button" className="button blue" onClick={() => { setFinished(true); onPass(); }}>I have finished</button></div></div>
    </section>
  );
}
