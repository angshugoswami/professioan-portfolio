/**
 * Each chapter of the page is one shape. Every bead has a place in every shape,
 * so scrolling moves the same beads from one to the next.
 */
export const STAGES = 12;
/** The five skill groups each have a shape, starting here. */
export const SKILLS_STAGE = 5;
export const SKILL_SHAPES = 5;

export const palette = {
  sky: [0.47, 0.74, 0.98],
  periwinkle: [0.5, 0.56, 0.96],
  aqua: [0.5, 0.87, 0.85],
  mist: [0.8, 0.88, 0.97],
  peach: [1, 0.7, 0.58],
} as const;

type Color = keyof typeof palette;
type Bead = [x: number, y: number, z: number, size: number, color: Color];
type Shape = (i: number, n: number) => Bead;

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Repeatable "random" number in 0..1. */
export const rand = (i: number, salt = 0) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const pick = (i: number, colors: Color[]) =>
  colors[Math.floor(rand(i, 9) * colors.length)];
const onSphere = (i: number, n: number, radius: number) => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  return [
    Math.cos(i * GOLDEN) * r * radius,
    y * radius,
    Math.sin(i * GOLDEN) * r * radius,
  ];
};

/** Hello: a calm sea. The shader adds the swell. */
const sea: Shape = (i, n) => {
  const columns = Math.round(Math.sqrt(n * 2));
  const rows = Math.ceil(n / columns);
  const column = i % columns;
  const row = Math.floor(i / columns);
  const x = ((column + (row % 2) * 0.5) / (columns - 1) - 0.5) * 21;
  const z = 5 - (row / (rows - 1)) * 13;
  const color =
    rand(i, 4) > 0.965 ? "peach" : pick(i, ["sky", "periwinkle", "aqua", "mist"]);
  return [x, -2, z, 0.115 + rand(i, 1) * 0.05, color];
};

/** Summary: one sphere. */
const sphere: Shape = (i, n) => {
  const [x, y, z] = onSphere(i, n, 2.35);
  const color = y > 0.9 ? "aqua" : y > -0.7 ? "sky" : "periwinkle";
  return [x, y, z, 0.075 + rand(i, 1) * 0.045, rand(i, 4) > 0.97 ? "peach" : color];
};

/** tese.io: client systems linked to one platform. */
const HUBS = 6;
const network: Shape = (i, n) => {
  const core = Math.floor(n * 0.52);
  const satellites = Math.floor(n * 0.34);
  const hub = i % HUBS;
  const a = (hub / HUBS) * TAU;
  const center = [Math.cos(a) * 2.75, Math.sin(a * 2 + 0.6) * 0.85, Math.sin(a) * 2.75];
  if (i < core) {
    const [x, y, z] = onSphere(i, core, 1.3);
    return [x, y, z, 0.075, pick(i, ["sky", "sky", "periwinkle"])];
  }
  if (i < core + satellites) {
    const each = Math.ceil(satellites / HUBS);
    const [x, y, z] = onSphere(Math.floor((i - core) / HUBS) % each, each, 0.4);
    const color = hub % 3 === 0 ? "peach" : "aqua";
    return [center[0] + x, center[1] + y, center[2] + z, 0.065, color];
  }
  const t = 0.5 + 0.36 * rand(i, 3);
  return [center[0] * t, center[1] * t, center[2] * t, 0.035, "periwinkle"];
};

/** TGB Infotech: a chart standing in space. */
const BAR_HEIGHTS = [0.42, 0.62, 0.5, 0.78, 0.7, 1];
const chart: Shape = (i, n) => {
  const wide = n > 1200 ? 4 : 3;
  const step = n > 1200 ? 0.19 : 0.24;
  const heights: number[] = [];
  for (let row = 0; row < 3; row++) {
    for (const h of BAR_HEIGHTS) heights.push(h * (1 - row * 0.24));
  }
  const total = heights.reduce((a, b) => a + b, 0);
  let bar = 0;
  let start = 0;
  let size = Math.floor((heights[0] / total) * n);
  while (i >= start + size && bar < heights.length - 1) {
    start += size;
    bar++;
    size = Math.floor((heights[bar] / total) * n);
  }
  const k = i - start;
  const column = bar % 6;
  const row = Math.floor(bar / 6);
  const layer = Math.floor(k / (wide * wide));
  const color: Color =
    column === 5 && row === 0 ? "peach" : (["periwinkle", "sky", "aqua"] as const)[row];
  return [
    (column - 2.5) * 0.92 + ((k % wide) - (wide - 1) / 2) * step,
    -1.35 + layer * step,
    (0.9 - row) * 1.05 + ((Math.floor(k / wide) % wide) - (wide - 1) / 2) * step,
    step * 0.47,
    color,
  ];
};

