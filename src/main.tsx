import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import { Check } from 'pixelarticons/react/Check.js';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { ArrowRight } from 'pixelarticons/react/ArrowRight.js';
import { BookOpen } from 'pixelarticons/react/BookOpen.js';
import { Lightbulb } from 'pixelarticons/react/Lightbulb.js';
import { Target } from 'pixelarticons/react/Target.js';
import { TestTube } from 'pixelarticons/react/TestTube.js';
import '@fontsource/mulish/latin-500.css';
import '@fontsource/mulish/latin-700.css';
import '@fontsource/mulish/latin-800.css';
import '@fontsource-variable/bitcount-single/full.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import { allQuestions, keyOf, paperLink, papers, topicLink, topics } from './exam';
import { findQuestion, Home, PaperPage, QuestionPage, TopicPage } from './exam-pages';
import { LessonView } from './lesson-view';
import { lessonLink, lessons, modules, topicsOf, type Lesson } from './lessons';
import { MockExam, mockLink, mocks, savedExam } from './mock-exam';
import './styles.css';
import './activities.css';

type Progress = { drafts: Record<string, string>; completed: string[]; known: string[]; last?: string };
const progressKey = 'atp-adventure.progress.v1';

function getProgress(): Progress {
  const empty: Progress = { drafts: {}, completed: [], known: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) ?? 'null');
    if (!saved) return empty;
    for (const { id } of lessons) {
      if (typeof saved.drafts?.[id] === 'string') empty.drafts[id] = saved.drafts[id];
      if (Array.isArray(saved.completed) && saved.completed.includes(id)) empty.completed.push(id);
      if (saved.last === id) empty.last = id;
    }
    if (Array.isArray(saved.known)) empty.known = allQuestions.map(keyOf).filter((key) => saved.known.includes(key));
  } catch { /* Continue without saved progress. */ }
  return empty;
}

const pages = [['#/', 'Revise', BookOpen], ['#/concepts', 'Concepts', Lightbulb], ['#/practice', 'Practice', Target]] as const;

function Header({ page }: { page: string }) {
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
      <nav className="site-nav" aria-label="Main">
        {pages.map(([link, name, Icon]) => <a className={page === link ? 'button yellow' : 'button'} key={link} href={link} aria-current={page === link ? 'true' : undefined}><Icon width={22} height={22} aria-hidden="true" />{name}</a>)}
      </nav>
    </header>
  );
}

