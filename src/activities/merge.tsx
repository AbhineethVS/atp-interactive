import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const lists = [[3, 27, 38], [9, 10, 43, 82]];
const names = ['left', 'right'];
const total = lists[0].length + lists[1].length;
const opening: Note = { text: 'Both lists are in order already. Look only at the **first number** of each list. Press the smaller one.' };

/** The merge step of merge sort: always take the smaller of the two front numbers. */
export function MergeActivity({ onPass }: { onPass: () => void }) {
  const [taken, setTaken] = useState([0, 0]);
  const [result, setResult] = useState<number[]>([]);
  const [note, setNote] = useState(opening);
  const fronts = lists.map((list, i) => list[taken[i]]);
  const done = result.length === total;

  function take(side: number) {
    const [mine, other] = [fronts[side], fronts[1 - side]];
    if (mine > other) return setNote({ tone: 'warning', text: `${mine} is bigger than ${other}. We want small to large, so take the smaller one.` });
    const next = taken.map((count, i) => count + (i === side ? 1 : 0));
    // When one list is empty, everything left in the other one is in order already.
    const empty = lists.findIndex((list, i) => next[i] === list.length);
    const rest = empty < 0 ? [] : lists[1 - empty].slice(next[1 - empty]);
    setTaken(empty < 0 ? next : lists.map((list) => list.length));
    setResult([...result, mine, ...rest]);
    if (empty >= 0) {
      setNote({ tone: 'success', text: `The ${names[empty]} list is empty. The rest of the ${names[1 - empty]} list is in order already, so we just move it: ${rest.join(', ')}. Now everything is sorted!` });
      onPass();
    } else setNote({ text: `Right. ${mine} is smaller than ${other}, so it goes next. Now compare the new first numbers.` });
  }

  return (
    <Stage
      title="Merge two sorted lists"
      picture={(
        <div className="scene merge">
          {lists.map((list, side) => (
            <div className="cells" key={side} role="group" aria-label={`The ${names[side]} list`}>
              <h3>{side ? 'Right list' : 'Left list'}</h3>
              <ol>
                {list.map((n, i) => (
                  <li key={n}><button type="button" className={`cell ${i < taken[side] ? 'dim' : i === taken[side] ? 'now' : ''}`} disabled={done || i !== taken[side]} onClick={() => take(side)}>{n}</button></li>
                ))}
              </ol>
            </div>
          ))}
          <div className="cells">
            <h3>Sorted</h3>
            <ol aria-label="Sorted">{Array.from({ length: total }, (_, i) => <li key={i}><span className={`cell ${i < result.length ? 'good' : 'dim'}`}>{result[i] ?? ' '}</span></li>)}</ol>
          </div>
        </div>
      )}
    >
      <Happening note={note} count={`${result.length} of ${total} placed`}>
        {done && <><button type="button" className="button" onClick={() => { setTaken([0, 0]); setResult([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