/** Helixa: a double helix. */
const helix: Shape = (i, n) => {
  const turn = (t: number) => t * TAU * 1.9;
  const height = (t: number) => (t - 0.5) * 6;
  if (i < n * 0.76) {
    const strand = i % 2;
    const t = i / (n * 0.76);
    const a = turn(t) + strand * Math.PI;
    const around = i * GOLDEN;
    const out = 1.3 + Math.cos(around) * 0.17;
    return [
      Math.cos(a) * out,
      height(t) + Math.sin(around) * 0.17,
      Math.sin(a) * out,
      0.075 + rand(i, 1) * 0.03,
      strand ? "periwinkle" : "aqua",
    ];
  }
  const rungs = 19;
  const k = i - Math.floor(n * 0.76);
  const rung = k % rungs;
  const each = Math.ceil((n * 0.24) / rungs);
  const t = (rung + 0.5) / rungs;
  const across = ((Math.floor(k / rungs) + 0.5) / each) * 2 - 1;
  const a = turn(t);
  return [
    Math.cos(a) * 1.12 * across,
    height(t),
    Math.sin(a) * 1.12 * across,
    0.05,
    Math.abs(across) < 0.2 ? "peach" : "mist",
  ];
};

/** Finds the bead spacing that lets a shape use as many of its beads as possible. */
function fit(build: (gap: number) => Bead[], n: number): Bead[] {
  let low = 0.05;
  let high = 1;
  for (let i = 0; i < 18; i++) {
    const middle = (low + high) / 2;
    if (build(middle).length > n) low = middle;
    else high = middle;
  }
  const beads = build(high);
  // Any beads left over double up with ones already placed.
  return Array.from({ length: n }, (_, i) => beads[i % beads.length]);
}

/** Fills a flat outline with an even grid of beads, `layers` deep. */
function slab(
  width: number,
  height: number,
  layers: number,
  paint: (x: number, y: number) => { color: Color; z?: number } | null,
): (n: number) => Bead[] {
  return (n) => {
    const build = (gap: number) => {
      const beads: Bead[] = [];
      const columns = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      for (let row = 0; row <= rows; row++) {
        for (let column = 0; column <= columns; column++) {
          const x = (column - columns / 2) * gap;
          const y = (row - rows / 2) * gap;
          const spot = paint(x, y);
          if (!spot) continue;
          for (let layer = 0; layer < layers; layer++) {
            const z = (spot.z ?? 0) + (layer - (layers - 1) / 2) * gap;
            beads.push([x, y, z, gap * 0.48, spot.color]);
          }
        }
      }
      return beads;
    };
    return fit(build, n);
  };
}

const roundedBox = (x: number, y: number, w: number, h: number, r: number) =>
  Math.hypot(
    Math.max(Math.abs(x) - w / 2 + r, 0),
    Math.max(Math.abs(y) - h / 2 + r, 0),
  ) <= r;

const nearLine = (
  x: number,
  y: number,
  [ax, ay, bx, by]: [number, number, number, number],
  width: number,
) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.min(
    Math.max(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0),
    1,
  );
  return Math.hypot(x - ax - t * dx, y - ay - t * dy) <= width;
};

/** Front-end: a browser window with a code symbol standing off the page. */
const CODE: [number, number, number, number][] = [
  [-0.75, 0.35, -1.3, -0.25],
  [-1.3, -0.25, -0.75, -0.85],
  [0.75, 0.35, 1.3, -0.25],
  [1.3, -0.25, 0.75, -0.85],
  [0.28, 0.5, -0.28, -1],
];
const browser = slab(4.4, 3.4, 1, (x, y) => {
  if (!roundedBox(x, y, 4.4, 3.4, 0.35)) return null;
  if (y > 1.12) {
    const dot = [-1.8, -1.45, -1.1].some((cx) => Math.hypot(x - cx, y - 1.4) < 0.13);
    return dot ? { color: "peach", z: 0.12 } : { color: "periwinkle" };
  }
  return CODE.some((line) => nearLine(x, y, line, 0.13))
    ? { color: "sky", z: 0.34 }
    : { color: "mist" };
});

