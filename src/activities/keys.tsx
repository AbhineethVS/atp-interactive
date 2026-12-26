import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const keys = [1, 2, 3, 4, 5, 6, 7, 8];
const rightKey = 6;
const guesses = [30, 300, 1000];
const opening: Note = { text: 'The door is locked. You have no clue which key fits, so just try one.' };

/** Trial and error: try keys on a door, then see how fast the number of tries can grow. */
export function KeysActivity({ onPass }: { onPass: () => void }) {
  const [tried, setTried] = useState<number[]>([]);
  const [phase, setPhase] = useState<'keys' | 'lock' | 'done'>('keys');
  const [note, setNote] = useState(opening);
  const open = tried.includes(rightKey);

  function tryKey(key: number) {
    const count = tried.length + 1;
    setTried([...tried, key]);
    if (key !== rightKey) {
      setNote({ text: `Key ${key} does not fit. We cross it out, so we never try it again. **${keys.length - count} left.**` });
    } else {
      setNote({
        tone: 'success',
        text: count === 1
          ? 'Lucky! It worked on the first try. With bad luck, it could have taken all 8.'
          : `Key ${key} opens the door! It took ${count} tries. With bad luck, it could have taken all 8.`,
      });
    }
  }

  function answer(value: number) {
    if (value !== 1000) {
      setNote({ tone: 'warning', text: 'Not quite. Look at the table: each extra number means 10 times more tries.' });
      return;
    }
    setPhase('done');
    setNote({ tone: 'success', text: 'Yes, 1000: from 000 to 999. Trial and error always gets there in the end, but it gets **slow very fast**.' });
    onPass();
  }

  return (
    <Stage
      title={phase === 'keys' ? 'Which key fits?' : 'A number lock'}
      picture={phase === 'keys' ? (
        <div className="puzzle keys">
          <svg className={open ? 'door open' : 'door'} viewBox="0 0 16 20" role="img" aria-label={open ? 'The door is open' : 'The door is locked'} shapeRendering="crispEdges">
            <path fill="#64748b" d="M0 0h16v20h-2V2H2v18H0z" />
            <path fill={open ? '#facc15' : '#7c4a21'} d="M2 2h12v18H2z" />
            {open ? <path fill="#7c4a21" d="M2 2h3v18H2z" /> : <path fill="#facc15" d="M11 11h2v2h-2z" />}
          </svg>
          <div className="pieces" role="group" aria-label="Keys">
            {keys.map((key) => (
              <button
                type="button"
                className={`button ${tried.includes(key) && key !== rightKey ? 'crossed' : ''} ${tried.includes(key) && key === rightKey ? 'yellow' : ''}`}
                key={key}
                disabled={open || tried.includes(key)}
                onClick={() => tryKey(key)}
              >
                Key {key}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="puzzle">
          <table className="grid">
            <thead><tr><th scope="col">Numbers in the lock</th><th scope="col">Most tries needed</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>10</td></tr>
              <tr><td>2</td><td>100</td></tr>
              <tr className="now"><td>3</td><td className={phase === 'done' ? undefined : 'unknown'}>{phase === 'done' ? '1000' : '?'}</td></tr>
            </tbody>
          </table>
          {phase === 'lock' && (
            <div className="pieces" role="group" aria-label="Your answer">
              {guesses.map((value) => <button type="button" className="button" key={value} onClick={() => answer(value)}>{value}</button>)}
            </div>
          )}
        </div>
      )}
    >
      <Happening note={note} count={phase === 'keys' ? `Tries: ${tried.length}` : undefined}>
        {phase === 'keys' && open && (
          <button type="button" className="button blue" onClick={() => { setPhase('lock'); setNote({ text: 'Now think of a number lock. Each place can be 0 to 9, so one place needs up to 10 tries. **How many tries could a 3-number lock need?**' }); }}>
            Now a number lock
          </button>
        )}
        {phase === 'done' && <><button type="button" className="button" onClick={() => { setTried([]); setPhase('keys'); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
