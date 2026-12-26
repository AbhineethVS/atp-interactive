import { useEffect, useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const secret = 47;
const guesses = [40, 400, 10000];
const show = (code: number) => String(code).padStart(2, '0');
const opening: Note = { text: 'You forgot the code of your lock. It has 2 digits. Pick a code and try it.' };

type Phase = 'try' | 'running' | 'open' | 'ask' | 'done';

/** Brute force: try a few codes by hand, then let the computer try them all in order. */
export function LockActivity({ onPass }: { onPass: () => void }) {
  const [phase, setPhase] = useState<Phase>('try');
  const [code, setCode] = useState(10);
  const [tried, setTried] = useState<number[]>([]);
  const [note, setNote] = useState(opening);
  const digits = [Math.floor(code / 10), code % 10];
  const open = phase !== 'try' && phase !== 'running';

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setTimeout(() => {
      if (code !== secret) { setCode(code + 1); return; }
      setPhase('open');
      setNote({ tone: 'success', text: `Open! The computer started at 00 and tried every code in order. ${show(secret)} was try number ${secret + 1}. With bad luck, it could have taken all 100.` });
    }, 45);
    return () => window.clearTimeout(timer);
  }, [phase, code]);

  function turn(place: number, by: number) {
    const next = [...digits];
    next[place] = (next[place] + by + 10) % 10;
    setCode(next[0] * 10 + next[1]);
  }

  function tryCode() {
    if (tried.includes(code)) return setNote({ tone: 'warning', text: `You already tried ${show(code)}. Change a digit first.` });
    setTried([...tried, code]);
    if (code === secret) {
      setPhase('open');
      return setNote({ tone: 'success', text: `Wow, ${show(code)} is right! That was very lucky. There are 100 codes, from 00 to 99.` });
    }
    setNote({ text: `${show(code)} is wrong. ${tried.length ? 'This can take long! A computer does not get tired. Let it try **every** code, from 00 to 99.' : 'Try another one, or let the computer do it.'}` });
  }

  function answer(value: number) {
    if (value !== 10000) return setNote({ tone: 'warning', text: 'Not quite. Look at the table: every extra digit makes it 10 times more.' });
    setPhase('done');
    setNote({ tone: 'success', text: 'Yes: from 0000 to 9999. **Brute force** tries everything, so it always finds the answer. But every extra digit makes it 10 times slower. That is why long passwords are safe.' });
    onPass();
  }

  return (
    <Stage
      title={phase === 'ask' || phase === 'done' ? 'How fast it grows' : 'Open the lock'}
      picture={phase === 'ask' || phase === 'done' ? (
        <div className="puzzle">
          <table className="grid">
            <thead><tr><th scope="col">Digits</th><th scope="col">Codes to try</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>10</td></tr>
              <tr><td>2</td><td>100</td></tr>
              <tr><td>3</td><td>1000</td></tr>
              <tr className="now"><td>4</td><td className={phase === 'done' ? undefined : 'unknown'}>{phase === 'done' ? '10000' : '?'}</td></tr>
            </tbody>
          </table>
          {phase === 'ask' && <div className="pieces" role="group" aria-label="Your answer">{guesses.map((value) => <button type="button" className="button" key={value} onClick={() => answer(value)}>{value}</button>)}</div>}
        </div>
      ) : (
        <div className={open ? 'padlock open' : 'padlock'}>
          <svg viewBox="0 0 16 9" aria-hidden="true" shapeRendering="crispEdges"><path fill="#94a3b8" d={open ? 'M3 0h10v1h1v3h-2V2H4v7H2V1h1z' : 'M3 0h10v1h1v8h-2V2H4v7H2V1h1z'} /></svg>
          <div className="dials">
            {digits.map((digit, place) => (
              <div className="dial" key={place} role="group" aria-label={place ? 'Second digit' : 'First digit'}>
                <button type="button" className="button icon" aria-label="One up" disabled={phase !== 'try'} onClick={() => turn(place, 1)}>+</button>
                <output>{digit}</output>
                <button type="button" className="button icon" aria-label="One down" disabled={phase !== 'try'} onClick={() => turn(place, -1)}>−</button>
              </div>
            ))}
          </div>
        </div>
      )}
    >
      <Happening note={note} count={phase === 'running' ? `Try ${code + 1}` : phase === 'try' ? `Your tries: ${tried.length}` : undefined}>
        {phase === 'try' && (
          <>
            {tried.length > 0 && <button type="button" className="button" onClick={() => { setCode(0); setPhase('running'); setNote({ text: 'The computer tries 00, 01, 02 and so on.' }); }}>Let the computer try</button>}
            <button type="button" className="button blue" onClick={tryCode}>Try this code</button>
          </>
        )}
        {phase === 'open' && <button type="button" className="button blue" onClick={() => { setPhase('ask'); setNote({ text: 'Now think of a longer lock. **How many codes are there with 4 digits?**' }); }}>Now a longer code</button>}
        {phase === 'done' && <><button type="button" className="button" onClick={() => { setPhase('try'); setCode(10); setTried([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
