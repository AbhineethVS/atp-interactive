import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const people = ['Anu', 'Ben', 'Cyn', 'Dev', 'Eva'];
const repeats = 1000;
const opening: Note = { text: '5 friends leave their hats at the door. Later, each one takes a hat **without looking**. How many get their own hat back? Mix the hats and see.' };

function shuffled(n: number) {
  const hats = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hats[i], hats[j]] = [hats[j], hats[i]];
  }
  return hats;
}
const own = (hats: number[]) => hats.filter((hat, i) => hat === i).length;
function average(n: number) {
  let total = 0;
  for (let i = 0; i < repeats; i++) total += own(shuffled(n));
  return total / repeats;
}

/** Mixed-up hats: on average, one person gets their own hat, no matter how many people there are. */
export function HatsActivity({ onPass }: { onPass: () => void }) {
  const [hats, setHats] = useState<number[]>();
  const [results, setResults] = useState<number[]>([]);
  const [averages, setAverages] = useState<{ n: number; value: number }[]>([]);
  const [note, setNote] = useState(opening);
  const asking = averages.length === 1;

  function mix() {
    const next = shuffled(people.length);
    const count = own(next);
    setHats(next);
    setResults([...results, count]);
    setNote({ text: `${count === 0 ? 'Nobody got' : count === 1 ? '1 person got' : `${count} people got`} the right hat. ${results.length < 2 ? 'Mix them again. It will be different.' : 'It changes every time. To find the **average**, let the computer do it 1000 times.'}` });
  }

  function repeat() {
    setAverages([{ n: people.length, value: average(people.length) }]);
    setNote({ text: 'With 5 friends, about **1** person gets the right hat on average. **What if 100 friends mix their hats?**' });
  }

  function answer(value: string) {
    if (value !== 'About 1') return setNote({ tone: 'warning', text: 'Not quite. There are more people, but each one has a much smaller chance: only 1 in 100. What is 100 × 1/100?' });
    setAverages([...averages, { n: 100, value: average(100) }]);
    setNote({ tone: 'success', text: 'Yes, still about 1! There are 100 people, and each has a 1 in 100 chance. 100 × 1/100 = 1. This works for any number of people. Guessing would not tell you that, but a **simulation** does.' });
    onPass();
  }

  return (
    <Stage
      title="Mixed-up hats"
      picture={averages.length ? (
        <div className="puzzle">
          <table className="grid">
            <thead><tr><th scope="col">Friends</th><th scope="col">Right hats, average of 1000 tries</th></tr></thead>
            <tbody>
              {averages.map(({ n, value }) => <tr key={n}><td>{n}</td><td>{value.toFixed(2)}</td></tr>)}
              {asking && <tr className="now"><td>100</td><td className="unknown">?</td></tr>}
            </tbody>
          </table>
          {asking && <div className="pieces" role="group" aria-label="Your answer">{['About 1', 'About 20', 'About 100'].map((text) => <button type="button" className="button" key={text} onClick={() => answer(text)}>{text}</button>)}</div>}
        </div>
      ) : (
        <div className="puzzle">
          <ul className="friends" aria-label="Who got which hat">
            {people.map((name, i) => (
              <li key={name} className={hats?.[i] === i ? 'own' : ''}>
                <svg viewBox="0 0 12 7" aria-hidden="true" shapeRendering="crispEdges"><path fill={hats ? hats[i] === i ? '#a3e635' : '#facc15' : '#47639a'} d="M3 0h6v4h3v3H0V4h3z" /></svg>
                <span>{hats ? `${people[hats[i]]}’s hat` : 'no hat'}</span>
                <strong>{name}</strong>
              </li>
            ))}
          </ul>
          <p className="score"><span>Right hats so far <strong>{results.length ? results.slice(-8).join(', ') : '–'}</strong></span></p>
        </div>
      )}
    >
      <Happening note={note}>
        {averages.length === 0 && (
          <>
            <button type="button" className={results.length < 3 ? 'button blue' : 'button'} onClick={mix}>Mix the hats</button>
            {results.length >= 3 && <button type="button" className="button blue" onClick={repeat}>Do it 1000 times</button>}
          </>
        )}
        {averages.length === 2 && <><button type="button" className="button" onClick={() => { setHats(undefined); setResults([]); setAverages([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
