import { useEffect, useRef } from 'react';

// A small pixel picture of the backwaters at sunset, drawn in code. The buildings sort themselves by height.

const count = 12;
const colours = ['#020617', '#050d2b', '#0a1640', '#141d57', '#2b2569', '#4f2b74', '#823673', '#b94a66', '#e87453', '#fbab56'];
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + .5) / 16);
const boat = [
  '.......rrrrrrrrrrr........',
  '....rrrrrrrrrrrrrrrrr.....',
  '...rrrrrrrrrrrrrrrrrrrr...',
  '...rwwrrwwrrwwrrwwrrwwr...',
  'h..bwwbbwwbbwwbbwwbbwwb..h',
  'hhhhhhhhhhhhhhhhhhhhhhhhhh',
  '.hhhhhhhhhhhhhhhhhhhhhhhh.',
  '...hhhhhhhhhhhhhhhhhhhh...',
];
const boatColours: Record<string, string> = { r: '#a0673a', w: '#fde68a', b: '#4a2c1c', h: '#0b0a1a' };

/** A fixed random number from 0 to 1 for each n. */
const chance = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function shuffled() {
  const order = Array.from({ length: count }, (_, i) => i + 1);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Insertion sort, one swap at a time. */
function* swaps(order: number[]) {
  for (let i = 1; i < count; i++) {
    for (let j = i; j > 0 && order[j - 1] > order[j]; j--) {
      [order[j - 1], order[j]] = [order[j], order[j - 1]];
      yield [order[j - 1], order[j]];
    }
  }
}

function start(canvas: HTMLCanvasElement, still: boolean) {
  const pen = canvas.getContext('2d')!;
  const back = document.createElement('canvas');
  let [w, h, shore, left, step] = [0, 0, 0, 0, 0];
  /** On a small screen the picture is below the text, not beside it. */
  let big = true;
  let order = still ? Array.from({ length: count }, (_, i) => i + 1) : shuffled();
  let sorting = swaps(order);
  let active: number[] = [];
  let sortedAt = still ? 0 : -1;
  let places: number[] = [];

  /** The sky and the hills do not move, so they are drawn once. */
  function drawBack() {
    back.width = w;
    back.height = h;
    const paint = back.getContext('2d')!;
    const image = paint.createImageData(w, h);
    const palette = colours.map(rgb);
    const sun = { x: Math.round(w * (big ? .74 : .5)), y: shore - (big ? 17 : 12), r: big ? 29 : 19 };
    for (let y = 0; y < shore; y++) {
      for (let x = 0; x < w; x++) {
        const far = Math.hypot((x - sun.x) / (big ? 2.1 : 1.5), (y - sun.y) * 1.25) / (shore * 1.02);
        const level = Math.max(0, Math.min(colours.length - 1.01, (1 - far) * 9.6));
        let colour = palette[Math.floor(level + bayer[(y % 4) * 4 + x % 4])];
        if (Math.hypot(x - sun.x, y - sun.y) < sun.r) colour = [255, 226, 138];
        image.data.set([...colour, 255], (y * w + x) * 4);
      }
    }
    paint.putImageData(image, 0, 0);
    for (const [colour, base, size, seed] of [['#3a2a63', 15, 9, 1], ['#1a1b4a', 8, 6, 5]] as const) {
      paint.fillStyle = colour;
      for (let x = 0; x < w; x++) {
        const top = base + Math.sin(x / 31 + seed) * size + Math.sin(x / 13 + seed * 2) * size / 3 + Math.sin(x / 5) * .8;
        if (top > 0) paint.fillRect(x, Math.round(shore - top), 1, Math.ceil(top) + 1);
      }
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    big = box.width > 790;
    const size = big ? 4 : 3;
    w = Math.ceil(box.width / size);
    h = Math.ceil(box.height / size);
    canvas.width = w;
    canvas.height = h;
    shore = big ? Math.round(h * .74) : h - 24;
    const [from, to] = big ? [.51, .87] : [.03, .8];
    left = Math.round(w * from);
    step = Math.floor(w * (to - from) / count);
    places = order.map((_, i) => order.indexOf(i + 1));
    drawBack();
  }

  function building(size: number, now: number) {
    const x = left + Math.round(places[size - 1] * step);
    const wide = step - 2;
    const tall = 7 + Math.round(size * Math.min(big ? 5.2 : 4, (shore - 24) / count));
    const top = shore - tall;
    const moving = active.includes(size);
    pen.fillStyle = moving ? '#1d4ed8' : '#0a1030';
    pen.fillRect(x, top, wide, tall);
    pen.fillStyle = moving ? '#60a5fa' : '#27306b';
    pen.fillRect(x, top, wide, 1);
    pen.fillRect(x, top, 1, tall);
    for (let y = top + 3, floor = 0; y < shore - 3; y += 4, floor++) {
      for (let k = wide < 5 ? 1 : 2, room = 0; k + 2 <= wide - 1; k += 3, room++) {
        const seed = size * 97 + floor * 13 + room;
        const on = moving || chance(seed + Math.floor(now / 4000 + chance(seed) * 9)) > .38;
        pen.fillStyle = on ? (moving ? '#fef9c3' : sortedAt >= 0 ? '#a3e635' : '#facc15') : '#1b2350';
        pen.fillRect(x + k, y, 2, 2);
      }
    }
  }

  function palm(x: number, base: number, tall: number, lean: number, now: number) {
    pen.fillStyle = '#02040f';
    const sway = still ? 0 : Math.sin(now / 1400 + x) * 1.2;
    let [topX, topY] = [x, base];
    for (let s = 0; s <= tall; s++) {
      const part = s / tall;
      topX = x + lean * part * part + sway * part;
      topY = base - s;
      pen.fillRect(Math.round(topX), topY, part < .4 ? 4 : 3, 1);
    }
    const long = tall * .36;
    for (const [angle, reach] of [[-2.95, 1], [-2.5, 1.1], [-2, .9], [-1.2, .8], [-.65, 1.1], [-.2, 1], [.35, .75], [2.8, .75]]) {
      for (let s = 0; s < long * reach; s += .7) {
        const part = s / (long * reach);
        const fx = topX + 1 + Math.cos(angle) * s + sway * part;
        const fy = topY + Math.sin(angle) * s + part * part * long * .55;
        // Every second leaflet is shorter, so the edge looks like leaves.
        const leaf = Math.sin(Math.min(1, part * 1.15 + .12) * Math.PI) * 6;
        pen.fillRect(Math.round(fx), Math.round(fy), 1, 1 + Math.round(leaf * (Math.round(fx) % 2 ? 1 : .55)));
      }
    }
    pen.fillRect(Math.round(topX) - 1, topY + 1, 5, 3);
  }

  function draw(now: number) {
    pen.drawImage(back, 0, 0);
    for (let i = 0; i < w / 4; i++) {
      const [x, y] = [Math.floor(chance(i) * w), Math.floor(chance(i + 500) ** 1.4 * shore * .72)];
      const light = still ? .7 : .45 + .45 * Math.sin(now / 900 + i * 2.4);
      pen.fillStyle = `rgba(226, 232, 255, ${light * (1 - y / shore)})`;
      pen.fillRect(x, y, 1, 1);
      if (i % 11 === 0) { pen.fillRect(x - 1, y, 3, 1); pen.fillRect(x, y - 1, 1, 3); }
    }
    pen.fillStyle = '#070b22';
    pen.fillRect(0, shore - 2, w, 2);
    for (let size = 1; size <= count; size++) if (!active.includes(size)) building(size, now);
    for (const size of active) building(size, now);

    // The water is the picture above it, upside down, with waves.
    pen.fillStyle = '#050a22';
    pen.fillRect(0, shore, w, h - shore);
    for (let y = shore; y < h; y++) {
      const deep = y - shore;
      const wave = Math.round(Math.sin(deep * 1.1 + now / 420) * (.6 + deep / 9));
      pen.drawImage(canvas, 0, Math.max(0, shore - 1 - Math.round(deep * 1.7)), w, 1, wave, y, w, 1);
    }
    pen.fillStyle = 'rgba(4, 9, 34, .5)';
    pen.fillRect(0, shore, w, h - shore);
    for (let i = 0; i < 46; i++) {
      const y = shore + 1 + Math.floor(chance(i + 40) * (h - shore));
      const light = Math.sin(now / 700 + i * 1.9);
      if (light < .1) continue;
      pen.fillStyle = `rgba(253, 186, 116, ${light * .42})`;
      const centre = w * (big ? .74 : .5);
      pen.fillRect(Math.round(centre + (chance(i + 80) - .5) * (20 + (y - shore) * 3)), y, 3 + Math.floor(chance(i) * 6), 1);
    }

    const at = w + 30 - Math.round((now / 260 + w * .35) % (w + 60));
    const deck = shore + (big ? 5 : 3) + (Math.sin(now / 900) > 0 ? 1 : 0);
    boat.forEach((row, y) => [...row].forEach((key, x) => {
      if (!boatColours[key]) return;
      pen.fillStyle = boatColours[key];
      pen.fillRect(at + x, deck + y, 1, 1);
    }));
    pen.fillStyle = 'rgba(253, 230, 138, .28)';
    for (let i = 0; i < 5; i++) pen.fillRect(at + 5 + i * 4 + (Math.sin(now / 400 + i) > 0 ? 1 : 0), deck + 10, 2, 2);

    if (big) {
      palm(w - 20, h, Math.round(h * .7), -9, now);
      palm(w - 8, h, Math.round(h * .44), 3, now);
    } else palm(w - 10, h, h - shore + 70, -7, now);
    const land = big ? 58 : 34;
    pen.fillStyle = '#02040f';
    for (let x = w - land; x < w; x++) {
      const tall = Math.round(((x - w + land) / land) ** 1.5 * 9 + chance(x) * 3);
      pen.fillRect(x, h - tall, 1, tall);
    }
  }

  let [frame, drawn, moved] = [0, 0, 0];
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - drawn < 66) return;
    drawn = now;
    if (sortedAt >= 0 && now - sortedAt > 9000) {
      order = shuffled();
      sorting = swaps(order);
      sortedAt = -1;
    } else if (sortedAt < 0 && now - moved > 330) {
      moved = now;
      const next = sorting.next();
      active = next.value ?? [];
      if (next.done) sortedAt = now;
    }
    for (let i = 0; i < count; i++) {
      const gap = order.indexOf(i + 1) - places[i];
      places[i] = Math.abs(gap) < .06 ? order.indexOf(i + 1) : places[i] + gap * .42;
    }
    draw(now);
  }

  const sizes = new ResizeObserver(() => { resize(); draw(drawn); });
  sizes.observe(canvas);
  // It rests when nobody can see it.
  const seen = new IntersectionObserver(([{ isIntersecting }]) => {
    cancelAnimationFrame(frame);
    if (isIntersecting && !still) frame = requestAnimationFrame(tick);
  });
  seen.observe(canvas);
  return () => { cancelAnimationFrame(frame); sizes.disconnect(); seen.disconnect(); };
}

export function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => start(canvas.current!, matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  return <canvas className="hero-scene" ref={canvas} aria-hidden="true" />;
}
