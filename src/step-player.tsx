import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ChevronLeft } from 'pixelarticons/react/ChevronLeft.js';
import { Pause } from 'pixelarticons/react/Pause.js';
import { Play } from 'pixelarticons/react/Play.js';
import { Reload } from 'pixelarticons/react/Reload.js';
import { Rich } from './rich';

export type Ask = { prompt: string; answer: string; options?: string[]; hint: string };
export type Step = { say: string; ask?: Ask };

type Props = {
  steps: readonly Step[];
  at: number;
  onMove: (at: number) => void;
  /** Shown beside the controls after the last step. */
  done?: ReactNode;
};

/** Plays an algorithm one step at a time and stops wherever the student has to predict something. */
export function StepPlayer({ steps, at, onMove, done }: Props) {
  const [furthest, setFurthest] = useState(0);
  const [playing, setPlaying] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const step = steps[at];
  const last = at === steps.length - 1;
  const waiting = Boolean(step.ask) && at === furthest;

  function move(to: number) {
    setFurthest((current) => Math.max(current, to));
    onMove(to);
  }

  useEffect(() => {
    if (!playing) return;
    if (waiting || last) { setPlaying(false); return; }
    const timer = window.setTimeout(() => move(at + 1), 1800);
    return () => window.clearTimeout(timer);
  });

  return (
    <section className="player" aria-label="Steps">
      <div className="bar"><h2>What is happening</h2><span>Step {at + 1} of {steps.length}</span></div>
      <div className="player-body">
        <p className="say" aria-live="polite"><Rich>{step.say}</Rich></p>
        {step.ask && waiting && <AskForm key={at} ask={step.ask} onRight={() => { move(at + 1); nextButton.current?.focus(); }} />}
      </div>
      <div className="toolbar">
        <button type="button" className="button icon" aria-label="Previous step" title="Previous step" disabled={at === 0} onClick={() => { setPlaying(false); onMove(at - 1); }}><ChevronLeft width={20} height={20} aria-hidden="true" /></button>
        <button type="button" className="button icon" aria-label={playing ? 'Pause' : 'Play'} title={playing ? 'Pause' : 'Play'} disabled={waiting || last} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause width={20} height={20} aria-hidden="true" /> : <Play width={20} height={20} aria-hidden="true" />}
        </button>
        <button type="button" className="button icon" aria-label="Start again" title="Start again" disabled={at === 0} onClick={() => { setPlaying(false); setFurthest(0); onMove(0); }}><Reload width={20} height={20} aria-hidden="true" /></button>
        <div className="actions">
          {last ? done : <button type="button" ref={nextButton} className="button blue" aria-disabled={waiting} onClick={() => { if (!waiting) { setPlaying(false); move(at + 1); } }}>Next step</button>}
        </div>
      </div>
    </section>
  );
}

function AskForm({ ask, onRight }: { ask: Ask; onRight: () => void }) {
  const [value, setValue] = useState('');
  const [misses, setMisses] = useState(0);

  function answer(given: string) {
    if (given.trim() === ask.answer) onRight();
    else setMisses(misses + 1);
  }

  return (
    <form className="ask" onSubmit={(event: FormEvent) => { event.preventDefault(); if (value.trim()) answer(value); }}>
      <label htmlFor="ask-answer"><Rich>{ask.prompt}</Rich></label>
      {ask.options ? (
        <div className="ask-row" id="ask-answer" role="group">
          {ask.options.map((option) => <button type="button" className="button" key={option} onClick={() => answer(option)}>{option}</button>)}
        </div>
      ) : (
        <div className="ask-row">
          <input id="ask-answer" value={value} onChange={(event) => setValue(event.target.value)} inputMode="numeric" autoComplete="off" />
          <button className="button">Check</button>
          {misses > 1 && <button type="button" className="button" onClick={onRight}>Show me</button>}
        </div>
      )}
      <p className="warning" role="status">{misses > 0 && <Rich>{`Not quite. ${ask.hint}`}</Rich>}</p>
    </form>
  );
}
