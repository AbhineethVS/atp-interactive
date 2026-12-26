import { useEffect, useState } from 'react';
import { Blocks } from './blocks';
import { allQuestions, keyOf, papers, partB, topicLink, topicOf, type Asked } from './exam';

const storageKey = 'atp-adventure.mock.v1';

export const mocks = [
  { id: 'full', title: 'Full exam', about: 'Part A and Part B, like the real paper', marks: 60, minutes: 150, time: '2 hours 30 minutes' },
  { id: 'part-a', title: 'Part A only', about: '8 short questions', marks: 24, minutes: 60, time: '1 hour' },
] as const;
type Kind = typeof mocks[number];
export const mockLink = (id: string) => `#/mock/${id}`;

/** One exam that the student is taking. Questions are kept as keys, like `2024 9a`. */
type Exam = {
  id: Kind['id'];
  partA: string[];
  /** For each module, two choices with their parts. */
  partB: string[][][];
  started: number;
  checking: boolean;
  /** The choice that was answered in each module. */
  picked: number[];
  /** Answer parts that the student has written, like `2024 9a 0`. */
  got: string[];
};

const find = (key: string) => allQuestions.find((asked) => keyOf(asked) === key)!;
const any = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

/** Draws again when two questions are about the same topic. */
function draw<T>(make: () => T, topics: (made: T) => string[]) {
  let made = make();
  for (let i = 0; i < 300 && new Set(topics(made)).size < topics(made).length; i++) made = make();
  return made;
}

export function newExam(id: Kind['id']): Exam {
  const main = (key: string) => find(key).question.topics[0];
  // Question 1 comes from a question 1, and so on. This keeps the mix of modules of the real paper.
  const partA = draw(() => Array.from({ length: 8 }, (_, i) => `${any(papers).id} ${i + 1}`), (keys) => keys.map(main));
  const sets = papers.flatMap((paper) => partB(paper).flatMap(({ module, choices }) => choices.map((questions) => ({ module, keys: questions.map((question) => keyOf({ paper, question })) }))));
  const choices = [1, 2, 3, 4].map((module) => {
    const pool = sets.filter((set) => set.module === module).map(({ keys }) => keys);
    return draw(() => [any(pool), any(pool)], (two) => two.map(([first]) => main(first)));
  });
  return { id, partA, partB: id === 'full' ? choices : [], started: Date.now(), checking: false, picked: [0, 0, 0, 0], got: [] };
}

export function savedExam(): Exam | null {
  try {
    const exam = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as Exam | null;
    return exam && [...exam.partA, ...exam.partB.flat(2)].every(find) ? exam : null;
  } catch { return null; }
}

function Clock({ end }: { end: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.round((end - now) / 1000));
  const two = (n: number) => String(Math.floor(n)).padStart(2, '0');
  return <span role="timer">{seconds ? `${Math.floor(seconds / 3600)}:${two(seconds / 60 % 60)}:${two(seconds % 60)} left` : 'Time is up'}</span>;
}

type Row = { number: string; asked: Asked };

function Written({ row: { number, asked }, exam, onTick }: { row: Row; exam: Exam; onTick: (part: string) => void }) {
  const { question, paper } = asked;
  return (
    <article className="paper-question" aria-label={`Question ${number}`}>
      <span className="paper-number">{number}</span>
      <div className="prose">
        <Blocks blocks={question.text} />
        {exam.checking && question.answer.map(({ marks, title, blocks }, i) => {
          const part = `${keyOf(asked)} ${i}`;
          return (
            <section className="answer-part" key={title}>
              <h3>{title}</h3>
              <Blocks blocks={blocks} />
              <label className="tick"><input type="checkbox" checked={exam.got.includes(part)} onChange={() => onTick(part)} />I wrote this <span className="chip">{marks} {marks === 1 ? 'mark' : 'marks'}</span></label>
            </section>
          );
        })}
      </div>
      {!exam.checking && <div className="paper-meta"><span>{question.marks} marks</span><span className="chip">{paper.short}</span></div>}
    </article>
  );
}

