import { useState } from 'react';
import type { DeckLesson } from '../lessons';
import { Rich } from '../rich';
import { Happening, Stage, type Note } from '../stage';

const opening: Note = { text: 'Read the question and answer it in your head. Then turn the card over.' };

/** Flashcards. Cards the student did not know come back at the end. */
export function CardsActivity({ lesson: { cards }, onPass }: { lesson: DeckLesson; onPass: () => void }) {
  const all = cards.map((_, i) => i);
  const [queue, setQueue] = useState(all);
  const [turned, setTurned] = useState(false);
  const [note, setNote] = useState(opening);
  const card = cards[queue[0]];

  function next(knew: boolean) {
    const rest = queue.slice(1);
    setTurned(false);
    setQueue(knew ? rest : [...rest, queue[0]]);
    if (knew && !rest.length) {
      setNote({ tone: 'success', text: `You know all ${cards.length} cards. Come back in a few days and do them again. That is how things stay in your memory.` });
      onPass();
    } else setNote(knew ? opening : { text: 'No problem. That card will come back later.' });
  }

  return (
    <Stage
      title="Flashcards"
      picture={(
        <div className="deck">
          {card
            ? <div className={turned ? 'flashcard turned' : 'flashcard'} key={`${queue[0]}-${turned}`}><p><Rich>{turned ? card.back : card.front}</Rich></p></div>
            : <div className="flashcard finished"><p>All done!</p></div>}
        </div>
      )}
    >
      <Happening note={note} count={`${cards.length - queue.length} of ${cards.length} known`}>
        {!card ? <button type="button" className="button" onClick={() => { setQueue(all); setNote(opening); }}>Start again</button>
          : turned ? <><button type="button" className="button" onClick={() => next(false)}>Show it again later</button><button type="button" className="button blue" onClick={() => next(true)}>I knew it</button></>
            : <button type="button" className="button blue" onClick={() => setTurned(true)}>Turn the card</button>}
      </Happening>
    </Stage>
  );
}
