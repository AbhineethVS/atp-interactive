import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Stage } from '../stage';
import { StepPlayer, type Step } from '../step-player';

const program = ['LOAD a', 'ADD b', 'STORE c'];
const phases = ['Fetch', 'Decode', 'Execute', 'Store'] as const;

type Machine = { PC: string; IR: string; ACC: string; a: string; b: string; c: string };
type Part = keyof Machine | 'control' | 'alu' | 'input' | 'output' | 'line0' | 'line1' | 'line2';
type MachineStep = Step & { phase?: (typeof phases)[number]; busy: Part[]; machine: Machine; out?: string };

const empty: Machine = { PC: '1', IR: '–', ACC: '–', a: '–', b: '–', c: '–' };

function build(): MachineStep[] {
  const steps: MachineStep[] = [];
  let machine = empty;
  const add = (step: Omit<MachineStep, 'machine'>, change: Partial<Machine> = {}) => {
    machine = { ...machine, ...change };
    steps.push({ ...step, machine });
  };

  add({ busy: ['line0', 'line1', 'line2'], say: 'This tiny program adds two numbers. It waits in memory, lines 1 to 3.' });
  add({ busy: ['input', 'a', 'b'], say: '**Input:** the user types 5 and 3. They go into memory as `a` and `b`.' }, { a: '5', b: '3' });
  add({ phase: 'Fetch', busy: ['line0', 'IR', 'PC'], say: '**Fetch:** the CPU copies line 1 into `IR`. `PC` now points to line 2.' }, { IR: 'LOAD a', PC: '2' });
  add({ phase: 'Decode', busy: ['control', 'IR'], say: '**Decode:** the control unit reads it. `LOAD a` means “bring me the value of a”.' });
  add({ phase: 'Execute', busy: ['a', 'ACC'], say: '**Execute:** the value 5 goes into `ACC`.' }, { ACC: '5' });
  add({ phase: 'Fetch', busy: ['line1', 'IR', 'PC'], say: '**Fetch:** the next one, line 2. `PC` moves on again.' }, { IR: 'ADD b', PC: '3' });
  add({ phase: 'Decode', busy: ['control', 'IR'], say: '**Decode:** `ADD b` means “add b to what is in `ACC`”.', ask: { prompt: 'Which part will do the adding?', options: ['Memory', 'Control unit', 'ALU'], answer: 'ALU', hint: 'It is the part that does the maths.' } });
  add({ phase: 'Execute', busy: ['alu', 'b'], say: '**Execute:** the ALU takes the 5 from `ACC` and the 3 from memory.', ask: { prompt: 'What goes into `ACC` now?', answer: '8', hint: 'Add 5 and 3.' } });
  add({ phase: 'Execute', busy: ['alu', 'ACC'], say: '5 + 3 = 8. The result is in `ACC`.' }, { ACC: '8' });
  add({ phase: 'Fetch', busy: ['line2', 'IR', 'PC'], say: '**Fetch:** the last one, line 3.' }, { IR: 'STORE c', PC: '4' });
  add({ phase: 'Decode', busy: ['control', 'IR'], say: '**Decode:** `STORE c` means “save the result as c”.' });
  add({ phase: 'Store', busy: ['ACC', 'c'], say: '**Store:** the 8 is copied from `ACC` into memory.' }, { c: '8' });
  add({ busy: ['c', 'output'], out: '8', say: '**Output:** the answer 8 goes to the screen. Every program runs like this: fetch, decode, execute, store, again and again.' });
  return steps;
}

const steps = build();

export function ComputerActivity({ onPass }: { onPass: () => void }) {
  const [at, setAt] = useState(0);
  const { phase, busy, machine, out } = steps[at];
  const state = (part: Part) => busy.includes(part) ? 'busy' : undefined;

  return (
    <Stage
      asks
      title="Inside the computer"
      picture={(
        <div className="computer">
          <ol className="phases" aria-label="Instruction cycle">
            {phases.map((name) => <li key={name} aria-current={name === phase ? 'step' : undefined}>{name}</li>)}
          </ol>
          <section className="cpu" aria-label="CPU">
            <h3>CPU</h3>
            <p className={state('control')}>Control unit</p>
            <p className={state('alu')}>ALU</p>
            <dl>
              {(['PC', 'IR', 'ACC'] as const).map((name) => <div key={name} className={state(name)}><dt>{name}</dt><dd>{machine[name]}</dd></div>)}
            </dl>
          </section>
          <section className="memory" aria-label="Memory">
            <h3>Memory</h3>
            <dl>
              {program.map((line, i) => <div key={line} className={state(`line${i}` as Part)}><dt>{i + 1}</dt><dd>{line}</dd></div>)}
              {(['a', 'b', 'c'] as const).map((name) => <div key={name} className={state(name)}><dt>{name}</dt><dd>{machine[name]}</dd></div>)}
            </dl>
          </section>
          <p className={`port ${state('input') ?? ''}`}>Input <code>{machine.a === '–' ? '' : '5  3'}</code></p>
          <p className={`port ${state('output') ?? ''}`}>Output <code>{out ?? ''}</code></p>
        </div>
      )}
    >
      <StepPlayer steps={steps} at={at} onMove={(to) => { setAt(to); if (to === steps.length - 1) onPass(); }} done={<QuickCheckButton />} />
    </Stage>
  );
}
