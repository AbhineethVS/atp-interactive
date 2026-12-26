import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const kinds = 5;
const colors = ['#facc15', '#38bdf8', '#a3e635', '#fb923c', '#f0abfc'];
const repeats = 1000;
const opening: Note = { text: 'A shop puts 1 of 5 different coupons in every pair of jeans. Collect all 5, and you get a free pair! How many will you have to buy? Start buying.' };
const roll = (n: number) => Math.floor(Math.random() * n);

/** The average we expect from the maths: n × (1 + 1/2 + … + 1/n). */
const expected = (n: number) => Array.from({ length: n }, (_, i) => n / (i + 1)).reduce((sum, value) => sum + value, 0);

function average(n: number) {
  let bought = 0;
  for (let i = 0; i < repeats; i++) for (const seen = new Set<number>(); seen.size < n; bought++) seen.add(roll(n));
  return bought / repeats;
}

/** Coupon collector: buy until every kind has turned up, then repeat it many times. */
export function CouponsActivity({ onPass }: { onPass: () => void }) {
  const [counts, setCounts] = useState<number[]>(Array(kinds).fill(0));
  const [last, setLast] = useState<number>();
  const [averages, setAverages] = useState<{ n: number; value: number }[]>([]);
  const [note, setNote] = useState(opening);
  const bought = counts.reduce((sum, count) => sum + count, 0);
  const all = counts.every(Boolean);

  function buy(untilDone: boolean) {
    const next = [...counts];
    let got = 0;
    let isNew = false;
    do {
      got = roll(kinds);
      isNew = !next[got];
      next[got]++;
    } while (untilDone && next.includes(0));
    const total = next.reduce((sum, count) => sum + count, 0);
    const missing = next.filter((count) => !count).length;
    setCounts(next);
    setLast(got);
    if (!missing) setNote({ tone: 'success', text: `You have all 5, after buying **${total}**. ${total > 11 ? 'That was a bit unlucky.' : total < 11 ? 'That was a bit lucky.' : 'That is about normal.'} Next time the number will be different. So what is **normal**? Let the computer do it 1000 times.` });
    else setNote({ text: `Coupon ${got + 1}. ${isNew ? 'That is a new one!' : 'You have that one already.'} ${missing} still missing.${missing === 1 ? ' The last one often takes the longest.' : ''}` });
  }

  function repeat() {
    setAverages([5, 10].map((n) => ({ n, value: average(n) })));
    setNote({ tone: 'success', text: 'With 5 coupons, you need about **11** on average. With 10 coupons it is about **29**, which is more than double. Trying something at random many times, to see what usually happens, is called a **simulation**.' });
    onPass();
  }

  return (
    <Stage
      title="Collect all the coupons"
      picture={averages.length ? (
        <div className="puzzle">
          <table className="grid">
            <thead><tr><th scope="col">Coupons</th><th scope="col">Average of 1000 tries</th><th scope="col">What maths says</th></tr></thead>
            <tbody>{averages.map(({ n, value }) => <tr key={n}><td>{n}</td><td>{value.toFixed(1)}</td><td>{expected(n).toFixed(1)}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div className="puzzle">
          <ul className="coupons" aria-label="Your coupons">
            {counts.map((count, i) => (
              <li key={i} className={`${count ? 'have' : ''} ${last === i ? 'new' : ''}`} style={count ? { background: colors[i] } : undefined}>
                <strong>{i + 1}</strong><span>{count ? `× ${count}` : 'none'}</span>
              </li>
            ))}
          </ul>
          <p className="score"><span>Jeans bought <strong>{bought}</strong></span></p>
        </div>
      )}
    >
      <Happening note={note}>
        {averages.length ? (
          <><button type="button" className="button" onClick={() => { setCounts(Array(kinds).fill(0)); setLast(undefined); setAverages([]); setNote(opening); }}>Start again</button><QuickCheckButton /></>
        ) : all ? <button type="button" className="button blue" onClick={repeat}>Do it 1000 times</button> : (
          <><button type="button" className="button" onClick={() => buy(true)}>Buy until I have all</button><button type="button" className="button blue" onClick={() => buy(false)}>Buy one</button></>
        )}
      </Happening>
    </Stage>
  );
}