/** Back-end: a database in three drums. */
const database: Shape = (i, n) => {
  const drum = i % 3;
  const k = Math.floor(i / 3);
  const each = Math.floor(n / 3);
  const y = (1 - drum) * 1.3;
  const color = (["aqua", "sky", "periwinkle"] as const)[drum];
  const lid = Math.floor(each * 0.36);
  if (k < lid) {
    const r = Math.sqrt((k + 0.5) / lid) * 1.62;
    return [Math.cos(k * GOLDEN) * r, y + 0.46, Math.sin(k * GOLDEN) * r, 0.085, "mist"];
  }
  const rows = 6;
  const around = Math.ceil((each - lid) / rows);
  const m = k - lid;
  const row = m % rows;
  const a = ((Math.floor(m / rows) + (row % 2) * 0.5) / around) * TAU;
  const light = row === 3 && drum !== 1 && Math.floor(m / rows) % 12 === 0;
  return [
    Math.cos(a) * 1.72,
    y + 0.42 - row * 0.17,
    Math.sin(a) * 1.72,
    0.085,
    light ? "peach" : color,
  ];
};

/** AI: a neural network of three layers. */
const LAYERS = [3, 4, 3];
const NODES = LAYERS.flatMap((size, layer) =>
  Array.from({ length: size }, (_, i) => ({
    layer,
    at: [
      (layer - 1) * 1.85,
      (i - (size - 1) / 2) * 1.18,
      Math.sin(i * 2.1 + layer * 1.4) * 0.55,
    ],
  })),
);
const EDGES = NODES.flatMap((a) =>
  NODES.filter((b) => b.layer === a.layer + 1).map((b) => [a.at, b.at]),
);
const neural: Shape = (i, n) => {
  const inNodes = Math.floor(n * 0.6);
  if (i < inNodes) {
    const node = NODES[i % NODES.length];
    const each = Math.ceil(inNodes / NODES.length);
    const [x, y, z] = onSphere(Math.floor(i / NODES.length), each, 0.38);
    const color = (["aqua", "periwinkle", "peach"] as const)[node.layer];
    return [node.at[0] + x, node.at[1] + y, node.at[2] + z, 0.072, color];
  }
  const k = i - inNodes;
  const [a, b] = EDGES[k % EDGES.length];
  const each = Math.ceil((n - inNodes) / EDGES.length);
  const t = 0.22 + (0.56 * (Math.floor(k / EDGES.length) + 0.5)) / each;
  const at = (j: number) => a[j] + (b[j] - a[j]) * t;
  return [at(0), at(1), at(2), 0.034, "sky"];
};

/** Client-facing: two speech bubbles in conversation. */
const conversation = slab(4.6, 3.9, 1, (x, y) => {
  const front = { x: x - 0.75, y: y + 0.8 };
  const back = { x: x + 0.75, y: y - 0.75 };
  if (
    roundedBox(front.x, front.y, 3, 1.55, 0.6) ||
    (front.x > 0.6 &&
      front.x < 1.2 &&
      front.y < 0 &&
      front.y > -1.15 + (1.2 - front.x) * 0.7)
  ) {
    const dot = [-0.65, 0, 0.65].some((cx) => Math.hypot(front.x - cx, front.y) < 0.17);
    return { color: dot ? "mist" : "peach", z: dot ? 0.62 : 0.5 };
  }
  if (
    roundedBox(back.x, back.y, 3, 1.75, 0.6) ||
    (back.x < -0.6 &&
      back.x > -1.2 &&
      back.y < 0 &&
      back.y > -1.25 + (back.x + 1.2) * 0.7)
  ) {
    const text = nearLine(back.x, back.y, [-0.95, 0.38, 0.95, 0.38], 0.08);
    return { color: text ? "mist" : "sky", z: text ? -0.38 : -0.5 };
  }
  return null;
});

/** Tools: a gear, built from rings so that its edges stay round. */
const gear = (n: number) =>
  fit((gap) => {
    const beads: Bead[] = [];
    const rings = Math.floor(1.5 / gap);
    for (let ring = 0; ring <= rings; ring++) {
      const r = 0.68 + (ring / rings) * 1.5;
      const around = Math.round((TAU * r) / gap);
      const color: Color = r < 0.95 ? "peach" : r < 1.45 ? "aqua" : "periwinkle";
      for (let k = 0; k < around; k++) {
        const a = (k / around) * TAU;
        if (r > 1.72 && Math.cos(a * 9) < 0.1) continue;
        for (const layer of [-1, 0, 1]) {
          beads.push([Math.cos(a) * r, Math.sin(a) * r, layer * gap, gap * 0.48, color]);
        }
      }
    }
    return beads;
  }, n);

