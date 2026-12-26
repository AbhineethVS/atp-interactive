import { useEffect, useRef, useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const size = 400;
const enough = 1000;
const opening: Note = { text: 'Throw darts at this square **without aiming**. Some land inside the circle, and some do not. From this alone, we can find π. Throw 10.' };

/** Finds pi by throwing random points at a circle inside a square. */
export function DartsActivity({ onPass }: { onPass: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [{ thrown, inside }, setCount] = useState({ thrown: 0, inside: 0 });
  const [note, setNote] = useState(opening);
  const estimate = thrown ? (4 * inside / thrown).toFixed(3) : '?';

  function clear() {
    const pen = canvas.current!.getContext('2d')!;
    pen.fillStyle = '#020617';
    pen.fillRect(0, 0, size, size);
    pen.strokeStyle = '#7dd3fc';
    pen.lineWidth = 3;
    pen.beginPath();
    pen.arc(size / 2, size / 2, size / 2 - 1.5, 0, 2 * Math.PI);
    pen.stroke();
  }
  useEffect(clear, []);

  function throwDarts(many: number) {
    const pen = canvas.current!.getContext('2d')!;
    const dot = many > 100 ? 3 : 6;
    let hits = 0;
    for (let i = 0; i < many; i++) {
      const [x, y] = [Math.random() * 2 - 1, Math.random() * 2 - 1];
      const hit = x * x + y * y <= 1;
      if (hit) hits++;
      pen.fillStyle = hit ? '#facc15' : '#fda4af';
      pen.fillRect((x + 1) / 2 * size - dot / 2, (y + 1) / 2 * size - dot / 2, dot, dot);
    }
    const [total, all] = [thrown + many, inside + hits];
    const pi = (4 * all / total).toFixed(3);
    setCount({ thrown: total, inside: all });
    if (total < 100) setNote({ text: `${all} of ${total} are inside. The circle covers π/4 of the square. So π is about 4 × ${all} ÷ ${total} = **${pi}**. That is only a rough guess. Throw more.` });
    else if (total < enough) setNote({ text: `Now we get **${pi}**. The real π is 3.14159. More darts usually bring us closer. Throw 1000.` });
    else {
      setNote({ tone: 'success', text: `With ${total} darts we get **${pi}**. The real π is 3.14159. No aiming and no hard maths, only many random tries. This is called a **Monte Carlo** method. More tries make it better, but it is never exact.` });
      onPass();
    }
  }

  return (
    <Stage
      title="Find π with darts"
      picture={(
        <div className="darts">
          <canvas ref={canvas} width={size} height={size} role="img" aria-label={`${inside} of ${thrown} darts are inside the circle`} />
          <dl className="values">
            <div><dt>Darts</dt><dd>{thrown}</dd></div>
            <div><dt>Inside</dt><dd>{inside}</dd></div>
            <div><dt>π is about</dt><dd>{estimate}</dd></div>
          </dl>
        </div>
      )}
    >
      <Happening note={note}>
        {thrown > 0 && <button type="button" className="button" onClick={() => { clear(); setCount({ thrown: 0, inside: 0 }); setNote(opening); }}>Clear</button>}
        <button type="button" className={thrown ? 'button' : 'button blue'} onClick={() => throwDarts(10)}>Throw 10</button>
        {thrown > 0 && <button type="button" className={thrown < 100 ? 'button blue' : 'button'} onClick={() => throwDarts(100)}>Throw 100</button>}
        {thrown >= 100 && <button type="button" className={thrown < enough ? 'button blue' : 'button'} onClick={() => throwDarts(1000)}>Throw 1000</button>}
        {thrown >= enough && <QuickCheckButton />}
      </Happening>
    </Stage>
  );
}
