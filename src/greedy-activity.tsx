import { useState } from 'react';
import { QuickCheckButton } from './quick-check';
import { Rich } from './rich';
import { Stage } from './stage';

const taskHours = [2, 3, 1, 4, 6];
const hoursFree = 8;
const coins = [1, 3, 4];
const target = 6;
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

type Phase = 'tasks' | 'tasks-done' | 'greedy-coins' | 'greedy-done' | 'own-coins' | 'done';
type Note = { text: string; tone?: 'warning' | 'success' };

const openings: Record<Phase, Note> = {
  tasks: { text: 'You have 8 free hours. Pick a task to put it in your day. Pick it again to take it out.' },
  'tasks-done': { tone: 'success', text: '3 tasks, and that is the most anyone can do. The easy way to get there: **always pick the shortest task left**. Picking what looks best right now is called a **greedy** algorithm.' },
  'greedy-coins': { text: 'Does greedy always work? Let us make 6 rupees with as few coins as we can. **You can use the same coin more than once.** The greedy rule here: **always take the biggest coin that fits**. Which coin is first?' },
  'greedy-done': { text: 'Greedy made 6 with 3 coins: 4 + 1 + 1. Is that really the fewest?' },
  'own-coins': { text: 'Forget the greedy rule. Can you make 6 with only 2 coins? **You can use the same coin twice.**' },
  done: { tone: 'success', text: '3 + 3 = 6, with only 2 coins. You beat greedy! It is fast, but it does not always find the best answer.' },
};

export function GreedyActivity({ onPass }: { onPass: () => void }) {
  const [phase, setPhase] = useState<Phase>('tasks');
  const [picked, setPicked] = useState<number[]>([]);
  const [taken, setTaken] = useState<number[]>([]);
  const [note, setNote] = useState<Note>(openings.tasks);
  const used = sum(picked.map((index) => taskHours[index]));
  const made = sum(taken);
  const withTasks = phase === 'tasks' || phase === 'tasks-done';

  function go(to: Phase) {
    setPhase(to);
    setNote(openings[to]);
    if (to === 'greedy-coins' || to === 'own-coins') setTaken([]);
    if (to === 'done') onPass();
  }

  function pickTask(index: number) {
    if (phase !== 'tasks') return;
    if (picked.includes(index)) {
      setPicked(picked.filter((item) => item !== index));
      setNote(openings.tasks);
      return;
    }
    const hours = taskHours[index];
    const left = hoursFree - used;
    if (hours > left) {
      setNote({ tone: 'warning', text: `That task needs ${plural(hours, 'hour')}, but you have ${left ? `only ${plural(left, 'hour')}` : 'no time'} left.` });
      return;
    }
    setPicked([...picked, index]);
    setNote({ text: `${plural(picked.length + 1, 'task')} picked. You have ${plural(left - hours, 'hour')} left.` });
  }

  function checkPlan() {
    if (picked.length === 3) go('tasks-done');
    else if (!picked.length) setNote({ tone: 'warning', text: 'Pick at least one task first.' });
    else setNote({ tone: 'warning', text: `You can finish ${plural(picked.length, 'task')} this way, but more is possible. Long tasks use up your day. Try starting with the short ones.` });
  }

  function takeCoin(coin: number) {
    const left = target - made;
    if (phase === 'greedy-coins') {
      const biggest = Math.max(...coins.filter((value) => value <= left));
      if (coin > left) return setNote({ tone: 'warning', text: `That is too much. You only need ${left} more.` });
      if (coin !== biggest) return setNote({ tone: 'warning', text: `${coin} fits, but greedy wants the **biggest** coin that fits. You need ${left} more.` });
      setTaken([...taken, coin]);
      if (left === coin) go('greedy-done');
      else setNote({ text: `Right, ${coin} is the biggest that fits. You need ${left - coin} more. Which coin is next?` });
    }
    if (phase === 'own-coins') {
      const next = [...taken, coin];
      if (made + coin > target) return setNote({ tone: 'warning', text: `That makes ${made + coin}, which is more than 6. Clear the coins and try again. You can use the same coin twice.` });
      setTaken(next);
      if (made + coin < target) return setNote(next.length < 2 ? { text: `You have ${made + coin}. One more coin to go.` } : { tone: 'warning', text: `2 coins, but only ${made + coin} rupees. Clear the coins and try again. You can use the same coin twice.` });
      if (next.length === 2) go('done');
      else setNote({ tone: 'warning', text: `That makes 6, but with ${next.length} coins. Clear them and try with 2. You can use the same coin twice.` });
    }
  }

  return (
    <Stage
      title={withTasks ? 'Plan your day' : 'Make 6 rupees'}
      picture={withTasks ? (
        <div className="puzzle">
          <div className="pieces" role="group" aria-label="Tasks">
            {taskHours.map((hours, index) => (
              <button type="button" className="button large" key={index} aria-pressed={picked.includes(index)} onClick={() => pickTask(index)} aria-label={`Task of ${plural(hours, 'hour')}`}>{plural(hours, 'hour')}</button>
            ))}
          </div>
          <div className="day" role="img" aria-label={`${used} of ${hoursFree} hours used`}>
            {picked.map((index) => <span key={index} style={{ width: `${(taskHours[index] / hoursFree) * 100}%` }}>{taskHours[index]}</span>)}
          </div>
          <p className="score"><span>Hours used <strong>{used} / {hoursFree}</strong></span><span>Tasks <strong>{picked.length}</strong></span></p>
        </div>
      ) : (
        <div className="puzzle">
          <div className="pieces" role="group" aria-label="Coins">
            {coins.map((coin) => <button type="button" className="coin" key={coin} onClick={() => takeCoin(coin)} disabled={phase === 'greedy-done' || phase === 'done'} aria-label={`Coin of ${coin}`}>{coin}</button>)}
          </div>
          <div className="tray" role="img" aria-label={taken.length ? `Coins taken: ${taken.join(', ')}` : 'No coins taken'}>
            {taken.map((coin, i) => <span className="coin" key={i}>{coin}</span>)}
          </div>
          <p className="score"><span>Total <strong>{made} / {target}</strong></span><span>Coins <strong>{taken.length}</strong></span></p>
        </div>
      )}
    >
      <section className="player" aria-label="What is happening">
        <div className="bar"><h2>What is happening</h2></div>
        <div className="player-body"><p className={`say ${note.tone ?? ''}`} role="status"><Rich>{note.text}</Rich></p></div>
        <div className="toolbar">
          <div className="actions">
            {phase === 'tasks' && <><button type="button" className="button" onClick={() => { setPicked([]); setNote(openings.tasks); }}>Clear</button><button type="button" className="button blue" onClick={checkPlan}>Check my plan</button></>}
            {phase === 'tasks-done' && <button type="button" className="button blue" onClick={() => go('greedy-coins')}>Try the coin puzzle</button>}
            {phase === 'greedy-done' && <button type="button" className="button blue" onClick={() => go('own-coins')}>Try to beat greedy</button>}
            {phase === 'own-coins' && <button type="button" className="button" onClick={() => go('own-coins')}>Clear coins</button>}
            {phase === 'done' && <><button type="button" className="button" onClick={() => { setPicked([]); go('tasks'); }}>Start again</button><QuickCheckButton /></>}
          </div>
        </div>
      </section>
    </Stage>
  );
}