/** Education: a graduation cap with its tassel. */
const cap: Shape = (i, n) => {
  // Tipped towards the reader so the top of the board shows.
  const tip = (x: number, y: number, z: number, size: number, color: Color): Bead => {
    const c = Math.cos(0.42);
    const s = Math.sin(0.42);
    return [x, y * c - z * s, y * s + z * c, size, color];
  };
  const side = Math.floor(Math.sqrt(n * 0.5));
  const board = side * side;
  if (i < board) {
    const gap = 3.9 / (side - 1);
    const u = (i % side) * gap - 1.95;
    const v = Math.floor(i / side) * gap - 1.95;
    const edge = Math.max(Math.abs(u), Math.abs(v)) > 1.95 - gap * 0.6;
    // Turned 45 degrees, so a corner points at the reader.
    const x = (u - v) * Math.SQRT1_2;
    const z = (u + v) * Math.SQRT1_2;
    return tip(x, 0.75, z, gap * 0.48, edge ? "periwinkle" : "sky");
  }
  const rest = n - board;
  const k = i - board;
  const crown = Math.floor(rest * 0.68);
  if (k < crown) {
    const rows = n > 1200 ? 9 : 6;
    const around = Math.ceil(crown / rows);
    const row = k % rows;
    const a = ((Math.floor(k / rows) + (row % 2) * 0.5) / around) * TAU;
    const drop = row / (rows - 1);
    const radius = 1.42 - drop * 0.08;
    const y = 0.55 - drop * 1.45;
    const color = row === rows - 1 ? "aqua" : "periwinkle";
    return tip(Math.cos(a) * radius, y, Math.sin(a) * radius, 0.088, color);
  }
  // Tassel: from the button, across the board, over the right-hand corner and down.
  const m = k - crown;
  const count = rest - crown;
  const cord = Math.floor(count * 0.42);
  if (m < cord) {
    const t = m / cord;
    const across = Math.min(t / 0.6, 1);
    const down = Math.max((t - 0.6) / 0.4, 0);
    const button = t < 0.02 ? 0.2 : 0.055;
    return tip(across * 2.82, 0.9 - down * 1.1, down * 0.1, button, "peach");
  }
  const f = (m - cord) / (count - cord);
  const strand = m * GOLDEN;
  const spread = 0.1 + f * 0.17;
  return tip(
    2.82 + Math.cos(strand) * spread,
    -0.2 - f * 1.05,
    0.1 + Math.sin(strand) * spread,
    0.062,
    "peach",
  );
};

/** Contact: a paper plane with its trail. */
const NOSE = [2.7, 1.2, 0.3];
const LEFT = [-2, 0.75, 1.9];
const RIGHT = [-1.3, 1.5, -2];
const SPINE = [-1.5, 0.35, 0.1];
const KEEL = [-1.2, -0.75, 0.35];
const plane: Shape = (i, n) => {
  const body = Math.floor(n * 0.92);
  if (i >= body) {
    const t = (i - body) / (n - body);
    return [
      -1.8 - t * 1.1,
      -0.35 - Math.sin(t * 5) * 0.55 - t * 0.9,
      0.2 + Math.cos(t * 6) * 0.3,
      0.05 * (1 - t * 0.6),
      "peach",
    ];
  }
  // Evenly spread points over three triangles.
  let u = (i * 0.7548776662) % 1;
  let v = (i * 0.569840291) % 1;
  if (u + v > 1) {
    u = 1 - u;
    v = 1 - v;
  }
  const part = i % 5;
  const [b, c, color]: [number[], number[], Color] =
    part < 2
      ? [LEFT, SPINE, "sky"]
      : part < 4
        ? [RIGHT, SPINE, "aqua"]
        : [KEEL, SPINE, "periwinkle"];
  const at = (k: number) => NOSE[k] + (b[k] - NOSE[k]) * u + (c[k] - NOSE[k]) * v;
  return [at(0), at(1), at(2), 0.075, color];
};

const each =
  (shape: Shape) =>
  (n: number): Bead[] =>
    Array.from({ length: n }, (_, i) => shape(i, n));

const shapes = [
  each(sea),
  each(sphere),
  each(network),
  each(chart),
  each(helix),
  browser,
  each(database),
  each(neural),
  conversation,
  gear,
  each(cap),
  each(plane),
];

/** Position + size and colour of every bead in every shape, as texture data. */
export function buildFormations(count: number) {
  const places = new Float32Array(count * STAGES * 4);
  const colors = new Float32Array(count * STAGES * 4);
  shapes.forEach((shape, stage) => {
    shape(count).forEach(([x, y, z, size, color], i) => {
      const at = (stage * count + i) * 4;
      places.set([x, y, z, size], at);
      colors.set([...palette[color], 1], at);
    });
  });
  return { places, colors };
}
