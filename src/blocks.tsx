import { FlowChart } from './chart';
import type { Block } from './exam';
import { Rich } from './rich';

const Code = ({ children }: { children: string }) => <div className="code-block"><pre><code>{children}</code></pre></div>;

function One({ block }: { block: Block }) {
  if (typeof block === 'string') return <p><Rich>{block}</Rich></p>;
  if ('list' in block) return <ul className="learned">{block.list.map((text) => <li key={text}><Rich>{text}</Rich></li>)}</ul>;
  if ('steps' in block) return <ol className="points">{block.steps.map((text) => <li key={text}><Rich>{text}</Rich></li>)}</ol>;
  if ('chart' in block) return <div className="chart-box"><FlowChart chart={block.chart} /></div>;
  if ('pseudo' in block) return <Code>{block.pseudo}</Code>;
  if ('python' in block) {
    return (
      <>
        <Code>{block.python}</Code>
        {block.shows && (
          <>
            <p className="label">{block.input ? `Output when the user types ${block.input.split('\n').join(', ')}` : 'Output'}</p>
            <Code>{block.shows}</Code>
          </>
        )}
      </>
    );
  }
  const [head, ...rows] = block.table;
  return (
    <div className="table-box" tabIndex={0} role="group" aria-label="Table">
      <table className="grid">
        <thead><tr>{head.map((text, i) => <th key={i} scope="col"><Rich>{text}</Rich></th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((text, k) => <td key={k}><Rich>{text}</Rich></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export const Blocks = ({ blocks }: { blocks: readonly Block[] }) => blocks.map((block, i) => <One key={i} block={block} />);
