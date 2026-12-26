import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const animals = 10;
const goal = 28;
const legsOf = (hens: number) => hens * 2 + (animals - hens) * 4;
const opening: Note = { text: 'Start with any guess. It does not have to be right.' };

/** Hens and goats: use “too many” and “too few” to make a better guess. */
export function GuessActivity({ onPass }: { onPass: () => void }) {
  const [hens, setHens] = useState(2);
  const [guesses, setGuesses] = useState<number[]>([]);
  const [note, setNote] = useState(opening);
  const found = guesses.some((guess) => legsOf(guess) === goal);

  function check() {
    const legs = legsOf(hens);
    if (guesses.includes(hens)) {
      setNote({ tone: 'warning', text: `You already tried ${hens} hens. Change the number first.` });
      return;
    }
    setGuesses([...guesses, hens]);
    if (legs === goal) {
      setNote({ tone: 'success', text: `${hens} hens have ${hens * 2} legs, and ${animals - hens} goats have ${(animals - hens) * 4}. That makes ${goal}. You found it!` });
      onPass();
    } else if (legs > goal) {
      setNote({ tone: 'warning', text: `${legs} legs is **too many**. Goats have more legs than hens. So do we need more hens, or fewer?` });
    } else {
      setNote({ tone: 'warning', text: `${legs} legs is **too few**. Hens have fewer legs than goats. So do we need more hens, or fewer?` });
    }
  }

  return (
    <Stage
      title="Hens and goats"
      picture={(
        <div className="puzzle guess">
          <div className="counter">
            <div className="stepper" role="group" aria-label="Number of hens">
              <span>Hens</span>
              <button type="button" className="button icon" aria-label="One less hen" disabled={found || hens === 0} onClick={() => setHens(hens - 1)}>−</button>
              <output>{hens}</output>
              <button type="button" className="button icon" aria-label="One more hen" disabled={found || hens === animals} onClick={() => setHens(hens + 1)}>+</button>
            </div>
            <p>Goats <strong>{animals - hens}</strong></p>
          </div>
          <table className="grid">
            <thead><tr><th scope="col">Hens</th><th scope="col">Goats</th><th scope="col">Legs</th><th scope="col">Result</th></tr></thead>
            <tbody>
              {guesses.length === 0 && <tr><td colSpan={4}>Your guesses will show here</td></tr>}
              {guesses.map((guess) => {
                const legs = legsOf(guess);
                return (
                  <tr key={guess} className={legs === goal ? 'now' : undefined}>
                    <td>{guess}</td><td>{animals - guess}</td><td>{legs}</td><td>{legs === goal ? 'Correct' : legs > goal ? 'Too many' : 'Too few'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    >
      <Happening note={note} count={`Goal: ${goal} legs`}>
        {found
          ? <><button type="button" className="button" onClick={() => { setHens(2); setGuesses([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>
          : <button type="button" className="button blue" onClick={check}>Check</button>}
      </Happening>
    </Stage>
  );
}
