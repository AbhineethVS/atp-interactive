import { useEffect, useState, type CSSProperties } from 'react';

type Frame = { order: number[]; active: number[] };

const start = [7, 3, 11, 1, 9, 5, 12, 2, 8, 4, 10, 6];
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Insertion sort, one picture for each swap. */
function sortFrames(from: number[]): Frame[] {
  const order = [...from];
  const frames: Frame[] = [{ order: [...order], active: [] }];
  for (let i = 1; i < order.length; i++) {
    for (let j = i; j > 0 && order[j - 1] > order[j]; j--) {
      [order[j - 1], order[j]] = [order[j], order[j - 1]];
      frames.push({ order: [...order], active: [order[j - 1], order[j]] });
    }
  }
  return [...frames, { order, active: [] }];
}

function shuffled() {
  const order = [...start];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Bars that sort themselves once. Press them to mix them up and watch again. */
export function SortingBars() {
  const [frames, setFrames] = useState(() => sortFrames(start));
  const [at, setAt] = useState(() => still() ? frames.length - 1 : 0);
  const sorted = at === frames.length - 1;
  const { order, active } = frames[at];

  useEffect(() => {
    if (sorted) return;
    const timer = setTimeout(() => setAt(at + 1), at ? 150 : 700);
    return () => clearTimeout(timer);
  }, [at, sorted]);

  return (
    <button type="button" className={sorted ? 'sorting-bars sorted' : 'sorting-bars'} aria-label="Mix up the bars and sort them again" title="Mix up and sort again" onClick={() => { setFrames(sortFrames(shuffled())); setAt(0); }}>
      {start.map((size) => (
        <span
          key={size}
          className={active.includes(size) ? 'active' : undefined}
          style={{ left: `${order.indexOf(size) / start.length * 100}%`, height: `${size / start.length * 100}%` }}
        />
      ))}
    </button>
  );
}

/** A short burst of pixels when a lesson is finished. */
export function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const angle = Math.PI * (1 + i / 21);
        const far = 90 + (i * 47) % 90;
        return <i key={i} style={{ '--x': `${Math.round(Math.cos(angle) * far)}px`, '--y': `${Math.round(Math.sin(angle) * far)}px`, animationDelay: `${(i * 13) % 90}ms` } as CSSProperties} />;
      })}
    </div>
  );
}
