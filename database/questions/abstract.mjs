// Abstract reasoning (figure) questions, drawn as SVG.
//
// Every puzzle is generated from a rule — rotation, counting, a cell moving round a grid, two features
// changing at once, an odd one out, or a figure analogy — so the answer follows from the rule itself.
// Each item lists its option figures with the correct one first; the build shuffles them, stores the
// pictures as data URIs, and stops if two choices in a question would look the same.

const FRAME = 80; // each figure is drawn in an 80 x 80 box
const GAP = 14;
const INK = '#1b2333';
const SHADE = '#7d8799';

// ---- seeded randomness, so the build always produces the same figures -----------------------------
let seed = 7341;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rand() * a.length)];
const int = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));

// ---- drawing --------------------------------------------------------------------------------------
const box = (inner) => `<rect x="1" y="1" width="${FRAME - 2}" height="${FRAME - 2}" rx="6" fill="#fff" stroke="#c8ced9" stroke-width="1.5"/>${inner}`;
const svg = (width, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${FRAME}" viewBox="0 0 ${width} ${FRAME}">${body}</svg>`;
const uri = (s) => 'data:image/svg+xml;utf8,' + encodeURIComponent(s);

// Two shapes with no mirror or rotational symmetry, so every rotation and its mirror image look different.
const SHAPES = {
  flag: `<line x1="40" y1="64" x2="40" y2="16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M40 16 L62 24 L40 32 Z" fill="${INK}"/><line x1="30" y1="64" x2="50" y2="64" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  key: `<line x1="40" y1="62" x2="40" y2="20" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><line x1="40" y1="20" x2="56" y2="20" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="62" r="6" fill="${INK}"/><line x1="40" y1="38" x2="50" y2="38" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
};
const turned = (shape, angle, mirror = false) =>
  `<g transform="rotate(${angle} 40 40)${mirror ? ' translate(80 0) scale(-1 1)' : ''}">${SHAPES[shape]}</g>`;

const dots = (n, kind) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = 16 + (i % 4) * 16, y = 22 + Math.floor(i / 4) * 18;
    out += kind === 'square'
      ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${INK}"/>`
      : `<circle cx="${x}" cy="${y}" r="5.5" fill="${INK}"/>`;
  }
  return out;
};

// 3 x 3 grid with one shaded cell; RING lists the eight border cells clockwise from the top-left.
const RING = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0]];
const grid = ([r, c], mark) => {
  let out = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const on = i === r && j === c;
    out += `<rect x="${13 + j * 18}" y="${13 + i * 18}" width="18" height="18" fill="${on ? (mark === 'dark' ? INK : SHADE) : '#fff'}" stroke="${INK}" stroke-width="1.5"/>`;
  }
  return out;
};

// A dot in one corner plus 1–6 short lines in the middle.
const CORNERS = [[17, 17], [63, 17], [63, 63], [17, 63]]; // clockwise from top-left
const cornerLines = (corner, lines) => {
  const [cx, cy] = CORNERS[corner];
  let out = `<circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
  const width = (lines - 1) * 7;
  for (let i = 0; i < lines; i++) {
    const x = 40 - width / 2 + i * 7;
    out += `<line x1="${x}" y1="30" x2="${x}" y2="50" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return out;
};

