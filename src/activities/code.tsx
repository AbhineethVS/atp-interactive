import { useState, type CSSProperties, type ReactNode } from 'react';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { Check } from 'pixelarticons/react/Check.js';
import { Code } from 'pixelarticons/react/Code.js';
import { Copy } from 'pixelarticons/react/Copy.js';
import { Reload } from 'pixelarticons/react/Reload.js';
import { SquareAlert } from 'pixelarticons/react/SquareAlert.js';
import { explainAnswer, explainError } from '../explain';
import { QuickCheckButton } from '../quick-check';
import type { CodeLesson } from '../lessons';
import type { PythonReply } from '../python-protocol';
import { Rich } from '../rich';
import { Splitter } from '../splitter';
import { usePython } from '../use-python';

const editorExtensions = [
  python(),
  syntaxHighlighting(HighlightStyle.define([
    { tag: tags.comment, color: '#8fa1d4' },
    { tag: [tags.keyword, tags.bool, tags.null], color: '#ebbbff' },
    { tag: tags.string, color: '#d1f1a9' },
    { tag: tags.number, color: '#ffc58f' },
    { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: '#bbdaff' },
    { tag: tags.operator, color: '#99ffff' },
  ])),
  EditorView.contentAttributes.of({ 'aria-label': 'Your Python code', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off' }),
  EditorView.theme({
    '&': { backgroundColor: 'transparent', color: '#fff' },
    '&.cm-editor.cm-focused': { outline: 'none' },
    '.cm-scroller': { fontFamily: 'var(--mono)', fontSize: '15px', lineHeight: '1.6' },
    '.cm-content': { padding: '16px 0' },
    '.cm-gutters': { backgroundColor: 'transparent', color: '#8fa1d4', border: '0' },
    '.cm-lineNumbers .cm-gutterElement': { padding: '0 14px 0 24px', minWidth: '48px' },
    '.cm-activeLine': { backgroundColor: 'transparent' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: '#fff' },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: '#1d5a9e' },
    '.cm-cursor': { borderLeftColor: '#fff', borderLeftWidth: '2px' },
  }, { dark: true }),
];

type Result = Extract<PythonReply, { kind: 'result' }>;

type Props = {
  lesson: CodeLesson;
  draft: string;
  onDraft: (value: string) => void;
  onPass: () => void;
};

/** The first thing to fix, or undefined when every check passed. */
function review(lesson: CodeLesson, { script, results }: Result) {
  for (const result of results) {
    const advice = result.error ? explainError(result.error, script) : explainAnswer(lesson, script, result);
    if (advice) return { ...advice, result };
  }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }
  const Icon = copied ? Check : Copy;
  const label = copied ? 'Copied' : 'Copy code';
  return <button type="button" className="button icon" onClick={copy} aria-label={label} title={label}><Icon width={20} height={20} aria-hidden="true" /></button>;
}

