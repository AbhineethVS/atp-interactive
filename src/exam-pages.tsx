import { useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight } from 'pixelarticons/react/ArrowRight.js';
import { Bulletlist } from 'pixelarticons/react/Bulletlist.js';
import { Check } from 'pixelarticons/react/Check.js';
import { ChevronDown } from 'pixelarticons/react/ChevronDown.js';
import { Download } from 'pixelarticons/react/Download.js';
import { Eye } from 'pixelarticons/react/Eye.js';
import { Blocks } from './blocks';
import { allQuestions, askedOn, keyOf, numberOf, paperLink, papers, papersWith, partB, questionLink, topicLink, topicOf, topics, type Asked, type PastPaper, type Topic } from './exam';
import { lessonLink, lessons, modules } from './lessons';
import { Rich } from './rich';
import { SortingBars } from './sorting-bars';
import { Splitter } from './splitter';

const aboutAnswers = ({ keyPdf }: PastPaper) => keyPdf
  ? 'We wrote these answers and checked them with the KTU answer key. Other correct answers also get marks.'
  : 'We wrote these answers ourselves. They are not official, so check them with your notes or a teacher.';
const countKnown = (paper: PastPaper, known: readonly string[]) => paper.questions.filter((question) => known.includes(keyOf({ paper, question }))).length;

function goTo(id: string) {
  const place = document.getElementById(id);
  place?.scrollIntoView();
  place?.focus({ preventScroll: true });
}

/** Labels for the papers that asked about a topic. */
const Chips = ({ topic }: { topic: string }) => (
  <span className="chips"><span className="for-readers">Asked in </span>{papersWith(topic).map(({ id, short }) => <span className="chip" key={id}>{short}</span>)}</span>
);

