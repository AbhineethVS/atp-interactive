import { useState } from 'react';
import { QuickCheckButton } from '../quick-check';
import { Stage } from '../stage';
import { StepPlayer, type Step } from '../step-player';

// In the order they happen. We fill in the times from the bottom up.
const rows = [
  { time: '7:30', event: 'Wake up' },
  { time: '8:00', event: 'Start breakfast', gap: 'Get ready: 30 minutes' },
  { time: '8:20', event: 'Catch the bus', gap: 'Eat breakfast: 20 minutes' },
  { time: '9:00', event: 'Class starts', gap: 'Bus ride: 40 minutes' },
];

type TimeStep = Step & { known: number; now: number };

/** `known` is the first row whose time we have worked out. */
const steps: TimeStep[] = [
  { known: 3, now: 3, say: 'We know the end: class starts at **9:00**. So we start there and go up.' },
  { known: 3, now: 2, say: 'The bus ride comes just before class. It takes 40 minutes.', ask: { prompt: 'When must you catch the bus?', options: ['8:20', '8:40', '9:40'], answer: '8:20', hint: 'Go back 40 minutes from 9:00.' } },
  { known: 2, now: 2, say: '40 minutes before 9:00 is **8:20**. One step is undone.' },
  { known: 2, now: 1, say: 'Before the bus, you eat breakfast. It takes 20 minutes.', ask: { prompt: 'When must breakfast start?', options: ['8:40', '8:10', '8:00'], answer: '8:00', hint: 'Go back 20 minutes from 8:20.' } },
  { known: 1, now: 1, say: '20 minutes before 8:20 is **8:00**.' },
  { known: 1, now: 0, say: 'Before breakfast, you get ready. It takes 30 minutes.', ask: { prompt: 'When must you wake up?', options: ['7:30', '7:50', '8:30'], answer: '7:30', hint: 'Go back 30 minutes from 8:00.' } },
  { known: 0, now: 0, say: 'You must wake up at **7:30**. Now go forwards to check: 7:30, 8:00, 8:20, 9:00. It works!' },
];

export function BackwardsActivity({ onPass }: { onPass: () => void }) {
  const [at, setAt] = useState(0);
  const { known, now } = steps[at];

  return (
    <Stage
      asks
      title="When to wake up"
      picture={(
        <ol className="timeline">
          {rows.map(({ time, event, gap }, i) => (
            <li key={event} aria-current={i === now ? 'step' : undefined}>
              {gap && <span className="gap">{gap}</span>}
              <strong className={i >= known ? undefined : 'unknown'}>{i >= known ? time : '?'}</strong>
              <span>{event}</span>
            </li>
          ))}
        </ol>
      )}
    >
      <StepPlayer steps={steps} at={at} onMove={(to) => { setAt(to); if (to === steps.length - 1) onPass(); }} done={<QuickCheckButton />} />
    </Stage>
  );
}
