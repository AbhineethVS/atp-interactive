import { useEffect, useRef, useState } from 'react';
import { Blocks } from '../blocks';
import { allQuestions, keyOf, papers, questionLink } from '../exam';
import type { DeckLesson } from '../lessons';

/** Decks that are not finished, so that a look at the full answer does not start them again. */
const unfinished = new Map<string, number[]>();

/** One big flashcard that flips. Cards the student did not know come back at the end. */
export function CardsActivity({ lesson: { id, title, cards }, onPass }: { lesson: DeckLesson; onPass: () => void }) {
  const all = cards.map((_, i) => i);
  const [queue, setQueue] = useState(() => unfinished.get(id) ?? all);
  /** Counts the cards shown so far, so that a card that comes back starts on its front again. */
  const [shown, setShown] = useState(0);
  const [turned, setTurned] = useState(false);
  /** Stays true when the card is turned back to read the question again. */
  const [seen, setSeen] = useState(false);
  const face = useRef<HTMLDivElement>(null);
  const card = cards[queue[0]];
  const known = cards.length - queue.length;
  const asked = card?.from.map((key) => allQuestions.find((question) => keyOf(question) === key)!);

  // The next card is ready for the space bar.
  useEffect(() => { if (shown) (face.current ?? document.getElementById('activity'))?.focus({ preventScroll: true }); }, [shown]);

  function show(list: number[]) {
    if (list.length) unfinished.set(id, list);
    else unfinished.delete(id);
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
          <div
            className={turned ? 'flashcard turned' : 'flashcard'}
            key={shown}
            ref={face}
            role="group"
            aria-label={turned ? 'Answer' : 'Question'}
            tabIndex={0}
            onClick={flip}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget || (event.key !== ' ' && event.key !== 'Enter')) return;
              event.preventDefault();
              flip();
            }}
          >
            <div className="card-turn">
              <div className="face" inert={turned}>
                <span className="chips"><span className="for-readers">Asked in </span>{papers.filter((paper) => asked.some((one) => one.paper === paper)).map((paper) => <span className="chip" key={paper.id}>{paper.short}</span>)}</span>
                <div className="prose"><Blocks blocks={card.front} /></div>
              </div>
              <div className="face back" inert={!turned}><div className="prose"><Blocks blocks={card.back} /></div></div>
            </div>
          </div>
        ) : <p className="deck-done" role="status">All done!</p>}
      </div>
      <div className="deck-actions">
        {!card ? <button type="button" className="button large" onClick={() => show(all)}>Start again</button>
          : seen ? (
            <>
              <button type="button" className="button large" onClick={() => next(false)}>Show again later</button>
              <button type="button" className="button blue large" onClick={() => next(true)}>I knew it</button>
              <a className="link" href={questionLink(asked[0])}>Full answer</a>
            </>
          ) : <button type="button" className="button blue large" onClick={flip}>Turn the card</button>}
      </div>
    </section>
  );
}
