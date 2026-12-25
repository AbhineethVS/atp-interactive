import { useState } from 'react';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDarkHighlightStyle } from '@codemirror/theme-one-dark';
import { syntaxHighlighting } from '@codemirror/language';
import {
  ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, CircleAlert, Clock3,
  Code2, Lightbulb, Play, RotateCw, Square, Terminal, Waypoints,
} from 'lucide-react';
import { lessonLink, lessons, type Lesson } from './lessons';
import type { PythonReply } from './python-protocol';
import { usePython } from './use-python';
import scene from './workshop.svg';

const editorExtensions = [
  python(),
  syntaxHighlighting(oneDarkHighlightStyle),
  EditorView.contentAttributes.of({ 'aria-label': 'Your Python code', spellcheck: 'false' }),
  EditorView.theme({
    '&': { backgroundColor: '#11192b', color: '#edf0f7' },
    '&.cm-editor.cm-focused': { outline: 'none' },
    '.cm-scroller': { fontFamily: 'var(--mono)', fontSize: '13px', lineHeight: '1.85' },
    '.cm-content': { padding: '15px 0' },
    '.cm-gutters': { backgroundColor: '#11192b', color: '#8492af', border: '0' },
    '.cm-lineNumbers .cm-gutterElement': { padding: '0 10px 0 15px' },
    '.cm-activeLine': { backgroundColor: '#19243a' },
    '.cm-activeLineGutter': { backgroundColor: '#19243a', color: '#c4cee1' },
    '.cm-selectionBackground': { backgroundColor: '#344065' },
    '.cm-cursor': { borderLeftColor: '#ffd166' },
    '.tok-comment': { color: '#8595b4' },
  }, { dark: true }),
];

type Props = {
  lesson: Lesson;
  index: number;
  completed: boolean;
  draft: string;
  onDraft: (value: string) => void;
  onPass: () => void;
};

type Result = Extract<PythonReply, { kind: 'result' }>;

