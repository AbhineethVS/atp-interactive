import { lazy, Suspense, useState, type ComponentType, type CSSProperties } from 'react';
import { Bulletlist } from 'pixelarticons/react/Bulletlist.js';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { BackwardsActivity } from './activities/backwards';
import { BitsActivity } from './activities/bits';
import { BuildActivity } from './activities/build';
import { CardsActivity } from './activities/cards';
import { ComputerActivity } from './activities/computer';
import { CouponsActivity } from './activities/coupons';
import { DartsActivity } from './activities/darts';
import { ExpressionActivity } from './activities/expression';
import { FlowchartActivity } from './activities/flowchart';
import { GreedyActivity } from './activities/greedy';
import { GuessActivity } from './activities/guess';
import { HatsActivity } from './activities/hats';
import { KeysActivity } from './activities/keys';
import { LockActivity } from './activities/lock';
import { MazeActivity } from './activities/maze';
import { MergeActivity } from './activities/merge';
import { MixActivity } from './activities/mix';
import { PaperActivity } from './activities/paper';
import { SceneActivity } from './activities/scene';
import { ShapesActivity } from './activities/shapes';
import { SixStepsActivity } from './activities/six-steps';
import { SortActivity } from './activities/sort';
import { TowersActivity } from './activities/towers';
import { TraceActivity } from './activities/trace';
import { TripActivity } from './activities/trip';
import { lessonLink, lessons, modules, type Lesson, type PlainLesson } from './lessons';
import { QuickCheck } from './quick-check';
import { Rich } from './rich';
import { Burst } from './sorting-bars';
import { Splitter } from './splitter';

// The editor is large, so lessons without code do not load it.
const CodeActivity = lazy(() => import('./activities/code').then((module) => ({ default: module.CodeActivity })));

const activities: Record<PlainLesson['kind'], ComponentType<{ onPass: () => void }>> = {
  backwards: BackwardsActivity,
  bits: BitsActivity,
  computer: ComputerActivity,
  coupons: CouponsActivity,
  darts: DartsActivity,
  greedy: GreedyActivity,
  guess: GuessActivity,
  hats: HatsActivity,
  keys: KeysActivity,
  lock: LockActivity,
  maze: MazeActivity,
  merge: MergeActivity,
  shapes: ShapesActivity,
  'six-steps': SixStepsActivity,
  towers: TowersActivity,
  trip: TripActivity,
};

type Props = {
  lesson: Lesson;
  completed: boolean;
  draft?: string;
  onDraft: (value: string) => void;
  onPass: () => void;
};

function jumpToActivity() {
  const activity = document.getElementById('activity');
  activity?.focus({ preventScroll: true });
  activity?.scrollIntoView();
}

function Activity({ lesson, draft, onDraft, onPass }: Omit<Props, 'completed'>) {
  if (lesson.kind === 'code') {
    return (
      <Suspense fallback={<section className="workspace" id="activity" tabIndex={-1}><p className="opening" role="status">Loading…</p></section>}>
        <CodeActivity lesson={lesson} draft={draft ?? lesson.starter} onDraft={onDraft} onPass={onPass} />
      </Suspense>
    );
  }
  if (lesson.kind === 'sort') return <SortActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'expression') return <ExpressionActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'trace') return <TraceActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'flowchart') return <FlowchartActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'build') return <BuildActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'cards') return <CardsActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'mix') return <MixActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'paper') return <PaperActivity lesson={lesson} onPass={onPass} />;
  if (lesson.kind === 'scene') return <SceneActivity lesson={lesson} onPass={onPass} />;
  const Plain = activities[lesson.kind];
  return <Plain onPass={onPass} />;
}

