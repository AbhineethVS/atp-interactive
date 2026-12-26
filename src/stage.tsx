import { useState, type CSSProperties, type ReactNode } from 'react';
import { Rich } from './rich';
import { Splitter } from './splitter';

type StageProps = { title: string; options?: ReactNode; picture: ReactNode; /** Leaves more room below for questions. */ asks?: boolean; children: ReactNode };

/** The right side of a lesson without code: a picture on top, and what is happening below it. */
export function Stage({ title, options, picture, asks, children }: StageProps) {
  const [top, setTop] = useState(() => window.innerHeight >= 700 ? 64 : asks ? 46 : 62);
  return (
    <section className="workspace" aria-label={title} id="activity" tabIndex={-1} style={{ '--top': `${top}%` } as CSSProperties}>
      <div className="stage">
        <div className="bar"><h2>{title}</h2>{options}</div>
        <div className="picture">{picture}</div>
      </div>
      <Splitter axis="y" label="Resize picture" value={top} onChange={setTop} />
      {children}
    </section>
  );
}

export type Note = { text: string; tone?: 'warning' | 'success' };

/** Explains the last thing the student did. Its buttons go in the toolbar. */
export function Happening({ note, count, children }: { note: Note; count?: string; children?: ReactNode }) {
  return (
    <section className="player" aria-label="What is happening">
      <div className="bar"><h2>What is happening</h2>{count && <span>{count}</span>}</div>
      <div className="player-body"><p className={`say ${note.tone ?? ''}`} role="status"><Rich>{note.text}</Rich></p></div>
      <div className="toolbar"><div className="actions">{children}</div></div>
    </section>
  );
}

type ChoiceProps<T> = { label: string; values: readonly T[]; value: T; onChange: (value: T) => void };

export function Choice<T extends number>({ label, values, value, onChange }: ChoiceProps<T>) {
  return (
    <div className="choice" role="group" aria-label={label}>
      <span>{label}</span>
      {values.map((item) => <button type="button" key={item} aria-pressed={item === value} onClick={() => onChange(item)}>{item}</button>)}
    </div>
  );
}

export type Place = { x: number; y: number };

/** Places joined by lines. Positions are percentages of the picture. */
export function PlaceMap({ lines, children }: { lines: { from: Place; to: Place; state?: string }[]; children: ReactNode }) {
  return (
    <div className="map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {lines.map(({ from, to, state = '' }, i) => <line key={i} className={state} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />)}
      </svg>
      {children}
    </div>
  );
}

export const placeAt = ({ x, y }: Place): CSSProperties => ({ left: `${x}%`, top: `${y}%` });
