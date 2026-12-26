import { lazy, Suspense, useState, type CSSProperties } from 'react';
import { Bulletlist } from 'pixelarticons/react/Bulletlist.js';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { FlowchartActivity } from './flowchart-activity';
import { GreedyActivity } from './greedy-activity';
import { lessonLink, lessons, modules, type Lesson } from './lessons';
import { QuickCheck } from './quick-check';
import { Rich } from './rich';
import { Splitter } from './splitter';
import { TraceActivity } from './trace-activity';

// The editor is large, so lessons without code do not load it.
const CodeActivity = lazy(() => import('./code-activity').then((module) => ({ default: module.CodeActivity })));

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

export function LessonView({ lesson, completed, draft, onDraft, onPass }: Props) {
  const [left, setLeft] = useState(50);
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
                <p className="label">Example</p>
                <div className="code-block"><pre><code>{lesson.example}</code></pre></div>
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
              <h2 className="bar">What you learned</h2>
              <div className="prose section">
                <ul className="learned">{lesson.learned.map((text) => <li key={text}><Rich>{text}</Rich></li>)}</ul>
              </div>
              <h2 className="bar">Quick check</h2>
              <div className="prose section">
                {lesson.quiz.map((question) => <QuickCheck key={question.ask} question={question} />)}
              </div>
              {lesson.exam && (
                <>
                  <h2 className="bar">Exam practice <span>{lesson.exam.marks} marks</span></h2>
                  <div className="prose section">
                    <p>{lesson.exam.question}</p>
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

        {lesson.kind === 'code' ? (
          <Suspense fallback={<section className="workspace" id="activity" tabIndex={-1}><p className="opening" role="status">Loading…</p></section>}>
            <CodeActivity lesson={lesson} draft={draft ?? lesson.starter} onDraft={onDraft} onPass={onPass} />
          </Suspense>
        ) : lesson.kind === 'trace' ? <TraceActivity onPass={onPass} />
          : lesson.kind === 'flowchart' ? <FlowchartActivity onPass={onPass} />
            : <GreedyActivity onPass={onPass} />}
      </div>

      <footer className="lesson-footer">
        <button type="button" className="button icon" popoverTarget="exercise-menu" aria-label="All exercises" title="All exercises"><Bulletlist width={20} height={20} aria-hidden="true" /></button>
        <nav id="exercise-menu" popover="auto" aria-label="Exercises">
          {modules.map(({ number, title }) => {
            const inModule = lessons.filter(({ module }) => module === number);
            return inModule.length > 0 && (
              <div key={number}>
                <h2>{number}. {title}</h2>
                {inModule.map((item) => (
                  <a key={item.id} href={lessonLink(item.id)} aria-current={item === lesson ? 'page' : undefined}>{item.title}</a>
                ))}
              </div>
            );
          })}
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
      </footer>
    </main>
  );
}
