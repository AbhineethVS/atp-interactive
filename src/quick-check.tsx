import { useState } from 'react';
import { Check } from 'pixelarticons/react/Check.js';
import { Close } from 'pixelarticons/react/Close.js';
import type { Question } from './lessons';
import { Rich } from './rich';

export function QuickCheck({ question, onPick }: { question: Question; onPick?: (right: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  // A new order each time, so nobody learns the position instead of the answer.
  const [options] = useState(() => question.options.map((option) => ({ option, place: Math.random() })).sort((a, b) => a.place - b.place).map(({ option }) => option));
  const choice = picked === null ? undefined : options[picked];
  return (
    <div className="question" role="group" aria-label={question.ask.replaceAll('`', '')}>
      <p><strong><Rich>{question.ask}</Rich></strong></p>
      {question.code && <div className="code-block"><pre><code>{question.code}</code></pre></div>}
      <div className="options">
        {options.map(({ text, right }, i) => (
          <button
            type="button"
            key={text}
            className={picked === i ? (right ? 'option right' : 'option wrong') : 'option'}
            aria-pressed={picked === i}
            onClick={() => { setPicked(i); onPick?.(Boolean(right)); }}
          >
            <span><Rich>{text}</Rich></span>
            {picked === i && (right ? <Check width={20} height={20} aria-hidden="true" /> : <Close width={20} height={20} aria-hidden="true" />)}
          </button>
        ))}
      </div>
      <p className={choice?.right ? 'why success' : 'why warning'} role="status">{choice && <Rich>{choice.why}</Rich>}</p>
    </div>
  );
}

/** Shown when an activity is finished. Points to the summary and questions on the left. */
export function QuickCheckButton() {
  return (
    <button
      type="button"
      className="button blue"
      onClick={() => {
        const after = document.getElementById('after');
        after?.scrollIntoView({ block: 'start' });
        after?.focus({ preventScroll: true });
      }}
    >
      Quick check
    </button>
  );
}
