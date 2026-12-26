import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const a = 5;
const b = 3;
const places = [8, 4, 2, 1];
const bitsOf = (value: number) => places.map((place) => (value & place ? 1 : 0));
const valueOf = (bits: number[]) => bits.reduce((total, bit, i) => total + bit * places[i], 0);

const rounds = [
  { sign: '&', result: a & b, rule: '`&` means **and**. Write 1 only when **both** bits above are 1.' },
  { sign: '|', result: a | b, rule: '`|` means **or**. Write 1 when **at least one** bit above is 1.' },
  { sign: '^', result: a ^ b, rule: '`^` means **xor**. Write 1 when the two bits above are **different**.' },
  { sign: '<<', result: a << 1, rule: '`5 << 1` moves every bit of 5 **one place to the left**. A 0 fills the empty place on the right.' },
];

export function BitsActivity({ onPass }: { onPass: () => void }) {
  const [round, setRound] = useState(0);
  const [answer, setAnswer] = useState([0, 0, 0, 0]);
  const [solved, setSolved] = useState(false);
  const [note, setNote] = useState<Note>({ text: rounds[0].rule });
  const { sign, result, rule } = rounds[round];
  const shift = sign === '<<';
  const last = round === rounds.length - 1;

  function start(index: number) {
    setRound(index);
    setAnswer([0, 0, 0, 0]);
    setSolved(false);
    setNote({ text: rounds[index].rule });
  }

  function check() {
    const right = bitsOf(result);
    const wrong = answer.findIndex((bit, i) => bit !== right[i]);
    if (wrong >= 0) {
      const above = `${bitsOf(a)[wrong]} and ${bitsOf(b)[wrong]}`;
      setNote({
        tone: 'warning',
        text: shift
          ? `Look at the column for ${places[wrong]}. It gets the bit from the column on its right${wrong === 3 ? '. There is none, so it gets a 0' : ''}.`
          : `Look at the column for ${places[wrong]}. The bits above are ${above}. ${rule}`,
      });
      return;
    }
    setSolved(true);
    setNote({ tone: 'success', text: `Correct. \`${a} ${sign} ${shift ? 1 : b}\` is \`${result}\`.${shift ? ' Moving one place left made 5 twice as big.' : ''}` });
    if (last) onPass();
  }

  const row = (label: string, value: number) => (
    <tr><th scope="row"><code>{label}</code></th>{bitsOf(value).map((bit, i) => <td key={i}>{bit}</td>)}<td className="total">= {value}</td></tr>
  );

  return (
    <Stage
      title={`${a} ${sign} ${shift ? 1 : b}`}
      picture={(
        <table className="bits">
          <thead><tr><td />{places.map((place) => <th scope="col" key={place}>{place}</th>)}<td /></tr></thead>
          <tbody>
            {row(String(a), a)}
            {!shift && row(String(b), b)}
            <tr className="answer">
              <th scope="row"><code>{sign}</code></th>
              {answer.map((bit, i) => (
                <td key={i}>
                  <button type="button" disabled={solved} aria-label={`Bit for ${places[i]}: ${bit}`} onClick={() => setAnswer(answer.map((value, at) => at === i ? 1 - value : value))}>{bit}</button>
                </td>
              ))}
              <td className="total">= {valueOf(answer)}</td>
            </tr>
          </tbody>
        </table>
      )}
    >
      <Happening note={note} count={`Round ${round + 1} of ${rounds.length}`}>
        {!solved ? <button type="button" className="button blue" onClick={check}>Check</button>
          : last ? <><button type="button" className="button" onClick={() => start(0)}>Start again</button><QuickCheckButton /></>
            : <button type="button" className="button blue" onClick={() => start(round + 1)}>Next one</button>}
      </Happening>
    </Stage>
  );
}
