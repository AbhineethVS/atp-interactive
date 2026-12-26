import { useEffect, useRef, useState } from 'react';
import type { DeckLesson } from '../lessons';
import { Rich } from '../rich';

/** One big flashcard that flips. Cards the student did not know come back at the end. */
export function CardsActivity({ lesson: { title, cards }, onPass }: { lesson: DeckLesson; onPass: () => void }) {
  const all = cards.map((_, i) => i);
  const [queue, setQueue] = useState(all);
  /** Counts the cards shown so far, so that a card that comes back starts on its front again. */
  const [shown, setShown] = useState(0);
  const [turned, setTurned] = useState(false);
  /** Stays true when the card is turned back to read the question again. */
  const [seen, setSeen] = useState(false);
  const face = useRef<HTMLButtonElement>(null);
  const card = cards[queue[0]];
  const known = cards.length - queue.length;

  // The next card is ready for the space bar.
  useEffect(() => { if (shown) (face.current ?? document.getElementById('activity'))?.focus({ preventScroll: true }); }, [shown]);

  function show(list: number[]) {
    setQueue(list);
    setTurned(false);
    setSeen(false);
    setShown(shown + 1);
  }

  function flip() {
    setTurned(!turned);
    setSeen(true);
    face.current?.focus({ preventScroll: true });
  }

  function next(knew: boolean) {
    const rest = queue.slice(1);
    show(knew ? rest : [...rest, queue[0]]);
    if (knew && !rest.length) onPass();
  }

  return (
    <section className="deck" aria-labelledby="lesson-title" id="activity" tabIndex={-1}>
      <div className="bar"><h1 id="lesson-title">{title}</h1><span role="status">{known} of {cards.length} known</span></div>
      <div className="deck-progress" aria-hidden="true"><i style={{ width: `${known / cards.length * 100}%` }} /></div>
      <div className="deck-table">
        {card ? (
          <button type="button" className={turned ? 'flashcard turned' : 'flashcard'} key={shown} ref={face} onClick={flip}>
            <span>
              <span className="face" aria-hidden={turned}><span><Rich>{card.front}</Rich></span></span>
              <span className="face back" aria-hidden={!turned}><span><Rich>{card.back}</Rich></span></span>
            </span>
          </button>
        ) : <p className="deck-done" role="status">All done!</p>}
      </div>
      <div className="deck-actions">
        {!card ? <button type="button" className="button large" onClick={() => show(all)}>Start again</button>
          : seen ? <><button type="button" className="button large" onClick={() => next(false)}>Show again later</button><button type="button" className="button blue large" onClick={() => next(true)}>I knew it</button></>
            : <button type="button" className="button blue large" onClick={flip}>Turn the card</button>}
      </div>
    </section>
  );
}