const polygon = (n, filled) => {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    pts.push(`${(40 + 26 * Math.cos(a)).toFixed(1)},${(40 + 26 * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${filled ? INK : '#fff'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
};

// Figures in a row, ending with a question mark: [f1][f2][f3][f4][?]
const series = (frames) => {
  const all = [...frames.map(box), box(`<text x="40" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="${INK}">?</text>`)];
  const width = all.length * FRAME + (all.length - 1) * GAP;
  return svg(width, all.map((f, i) => `<g transform="translate(${i * (FRAME + GAP)} 0)">${f}</g>`).join(''));
};

// [A] → [B]   [C] → [?]
const analogyStrip = (a, b, c) => {
  const arrow = (x) => `<path d="M${x} 40 h16 m-6 -6 l6 6 l-6 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const at = (x, f) => `<g transform="translate(${x} 0)">${box(f)}</g>`;
  const q = `<text x="40" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="${INK}">?</text>`;
  const body = at(0, a) + arrow(FRAME + 6) + at(FRAME + 30, b)
    + `<text x="${2 * FRAME + 52}" y="48" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="${INK}">::</text>`
    + at(2 * FRAME + 74, c) + arrow(3 * FRAME + 80) + at(3 * FRAME + 104, q);
  return svg(4 * FRAME + 104, body);
};

const option = (inner) => svg(FRAME, box(inner));
const NEXT = 'Which figure comes next in the series?';

// ---- puzzle types ---------------------------------------------------------------------------------
function rotation() {
  const shape = pick(Object.keys(SHAPES));
  const step = pick([45, 90, -90, 135, -45]);
  const start = pick([0, 45, 90, 180, 270]);
  const at = (k) => (((start + k * step) % 360) + 360) % 360;
  const answer = at(4);
  const options = [
    turned(shape, answer),
    turned(shape, at(5)), // one step too far
    turned(shape, (answer + 180) % 360),
    turned(shape, answer, true), // mirror image
  ];
  return { stem: NEXT, img: series([0, 1, 2, 3].map((k) => turned(shape, at(k)))), options,
    note: `The figure turns ${Math.abs(step)}° ${step > 0 ? 'clockwise' : 'counterclockwise'} each time.` };
}

function counting() {
  const kind = pick(['circle', 'square']);
  const step = pick([1, 2]);
  const start = step === 1 ? int(1, 5) : int(1, 3);
  const answer = start + 4 * step;
  const wrong = [answer - 1, answer + 1, answer - step - 1, answer + step + 1, answer - 2]
    .filter((n) => n >= 1 && n <= 12 && n !== answer);
  const distractors = [...new Set(wrong)].slice(0, 3);
  return { stem: NEXT, img: series([0, 1, 2, 3].map((k) => dots(start + k * step, kind))),
    options: [dots(answer, kind), ...distractors.map((n) => dots(n, kind))],
    note: `The number of ${kind}s goes up by ${step} each time, so the next figure has ${answer}.` };
}

function movingCell() {
  const step = pick([1, 2, 3, -1]);
  const start = int(0, 7);
  const mark = pick(['dark', 'light']);
  const at = (k) => RING[(((start + k * step) % 8) + 8) % 8];
  const answer = at(4);
  const others = [at(5), at(3), [1, 1], RING[(RING.indexOf(answer) + 4) % 8]]
    .filter((p, i, a) => (p[0] !== answer[0] || p[1] !== answer[1]) && a.findIndex((x) => x[0] === p[0] && x[1] === p[1]) === i)
    .slice(0, 3);
  return { stem: NEXT, img: series([0, 1, 2, 3].map((k) => grid(at(k), mark))),
    options: [grid(answer, mark), ...others.map((p) => grid(p, mark))],
    note: `The shaded square moves ${Math.abs(step)} place${Math.abs(step) > 1 ? 's' : ''} ${step > 0 ? 'clockwise' : 'counterclockwise'} around the edge each time.` };
}

function twoFeatures() {
  const dir = pick([1, -1]);
  const start = int(0, 3);
  const lines0 = pick([1, 2]);
  const corner = (k) => (((start + k * dir) % 4) + 4) % 4;
  const answerCorner = corner(4), answerLines = lines0 + 4;
  return { stem: NEXT, img: series([0, 1, 2, 3].map((k) => cornerLines(corner(k), lines0 + k))),
    options: [
      cornerLines(answerCorner, answerLines),
      cornerLines(answerCorner, answerLines - 1),
      cornerLines(corner(5), answerLines),
      cornerLines(corner(3), answerLines),
    ],
    note: `Two things change: the dot moves one corner ${dir > 0 ? 'clockwise' : 'counterclockwise'}, and one line is added each time.` };
}

function oddOneOut() {
  const shape = pick(Object.keys(SHAPES));
  // Four different directions out of eight (every 45°), so the sets vary from question to question.
  const angles = [0, 45, 90, 135, 180, 225, 270, 315].sort(() => rand() - 0.5).slice(0, 4);
  return { stem: 'Three of these figures are the same shape turned in different directions. Which figure does NOT belong?',
    options: [turned(shape, angles[0], true), turned(shape, angles[1]), turned(shape, angles[2]), turned(shape, angles[3])],
    note: 'The odd one is a mirror image; it cannot be made by turning the others.' };
}

function figureAnalogy() {
  const kind = pick(['side', 'turn', 'fill']);
  if (kind === 'side') {
    const a = int(3, 5), c = int(3, 6);
    if (c === a) return figureAnalogy();
    return { stem: 'Which figure completes the second pair in the same way as the first pair?',
      img: analogyStrip(polygon(a, false), polygon(a + 1, false), polygon(c, false)),
      options: [polygon(c + 1, false), polygon(c, false), polygon(c + 2, false), polygon(c + 1, true)],
      note: 'In the first pair, the figure gains one side. So the second figure must also gain one side.' };
  }
  if (kind === 'turn') {
    const a = pick([0, 90, 180]), c = pick([0, 90, 180, 270]);
    const [s1, s2] = pick([['flag', 'key'], ['key', 'flag']]);
    return { stem: 'Which figure completes the second pair in the same way as the first pair?',
      img: analogyStrip(turned(s1, a), turned(s1, a + 90), turned(s2, c)),
      options: [turned(s2, (c + 90) % 360), turned(s2, (c + 270) % 360), turned(s2, (c + 180) % 360), turned(s2, (c + 90) % 360, true)],
      note: 'In the first pair, the figure turns 90° clockwise.' };
  }
  const a = int(3, 6), c = int(3, 6);
  if (c === a) return figureAnalogy();
  return { stem: 'Which figure completes the second pair in the same way as the first pair?',
    img: analogyStrip(polygon(a, false), polygon(a, true), polygon(c, false)),
    options: [polygon(c, true), polygon(c, false), polygon(c + 1, true), polygon(c + 1, false)],
    note: 'In the first pair, the same figure becomes shaded.' };
}

// ---- section --------------------------------------------------------------------------------------
const plan = [
  ...Array(7).fill(rotation), ...Array(6).fill(counting), ...Array(6).fill(movingCell),
  ...Array(5).fill(twoFeatures), ...Array(4).fill(oddOneOut), ...Array(6).fill(figureAnalogy),
];

const made = new Set();
const items = plan.map((make) => {
  // Draw again until this puzzle differs from every earlier one.
  let p;
  for (let tries = 0; tries < 50; tries++) {
    p = make();
    const key = (p.img || '') + [...p.options].sort().join('');
    if (!made.has(key)) { made.add(key); break; }
  }
  return {
    figure: true,
    stem: p.stem,
    note: p.note,
    ...(p.img ? { img: uri(p.img), imgw: Math.round(Number(p.img.match(/width="(\d+)"/)[1]) * 1.25) } : {}),
    options: p.options.map((inner) => uri(option(inner))),
  };
});

export default {
  id: 'abstract-reasoning',
  cat: 'Analytical Ability',
  title: 'Abstract Reasoning',
  dir: 'Study each set of figures and find the rule. Then choose the figure that answers the question.',
  items,
};