/** A new paper made from past questions. The student writes on paper, then marks it with the model answers. */
export function MockExam({ kind }: { kind: Kind }) {
  const [exam, setExam] = useState(() => { const saved = savedExam(); return saved?.id === kind.id ? saved : null; });

  function save(next: Exam | null) {
    setExam(next);
    try {
      if (next) localStorage.setItem(storageKey, JSON.stringify(next));
      else localStorage.removeItem(storageKey);
    } catch { /* It still works for learners who block storage. */ }
  }

  if (!exam) {
    return (
      <main className="shell paper" id="main" tabIndex={-1}>
        <h1>{kind.title}</h1>
        <p>{kind.marks} marks, {kind.time}.</p>
        <div className="prose mock-steps">
          <ol className="points">
            <li>Take a pen and paper. You get a new mix of real past questions.</li>
            <li>Write your answers on the paper, like in the exam.</li>
            <li>Then compare with the model answers, and tick what you wrote.</li>
          </ol>
        </div>
        <button type="button" className="button yellow large" onClick={() => { save(newExam(kind.id)); window.scrollTo(0, 0); }}>Start</button>
      </main>
    );
  }

  const { checking } = exam;
  const rows = (keys: string[], first: number): Row[] => keys.map((key, i) => ({ number: `${first + (keys === exam.partA ? i : 0)}${/[abc]$/.exec(key) ? ` ${key.slice(-1)}` : ''}`, asked: find(key) }));
  const partA = rows(exam.partA, 1);
  const modules = exam.partB.map((choices, m) => choices.map((keys, c) => rows(keys, 9 + m * 2 + c)));
  const answered = [...partA, ...modules.flatMap((choices, m) => choices[exam.picked[m]])];
  const marks = answered.flatMap(({ asked }) => asked.question.answer.map((part, i) => ({ topic: asked.question.topics[0], marks: part.marks, got: exam.got.includes(`${keyOf(asked)} ${i}`) })));
  const total = marks.filter(({ got }) => got).reduce((sum, part) => sum + part.marks, 0);
  const lost = new Map<string, number>();
  for (const { topic, marks: size, got } of marks) if (!got) lost.set(topic, (lost.get(topic) ?? 0) + size);
  const weak = [...lost].sort((a, b) => b[1] - a[1]).slice(0, 5);

  const onTick = (part: string) => save({ ...exam, got: exam.got.includes(part) ? exam.got.filter((other) => other !== part) : [...exam.got, part] });
  const show = (list: Row[]) => list.map((row) => <Written key={row.number} row={row} exam={exam} onTick={onTick} />);

  return (
    <main className="shell paper" id="main" tabIndex={-1}>
      <h1>{checking ? 'Check your answers' : kind.title}</h1>
      <p>{checking ? 'Tick each part that you wrote. Be honest, it is only for you.' : `${kind.marks} marks, ${kind.time}. Write your answers on paper.`}</p>
      <div className="mock-bar">
        {checking ? <strong role="status">{total} of {kind.marks} marks</strong> : <Clock end={exam.started + kind.minutes * 60_000} />}
        {checking
          ? <button type="button" className="button" onClick={() => { save(null); window.scrollTo(0, 0); }}>New exam</button>
          : <button type="button" className="button yellow" onClick={() => { save({ ...exam, checking: true }); window.scrollTo(0, 0); }}>Check my answers</button>}
      </div>
      <h2 className="bar">Part A <span>Answer all. 3 marks each.</span></h2>
      {show(partA)}
      {modules.length > 0 && <h2 className="bar">Part B <span>Answer one from each module. 9 marks each.</span></h2>}
      {modules.map((choices, m) => (
        <section key={m} aria-label={`Module ${m + 1}`}>
          <h3>Module {m + 1}</h3>
          {checking ? (
            <>
              <div className="which" role="group" aria-label={`Which one did you answer in Module ${m + 1}?`}>
                <span>I answered</span>
                {[0, 1].map((c) => <button type="button" className="button" key={c} aria-pressed={exam.picked[m] === c} onClick={() => save({ ...exam, picked: exam.picked.map((old, i) => i === m ? c : old) })}>Question {9 + m * 2 + c}</button>)}
              </div>
              {show(choices[exam.picked[m]])}
            </>
          ) : <>{show(choices[0])}<p className="or">OR</p>{show(choices[1])}</>}
        </section>
      ))}
      {checking && (
        <section className="mock-result" aria-label="Your result">
          <p className="mock-score">{total} / {kind.marks}</p>
          {weak.length > 0 && (
            <>
              <p>You lost the most marks here. Revise these first:</p>
              <ul className="quick-topics">{weak.map(([id]) => <li key={id}><a className="button" href={topicLink(id)}>{topicOf(id).name}</a></li>)}</ul>
            </>
          )}
        </section>
      )}
    </main>
  );
}
