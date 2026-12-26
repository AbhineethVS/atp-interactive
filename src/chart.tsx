import type { Chart, Shape, Side } from './lessons';

type Node = Chart['nodes'][number];

export const shapeNames: Record<Shape, string> = {
  oval: 'Oval', slanted: 'Slanted box', box: 'Rectangle', diamond: 'Diamond', hexagon: 'Hexagon', module: 'Box with double sides', circle: 'Circle', pentagon: 'Pentagon',
};

const sizes: Record<Shape, [width: number, height: number]> = {
  oval: [92, 34], slanted: [168, 38], box: [140, 38], diamond: [184, 72], hexagon: [150, 40], module: [140, 40], circle: [44, 44], pentagon: [48, 46],
};

/** Half the width and height. Long text makes a shape wider. */
function halves(shape: Shape, text: string) {
  const [width, height] = sizes[shape];
  const room = shape === 'diamond' ? text.length * 8 + 70 : shape === 'slanted' ? text.length * 7.6 + 38 : text.length * 7.6 + 20;
  return [Math.max(width, shape === 'circle' || shape === 'pentagon' ? 0 : room) / 2, height / 2];
}

/** The outline of a shape around its centre. */
export function outline(shape: Shape, text = ''): string {
  const [w, h] = halves(shape, text);
  switch (shape) {
    case 'oval': return `M${h - w} ${-h}H${w - h}a${h} ${h} 0 0 1 0 ${2 * h}H${h - w}a${h} ${h} 0 0 1 0 ${-2 * h}z`;
    case 'slanted': return `M${16 - w} ${-h}H${w}L${w - 16} ${h}H${-w}z`;
    case 'box': return `M${-w} ${-h}H${w}V${h}H${-w}z`;
    case 'diamond': return `M0 ${-h}L${w} 0L0 ${h}L${-w} 0z`;
    case 'hexagon': return `M${18 - w} ${-h}H${w - 18}L${w} 0L${w - 18} ${h}H${18 - w}L${-w} 0z`;
    case 'module': return `M${-w} ${-h}H${w}V${h}H${-w}zM${12 - w} ${-h}V${h}M${w - 12} ${-h}V${h}`;
    case 'circle': return `M${-w} 0a${w} ${w} 0 1 1 ${2 * w} 0a${w} ${w} 0 1 1 ${-2 * w} 0z`;
    case 'pentagon': return `M${-w} ${-h}H${w}V${h - 16}L0 ${h}L${-w} ${h - 16}z`;
  }
}

/** A small picture of a shape, for buttons. */
export function ShapeIcon({ shape, width = 34 }: { shape: Shape; width?: number }) {
  const [w, h] = sizes[shape];
  const box = Math.max(w, 60);
  return <svg className="shape-icon" width={width} height={width * ((h + 6) / (box + 6))} viewBox={`${-box / 2 - 3} ${-h / 2 - 3} ${box + 6} ${h + 6}`} aria-hidden="true"><path d={outline(shape)} /></svg>;
}

function sideOf({ shape, x, y, text }: Node, side: Side): [number, number] {
  const [w, h] = halves(shape, text);
  const inset = shape === 'slanted' ? 8 : 0;
  return side === 'top' ? [x, y - h] : side === 'bottom' ? [x, y + h] : side === 'left' ? [x - w + inset, y] : [x + w - inset, y];
}

function route(chart: Chart, { from, to, out = 'bottom', in: into = 'top', via }: Chart['edges'][number]) {
  const [x1, y1] = sideOf(chart.nodes.find(({ id }) => id === from)!, out);
  const [x2, y2] = sideOf(chart.nodes.find(({ id }) => id === to)!, into);
  if (via !== undefined) return { x1, y1, path: `M${x1} ${y1}H${via}V${y2}H${x2}` };
  const sideways = out === 'left' || out === 'right';
  // A last piece of no length would turn the arrowhead the wrong way.
  if (x1 === x2) return { x1, y1, path: `M${x1} ${y1}V${y2}` };
  if (y1 === y2) return { x1, y1, path: `M${x1} ${y1}H${x2}` };
  return { x1, y1, path: sideways ? `M${x1} ${y1}H${x2}V${y2}` : `M${x1} ${y1}V${y2}H${x2}` };
}

type Props = {
  chart: Chart;
  /** The shapes passed so far, in order. The last one is where we are now. */
  path?: string[];
  /** While building: how many shapes are in place. */
  placed?: number;
};

export function FlowChart({ chart, path = [], placed }: Props) {
  const now = path[path.length - 1];
  const building = placed !== undefined;
  const xs = chart.nodes.flatMap((node) => [sideOf(node, 'left')[0] - 8, sideOf(node, 'right')[0] + 8]).concat(chart.edges.flatMap(({ via }) => via ?? []));
  const ys = chart.nodes.flatMap((node) => [sideOf(node, 'top')[1], sideOf(node, 'bottom')[1]]);
  const [left, top] = [Math.min(...xs) - 4, Math.min(...ys) - 4];
  const [width, height] = [Math.max(...xs) + 4 - left, Math.max(...ys) + 4 - top];
  const nameOf = (id: string) => chart.nodes.find((node) => node.id === id)!.text;
  const visible = building ? chart.nodes.slice(0, placed) : chart.nodes;
  const label = visible.length
    ? `Flowchart. ${visible.map(({ id, shape, text }) => `${shapeNames[shape]}: ${text}${building ? '' : chart.edges.filter(({ from }) => from === id).map(({ to, label: name }) => `${name ? `, ${name} goes to ` : ', then '}${nameOf(to)}`).join('')}`).join('. ')}.`
    : 'An empty flowchart';

  return (
    <svg className="flow-chart" width={width} height={height} viewBox={`${left} ${top} ${width} ${height}`} role="img" aria-label={label}>
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l8 4-8 4z" fill="context-stroke" /></marker>
      </defs>
      {chart.edges.map((edge) => {
        const { x1, y1, path: line } = route(chart, edge);
        const used = path.some((id, i) => id === edge.from && path[i + 1] === edge.to);
        const sideways = edge.out === 'left' || edge.out === 'right';
        return (
          <g key={`${edge.from} ${edge.to} ${edge.label}`}>
            <path d={line} className={used ? 'arrow used' : 'arrow'} markerEnd="url(#arrow)" />
            {edge.label && <text className="branch" x={sideways ? x1 + (edge.out === 'left' ? -18 : 18) : x1 + 22} y={sideways ? y1 - 10 : y1 + 12}>{edge.label}</text>}
          </g>
        );
      })}
      {chart.nodes.map(({ id, shape, x, y, text }, i) => {
        const state = building ? (i < placed ? 'visited' : i === placed ? 'next' : 'empty') : id === now ? 'now' : path.includes(id) ? 'visited' : '';
        return (
          <g key={id} className={`shape ${state}`} transform={`translate(${x} ${y})`}>
            <path d={outline(shape, text)} />
            <text>{building && i >= placed ? (i === placed ? '?' : '') : text}</text>
          </g>
        );
      })}
    </svg>
  );
}
