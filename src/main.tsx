import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import { Check } from 'pixelarticons/react/Check.js';
import { BookOpen } from 'pixelarticons/react/BookOpen.js';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { TestTube } from 'pixelarticons/react/TestTube.js';
import '@fontsource/mulish/latin-500.css';
import '@fontsource/mulish/latin-700.css';
import '@fontsource/mulish/latin-800.css';
import '@fontsource-variable/bitcount-single/full.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import { LessonView } from './lesson-view';
import { lessonLink, lessons, moduleOf, modules, topicsOf, type Lesson } from './lessons';
import { SortingBars } from './sorting-bars';
import './styles.css';
import './activities.css';

type Progress = { drafts: Record<string, string>; completed: string[]; last?: string };
const progressKey = 'atp-adventure.progress.v1';

function getProgress(): Progress {
  const empty: Progress = { drafts: {}, completed: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) ?? 'null');
    if (!saved) return empty;
    for (const { id } of lessons) {
      if (typeof saved.drafts?.[id] === 'string') empty.drafts[id] = saved.drafts[id];
      if (Array.isArray(saved.completed) && saved.completed.includes(id)) empty.completed.push(id);
      if (saved.last === id) empty.last = id;
    }
  } catch { /* Continue without saved progress. */ }
  return empty;
}

function Header({ lesson, total }: { lesson?: Lesson; total: number }) {
  const percent = Math.round((total / lessons.length) * 100);
  return (
    <header className="site-header">
      <a className="brand" href="#/" aria-label="ATP Adventure home">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#a16207" d="M5 3h14v2h3v14h-3v3H5v-3H2V5h3z" />
          <path fill="#facc15" d="M5 1h14v2h3v14h-3v3H5v-3H2V3h3z" />
          <path fill="#020617" d="M7 6h2v2h2v2H9v2H7v-2h2V8H7zm6 6h5v2h-5z" />
        </svg>
        <span>ATP Adventure</span>
      </a>
      {lesson && (
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="#/">{moduleOf(lesson).label}</a><span aria-hidden="true">/</span><strong>{moduleOf(lesson).title}</strong>
        </nav>
      )}
      <div className="progress" role="progressbar" aria-label="Course progress" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <span className="progress-track"><i style={{ width: `${Math.max(percent, 7)}%` }} /></span>
        <span>{percent}%</span>
      </div>
      {lesson && <a className="button yellow header-action" href="#/">Course map</a>}
    </header>
  );
}

function Course({ progress }: { progress: Progress }) {
  const { completed, last } = progress;
  const upNext = lessons.find(({ id }) => !completed.includes(id));
  // Coming back opens the place where you stopped. Everything else stays closed.
  const current = lessons.find(({ id }) => id === last);
  const count = (list: readonly Lesson[]) => list.filter(({ id }) => completed.includes(id)).length;
  return (
    <main className="course" id="main" tabIndex={-1}>
      <section className="hero">
        <div className="shell">
          <div>
            <h1>Algorithmic Thinking</h1>
            <p>Learn to solve problems one small step at a time. No experience needed.</p>
            <a className="button yellow large" href={lessonLink(last ?? lessons[0].id)}>{last ? 'Continue learning' : 'Start learning'}</a>
          </div>
          <SortingBars />
        </div>
      </section>
      <div className="shell chapters">
        {modules.map((module) => {
          const inModule = lessons.filter((lesson) => lesson.module === module.number);
          return (
            <details className="chapter" key={module.number} open={current?.module === module.number}>
              <summary>
                <span className="chapter-number" aria-hidden="true">{module.mark === 'lab' ? <TestTube width={30} height={30} /> : module.mark === 'revision' ? <BookOpen width={30} height={30} /> : module.mark}</span>
                <h2>{module.title}</h2>
                <span className="count">{count(inModule)} of {inModule.length} complete</span>
                <ChevronDown width={28} height={28} aria-hidden="true" />
              </summary>
              {topicsOf(module.number).map(({ topic, lessons: inTopic }) => (
                <details className="topic" key={topic} open={!!current && inTopic.includes(current)}>
                  <summary>
                    <h3>{topic}</h3>
                    <span className="count">{count(inTopic)} of {inTopic.length}</span>
                    <ChevronDown width={24} height={24} aria-hidden="true" />
                  </summary>
                  <ol>{inTopic.map((lesson) => <Exercise key={lesson.id} lesson={lesson} done={completed.includes(lesson.id)} upNext={lesson === upNext} />)}</ol>
                </details>
              ))}
            </details>
          );
        })}
      </div>
    </main>
  );
}

function Exercise({ lesson, done, upNext }: { lesson: Lesson; done: boolean; upNext: boolean }) {
  const label = done ? 'Done' : upNext ? 'Start' : 'Open';
  return (
    <li>
      <span className="exercise-number">Exercise {lessons.indexOf(lesson) + 1}</span>
      <span className="exercise-title">{lesson.title}</span>
      <a className={upNext ? 'button blue' : 'button'} href={lessonLink(lesson.id)} aria-label={`${label}: ${lesson.title}`}>
        {done && <Check width={18} height={18} className="success" aria-hidden="true" />}{label}
      </a>
    </li>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [progress, setProgress] = useState(getProgress);
  const lesson = lessons.find(({ id }) => route === lessonLink(id));

  useEffect(() => {
    function onNavigate() {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', onNavigate);
    return () => window.removeEventListener('hashchange', onNavigate);
  }, []);

  useEffect(() => {
    document.title = lesson ? `${lesson.title} · ATP Adventure` : 'ATP Adventure';
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [route, lesson]);

  useEffect(() => {
    if (lesson) setProgress((current) => current.last === lesson.id ? current : { ...current, last: lesson.id });
  }, [lesson]);

  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)); }
    catch { /* It still works for learners who block storage. */ }
  }, [progress]);

  return (
    <div className={lesson ? 'app lesson-app' : 'app'}>
      <button className="button skip" onClick={() => document.getElementById('main')?.focus()}>Skip to main content</button>
      <Header lesson={lesson} total={progress.completed.length} />
      {lesson ? (
          <LessonView
            key={lesson.id}
            lesson={lesson}
            completed={progress.completed.includes(lesson.id)}
            draft={progress.drafts[lesson.id]}
            onDraft={(value) => setProgress((current) => ({ ...current, drafts: { ...current.drafts, [lesson.id]: value } }))}
            onPass={() => setProgress((current) => current.completed.includes(lesson.id) ? current : { ...current, completed: [...current.completed, lesson.id] })}
          />
      ) : (
        <>
          <Course progress={progress} />
          <footer className="site-footer">
            <p>Built with <span role="img" aria-label="love">❤️</span> by <a href="https://github.com/AbhineethVS" target="_blank" rel="noreferrer">ABHINEETH V S</a></p>
          </footer>
        </>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
