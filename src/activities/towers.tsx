import { useEffect, useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const names = ['A', 'B', 'C'];
const sizes = ['small', 'middle', 'big'];
const goal = 2;
const fewest = 7;
const startRods = () => [[3, 2, 1], [], []] as number[][];

const demo: { from: number; to: number; say: string }[] = [
  { from: 0, to: 2, say: '**Goal 1: free the big disk.** The two smaller disks must go to B. The small one waits on C for now.' },
  { from: 0, to: 1, say: '**Goal 1: free the big disk.** The middle disk goes to B.' },
  { from: 2, to: 1, say: '**Goal 1 is done.** The big disk is free, and C is empty.' },
  { from: 0, to: 2, say: '**Goal 2: move the big disk to C.** That was the biggest gap, and now it is closed.' },
  { from: 1, to: 0, say: '**Goal 3: bring the other two.** The small disk moves away first.' },
  { from: 1, to: 2, say: '**Goal 3: bring the other two.** The middle disk goes on the big one.' },
  { from: 0, to: 2, say: 'The small disk goes on top. **Done in 7 moves.** Now try it yourself.' },
];

/** Names the biggest gap that is still open. */
function nextGoal(rods: number[][]): string {
  if (rods[goal][0] !== 3) {
    const bigRod = rods.findIndex((rod) => rod.includes(3));
    const free = rods[bigRod][rods[bigRod].length - 1] === 3;
    if (!free) return '**Goal:** get the smaller disks off the big one.';
    return rods[goal].length ? '**Goal:** the big disk is free. Now clear rod C for it.' : '**Goal:** the big disk is free and C is empty. Move it to C.';
  }
  if (rods[goal][1] !== 2) return '**Goal:** the big disk is in place. Next, get the middle disk onto it.';
  return '**Goal:** only the small disk is left. Move it to C.';
}

const moved = (rods: number[][], from: number, to: number) => {
  const next = rods.map((rod) => [...rod]);
  next[to].push(next[from].pop()!);
  return next;
};

/** Tower of Hanoi with three disks. */
export function TowersActivity({ onPass }: { onPass: () => void }) {
  const [rods, setRods] = useState(startRods);
  const [held, setHeld] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [note, setNote] = useState<Note>({ text: `All three disks must end up on rod C. ${nextGoal(startRods())}` });
  const [watching, setWatching] = useState<number | null>(null);
  const solved = watching === null && rods[goal].length === 3;
  const watched = watching === demo.length;

  function restart() {
    setRods(startRods());
    setHeld(null);
    setMoves(0);
    setWatching(null);
    setNote({ text: `All three disks must end up on rod C. ${nextGoal(startRods())}` });
  }

  useEffect(() => {
    if (watching === null || watching === demo.length) return;
    const timer = window.setTimeout(() => {
      const { from, to, say } = demo[watching];
      setRods((current) => moved(current, from, to));
      setMoves(watching + 1);
      setNote({ text: say });
      setWatching(watching + 1);
    }, watching === 0 ? 600 : 2200);
    return () => window.clearTimeout(timer);
  }, [watching]);

  function press(rod: number) {
    if (held === null) {
      if (!rods[rod].length) return setNote({ tone: 'warning', text: `Rod ${names[rod]} is empty. Pick a rod that has a disk.` });
      setHeld(rod);
      setNote({ text: `You picked up the ${sizes[rods[rod][rods[rod].length - 1] - 1]} disk. Now press the rod to put it on.` });
      return;
    }
    setHeld(null);
    if (rod === held) return setNote({ text: `You put it back. ${nextGoal(rods)}` });
    const disk = rods[held][rods[held].length - 1];
    const under = rods[rod][rods[rod].length - 1];
    if (under && under < disk) return setNote({ tone: 'warning', text: `The ${sizes[disk - 1]} disk is bigger than the ${sizes[under - 1]} one on rod ${names[rod]}. A bigger disk cannot go on a smaller one.` });
    const next = moved(rods, held, rod);
    setRods(next);
    setMoves(moves + 1);
    if (next[goal].length === 3) {
      setNote({ tone: 'success', text: moves + 1 === fewest ? `Solved in ${fewest} moves. That is the fewest possible!` : `Solved in ${moves + 1} moves! The fewest possible is ${fewest}. You closed one gap at a time.` });
      onPass();
    } else setNote({ text: nextGoal(next) });
  }

  return (
    <Stage
      title="Tower of Hanoi"
      picture={(
        <div className="towers">
          {rods.map((disks, rod) => (
            <button
              type="button"
              key={names[rod]}
              className={held === rod ? 'rod held' : 'rod'}
              disabled={solved || watching !== null}
              onClick={() => press(rod)}
              aria-label={`Rod ${names[rod]}: ${disks.length ? `${[...disks].reverse().map((disk) => sizes[disk - 1]).join(', ')}, from the top` : 'empty'}`}
            >
              <span>{names[rod]}{rod === goal ? ' (goal)' : ''}</span>
            </button>
          ))}
          {[3, 2, 1].map((disk) => {
            const rod = rods.findIndex((disks) => disks.includes(disk));
            const level = rods[rod].indexOf(disk);
            const lifted = held === rod && level === rods[rod].length - 1;
            return <i key={disk} className={`disk disk-${disk}`} style={{ left: `${(rod + .5) * (100 / 3)}%`, bottom: `calc(${lifted ? '100% - 30px' : `42px + ${level} * var(--disk)`})` }} />;
          })}
        </div>
      )}
    >
      <Happening note={note} count={`Moves: ${moves}`}>
        {solved ? <><button type="button" className="button" onClick={restart}>Start again</button><QuickCheckButton /></>
          : watching !== null ? <button type="button" className={watched ? 'button blue' : 'button'} onClick={restart}>{watched ? 'Try it myself' : 'Stop'}</button>
            : (
              <>
                <button type="button" className="button" disabled={!moves && held === null} onClick={restart}>Start again</button>
                <button type="button" className="button blue" onClick={() => { restart(); setWatching(0); setNote({ text: 'Watch how each small goal closes a gap.' }); }}>Show me</button>
              </>
            )}
      </Happening>
    </Stage>
  );
}
