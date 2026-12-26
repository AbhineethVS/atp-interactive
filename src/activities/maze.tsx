import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, PlaceMap, placeAt, Stage, type Note, type Place } from '../stage';

type Room = Place & { from?: string };

const rooms: Record<string, Room> = {
  Start: { x: 12, y: 50 },
  A: { x: 42, y: 27, from: 'Start' },
  B: { x: 42, y: 73, from: 'Start' },
  C: { x: 78, y: 12, from: 'A' },
  D: { x: 78, y: 38, from: 'A' },
  E: { x: 78, y: 62, from: 'B' },
  F: { x: 78, y: 88, from: 'B' },
};
const names = Object.keys(rooms);
const roomsAfter = (name: string) => names.filter((other) => rooms[other].from === name);
const opening: Note = { text: 'You are at the start. You can go to A or B. You cannot see what is behind them, so just pick one.' };

/** The third end room a student enters is always the way out, so everyone meets two dead ends first. */
export function MazeActivity({ onPass }: { onPass: () => void }) {
  const [path, setPath] = useState(['Start']);
  const [closed, setClosed] = useState<string[]>([]);
  const [exit, setExit] = useState<string>();
  const [note, setNote] = useState(opening);
  const here = path[path.length - 1];
  const isLast = (name: string) => roomsAfter(name).length === 0;
  const open = roomsAfter(here).filter((name) => !closed.includes(name));
  const stuck = !exit && open.length === 0;

  function walk(room: string) {
    if (path.includes(room)) return;
    if (closed.includes(room)) return setNote({ tone: 'warning', text: `You already know there is no way out through ${room}.` });
    if (rooms[room].from !== here) return setNote({ tone: 'warning', text: stuck ? `You cannot reach ${room} from here. Press **Go back** first.` : `There is no door from here to ${room}. Pick a room joined to the one you are in.` });
    setPath([...path, room]);
    if (!isLast(room)) return setNote({ text: `You are in room ${room}. It has two more doors. Pick one.` });
    if (closed.filter(isLast).length === 2) {
      setExit(room);
      setNote({ tone: 'success', text: `You found the way out: ${[...path, room].join(', ')}. You undid only the choices that failed, and never tried the same path twice.` });
      onPass();
    } else setNote({ tone: 'warning', text: `Room ${room} is a **dead end**. Go back to your last choice.` });
  }

  function goBack() {
    const back = path[path.length - 2];
    const nowClosed = [...closed, here];
    setClosed(nowClosed);
    setPath(path.slice(0, -1));
    const others = roomsAfter(back).filter((name) => !nowClosed.includes(name));
    const place = back === 'Start' ? 'at the start' : `in room ${back}`;
    setNote({ text: others.length ? `You are back ${place}. ${here} is crossed out, but you have not tried **${others.join(' or ')}** yet.` : `You are back ${place}. Both ways from here are dead ends, so go back once more.` });
  }

  return (
    <Stage
      title="Find the way out"
      picture={(
        <PlaceMap
          lines={names.filter((name) => rooms[name].from).map((name) => ({
            from: rooms[rooms[name].from!], to: rooms[name],
            state: closed.includes(name) ? 'closed' : path.includes(name) ? (exit ? 'good' : 'used') : '',
          }))}
        >
          {names.map((name) => {
            const dead = closed.includes(name);
            const label = name === exit ? 'Exit' : dead ? 'No way' : name === here ? (stuck && isLast(name) ? 'Dead end' : 'You') : path.includes(name) ? '' : '?';
            return (
              <button
                type="button"
                key={name}
                className={`place ${name === here ? 'now' : dead ? 'dead' : path.includes(name) ? 'visited' : ''}`}
                style={placeAt(rooms[name])}
                disabled={Boolean(exit) || path.includes(name)}
                onClick={() => walk(name)}
                aria-label={name === 'Start' ? 'Start' : `Room ${name}${dead ? ', dead end' : ''}`}
              >
                <strong>{name}</strong>
                {label && <span>{label}</span>}
              </button>
            );
          })}
        </PlaceMap>
      )}
    >
      <Happening note={note}>
        {exit
          ? <><button type="button" className="button" onClick={() => { setPath(['Start']); setClosed([]); setExit(undefined); setNote(opening); }}>Start again</button><QuickCheckButton /></>
          : <button type="button" className="button blue" disabled={!stuck} onClick={goBack}>Go back</button>}
      </Happening>
    </Stage>
  );
}
