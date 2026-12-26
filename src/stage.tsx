import { useState, type CSSProperties, type ReactNode } from 'react';
import { Splitter } from './splitter';

/** The right side of a lesson without code: a picture on top, and what is happening below it. */
export function Stage({ title, options, picture, children }: { title: string; options?: ReactNode; picture: ReactNode; children: ReactNode }) {
  const [top, setTop] = useState(() => window.innerHeight < 700 ? 46 : 64);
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

type ChoiceProps<T> = { label: string; values: readonly T[]; value: T; onChange: (value: T) => void };

export function Choice<T extends number>({ label, values, value, onChange }: ChoiceProps<T>) {
  return (
    <div className="choice" role="group" aria-label={label}>
      <span>{label}</span>
      {values.map((item) => <button type="button" key={item} aria-pressed={item === value} onClick={() => onChange(item)}>{item}</button>)}
    </div>
  );
}
