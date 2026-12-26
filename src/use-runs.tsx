import { useState } from 'react';
import type { Runs } from './lessons';
import { QuickCheckButton } from './quick-check';
import { Choice } from './stage';

/** Lets the student try a program or flowchart with different inputs, and notes which ones they finished. */
export function useRuns({ label, runs, all }: Runs, onPass: () => void) {
  const [index, setIndex] = useState(0);
  const [at, setAt] = useState(0);
  const [finished, setFinished] = useState<number[]>([]);
  const names = runs.map(({ name }) => name);
  const left = names.findIndex((_, i) => !finished.includes(i));

  function choose(to: number) {
    setIndex(to);
    setAt(0);
  }

  function move(to: number, last: number) {
    setAt(to);
    if (to !== last || finished.includes(index)) return;
    const now = [...finished, index];
    setFinished(now);
    if (!all || now.length === runs.length) onPass();
  }

  return {
    run: runs[index],
    index,
    at,
    move,
    options: runs.length > 1 && <Choice label={label} values={names} value={names[index]} onChange={(name) => choose(names.indexOf(name))} />,
    done: all && left >= 0 ? <button type="button" className="button blue" onClick={() => choose(left)}>Now try {names[left]}</button> : <QuickCheckButton />,
  };
}