export function LessonView({ lesson, completed, draft, onDraft, onPass }: Props) {
  const [left, setLeft] = useState(50);
  const [wasCompleted] = useState(completed);
  const index = lessons.indexOf(lesson);
  const next = lessons[index + 1];
  const previous = lessons[index - 1];

  return (
    <main className="lesson" id="main" tabIndex={-1}>
      <div className="split" style={{ '--left': `${left}%` } as CSSProperties}>
        <section className="brief" aria-labelledby="lesson-title">
          <div className="bar">
            Learn
            <button type="button" className="jump-link" onClick={jumpToActivity}>Jump to activity</button>
          </div>
          <div className="prose">
            <h1 id="lesson-title">{String(index + 1).padStart(2, '0')}. {lesson.title}</h1>
            <h2><span aria-hidden="true">#</span> {lesson.concept}</h2>
            {lesson.intro.map((text) => <p key={text}><Rich>{text}</Rich></p>)}
            {lesson.example && (
              <>
                <p className="label">{lesson.exampleTitle ?? 'Example'}</p>
                <div className="code-block"><pre><code>{lesson.example}</code></pre></div>
                {lesson.exampleShows && (
                  <>
                    <p className="label">It shows</p>
                    <div className="code-block"><pre><code>{lesson.exampleShows}</code></pre></div>
                  </>
                )}
              </>
            )}
          </div>

          <h2 className="bar">Your turn</h2>
          <div className="prose section">
            {lesson.task.map((text) => <p key={text}><Rich>{text}</Rich></p>)}
            {lesson.kind === 'code' && (
              <>
                <div className="code-block"><pre><code>{lesson.shows}</code></pre></div>
                <details>
                  <summary>Hint <ChevronDown width={20} height={20} aria-hidden="true" /></summary>
                  <p><Rich>{lesson.hint}</Rich></p>
                </details>
              </>
            )}
          </div>

          {completed && (
            <div id="after" tabIndex={-1}>
              <h2 className="bar">{lesson.module === 6 ? 'Tips' : 'What you learned'}</h2>
              <div className="prose section">
                <ul className="learned">{lesson.learned.map((text) => <li key={text}><Rich>{text}</Rich></li>)}</ul>
              </div>
              {lesson.quiz.length > 0 && (
                <>
                  <h2 className="bar">Quick check</h2>
                  <div className="prose section">
                    {lesson.quiz.map((question) => <QuickCheck key={question.ask} question={question} />)}
                  </div>
                </>
              )}
              {lesson.exam && (
                <>
                  <h2 className="bar">Exam practice <span>{lesson.exam.marks} marks</span></h2>
                  <div className="prose section">
                    <p><Rich>{lesson.exam.question}</Rich></p>
                    <details>
                      <summary>Show a model answer <ChevronDown width={20} height={20} aria-hidden="true" /></summary>
                      <ol className="points">{lesson.exam.points.map((text) => <li key={text}><Rich>{text}</Rich></li>)}</ol>
                    </details>
                  </div>
                </>
              )}
            </div>
          )}
        </section>

        <Splitter axis="x" label="Resize lesson text" value={left} onChange={setLeft} />

        <Activity lesson={lesson} draft={draft} onDraft={onDraft} onPass={onPass} />
      </div>

      <footer className="lesson-footer">
        <button type="button" className="button icon" popoverTarget="exercise-menu" aria-label="All exercises" title="All exercises"><Bulletlist width={20} height={20} aria-hidden="true" /></button>
        <nav id="exercise-menu" popover="auto" aria-label="Exercises">
          {modules.map(({ number, title }) => (
            <details key={number} open={number === lesson.module}>
              <summary>{title} <ChevronDown width={20} height={20} aria-hidden="true" /></summary>
              {lessons.filter(({ module }) => module === number).map((item) => (
                <a key={item.id} href={lessonLink(item.id)} aria-current={item === lesson ? 'page' : undefined}>{item.title}</a>
              ))}
            </details>
          ))}
        </nav>
        <div className="lesson-position">
          <strong>{lesson.title}</strong>
          <span>Exercise {index + 1} / {lessons.length}</span>
        </div>
        <div className="actions">
          <a className="button wide" href={previous ? lessonLink(previous.id) : '#/'}>Back</a>
          {completed
            ? <a className="button wide yellow" href={next ? lessonLink(next.id) : '#/'}>{next ? 'Next' : 'Finish'}</a>
            : <button className="button wide" disabled title="Finish the activity to continue">{next ? 'Next' : 'Finish'}</button>}
        </div>
        {completed && !wasCompleted && <Burst />}
      </footer>
    </main>
  );
}