function Concepts({ progress: { completed, last } }: { progress: Progress }) {
  // Coming back opens the place where you stopped. Everything else stays closed.
  const current = lessons.find(({ id, module }) => id === last && module < 6);
  const count = (list: readonly Lesson[]) => list.filter(({ id }) => completed.includes(id)).length;
  return (
    <main className="course shell" id="main" tabIndex={-1}>
      <div className="page-top">
        <div><h1>Concepts</h1><p>See each idea step by step, then try it yourself.</p></div>
        {current && <a className="button yellow" href={lessonLink(current.id)}>Continue</a>}
      </div>
      <div className="chapters">
        {modules.slice(0, 5).map(({ number, mark, title }) => {
          const inModule = lessons.filter((lesson) => lesson.module === number);
          return (
            <details className="chapter" key={number} open={current?.module === number}>
              <summary>
                <span className="chapter-number" aria-hidden="true">{mark === 'lab' ? <TestTube width={30} height={30} /> : mark}</span>
                <h2>{title}</h2>
                <span className="count">{count(inModule)} of {inModule.length} done</span>
                <ChevronDown width={28} height={28} aria-hidden="true" />
              </summary>
              {topicsOf(number).map(({ topic, lessons: inTopic }) => (
                <details className="topic" key={topic} open={!!current && inTopic.includes(current)}>
                  <summary>
                    <h3>{topic}</h3>
                    <span className="count">{count(inTopic)} of {inTopic.length}</span>
                    <ChevronDown width={24} height={24} aria-hidden="true" />
                  </summary>
                  <ul>
                    {inTopic.map(({ id, title: name, concept }) => (
                      <li key={id}>
                        <a className="topic-row" href={lessonLink(id)}>
                          <span><strong>{name}</strong><span className="quiet">{concept}</span></span>
                          {completed.includes(id) && <span className="success done"><Check width={20} height={20} aria-hidden="true" />Done</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </details>
          );
        })}
      </div>
    </main>
  );
}

function Practice({ completed }: { completed: readonly string[] }) {
  const [exam] = useState(savedExam);
  return (
    <main className="course shell" id="main" tabIndex={-1}>
      <div className="page-top"><div><h1>Practice</h1><p>Everything here comes from past question papers.</p></div></div>
      <div className="sections">
        <section>
          <h2 className="section-title">Mock exam</h2>
          <div className="tiles two">
            {mocks.map(({ id, title, about, marks, time }) => (
              <a className="tile" key={id} href={mockLink(id)}>
                <strong>{title}</strong>
                <span>{about}. {marks} marks, {time}.</span>
                <span className="tile-end">{exam?.id === id ? 'Continue' : 'Start'} <ArrowRight width={22} height={22} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>
        {topicsOf(6).map(({ topic, lessons: inTopic }) => (
          <section key={topic}>
            <h2 className="section-title">{topic}</h2>
            <div className="tiles four">
              {inTopic.map(({ id }, i) => (
                <a className="tile" key={id} href={lessonLink(id)}>
                  <strong>{modules[i].label}</strong>
                  <span>{modules[i].title}</span>
                  <span className="tile-end">{completed.includes(id) ? 'Done' : 'Start'} <ArrowRight width={22} height={22} aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [progress, setProgress] = useState(getProgress);
  const [lastTopic, setLastTopic] = useState<string>();
  const lesson = lessons.find(({ id }) => route === lessonLink(id));
  const asked = findQuestion(route);
  const topic = topics.find(({ id }) => route === topicLink(id));
  const paper = papers.find(({ id }) => route === paperLink(id));
  const mock = mocks.find(({ id }) => route === mockLink(id));
  const practice = route === '#/practice' || mock || lesson?.module === 6;
  const page = practice ? '#/practice' : lesson || route === '#/concepts' ? '#/concepts' : '#/';
  const name = lesson?.title ?? mock?.title ?? topic?.name ?? (asked ? `${asked.paper.title}, question ${asked.question.id}` : paper?.title) ?? pages.find(([link]) => link === route && link !== '#/')?.[1];

  useEffect(() => {
    function onNavigate() {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', onNavigate);
    return () => window.removeEventListener('hashchange', onNavigate);
  }, []);

  useEffect(() => {
    document.title = name ? `${name} · ATP Adventure` : 'ATP Adventure';
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [route, name]);

  useEffect(() => {
    if (lesson) setProgress((current) => current.last === lesson.id ? current : { ...current, last: lesson.id });
  }, [lesson]);

  useEffect(() => { if (topic) setLastTopic(topic.id); }, [topic]);

  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)); }
    catch { /* It still works for learners who block storage. */ }
  }, [progress]);

  return (
    <div className={lesson || asked || topic ? 'app lesson-app' : 'app'}>
      <button className="button skip" onClick={() => document.getElementById('main')?.focus()}>Skip to main content</button>
      <Header page={page} />
      {lesson ? (
          <LessonView
            key={lesson.id}
            lesson={lesson}
            completed={progress.completed.includes(lesson.id)}
            draft={progress.drafts[lesson.id]}
            onDraft={(value) => setProgress((current) => ({ ...current, drafts: { ...current.drafts, [lesson.id]: value } }))}
            onPass={() => setProgress((current) => current.completed.includes(lesson.id) ? current : { ...current, completed: [...current.completed, lesson.id] })}
          />
      ) : asked ? (
        <QuestionPage
          key={route}
          asked={asked}
          known={progress.known.includes(keyOf(asked))}
          onKnow={(known) => setProgress((current) => ({ ...current, known: known ? [...current.known, keyOf(asked)] : current.known.filter((key) => key !== keyOf(asked)) }))}
        />
      ) : topic ? <TopicPage key={topic.id} topic={topic} /> : (
        <>
          {paper ? <PaperPage paper={paper} known={progress.known} /> : route === '#/concepts' ? <Concepts progress={progress} /> : mock ? <MockExam key={mock.id} kind={mock} /> : practice ? <Practice completed={progress.completed} /> : <Home known={progress.known} lastTopic={lastTopic} />}
          <footer className="site-footer">
            <p>Built with <span role="img" aria-label="love">❤️</span> by <a href="https://github.com/AbhineethVS" target="_blank" rel="noreferrer">ABHINEETH V S</a></p>
          </footer>
        </>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