export function LessonWorkspace({ lesson, index, completed, draft, onDraft, onPass }: Props) {
  const [input, setInput] = useState(lesson.sampleInput ?? '');
  const [result, setResult] = useState<Result | null>(null);
  const [workingMode, setWorkingMode] = useState<Result['mode']>('run');
  const { run, status, notice, retry, stop } = usePython((reply) => {
    setResult(reply);
    if (reply.mode === 'check' && reply.results.every(({ passed }) => passed)) onPass();
  });
  const next = lessons[index + 1];
  const previous = lessons[index - 1];
  const working = status === 'running';
  const sample = lesson.cases[0];
  const checksPassed = result?.mode === 'check' && result.results.every(({ passed }) => passed);

  function execute(mode: Result['mode']) {
    setWorkingMode(mode);
    setResult(null);
    run({ mode, script: draft, cases: mode === 'run' ? [{ ...sample, input }] : lesson.cases });
  }

  return (
    <main className="shell lesson-page" id="main" tabIndex={-1}>
      <a className="crumb" href="#/learn"><Waypoints size={15} /> Course map <span>/</span> The Campus Workshop</a>
      <div className="lesson-top">
        <div>
          <div className="eyebrow"><span className="pixel-dot" /> CHAPTER 01 <span className="eyebrow-divider" /> PYTHON BASICS</div>
          <h1>{lesson.title}</h1>
        </div>
        <div className="lesson-meta">
          <span><Clock3 size={15} /> {lesson.time} min</span>
          <span className="lesson-number">Lesson {index + 1} of {lessons.length}</span>
        </div>
      </div>

      <div className="lesson-grid">
        <section className="panel brief" aria-labelledby="brief-heading">
          <header className="panel-head">
            <BookOpen size={16} /><h2 id="brief-heading">Mission brief</h2>
            <button type="button" className="jump-link" onClick={() => document.getElementById('editor')?.focus()}>Jump to code <ArrowDown size={13} /></button>
          </header>
          <div className="brief-body">
            <div className="mission-scene">
              <img src={scene} alt="" width="320" height="144" />
              <span><i /> CAMPUS WORKSHOP</span>
            </div>
            <p className="intro">{lesson.introduction}</p>
            <h3>{lesson.concept}</h3>
            <p>{lesson.explanation}</p>
            <pre className="example"><code>{lesson.example}</code></pre>
            {lesson.prediction && (
              <details className="hint">
                <summary><Lightbulb size={15} /> Make a prediction <ChevronDown size={14} /></summary>
                <p>{lesson.prediction.question}</p>
                <details><summary>Reveal answer</summary><p>{lesson.prediction.answer}</p></details>
              </details>
            )}
            <div className="task">
              <h3><span className="pixel-dot" /> Your task</h3>
              <p>{lesson.task}</p>
              <pre><code>{sample.expected}</code></pre>
            </div>
            <details className="hint">
              <summary><Lightbulb size={15} /> Need a hint? <ChevronDown size={14} /></summary>
              <p>{lesson.hint}</p>
            </details>
          </div>
        </section>

        <section className="panel workspace" aria-label="Python workspace" id="editor" tabIndex={-1}>
          <div className="editor-head">
            <div className="file-tab"><Code2 size={16} /> main.py</div>
            <span className="language-tag">PYTHON 3</span>
          </div>
          {lesson.variables && (
            <div className="setup-row">
              <span>Setup</span>
              {lesson.variables.map((key) => <code key={key}>{key} = {sample.values?.[key]}</code>)}
            </div>
          )}
          <div className="editor-body">
            <CodeMirror
              value={draft}
              onChange={onDraft}
              extensions={editorExtensions}
              theme="none"
              height="100%"
              autoFocus={false}
              basicSetup={{ foldGutter: false, highlightActiveLine: true, autocompletion: false }}
              indentWithTab={false}
            />
          </div>
          {lesson.sampleInput !== undefined && (
            <label className="input-row">
              <span>Program input <small>One value per line</small></span>
              <textarea aria-label="Program input" value={input} onChange={(event) => setInput(event.target.value)} rows={2} spellCheck={false} />
            </label>
          )}
          <div className="tool-row">
            <div className="runtime" aria-live="polite">
              <span className={`runtime-dot ${status}`} />
              {status === 'ready' ? 'Python ready' : status === 'running' ? 'Python running' : status === 'loading' ? 'Loading Python…' : 'Python unavailable'}
            </div>
            <div className="actions">
              {status === 'unavailable' ? (
                <button className="button secondary" onClick={retry}><RotateCw size={15} /> Retry Python</button>
              ) : working ? (
                <button className="button secondary" onClick={stop}><Square size={14} /> Stop</button>
              ) : (
                <button className="button secondary" disabled={status !== 'ready'} onClick={() => execute('run')}><Play size={15} /> Run</button>
              )}
              <button className="button primary" disabled={status !== 'ready'} onClick={() => execute('check')}><Check size={17} /> Check answer</button>
            </div>
          </div>
          <section className="terminal" aria-labelledby="terminal-heading">
            <header className="panel-head"><Terminal size={16} /><h2 id="terminal-heading">Terminal</h2></header>
            <div className="terminal-body" aria-live="polite" aria-atomic="true">
              {notice ? <div className="terminal-message warning"><CircleAlert size={18} /><p>{notice}</p></div>
                : working ? <p className="muted-status">{workingMode === 'check' ? 'Checking your answer…' : 'Running your code…'}</p>
                  : result ? (
                    <div className="output">
                      {result.mode === 'check' && (
                        <div className={`result-heading ${checksPassed ? 'success' : 'warning'}`}>
                          {checksPassed ? <Check size={17} /> : <CircleAlert size={17} />}
                          {checksPassed ? 'Nice work! All checks passed.' : 'Not quite yet. Compare the results below.'}
                        </div>
                      )}
                      {result.results.map(({ label, output, error, expected, passed }) => (
                        <div className="case" key={label}>
                          {result.mode === 'check' && <p className="case-label">{label} — {passed ? 'Passed' : 'Needs a change'}</p>}
                          {output && <pre><code>{output}</code></pre>}
                          {!output && !error && <p className="muted-status">No output.</p>}
                          {error && <p className="warning case-error">{error}</p>}
                          {result.mode === 'check' && !passed && !error && <p className="case-expected">Expected: <code>{expected}</code></p>}
                        </div>
                      ))}
                    </div>
                  ) : <div className="terminal-empty"><Terminal size={24} /><p>Your output will appear here.</p><span>Press Run to try your code.</span></div>}
            </div>
          </section>
        </section>
      </div>

      <div className="lesson-nav">
        <a className="button secondary" href={previous ? lessonLink(previous.id) : '#/learn'}><ArrowLeft size={16} /> {previous ? 'Previous' : 'Course map'}</a>
        <span className={completed ? 'success' : ''}>{completed ? 'Lesson completed' : 'Check your answer to complete this lesson.'}</span>
        {completed
          ? <a className="button primary" href={next ? lessonLink(next.id) : '#/recap'}>{next ? 'Next lesson' : 'See recap'} <ArrowRight size={16} /></a>
          : <button className="button secondary" disabled>{next ? 'Next lesson' : 'See recap'} <ArrowRight size={16} /></button>}
      </div>
    </main>
  );
}
