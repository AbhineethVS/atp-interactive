import { useRef, useState } from 'react';
import { lessonLink, lessons, type MixLesson } from '../lessons';
import { QuickCheck } from '../quick-check';

function pick(from: number, count: number) {
  const pool = lessons.filter(({ module }) => module === from).flatMap((lesson) => lesson.quiz.filter(({ local }) => !local).map((question) => ({ question, lesson })));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/** A short quiz with questions from every lesson of one module, in a new order each time. */
export function MixActivity({ lesson: { from, count }, onPass }: { lesson: MixLesson; onPass: () => void }) {
  const [questions, setQuestions] = useState(() => pick(from, count));
  const [at, setAt] = useState(0);
  const [first, setFirst] = useState<boolean[]>([]);
  const [solved, setSolved] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const over = at === questions.length;
  const missed = questions.filter((_, i) => first[i] === false);

  function answer(right: boolean) {
    if (first.length === at) setFirst([...first, right]);
    if (right) setSolved(true);
  }

  function next() {
    setAt(at + 1);
    setSolved(false);
    if (at === questions.length - 1) onPass();
    body.current?.focus({ preventScroll: true });
  }

  return (
    <section className="workspace sheet" aria-label="Mixed questions" id="activity" tabIndex={-1}>
      <div className="bar"><h2>Mixed questions</h2><span>{over ? 'Finished' : `Question ${at + 1} of ${questions.length}`}</span></div>
      <div className="sheet-body" ref={body} tabIndex={-1}>
        {over ? (
          <div className="prose">
            <p className="result">{first.filter(Boolean).length} / {questions.length}</p>
            <p>right on the first try.</p>
            {missed.length > 0 && (
              <>
                <p><strong>Have another look at:</strong></p>
                <ul className="learned">{[...new Set(missed.map(({ lesson }) => lesson))].map(({ id, title }) => <li key={id}><a className="link" href={lessonLink(id)}>{title}</a></li>)}</ul>
              </>
            )}
          </div>
        ) : <div className="prose"><QuickCheck key={`${at}-${questions[at].question.ask}`} question={questions[at].question} onPick={answer} /></div>}
      </div>
      <div className="toolbar">
        <div className="actions">
          {over
            ? <button type="button" className="button blue" onClick={() => { setQuestions(pick(from, count)); setAt(0); setFirst([]); setSolved(false); }}>New questions</button>
            : <button type="button" className="button blue" disabled={!solved} onClick={next}>{at === questions.length - 1 ? 'See my result' : 'Next question'}</button>}
        </div>
      </div>
    </section>
  );
}
