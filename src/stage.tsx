import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Rich } from './rich';
import { Splitter } from './splitter';

/** Scrolls just enough to keep the current line or shape in view as the steps move on. */
function useFollow() {
  const picture = useRef<HTMLDivElement>(null);
  const last = useRef<Element | null>(null);
  useEffect(() => {
    const box = picture.current!;
    const current = box.querySelector('li[aria-current], .shape.now, .shape.next, li.next, .tree .now, .cells.newest');
    const moved = current !== last.current && last.current !== null;
    last.current = current;
    if (!current || !moved) return;
    const inside = box.scrollHeight > box.clientHeight + 1;
    // On a phone the whole page scrolls. While building, the student is down at the pieces, so stay there.
    if (!inside && current.matches('.next')) return;
    const { top, bottom } = current.getBoundingClientRect();
    const area = box.getBoundingClientRect();
    const player = box.closest('.workspace')!.querySelector('.player')!.getBoundingClientRect();
    const [first, end] = inside ? [area.top, area.bottom] : [Math.max(area.top, 0), Math.min(area.bottom, player.top)];
    const space = 44 + (inside ? box.querySelector<HTMLElement>('.with-code .scene-rows')?.offsetHeight ?? 0 : 0);
    const by = bottom + 44 > end ? bottom + 44 - end : top - space < first ? top - space - first : 0;
    if (by) (inside ? box : window).scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  return picture;
}

type StageProps = { title: string; options?: ReactNode; picture: ReactNode; /** Leaves more room below for questions. */ asks?: boolean; children: ReactNode };

/** The right side of a lesson without code: a picture on top, and what is happening below it. */
export function Stage({ title, options, picture, asks, children }: StageProps) {
  const [top, setTop] = useState(() => window.innerHeight >= 700 ? 64 : asks ? 46 : 62);
  const pictureBox = useFollow();
  return (
    <section className="workspace" aria-label={title} id="activity" tabIndex={-1} style={{ '--top': `${top}%` } as CSSProperties}>
      <div className="stage">
        <div className="bar"><h2>{title}</h2>{options}</div>
        <div className="picture" ref={pictureBox}>{picture}</div>
      </div>
      <Splitter axis="y" label="Resize picture" value={top} onChange={setTop} />
      {children}
    </section>
  );
}

/** A line of pseudocode. If it wraps, the rest stays under the start of its own text. */
export function CodeLine({ children }: { children: string }) {
  const text = children.trimStart();
  return <code style={{ marginLeft: `${children.length - text.length}ch` }}>{text}</code>;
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

export function Choice<T extends string | number>({ label, values, value, onChange }: ChoiceProps<T>) {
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
