import { createRoot } from 'react-dom/client';
import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircuitBoard, Flag, FlaskConical,
  Globe2, Map, RadioTower, Route, Terminal, Waypoints,
} from 'lucide-react';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/pixelify-sans/latin-500.css';
import '@fontsource/pixelify-sans/latin-700.css';
import '@fontsource/space-mono/latin-400.css';
import { chapters, lessonLink, lessons } from './lessons';
import scene from './workshop.svg';
import './styles.css';

const LessonWorkspace = lazy(() => import('./lesson-workspace').then((module) => ({ default: module.LessonWorkspace })));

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

function Brand() {
  return (
    <a className="brand" href="#/" aria-label="ATP Adventure home">
      <svg viewBox="0 0 24 24" width="31" height="31" aria-hidden="true" shapeRendering="crispEdges">
        <path fill="#9e6d3b" d="M5 3h14v2h3v14h-3v3H5v-3H2V5h3z" />
        <path fill="#ffd166" d="M5 1h14v2h3v14h-3v3H5v-3H2V3h3z" />
        <path fill="#221b2c" d="M7 6h2v2h2v2H9v2H7v-2h2V8H7zm6 6h5v2h-5z" />
      </svg>
      <span>ATP<span> Adventure</span></span>
    </a>
  );
}

function Header({ inCourse, total }: { inCourse: boolean; total: number }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav aria-label="Main"><a className={inCourse ? 'active' : ''} href="#/learn"><Map size={16} /> Course map</a></nav>
        <div className="header-end">
          <div className="course-progress" aria-label={`${total} of ${lessons.length} lessons complete`}>
            <span className="pips" aria-hidden="true">{lessons.map((lesson, index) => <i className={index < total ? 'filled' : ''} key={lesson.id} />)}</span>
            <span>{total}/{lessons.length} complete</span>
          </div>
          <span className="preview-tag">PREVIEW</span>
        </div>
      </div>
    </header>
  );
}

function Welcome({ saved }: { saved?: string }) {
  return (
    <main className="shell welcome" id="main" tabIndex={-1}>
      <div className="welcome-copy">
        <div className="eyebrow"><span className="pixel-dot" /> KTU UCEST105</div>
        <h1>Your Python<br /><span>adventure starts here.</span></h1>
        <p>Learn algorithmic thinking one small mission at a time. Read a little, write real Python, and see what happens.</p>
        <div className="welcome-actions">
          <a className="button primary" href={lessonLink(saved ?? lessons[0].id)}>{saved ? 'Continue learning' : 'Start learning'} <ArrowRight size={18} /></a>
          <a className="button secondary" href="#/learn"><Map size={17} /> See the course</a>
        </div>
        <div className="quiet-note"><Globe2 size={15} /> In your browser. No account needed.</div>
      </div>
      <figure className="welcome-art">
        <img src={scene} alt="Pixel art of a warmly lit campus workshop in the hills at dusk" width="320" height="144" />
        <figcaption><span className="pixel-dot" /> THE CAMPUS WORKSHOP <span>CH. 01</span></figcaption>
      </figure>
    </main>
  );
}

const chapterIcons = [RadioTower, Route, CircuitBoard, FlaskConical];

function CourseMap({ progress }: { progress: Progress }) {
  return (
    <main className="shell map-page" id="main" tabIndex={-1}>
      <a className="crumb" href="#/"><ArrowLeft size={15} /> Home</a>
      <div className="eyebrow"><span className="pixel-dot" /> ALGORITHMIC THINKING WITH PYTHON</div>
      <h1>Course map</h1>
      <p className="page-intro">Four modules, one adventure. The first workshop is open for this preview.</p>
      <div className="chapters">
        {chapters.map(({ title, topic }, i) => {
          const Icon = chapterIcons[i];
          return (
            <section className={`panel chapter ${i === 0 ? 'published' : ''}`} key={title}>
              <div className="chapter-head">
                <span className="chapter-icon"><Icon size={22} /></span>
                <div><div className="eyebrow">MODULE 0{i + 1}</div><h2>{title}</h2><p>{topic}</p></div>
                <span className="chapter-status">{i === 0 ? `${progress.completed.length} of ${lessons.length} complete` : 'Planned'}</span>
              </div>
              {i === 0 && (
                <ol className="chapter-lessons">
                  {lessons.map(({ id, title, time }, index) => {
                    const complete = progress.completed.includes(id);
                    return (
                      <li key={id}><a href={lessonLink(id)}>
                        <span className={`lesson-index ${complete ? 'done' : ''}`}>{complete ? <Check size={16} /> : `0${index + 1}`}</span>
                        <span>{title}<small>{complete ? 'Completed' : progress.drafts[id] !== undefined || progress.last === id ? 'In progress' : 'Not started'}</small></span>
                        <span className="map-lesson-length">{time} min</span><ChevronRight size={18} />
                      </a></li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}

function Recap({ progress }: { progress: Progress }) {
  const outstanding = lessons.find(({ id }) => !progress.completed.includes(id));
  return (
    <main id="main" tabIndex={-1} className="shell recap">
      <a className="crumb" href="#/learn"><Waypoints size={15} /> Course map</a>
      <div className="panel recap-card">
        <div className="eyebrow"><Flag size={16} /> CHAPTER 01 RECAP</div>
        <h1>{outstanding ? 'Workshop recap' : 'Workshop online!'}</h1>
        <p>{outstanding ? 'Here are the three ideas from this chapter. You can head back anytime to finish your missions.' : 'The lights are on. You wrote and ran your first Python programs.'}</p>
        <ul>
          <li><Terminal size={18} /><span><code>print()</code> sends a result to the terminal.</span></li>
          <li><BookOpen size={18} /><span>Variables give values names you can use in calculations.</span></li>
          <li><CircuitBoard size={18} /><span><code>int(input())</code> reads a whole number for your program.</span></li>
        </ul>
        {outstanding && <a className="button secondary" href={lessonLink(outstanding.id)}>Continue chapter <ArrowRight size={16} /></a>}{' '}
        <a className="button primary" href="#/learn">Back to the map <ArrowRight size={16} /></a>
      </div>
    </main>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [progress, setProgress] = useState(getProgress);
  const index = lessons.findIndex(({ id }) => route === lessonLink(id));
  const lesson = lessons[index];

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
    <>
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to main content</button>
      <Header inCourse={route !== '#/'} total={progress.completed.length} />
      {lesson ? (
        <Suspense fallback={<main className="shell lesson-page" id="main" tabIndex={-1}><p role="status">Opening the workshop…</p></main>}>
          <LessonWorkspace
            key={lesson.id}
            lesson={lesson}
            index={index}
            completed={progress.completed.includes(lesson.id)}
            draft={progress.drafts[lesson.id] ?? lesson.starter}
            onDraft={(value) => setProgress((current) => ({ ...current, drafts: { ...current.drafts, [lesson.id]: value } }))}
            onPass={() => setProgress((current) => current.completed.includes(lesson.id) ? current : { ...current, completed: [...current.completed, lesson.id] })}
          />
        </Suspense>
      ) : route === '#/' ? <Welcome saved={progress.last} />
        : route === '#/recap' ? <Recap progress={progress} />
          : <CourseMap progress={progress} />}
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