export function CodeActivity({ lesson, draft, onDraft, onPass }: Props) {
  const [input, setInput] = useState(lesson.sampleInput ?? '');
  const [result, setResult] = useState<Result | null>(null);
  const [top, setTop] = useState(56);
  const { run, status, notice, retry, stop } = usePython((reply) => {
    setResult(reply);
    if (reply.mode === 'check' && !review(lesson, reply)) onPass();
  }, lesson.packages);

  function execute(mode: Result['mode']) {
    setResult(null);
    run({ mode, script: draft, files: lesson.files, file: lesson.file, cases: mode === 'run' ? [{ ...lesson.cases[0], input }] : lesson.cases });
  }

  function reset() {
    if (draft !== lesson.starter && window.confirm('Replace your code with the starter code?')) onDraft(lesson.starter);
  }

  return (
    <section className="workspace" aria-label="Python workspace" id="activity" tabIndex={-1} style={{ '--top': `${top}%` } as CSSProperties}>
      <div className="editor">
        <div className="tabs"><span><Code width={20} height={20} aria-hidden="true" /> {lesson.file?.name ?? 'script.py'}</span></div>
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
            <strong>Input</strong>
            <span>What the user types when you press Run{lesson.sampleInput.includes('\n') ? ', one on each line' : ''}</span>
            <textarea aria-label="Input" value={input} onChange={(event) => setInput(event.target.value)} rows={lesson.sampleInput.split('\n').length} spellCheck={false} />
          </label>
        )}
        <div className="toolbar">
          <CopyButton text={draft} />
          <button type="button" className="button icon" onClick={reset} aria-label="Reset code" title="Reset code"><Reload width={20} height={20} aria-hidden="true" /></button>
          <div className="actions">
            {status === 'unavailable' ? (
              <button className="button" onClick={retry}>Retry Python</button>
            ) : status === 'running' ? (
              <button className="button" onClick={stop}>Stop</button>
            ) : (
              <button className="button" disabled={status !== 'ready'} onClick={() => execute('run')}>
                <svg viewBox="0 0 5 9" width="10" height="18" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1v1h1v1H4v1H3v1H2v1H1v1H0z" /></svg>
                Run
              </button>
            )}
            <button className="button blue" disabled={status !== 'ready'} onClick={() => execute('check')}>Submit answer</button>
          </div>
        </div>
      </div>

      <Splitter axis="y" label="Resize editor" value={top} onChange={setTop} />

      <section className="terminal" aria-labelledby="terminal-heading">
        <div className="bar">
          <h2 id="terminal-heading">Terminal</h2>
          <span role="status">{status === 'loading' ? 'Loading Python…' : ''}</span>
        </div>
        <div className="terminal-body" aria-live="polite" aria-atomic="true">
          {notice ? <p className="result-heading warning"><SquareAlert width={20} height={20} aria-hidden="true" />{notice}</p>
            : status === 'running' ? <p>Running your code…</p>
              : result ? <Feedback lesson={lesson} result={result} />
                : (
                  <div className="terminal-empty">
                    <Code width={36} height={36} aria-hidden="true" />
                    <p>Click <strong>Run</strong> to view your results</p>
                  </div>
                )}
        </div>
      </section>
    </section>
  );
}

function Feedback({ lesson, result }: { lesson: CodeLesson; result: Result }) {
  const first = result.results[0];
  const checking = result.mode === 'check';

  if (!checking && !first.error) {
    return first.screen
      ? <pre className="screen-output"><code>{first.screen}</code></pre>
      : <Problem what="Your code ran, but it did not show anything." fix="Use `print()` to show something." />;
  }

  const issue = review(lesson, result);
  if (!issue) {
    return (
      <div className="feedback">
        <p className="result-heading success"><Check width={20} height={20} aria-hidden="true" />Correct! Well done.</p>
        <pre className="screen-output"><code>{first.screen}</code></pre>
        <div><QuickCheckButton /></div>
      </div>
    );
  }

  const { what, fix, result: { error, output, expected, passed } } = issue;
  return (
    <Problem what={what} fix={fix} line={error?.line}>
      {!error && !passed && output && (
        <dl className="compare">
          <div><dt>Your code shows</dt><dd><pre><code>{output}</code></pre></dd></div>
          <div><dt>It should show</dt><dd><pre><code>{expected}</code></pre></dd></div>
        </dl>
      )}
      {error?.message && <p className="python-says">Python’s own message: <code>{error.type}: {error.message}</code></p>}
    </Problem>
  );
}

function Problem({ what, fix, line, children }: { what: string; fix: string; line?: number; children?: ReactNode }) {
  return (
    <div className="feedback">
      <p className="result-heading warning"><SquareAlert width={20} height={20} aria-hidden="true" /><span>{line ? `Line ${line}: ` : ''}<Rich>{what}</Rich></span></p>
      <p className="fix"><strong>Try this:</strong> <Rich>{fix}</Rich></p>
      {children}
    </div>
  );
}
