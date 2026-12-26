import { useState } from 'react';
import type { SortLesson } from '../lessons';
import { QuickCheckButton } from '../quick-check';
import { Rich } from '../rich';
import { Happening, Stage, type Note } from '../stage';

/** Shows one card at a time. The student picks the group it belongs to. */
export function SortActivity({ lesson, onPass }: { lesson: SortLesson; onPass: () => void }) {
  const { title, groups, cards, done } = lesson.sort;
  const opening: Note = { text: 'Read the card, then press a group.' };
  const [at, setAt] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [note, setNote] = useState(opening);
  const card = cards[at];
  const finished = at === cards.length - 1 && placed;
  const sorted = cards.slice(0, placed ? at + 1 : at);

  function choose(group: number) {
    if (group !== card.group) {
      setNote({ tone: 'warning', text: `Not quite. ${card.hint}` });
      return;
    }
    setPlaced(true);
    if (at === cards.length - 1) {
      setNote({ tone: 'success', text: `Yes. ${card.why} ${done}` });
      onPass();
    } else setNote({ tone: 'success', text: `Yes. ${card.why}` });
  }

  function show(index: number) {
    setAt(index);
    setPlaced(false);
    setNote(opening);
  }

  return (
    <Stage
      title={title}
      picture={(
        <div className="sort">
          <p className={placed ? 'card placed' : 'card'}><Rich>{card.text}</Rich></p>
          <div className="groups">
            {groups.map((group, index) => (
              <div className="group" key={group}>
                <button type="button" className="button" disabled={placed} onClick={() => choose(index)}><Rich>{group}</Rich></button>
                <ul aria-label={`${group.replaceAll('`', '')}, sorted`}>
                  {sorted.filter((item) => item.group === index).map((item) => <li key={item.text}><Rich>{item.text}</Rich></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    >
      <Happening note={note} count={`Card ${at + 1} of ${cards.length}`}>
        {finished
          ? <><button type="button" className="button" onClick={() => show(0)}>Start again</button><QuickCheckButton /></>
          : placed && <button type="button" className="button blue" autoFocus onClick={() => show(at + 1)}>Next card</button>}
      </Happening>
    </Stage>
  );
}