/** `lastTopic` keeps its module open when the student comes back. */
export function Home({ known, lastTopic }: { known: readonly string[]; lastTopic?: string }) {
  const always = topics.filter(({ id }) => papersWith(id).length === papers.length);
  return (
    <main className="course" id="main" tabIndex={-1}>
      <section className="hero">
        <div className="shell">
          <div>
            <h1>Algorithmic Thinking</h1>
            <p>Previous papers with answers, and short notes on every topic.</p>
            <div className="hero-actions">
              <button type="button" className="button yellow large" onClick={() => goTo('papers')}>Previous papers</button>
              <button type="button" className="button large" onClick={() => goTo('topics')}>Revise by topic</button>
            </div>
          </div>
          <SortingBars />
        </div>
      </section>
      <div className="shell sections">
        <section id="papers" tabIndex={-1}>
          <h2 className="section-title">Previous papers</h2>
          <div className="tiles four">
            {papers.map((paper) => (
              <a className="tile" key={paper.id} href={paperLink(paper.id)}>
                <strong>{paper.title}</strong>
                <span>{paper.about}</span>
                <span className="tile-end">{countKnown(paper, known)} of {paper.questions.length} done <ArrowRight width={22} height={22} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>
        <section id="topics" tabIndex={-1}>
          <h2 className="section-title">Asked in every paper</h2>
          <ul className="quick-topics">{always.map(({ id, name }) => <li key={id}><a className="button" href={topicLink(id)}>{name}</a></li>)}</ul>
          <h2 className="section-title">All topics</h2>
          <div className="chapters">
            {modules.slice(0, 4).map(({ number, mark, title }) => {
              const inModule = topics.filter(({ module }) => module === number);
              return (
                <details className="chapter" key={number} open={inModule.some(({ id }) => id === lastTopic)}>
                  <summary>
                    <span className="chapter-number" aria-hidden="true">{mark}</span>
                    <h3>{title}</h3>
                    <span className="count">{inModule.length} topics</span>
                    <ChevronDown width={28} height={28} aria-hidden="true" />
                  </summary>
                  <ul>
                    {inModule.map(({ id, name }) => (
                      <li key={id}><a className="topic-row" href={topicLink(id)}><strong>{name}</strong><Chips topic={id} /></a></li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

function PaperQuestion({ asked, known }: { asked: Asked; known: boolean }) {
  const { question } = asked;
  const topic = topicOf(question.topics[0]);
  return (
    <article className="paper-question" aria-label={`Question ${numberOf(question)}`}>
      <span className="paper-number">{numberOf(question)}</span>
      <div className="prose"><Blocks blocks={question.text} /></div>
      <div className="paper-meta">
        <span>{question.marks} marks</span>
        <a className="link" href={topicLink(topic.id)}>{topic.name}</a>
        <a className="button" href={questionLink(asked)} aria-label={`Answer to question ${numberOf(question)}${known ? ' (done)' : ''}`}>
          {known && <Check width={18} height={18} className="success" aria-hidden="true" />}Answer
        </a>
      </div>
    </article>
  );
}

export function PaperPage({ paper, known }: { paper: PastPaper; known: readonly string[] }) {
  const show = (questions: PastPaper['questions']) => questions.map((question) => {
    const asked = { paper, question };
    return <PaperQuestion key={question.id} asked={asked} known={known.includes(keyOf(asked))} />;
  });
  return (
    <main className="shell paper" id="main" tabIndex={-1}>
      <div className="paper-top">
        <div><h1>{paper.title}</h1><p>{paper.about}. 60 marks, 2 hours 30 minutes.</p></div>
        <div className="downloads">
          {paper.pdf && <a className="button yellow large" href={`papers/${paper.pdf}`} download><Download width={24} height={24} aria-hidden="true" />Download PDF</a>}
          {paper.keyPdf && <a className="button large" href={`papers/${paper.keyPdf}`} download><Download width={24} height={24} aria-hidden="true" />Answer key</a>}
        </div>
      </div>
      <p className="quiet">{aboutAnswers(paper)}</p>
      <h2 className="bar">Part A <span>Answer all. 3 marks each.</span></h2>
      {show(paper.questions.filter(({ module }) => !module))}
      <h2 className="bar">Part B <span>Answer one from each module. 9 marks each.</span></h2>
      {partB(paper).map(({ module, choices }) => (
        <section key={module} aria-label={`Module ${module}`}>
          <h3>Module {module}</h3>
          {show(choices[0])}
          <p className="or">OR</p>
          {show(choices[1])}
        </section>
      ))}
    </main>
  );
}

/** Past questions as links. */
export function AskedList({ list }: { list: readonly Asked[] }) {
  return (
    <ul className="asked-list">
      {list.map((asked) => (
        <li key={keyOf(asked)}>
          <a href={questionLink(asked)}>
            <span className="chip">{asked.paper.short}</span>
            <span className="asked-text"><Rich>{asked.question.text.filter((block) => typeof block === 'string').join(' ')}</Rich></span>
            <span className="quiet">{asked.question.marks} marks</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const LessonLinks = ({ ids }: { ids: readonly string[] }) => (
  <ul className="lesson-links">
    {ids.map((id) => {
      const lesson = lessons.find((item) => item.id === id)!;
      return <li key={id}><a href={lessonLink(id)}><span><strong>{lesson.title}</strong><span className="quiet">{lesson.concept}</span></span><ArrowRight width={22} height={22} aria-hidden="true" /></a></li>;
    })}
  </ul>
);

type Place = { title: string; note: string; back: string; next: string; last: boolean; menu: string; children: ReactNode };

/** Back and Next, with a menu to jump anywhere in the list. */
function Footer({ title, note, back, next, last, menu, children }: Place) {
  return (
    <footer className="lesson-footer">
      <button type="button" className="button icon" popoverTarget="exercise-menu" aria-label={menu} title={menu}><Bulletlist width={20} height={20} aria-hidden="true" /></button>
      <nav id="exercise-menu" popover="auto" aria-label={menu}>{children}</nav>
      <div className="lesson-position"><strong>{title}</strong><span>{note}</span></div>
      <div className="actions">
        <a className="button wide" href={back}>Back</a>
        <a className="button wide yellow" href={next}>{last ? 'Finish' : 'Next'}</a>
      </div>
    </footer>
  );
}

export function QuestionPage({ asked, known, onKnow }: { asked: Asked; known: boolean; onKnow: (known: boolean) => void }) {
  const [left, setLeft] = useState(42);
  const [open, setOpen] = useState(false);
  const { paper, question } = asked;
  const at = paper.questions.indexOf(question);
  const [previous, next] = [paper.questions[at - 1], paper.questions[at + 1]];
  const about = question.topics.map(topicOf);
  const similar = askedOn(about[0].id).filter((other) => other.question !== question);

  return (
    <main className="lesson" id="main" tabIndex={-1}>
      <div className="split with-answer" style={{ '--left': `${left}%` } as CSSProperties}>
        <section className="brief" aria-labelledby="question-title">
          <div className="bar"><a href={paperLink(paper.id)}>{paper.title}</a><span>{question.marks} marks</span></div>
          <div className="prose">
            <h1 id="question-title">Question {numberOf(question)}</h1>
            <Blocks blocks={question.text} />
          </div>
          <h2 className="bar">Revise the topic</h2>
          <ul className="lesson-links">
            {about.map(({ id, name }) => <li key={id}><a href={topicLink(id)}><strong>{name}</strong><ArrowRight width={22} height={22} aria-hidden="true" /></a></li>)}
          </ul>
          {similar.length > 0 && (
            <>
              <h2 className="bar">More questions like this</h2>
              <AskedList list={similar} />
            </>
          )}
        </section>

        <Splitter axis="x" label="Resize question" value={left} onChange={setLeft} />

        <section className="workspace sheet answer" aria-label="Model answer">
          <div className="bar"><h2>Model answer</h2>{open && !paper.keyPdf && <span>Not official</span>}</div>
          <div className="sheet-body" tabIndex={-1}>
            {open ? (
              <div className="prose">
                {question.answer.map(({ marks, title, blocks }) => (
                  <section className="answer-part" key={title}>
                    <h3>{title} <span className="chip">{marks} {marks === 1 ? 'mark' : 'marks'}</span></h3>
                    <Blocks blocks={blocks} />
                  </section>
                ))}
                {question.key && <aside className="key-note"><strong>In the KTU answer key</strong><p><Rich>{question.key}</Rich></p></aside>}
                <p className="quiet">{aboutAnswers(paper)}</p>
              </div>
            ) : (
              <div className="answer-closed">
                <p>Try it on paper first.</p>
                <button type="button" className="button blue large" onClick={() => setOpen(true)}><Eye width={24} height={24} aria-hidden="true" />Show answer</button>
              </div>
            )}
          </div>
          <div className="toolbar">
            <div className="actions">
              {open && <button type="button" className="button" onClick={() => setOpen(false)}>Hide answer</button>}
              <button type="button" className="button" aria-pressed={known} onClick={() => onKnow(!known)}>
                <Check width={18} height={18} className={known ? 'success' : 'faint'} aria-hidden="true" />I can answer this
              </button>
            </div>
          </div>
        </section>
      </div>

      <Footer
        title={paper.title}
        note={`Question ${numberOf(question)}`}
        back={previous ? questionLink({ paper, question: previous }) : paperLink(paper.id)}
        next={next ? questionLink({ paper, question: next }) : paperLink(paper.id)}
        last={!next}
        menu="All questions"
      >
        {paper.questions.map((item) => (
          <a key={item.id} href={questionLink({ paper, question: item })} aria-current={item === question ? 'page' : undefined}>{numberOf(item)}. {topicOf(item.topics[0]).name}</a>
        ))}
      </Footer>
    </main>
  );
}

export function TopicPage({ topic }: { topic: Topic }) {
  const [left, setLeft] = useState(56);
  const at = topics.indexOf(topic);
  const [previous, next] = [topics[at - 1], topics[at + 1]];
  const asked = askedOn(topic.id);

  return (
    <main className="lesson" id="main" tabIndex={-1}>
      <div className="split" style={{ '--left': `${left}%` } as CSSProperties}>
        <section className="brief" aria-labelledby="topic-title">
          <div className="bar">Module {topic.module}<Chips topic={topic.id} /></div>
          <div className="prose">
            <h1 id="topic-title">{topic.name}</h1>
            <p className="definition"><Rich>{topic.what}</Rich></p>
            <Blocks blocks={topic.notes} />
          </div>
          <h2 className="bar">How to write it in the exam</h2>
          <div className="prose section"><Blocks blocks={[{ list: topic.write }]} /></div>
        </section>

        <Splitter axis="x" label="Resize notes" value={left} onChange={setLeft} />

        <section className="brief" aria-label="Past questions and concepts">
          <h2 className="bar">Past questions <span>{asked.length}</span></h2>
          <AskedList list={asked} />
          <h2 className="bar">See how it works</h2>
          <LessonLinks ids={topic.lessons} />
        </section>
      </div>

      <Footer
        title={topic.name}
        note={`Module ${topic.module}`}
        back={previous ? topicLink(previous.id) : '#/'}
        next={next ? topicLink(next.id) : '#/'}
        last={!next}
        menu="All topics"
      >
        {modules.slice(0, 4).map(({ number, title }) => (
          <details key={number} open={number === topic.module}>
            <summary>{title} <ChevronDown width={20} height={20} aria-hidden="true" /></summary>
            {topics.filter(({ module }) => module === number).map((item) => <a key={item.id} href={topicLink(item.id)} aria-current={item === topic ? 'page' : undefined}>{item.name}</a>)}
          </details>
        ))}
      </Footer>
    </main>
  );
}

export const findQuestion = (route: string) => allQuestions.find((asked) => route === questionLink(asked));
