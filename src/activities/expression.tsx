import { useState } from 'react';
import type { ExpressionLesson } from '../lessons';
import { isOperator, nextOperator, whyNot, workOut } from '../python-order';
import { QuickCheckButton } from '../quick-check';
import { Happening, Stage, type Note } from '../stage';

const opening: Note = { text: 'Which operator goes first? Press it.' };

export function ExpressionActivity({ lesson, onPass }: { lesson: ExpressionLesson; onPass: () => void }) {
  const { order, rounds } = lesson.puzzle;
  const [round, setRound] = useState(0);
  const [lines, setLines] = useState([rounds[0].tokens]);
  const [note, setNote] = useState(opening);
  const now = lines[lines.length - 1];
  const solved = now.length === 1;
  const last = round === rounds.length - 1;

  function start(index: number) {
    setRound(index);
    setLines([rounds[index].tokens]);
    setNote(opening);
  }

  function pick(at: number) {
    if (at !== nextOperator(now)) {
      setNote({ tone: 'warning', text: `Not yet. ${whyNot(now, at)}` });
      return;
    }
    const { tokens, say } = workOut(now, at);
    setLines([...lines, tokens]);
    if (tokens.length > 1) {
      setNote({ text: `${say} What goes next?` });
      return;
    }
    setNote({ tone: 'success', text: `${say} ${rounds[round].after}` });
    if (last) onPass();
  }

  return (
    <Stage
      title="Work it out"
      picture={(
        <div className="expression">
          <ol className="lines">
            {lines.map((tokens, i) => {
              const current = i === lines.length - 1;
              return (
                <li key={i} aria-current={current ? 'step' : undefined}>
                  {tokens.map((token, at) => current && isOperator(token)
                    ? <button type="button" className="operator" key={at} onClick={() => pick(at)}>{token}</button>
                    : <span key={at}>{token}</span>)}
                </li>
              );
            })}
          </ol>
          <div className="order">
            <p>Goes first</p>
            <ol>{order.map((level) => <li key={level}><code>{level}</code></li>)}</ol>
            <p>Goes last</p>
          </div>
        </div>
      )}
    >
      <Happening note={note} count={`Round ${round + 1} of ${rounds.length}`}>
        {solved && (last
          ? <><button type="button" className="button" onClick={() => start(0)}>Start again</button><QuickCheckButton /></>
          : <button type="button" className="button blue" autoFocus onClick={() => start(round + 1)}>Next one</button>)}
      </Happening>
    </Stage>
  );
}
