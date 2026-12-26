import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Happening, PlaceMap, placeAt, Stage, type Note, type Place } from '../stage';

const places = ['Home', 'Shop', 'Bank', 'Station', 'Library'] as const;
type Name = (typeof places)[number];

const at: Record<Name, Place> = {
  Home: { x: 40, y: 72 },
  Shop: { x: 55, y: 24 },
  Bank: { x: 25, y: 26 },
  Station: { x: 86, y: 70 },
  Library: { x: 13, y: 76 },
};

const distances: Record<string, number> = {
  'Home Shop': 2, 'Bank Home': 3, 'Home Station': 9, 'Home Library': 5,
  'Bank Shop': 5, 'Shop Station': 7, 'Library Shop': 7,
  'Bank Station': 12, 'Bank Library': 2, 'Library Station': 14,
};
const between = (a: Name, b: Name) => distances[[a, b].sort().join(' ')];
const lengthOf = (route: Name[]) => route.slice(1).reduce((total, place, i) => total + between(route[i], place), 0);
const better: Name[] = ['Home', 'Bank', 'Library', 'Shop', 'Station'];
const opening: Note = { text: 'You are at home. The nearest place goes first. Which one is it?' };

/** Nearest-place-first: a quick rule that gives a good trip, but not the best one. */
export function TripActivity({ onPass }: { onPass: () => void }) {
  const [route, setRoute] = useState<Name[]>(['Home']);
  const [compare, setCompare] = useState(false);
  const [note, setNote] = useState(opening);
  const here = route[route.length - 1];
  const left = places.filter((place) => !route.includes(place));
  const arrived = left.length === 0;
  const shown = compare ? better : route;

  function visit(place: Name) {
    const nearest = left.reduce((best, other) => between(here, other) < between(here, best) ? other : best);
    if (place !== nearest) {
      setNote({ tone: 'warning', text: `The ${place} is ${between(here, place)} km away, but something else is closer. The rule says: go to the **nearest** place.` });
      return;
    }
    const next = [...route, place];
    setRoute(next);
    if (left.length > 1) setNote({ text: `${between(here, place)} km to the ${place}. Now you are at the ${place}. What is nearest from here?` });
    else setNote({ text: `You visited everything in **${lengthOf(next)} km**, without much thinking. But is it the shortest trip?` });
  }

  function showBetter() {
    setCompare(true);
    setNote({ tone: 'success', text: `This trip is only **${lengthOf(better)} km**. Our rule gave ${lengthOf(route)} km. So a heuristic is quick and gives a good answer, but not always the best one.` });
    onPass();
  }

  return (
    <Stage
      title="Plan a trip"
      picture={(
        <PlaceMap
          lines={[
            ...(arrived ? [] : left.map((place) => ({ from: at[here], to: at[place] }))),
            ...shown.slice(1).map((place, i) => ({ from: at[shown[i]], to: at[place], state: compare ? 'good' : 'used' })),
          ]}
        >
          {places.map((place) => {
            const visited = route.includes(place);
            const order = shown.indexOf(place);
            return (
              <button
                type="button"
                key={place}
                className={`place ${!arrived && place === here ? 'now' : visited ? 'visited' : ''}`}
                style={placeAt(at[place])}
                disabled={visited}
                onClick={() => visit(place)}
              >
                <strong>{place}</strong>
                <span>{!visited ? `${between(here, place)} km` : order === 0 ? 'Start' : `Stop ${order}`}</span>
              </button>
            );
          })}
        </PlaceMap>
      )}
    >
      <Happening note={note} count={`Trip: ${lengthOf(shown)} km`}>
        {arrived && !compare && <button type="button" className="button blue" onClick={showBetter}>Show the shortest trip</button>}
        {compare && <><button type="button" className="button" onClick={() => { setRoute(['Home']); setCompare(false); setNote(opening); }}>Start again</button><QuickCheckButton /></>}
      </Happening>
    </Stage>
  );
}
