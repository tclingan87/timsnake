{
// ───────────────────────── constants ─────────────────────────
const COLS = 7, ROWS = 9, MAX_LEN = 20, START_LEN = 4, S = 48;
const maxLen = () => !G ? MAX_LEN : G.players.length <= 2 ? 20 : G.players.length <= 4 ? 24 : 28;
const SAVE_KEY = 'timsnake-save-v1';
const END = { end: true };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FOE = 'Lord Pancreatus';
const JUICE_PER_REALM = 3;

const ERAS = [
  { id: 'pixel', name: 'Pixel Temple', short: 'Pixel', when: 'Realm 1 · Video game trivia', color: '#3f7a2e', topic: 'Video games',
    intro: 'Crumbling jungle ruins full of coin blocks, boss music and suspiciously convenient ledges. The questions here are about video games. Skippy has already found a coin. He will not stop talking about it.' },
  { id: 'monster', name: 'Monster Falls', short: 'Monster', when: 'Realm 2 · Pokémon trivia', color: '#1d8384', topic: 'Pokémon',
    intro: 'Waterfalls, tall grass and about four hundred wild creatures that all want to battle Skippy. The questions here are about Pokémon.' },
  { id: 'wizard', name: 'Wizard Peaks', short: 'Wizard', when: 'Realm 3 · Lord of the Rings trivia', color: '#5d4f8c', topic: 'Lord of the Rings',
    intro: 'Misty mountains where everyone walks for nine hours a day and nobody thinks to call an eagle. The questions here are about The Lord of the Rings.' },
  { id: 'sugar', name: 'Glucose Gorge', short: 'Glucose', when: 'Realm 4 · Diabetes trivia', color: '#1f6fb8', topic: 'Diabetes',
    intro: 'A canyon of maple syrup rivers and candy cliffs, right on Lord Pancreatus’s doorstep. The questions here are about diabetes. Careful: here, Stepped in Syrup splashes onto anyone standing next to you.' },
  { id: 'lair', name: 'Castle Pancreas', short: 'Castle', when: 'Final realm · Everything trivia', color: '#8a1f3d', topic: 'Everything',
    intro: 'The dark castle of Lord Pancreatus. It has a moat. The moat is Sprite. There is no exit yet: answer 3 questions right as a team to crack open the Insulin Vault. Questions come from every realm.' }
];
const BANKS = ['pixel', 'monster', 'wizard', 'sugar'];

const ERA_ICON = {
  pixel: '<path d="M6 44V14l6-6h24l6 6v30Z" opacity=".35"/><rect x="10" y="18" width="28" height="22"/><rect x="18" y="26" width="12" height="14" fill="#000" opacity=".35"/><rect x="14" y="10" width="20" height="5"/>',
  monster: '<path d="M8 6h32v6c-4 0-6 3-6 8v24H14V20c0-5-2-8-6-8Z"/><path d="M18 44c0-6 3-10 6-14 3 4 6 8 6 14Z" opacity=".5"/>',
  wizard: '<path d="M24 3 34 33H14Z"/><path d="M5 36c6-3 32-3 38 0-6 3-32 3-38 0Z"/><circle cx="22" cy="20" r="2.5" opacity=".5"/>',
  sugar: '<path d="M24 4C24 4 10 22 10 31a14 14 0 0 0 28 0C38 22 24 4 24 4Z"/>',
  lair: '<path d="M6 44V18l4-4 4 4v-6l4-6 4 6v6h4v-6l4-6 4 6v6l4-4 4 4v26H29V34a5 5 0 0 0-10 0v10Z"/>'
};

const CHARS = [
  { id: 'tim', name: 'Tim', title: 'the Snake', skill: 'Majestic Slither', text: 'Tim slides his magnificent beard right through the sugar trail this turn.', color: '#a8742a', when: 'move',
    glyph: '<path d="M4 19c2.5 0 3.5-2 5.5-2s3 2 5.5 2 4-1.5 4-4-2-3.5-5-3.5H10a3 3 0 0 1 0-6h4"/><circle cx="16.5" cy="5.5" r="2.4"/>' },
  { id: 'skippy', name: 'Skippy', title: 'the Dachshund', skill: 'BORK!', text: 'Skippy barks so hard the pancreas can’t move this turn.', color: '#6b3d1f', when: 'move',
    glyph: '<path d="M3 15v-2.5A2.5 2.5 0 0 1 5.5 10H16l2-3.5 3 1.5-1.5 3.5V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM6.5 17v2.5M15.5 17v2.5M3 12 1.5 11"/>' },
  { id: 'wizard', name: 'Gary', title: 'the Wizard', skill: 'Wise-ish Words', text: 'Remove two wrong answers from a question. He is right about 60% of the time.', color: '#5d4f8c', when: 'question',
    glyph: '<path d="M12 2.5 7 17h10L12 2.5zM3.5 17h17M10 10.5h4"/>' },
  { id: 'nurse', name: 'Nurse Brenda', title: 'Diabetes Educator', skill: 'Sugar Check', text: 'Reroll the pancreas’s die before it moves. Brenda has seen worse.', color: '#2f6fb0', when: 'move',
    glyph: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 7.5v9M7.5 12h9"/>' },
  { id: 'gamer', name: 'Kevin', title: 'the Gamer', skill: 'Cheat Code', text: 'Skip a question. It counts as correct. Up, up, down, down…', color: '#b8407e', when: 'question',
    glyph: '<path d="M7 8h10a4 4 0 0 1 4 4l.5 4a2.2 2.2 0 0 1-4 1.3L16 15H8l-1.5 2.3a2.2 2.2 0 0 1-4-1.3L3 12a4 4 0 0 1 4-4zM7.5 10.5v3M6 12h3M15.5 11h.01M17.5 13h.01"/>' },
  { id: 'trainer', name: 'Rocky', title: 'the Monster Trainer', skill: 'Rock Throw', text: 'Place a wall for free. Rocky just really likes rocks.', color: '#7d6a12', when: 'move',
    glyph: '<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>' }
];
const CH = Object.fromEntries(CHARS.map(c => [c.id, c]));
const FIXED = ['tim', 'skippy'];

const TIME_CARDS = [
  { id: 'wall', name: 'Grape Juice Fort', text: 'Skippy stacks empty juice boxes into a wall. Put it anywhere. Somehow it blocks the pancreas.', w: 3 },
  { id: 'food', name: 'Apple Juice Zoomies', text: 'Sugar rush! Move up to 3 more spaces, screaming.', w: 3 },
  { id: 'attack', name: 'Fruit Punch', text: 'Keep this card. When you’re next to the sugar trail, punch it. Literally. Lord Pancreatus loses 1 power.', w: 2 },
  { id: 'assist', name: 'Skippy Fetch', text: 'Skippy drags any hero up to 2 spaces by the ankle.', w: 2 },
  { id: 'confusion', name: 'Lemonade Surprise', text: 'You squirt lemonade in the pancreas’s good eye. It skips its next roll.', w: 2 },
  { id: 'discovery', name: 'Berry Blast Shortcut', text: 'A secret door appears along the far edge. Nobody asks questions.', w: 1 },
  { id: 'breakthrough', name: 'MEGA JUICE 9000', text: 'A juice box the size of a fridge. Rocket straight to the exit, and push any heroes ahead of you through too.', w: 1 }
];
const HAZARD_CARDS = [
  { id: 'poison', name: 'Sugar Crash', text: 'You feel woozy and have to sit down with a snack. Lose your next turn.', w: 2 },
  { id: 'disease', name: 'Stepped in Syrup', text: 'Your feet are sticky. Move only half your roll for your next 2 turns.', w: 2 },
  { id: 'lost', name: 'Glasses Fogged Up', text: 'Tim can’t see a thing and neither can you. Move 2 spaces left or right.', w: 2 }
];
const EYES_CARDS = [
  { id: 'fortify', name: 'Skippy Digs Holes', text: 'Skippy panics and digs. Two dirt walls go up around you, one on the side toward the exit.' },
  { id: 'hiss', name: 'Existential Hiss', text: 'You stare into the void. On your next turn, only roll for the pancreas. You don’t move.' },
  { id: 'shed', name: 'Shed Skin', text: 'You shed your skin (and somehow your beard grows back instantly). The pancreas can’t catch you until your next turn, but you can’t move on that turn.' }
];
const TAUNTS = [
  'I AM THE ORGAN OF DOOM!', 'Insulin? Never heard of her.', 'Feel the wrath of my islets!', 'I didn’t even WANT to be an organ!',
  'Nobody appreciates the pancreas!', 'Your juice boxes will be MINE!', 'I lost this eye in the Great Gallbladder War.', 'BEHOLD MY DIGESTIVE ENZYMES!',
  'I’ve been the boss of sugar since before you were BORN.', 'Even the spleen fears me.', 'Skippy is a very good boy and I HATE IT.', 'Tim, your beard is… actually great. SILENCE!'
];
const RIGHT = ['Correct!', 'Correct! Skippy does a little spin.', 'Nailed it. Tim strokes his beard approvingly.', 'Correct! The pancreas is furious.', 'Big brain energy. Correct!'];
const WRONG = ['Nope.', 'Wrong! Skippy is disappointed but still loves you.', 'Not quite. Somewhere, a pancreas laughs.', 'Wrong. Tim adjusts his glasses sadly.', 'Nope! That one was a trap.'];
const taunt = () => TAUNTS[rnd(TAUNTS.length)];

const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const DIR4 = [[-1, 0], [0, -1], [0, 1], [1, 0]];
const DIR8 = [[-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 1], [1, 0]];

// ───────────────────────── helpers ─────────────────────────
const $ = id => document.getElementById(id);
const rnd = n => Math.floor(Math.random() * n);
const d6 = () => 1 + rnd(6);
const sleep = ms => new Promise(r => setTimeout(r, reduced ? ms * 0.35 : ms));
const K = (r, c) => r * COLS + c;
const inB = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const weighted = list => { let t = list.reduce((s, x) => s + (x.w || 1), 0), r = Math.random() * t; for (const x of list) { r -= (x.w || 1); if (r < 0) return x; } return list[0]; };
const eraOf = () => ERAS[G.era];
const tokSVG = (ch, sm) => `<span class="tok${sm ? ' sm' : ''}" style="background:${CH[ch].color}"><svg viewBox="0 0 24 24">${CH[ch].glyph}</svg></span>`;
const eraSVG = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${ERA_ICON[id]}</svg>`;
const dieHTML = (v, cls = '') => `<div class="die ${cls}${v ? '' : ' blank'}">${Array.from({ length: 9 }, (_, i) => `<i class="${v && PIPS[v].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;

let G = null;        // game state (plain JSON)
let ui = {};         // current prompt: { prompt, buttons, cells, cellStyle, resolve }
let diceView = null; // { you, sn, spin }
let afterFn = null;  // follow-up action queued by a skill

// ───────────────────────── board queries ─────────────────────────
const wallAt = (r, c) => G.walls.some(w => w[0] === r && w[1] === c);
const snakeAt = (r, c) => G.body.findIndex(b => b[0] === r && b[1] === c);
const portalAt = (r, c) => r === 0 && G.portals.includes(c);
const active = () => G.players.filter(p => !p.safe);
const allSafe = () => G.players.every(p => p.safe);
const cur = () => G.players[G.cur];

function say(t) { G.msg = t; render(); }

function choose(opts) {
  return new Promise(res => {
    ui = { ...opts, resolve: v => { ui = {}; res(v); } };
    render();
  });
}

// ───────────────────────── setup / eras ─────────────────────────
function newGame(team, solo) {
  G = {
    solo, era: 0, len: START_LEN, body: [], walls: [], portals: [], rift: 0, juice: [], juiceGot: 0,
    turn: 0, cur: 0, used: {}, modernRight: 0, confuse: false, msg: '', over: null,
    players: team.map(t => ({ name: t.name, ch: t.ch, r: 0, c: 0, sc: 0, safe: false, used: false,
      attack: 0, poison: false, disease: 0, hiss: false, shed: 0 }))
  };
  setupEra();
}

function setupEra() {
  G.walls = [];
  G.rift = rnd(2) ? 0 : COLS - 1;
  G.body = [[ROWS - 1, G.rift]];
  G.modernRight = 0;
  G.confuse = false;
  G.digest = false;
  const cols = [3, 2, 4, 1, 5, 0, 6].filter(c => c !== G.rift);
  G.players.forEach((p, i) => {
    p.sc = cols[i % cols.length];
    p.r = ROWS - 1; p.c = p.sc; p.safe = false; p.used = false;
    p.poison = false; p.disease = 0; p.hiss = false; p.shed = 0;
  });
  if (eraOf().id === 'lair') G.portals = [];
  else {
    const far = G.rift === 0 ? [3, 4, 5, 6] : [0, 1, 2, 3];
    G.portals = [far[rnd(far.length)]];
  }
  G.juice = [];
  for (let tries = 0; G.juice.length < JUICE_PER_REALM && tries < 200; tries++) {
    const r = 1 + rnd(ROWS - 3), c = rnd(COLS);
    if (!G.juice.some(j => j[0] === r && j[1] === c)) G.juice.push([r, c]);
  }
  G.cur = 0;
}

const juiceAt = (r, c) => (G.juice || []).findIndex(j => j[0] === r && j[1] === c);
async function grabJuice(p) {
  const n = p.grab || 0;
  p.grab = 0;
  for (let i = 0; i < n; i++) {
    G.juiceGot = (G.juiceGot || 0) + 1;
    say(`${p.name} grabbed a juice box! Slurrrp.`);
    await drawCard(p, true);
  }
}

function sendToStart(p) { p.r = ROWS - 1; p.c = p.sc; }

// ───────────────────────── movement ─────────────────────────
function reach(p, steps, squeeze) {
  const dist = new Map(), prev = new Map();
  dist.set(K(p.r, p.c), 0);
  const q = [[p.r, p.c]];
  while (q.length) {
    const [r, c] = q.shift();
    const d = dist.get(K(r, c));
    if (d >= steps) continue;
    if (portalAt(r, c) && !(r === p.r && c === p.c)) continue;
    for (const [dr, dc] of DIR4) {
      const nr = r + dr, nc = c + dc, k = K(nr, nc);
      if (!inB(nr, nc) || dist.has(k) || wallAt(nr, nc)) continue;
      const si = snakeAt(nr, nc);
      if (si === 0 || (si > 0 && !squeeze)) continue;
      dist.set(k, d + 1); prev.set(k, K(r, c)); q.push([nr, nc]);
    }
  }
  const ends = new Map();
  for (const k of dist.keys()) {
    const r = Math.floor(k / COLS), c = k % COLS;
    if (k !== K(p.r, p.c) && snakeAt(r, c) < 0) ends.set(k, { cell: [r, c] });
  }
  return { ends, prev };
}

async function walk(p, prev, target) {
  const path = [];
  let k = K(target[0], target[1]);
  const start = K(p.r, p.c);
  while (k !== start && k !== undefined) { path.unshift(k); k = prev.get(k); }
  for (const s of path) {
    p.r = Math.floor(s / COLS); p.c = s % COLS;
    const j = juiceAt(p.r, p.c);
    if (j >= 0) { G.juice.splice(j, 1); p.grab = (p.grab || 0) + 1; }
    render();
    await sleep(110);
  }
  arrive(p);
  await grabJuice(p);
}

function arrive(p) {
  if (!p.safe && portalAt(p.r, p.c)) {
    p.safe = true;
    say(`${p.name} made it through the exit! ${p.ch === 'skippy' ? 'Good boy!' : 'Nice.'}`);
  }
}

async function movePhase(p, steps, prompt, extras = true) {
  for (;;) {
    const { ends, prev } = reach(p, steps, G.squeeze && p === cur());
    const buttons = [{ label: steps > 0 && ends.size ? 'Stay put' : 'Continue', value: 'stay' }];
    if (extras) buttons.push(...extraButtons(p, 'move'));
    const v = await choose({ prompt: ends.size ? prompt : 'No open spaces to move to.', buttons, cells: ends, cellStyle: 'move' });
    if (v === 'stay') return;
    if (v && v.cell) { await walk(p, prev, v.cell); return; }
    await useExtra(p, v);
    if (afterFn) { const f = afterFn; afterFn = null; await f(); }
  }
}

// ───────────────────────── the snake ─────────────────────────
function snakeNext() {
  const [hr, hc] = G.body[0];
  const tailFree = G.body.length >= G.len;
  const blocked = (r, c) => {
    if (!inB(r, c) || wallAt(r, c)) return true;
    const i = snakeAt(r, c);
    if (i >= 0 && !(tailFree && i === G.body.length - 1)) return true;
    return G.players.some(p => !p.safe && p.shed && p.r === r && p.c === c);
  };
  const bfs = goal => {
    const prev = new Map([[K(hr, hc), -1]]);
    const q = [[hr, hc]];
    while (q.length) {
      const [r, c] = q.shift();
      for (const [dr, dc] of DIR8) {
        const nr = r + dr, nc = c + dc, k = K(nr, nc);
        if (prev.has(k) || blocked(nr, nc)) continue;
        prev.set(k, K(r, c));
        if (goal(nr, nc)) {
          let s = k;
          while (prev.get(s) !== K(hr, hc)) s = prev.get(s);
          return [Math.floor(s / COLS), s % COLS];
        }
        q.push([nr, nc]);
      }
    }
    return null;
  };
  let step = G.portals.length ? bfs((r, c) => portalAt(r, c)) : null;
  if (!step) step = bfs((r, c) => G.players.some(p => !p.safe && !p.shed && p.r === r && p.c === c));
  return step;
}

async function snakeMove(n) {
  for (let i = 0; i < n; i++) {
    if (allSafe()) return;
    const nx = snakeNext();
    if (!nx) { say(`${FOE} tripped over his own sugar trail and fell on his face. He stops for this turn.`); await sleep(500); return; }
    G.body.unshift(nx);
    while (G.body.length > G.len) G.body.pop();
    const jj = juiceAt(nx[0], nx[1]);
    if (jj >= 0) {
      G.juice.splice(jj, 1);
      G.len += 1;
      say(`${FOE} SLURPED a juice box! “${taunt()}” He gets 1 stronger.`);
      render();
      checkLose();
      await sleep(700);
    }
    render();
    await sleep(200);
    if (portalAt(nx[0], nx[1])) {
      G.len += 2;
      G.digest = true;
      say(`${FOE} reached the exit first and drank the whole realm’s juice supply. He gets 2 stronger, burps, and waddles back to his Sugar Pit to digest.`);
      await sleep(700);
      G.body = [[ROWS - 1, G.rift]];
      render();
      checkLose();
      await sleep(500);
      return;
    }
    const hit = G.players.filter(p => !p.safe && !p.shed && p.r === nx[0] && p.c === nx[1]);
    if (hit.length) {
      hit.forEach(sendToStart);
      G.len += 1;
      say(`${FOE} grabbed ${hit.map(p => p.name).join(' and ')} and yelled “${taunt()}” Back to the start of the realm. He gets 1 stronger.`);
      render();
      checkLose();
      await sleep(900);
      return;
    }
  }
}

function checkLose() {
  if (G.len >= maxLen()) { G.over = 'lose'; render(); throw END; }
}

// ───────────────────────── walls ─────────────────────────
function pathsOK(extra) {
  const isWall = (r, c) => wallAt(r, c) || extra.some(w => w[0] === r && w[1] === c);
  const goal = (r, c) => G.portals.length ? portalAt(r, c) : r === 0;
  const can = (sr, sc, dirs) => {
    const seen = new Set([K(sr, sc)]), q = [[sr, sc]];
    while (q.length) {
      const [r, c] = q.shift();
      if (goal(r, c)) return true;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc, k = K(nr, nc);
        if (!inB(nr, nc) || seen.has(k) || isWall(nr, nc)) continue;
        seen.add(k); q.push([nr, nc]);
      }
    }
    return false;
  };
  if (!active().every(p => can(p.r, p.c, DIR4))) return false;
  if (G.portals.length && !can(G.body[0][0], G.body[0][1], DIR8)) return false;
  return true;
}

function cellFree(r, c) {
  return inB(r, c) && !wallAt(r, c) && snakeAt(r, c) < 0 && !portalAt(r, c) &&
    !(r === ROWS - 1 && c === G.rift) && !active().some(p => p.r === r && p.c === c);
}

function wallCells(r, c, o) { return o === 'h' ? [[r, c], [r, c + 1]] : [[r, c], [r + 1, c]]; }

async function placeWall(label) {
  let o = 'h';
  for (;;) {
    const cells = new Map();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const w = wallCells(r, c, o);
      if (w.every(([a, b]) => cellFree(a, b)) && pathsOK(w)) cells.set(K(r, c), { cell: [r, c] });
    }
    const v = await choose({
      prompt: `${label} Tap a square to build a ${o === 'h' ? 'side-to-side' : 'up-and-down'} wall.`,
      buttons: [{ label: o === 'h' ? 'Turn wall upright' : 'Turn wall sideways', value: 'rot' }, { label: 'Skip', value: 'skip', cls: 'link' }],
      cells, cellStyle: 'wall'
    });
    if (v === 'skip') return false;
    if (v === 'rot') { o = o === 'h' ? 'v' : 'h'; continue; }
    G.walls.push(...wallCells(v.cell[0], v.cell[1], o));
    say('A wall goes up.');
    return true;
  }
}

// ───────────────────────── skills & held cards ─────────────────────────
function besideBody(p) {
  return !p.safe && G.body.some(([r, c], i) => i > 0 && Math.max(Math.abs(r - p.r), Math.abs(c - p.c)) === 1);
}

function extraButtons(p, phase) {
  const out = [];
  const ch = CH[p.ch];
  if (p === cur() && !p.used && ch.when === phase && !p.safe) {
    if (!(ch.id === 'nurse' && !G.dice)) out.push({ label: `${ch.skill}`, value: 'skill', cls: 'era' });
  }
  if (p === cur() && p.attack > 0 && besideBody(p)) out.push({ label: `Fruit Punch! (${p.attack})`, value: 'attack', cls: 'era' });
  return out;
}

async function useExtra(p, v) {
  if (v === 'attack') {
    p.attack--;
    if (G.len > 2) G.len--;
    while (G.body.length > G.len) G.body.pop();
    say(`${p.name} punches the sugar trail! ${FOE} loses 1 power and says “ow, my islets.”`);
    return;
  }
  if (v !== 'skill') return;
  p.used = true;
  switch (p.ch) {
    case 'nurse':
      await rollAnim(G.dice.you, null);
      G.dice.sn = d6();
      diceView = { ...G.dice };
      say(`Nurse Brenda checks the numbers. The pancreas’s die is now ${G.dice.sn}.`);
      break;
    case 'skippy':
      G.blockade = true;
      say(`BORK! BORK BORK! ${FOE} is too scared to move this turn.`);
      break;
    case 'tim':
      G.squeeze = true;
      say('Tim flips his beard over his shoulder and slithers right through the sugar trail this turn.');
      break;
    case 'trainer':
      afterFn = async () => { if (!(await placeWall('Rock Throw:'))) p.used = false; };
      break;
  }
}

// ───────────────────────── dice ─────────────────────────
async function rollAnim(you, sn) {
  const t0 = Date.now();
  while (Date.now() - t0 < (reduced ? 150 : 650)) {
    diceView = { you: sn === null || you === 0 ? you : d6(), sn: d6(), spin: true, only: sn === null ? 'sn' : null };
    renderDice();
    await sleep(70);
  }
  diceView = { you, sn };
  renderDice();
}

// ───────────────────────── modals ─────────────────────────
function modal(html, onClick) {
  return new Promise(res => {
    const m = $('modal'), sh = $('sheet');
    sh.innerHTML = html;
    m.hidden = false;
    const first = sh.querySelector('button:not(:disabled)');
    if (first) first.focus({ preventScroll: true });
    sh.onclick = async e => {
      const b = e.target.closest('button[data-v]');
      if (!b || b.disabled) return;
      const v = b.dataset.v;
      if (onClick) { const keep = await onClick(v, sh); if (keep) return; }
      m.hidden = true; sh.onclick = null; res(v);
    };
  });
}

function eraBand(sub) {
  const e = eraOf();
  return `<div class="band" style="background:${e.color}">${eraSVG(e.id, 'big')}<h2>${e.name}</h2><p>${sub || e.when}</p></div>`;
}

function cardHTML(kind, card) {
  const label = kind === 'time' ? 'Juice Box' : kind === 'hazard' ? 'Uh-oh' : 'Sugar Spike';
  return `<div class="card"><div class="top ${kind}"><span>${kind === 'time' ? JUICE_SVG : ''}${label}</span><span>TimSnake</span></div><div class="mid"><h4>${esc(card.name)}</h4><p>${esc(card.text)}</p></div></div>`;
}

async function showCard(kind, card, extra = '') {
  await modal(`<div class="body">${cardHTML(kind, card)}${extra}<div class="modal-btns"><button class="btn primary" data-v="ok">OK</button></div></div>`);
}

const STORY = `${FOE}, the Evil Pancreas, got tired of making insulin. So he quit, bought an eye patch and a cape, and stole every juice box in the land. Now Tim (a snake with a beard and glasses, don’t ask) and his loyal dachshund Skippy must cross four ridiculous realms, storm Castle Pancreas and crack open the Insulin Vault before the pancreas gets too powerful. Run. Collect. Survive.`;
const JUICE_SVG = `<svg class="jb" viewBox="0 0 20 24" aria-hidden="true"><path d="M12 1v6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="3" y="6" width="14" height="17" rx="2" fill="#fff"/><rect x="5" y="11" width="10" height="7" rx="1.5" fill="#7b3fa0"/></svg>`;
const RULES_HTML = `
<div class="band" style="background:var(--foe)"><h2>How to play</h2><p>Co-op. Everyone wins or everyone gets yelled at by a pancreas.</p></div>
<div class="body rules">
<p class="story">${STORY}</p>
<h4>The goal</h4>
<p>Get every hero through each realm’s exit: Pixel Temple, Monster Falls, Wizard Peaks, Glucose Gorge, and finally Castle Pancreas. If ${FOE} reaches 20 power (24 with 3 or 4 players, 28 with 5 or 6), he becomes unstoppable and you lose.</p>
<h4>Your turn</h4>
<ul>
<li>Roll your white die and the pancreas’s orange die.</li>
<li>Move up to your number, up, down, left or right. You can’t walk through his sticky sugar trail.</li>
<li>The pancreas moves his number toward the exit. He can move diagonally, because he cheats.</li>
<li>Answer a trivia question. His roll sets how hard it is, from 1 to 6.</li>
<li>Wrong: the pancreas rolls again and moves again. Right: bonus roll. A 1 or 6 lets you slide the exit up to 3 spaces along the far edge. A 2 to 5 draws a card, good or bad.</li>
</ul>
<h4>Juice boxes</h4>
<p>Each realm has ${JUICE_PER_REALM} juice boxes lying around. Walk over one to grab a free power-up. If the pancreas gets there first, he slurps it and gets 1 stronger.</p>
<h4>Sugar spike</h4>
<p>Roll double 1s and your turn is over: back to the start of the realm, the pancreas moves 2, and you draw a Sugar Spike card.</p>
<h4>${FOE}</h4>
<ul>
<li>He heads for the exit by the shortest way around walls. If he can’t get there, he hunts the nearest hero.</li>
<li>If he lands on you, you go back to the start of the realm and he gets 1 stronger.</li>
<li>If he reaches the exit first, he drinks the realm’s juice, gets 2 stronger, goes back to his Sugar Pit, and skips his next move to digest.</li>
<li>If he trips on his own trail, he stops for the rest of that turn.</li>
<li>With 3 or more players he only moves every second turn, though wrong answers and sugar spikes always move him.</li>
</ul>
<h4>Walls</h4>
<p>Walls block the pancreas and heroes. You can’t build on an exit or seal one off. Walls come down when the realm ends.</p>
<h4>Castle Pancreas</h4>
<p>No exit at first. Answer 3 questions right as a team and the Insulin Vault cracks open. Get everyone inside to win.</p>
<h4>Heroes</h4>
<ul>${CHARS.map(c => `<li><b>${c.name} ${c.title}</b>, ${c.skill}: ${c.text}</li>`).join('')}</ul>
<div class="modal-btns"><button class="btn primary" data-v="ok">Got it</button></div>
</div>`;

// ───────────────────────── questions ─────────────────────────
function pickQuestion(diff) {
  const era = eraOf().id === 'lair' ? BANKS[rnd(BANKS.length)] : eraOf().id;
  const list = TS_QUESTIONS[era][diff];
  let free = list.map((q, i) => i).filter(i => !G.used[`${era}-${diff}-${i}`]);
  if (!free.length) { list.forEach((q, i) => delete G.used[`${era}-${diff}-${i}`]); free = list.map((q, i) => i); }
  const i = free[rnd(free.length)];
  G.used[`${era}-${diff}-${i}`] = 1;
  return { ...list[i], topic: ERAS.find(e => e.id === era).topic };
}

async function questionPhase(p, diff) {
  const q = pickQuestion(diff);
  const answers = shuffle(q.a.map((t, i) => ({ t, ok: i === 0 })));
  let hidden = [];
  const ch = CH[p.ch];
  const draw = done => {
    const skill = !done && !p.used && ch.when === 'question'
      ? `<div class="modal-btns"><button class="btn small era" data-v="skill">${ch.skill}</button></div>` : '';
    return `<div class="body">
      <div class="qhead"><span>${esc(q.topic)} · ${esc(p.name)}</span><span class="pips" aria-label="Difficulty ${diff} of 6">${[1, 2, 3, 4, 5, 6].map(n => `<i class="${n <= diff ? 'on' : ''}"></i>`).join('')}</span></div>
      <h3>${esc(q.q)}</h3>
      <div class="answers">${answers.map((a, i) => `<button class="ans${hidden.includes(i) ? ' gone' : ''}" data-v="${i}">${esc(a.t)}</button>`).join('')}</div>
      ${skill}</div>`;
  };
  let correct = null, picked = -1;
  await modal(draw(false), async (v, sh) => {
    if (v === 'next') return false;
    if (v === 'skill') {
      p.used = true;
      if (p.ch === 'gamer') { correct = true; picked = answers.findIndex(a => a.ok); }
      else {
        hidden = shuffle(answers.map((a, i) => i).filter(i => !answers[i].ok)).slice(0, 2);
        sh.innerHTML = draw(true);
        return true;
      }
    } else { picked = +v; correct = answers[picked].ok; }
    sh.querySelectorAll('.ans').forEach((b, i) => {
      b.disabled = true;
      if (answers[i].ok) b.classList.add('right');
      else if (i === picked) b.classList.add('wrong');
    });
    const sk = sh.querySelector('[data-v=skill]'); if (sk) sk.parentElement.remove();
    const verdict = p.ch === 'gamer' && v === 'skill' ? 'Cheat code accepted. Counted as correct. Kevin feels nothing.' : correct ? RIGHT[rnd(RIGHT.length)] : WRONG[rnd(WRONG.length)];
    sh.querySelector('.body').insertAdjacentHTML('beforeend',
      `<p class="verdict ${correct ? 'good' : 'bad'}">${verdict}</p><div class="modal-btns"><button class="btn primary" data-v="next">${correct ? 'Take a bonus roll' : 'The pancreas rolls again'}</button></div>`);
    sh.querySelector('[data-v=next]').focus();
    return true;
  });
  if (correct) {
    say(`${p.name} answered correctly.`);
    if (eraOf().id === 'lair' && !G.portals.length) {
      G.modernRight++;
      if (G.modernRight >= 3) await openGate();
      else say(`Insulin Vault lock: ${G.modernRight} of 3 tumblers clicked.`);
    }
    await bonusRoll(p);
  } else {
    say(`Wrong! ${FOE} cackles and rolls again.`);
    const r = d6();
    await rollAnim(G.dice.you, null);
    G.dice.sn = r; diceView = { ...G.dice }; renderDice();
    if (G.blockade) say(`The pancreas rolled ${r}, but Skippy is still barking. He stays put.`);
    else if (G.players.length >= 3 && G.turn % 2 === 1) {
      const n = Math.ceil(r / 2);
      say(`The pancreas rolled ${r}. He’s napping, so he only shuffles ${n}.`); await sleep(300); await snakeMove(n);
    } else { say(`The pancreas rolled ${r}. “${taunt()}”`); await sleep(300); await snakeMove(r); }
  }
}

async function openGate() {
  const opts = [0, 1, 2, 3, 4, 5, 6].filter(c => !wallAt(0, c) && snakeAt(0, c) < 0);
  G.portals = [opts.length ? opts[rnd(opts.length)] : 3];
  render();
  await modal(`${eraBand('The vault is open!')}<div class="body"><p>Three right answers. The Insulin Vault creaks open on the far edge, and somewhere a pancreas screams “NOOOO.” Get everyone inside!</p><div class="modal-btns"><button class="btn primary" data-v="ok">Go!</button></div></div>`);
}

async function bonusRoll(p) {
  const r = d6();
  let html = n => `<div class="body"><h3>Bonus roll</h3><div class="bonus">${dieHTML(n, n ? '' : 'spin')}<div>${n ? (n === 1 || n === 6 ? '<b>Move the exit.</b> Slide an exit up to 3 spaces along the far edge.' : '<b>Draw a card.</b> It could be good or bad.') : 'Rolling…'}</div></div><div class="modal-btns"><button class="btn primary" data-v="ok" ${n ? '' : 'disabled'}>Continue</button></div></div>`;
  $('sheet').innerHTML = html(0); $('modal').hidden = false;
  const t0 = Date.now();
  while (Date.now() - t0 < (reduced ? 150 : 600)) { $('sheet').innerHTML = html(d6()).replace('data-v="ok"', 'data-v="ok" disabled'); await sleep(80); }
  await modal(html(r));
  if (r === 1 || r === 6) {
    if (G.portals.length) await moveDoor(p);
    else { say('No exit to move yet, so you draw a card instead.'); await drawCard(p); }
  } else await drawCard(p);
}

async function moveDoor(p, prompt) {
  const pc = p.safe ? 3 : p.c;
  const from = G.portals.slice().sort((a, b) => Math.abs(a - pc) - Math.abs(b - pc))[0];
  const cells = new Map();
  for (let c = Math.max(0, from - 3); c <= Math.min(COLS - 1, from + 3); c++) {
    if (c !== from && !G.portals.includes(c) && !wallAt(0, c) && snakeAt(0, c) < 0) cells.set(K(0, c), { cell: [0, c] });
  }
  const v = await choose({ prompt: prompt || 'Move the exit: tap a highlighted square on the far edge.', buttons: [{ label: 'Leave it', value: 'skip' }], cells, cellStyle: 'door' });
  if (v === 'skip') return;
  G.portals[G.portals.indexOf(from)] = v.cell[1];
  say('The exit scoots along the edge. Nobody knows how exits work.');
}

// ───────────────────────── cards ─────────────────────────
function beneficiary(p) {
  if (!p.safe) return p;
  const a = active();
  return a.length ? a.sort((x, y) => y.r - x.r)[0] : null;
}

async function pickPlayer(prompt) {
  const a = active();
  if (a.length <= 1) return a[0] || null;
  const cells = new Map();
  a.forEach(p => cells.set(K(p.r, p.c), p));
  const v = await choose({ prompt, buttons: a.map(p => ({ label: p.name, value: p })), cells, cellStyle: 'pick' });
  return v;
}

async function drawCard(p, good) {
  const bad = !good && Math.random() < 0.3;
  const card = weighted(bad ? HAZARD_CARDS : TIME_CARDS);
  await showCard(bad ? 'hazard' : 'time', card);
  const b = beneficiary(p);
  switch (card.id) {
    case 'wall': await placeWall('Grape Juice Fort:'); break;
    case 'food':
      if (!b) break;
      if (b !== p) say(`${p.name} is already through, so ${b.name} gets the zoomies.`);
      await movePhase(b, 3, `ZOOMIES! ${b.name} can move up to 3 spaces.`, false);
      break;
    case 'attack':
      if (!b) break;
      b.attack++;
      say(`${b.name} saves the Fruit Punch for later.`);
      break;
    case 'assist': {
      const t = await pickPlayer('Skippy Fetch: tap the hero Skippy drags.');
      if (t) await movePhase(t, 2, `Skippy Fetch: move ${t.name} up to 2 spaces.`, false);
      break;
    }
    case 'confusion': G.confuse = true; say(`Lemonade to the eye! ${FOE} skips his next roll.`); break;
    case 'discovery': {
      if (G.portals.length >= 2) { await moveDoor(p, 'Both exits are open. Slide one instead.'); break; }
      const cells = new Map();
      for (let c = 0; c < COLS; c++) if (!G.portals.includes(c) && !wallAt(0, c) && snakeAt(0, c) < 0) cells.set(K(0, c), { cell: [0, c] });
      const v = await choose({ prompt: G.portals.length ? 'Shortcut: tap the far edge to add a second exit.' : 'Shortcut: tap the far edge to open the Insulin Vault!', buttons: [{ label: 'Skip', value: 'skip' }], cells, cellStyle: 'door' });
      if (v === 'skip') break;
      G.portals.push(v.cell[1]);
      say('A secret door appears. It smells like berries.');
      break;
    }
    case 'breakthrough': {
      if (!b) break;
      if (!G.portals.length) {
        const cs = [b.c, ...[1, 2, 3, 4, 5, 6].flatMap(d => [b.c - d, b.c + d])].filter(c => c >= 0 && c < COLS && !wallAt(0, c) && snakeAt(0, c) < 0);
        b.r = 0; b.c = cs[0] ?? b.c;
        say(`MEGA JUICE 9000! ${b.name} rockets to the far edge.`);
        break;
      }
      const ahead = active().filter(o => o !== b && o.r < b.r);
      [b, ...ahead].forEach(o => {
        o.c = G.portals.slice().sort((x, y) => Math.abs(x - o.c) - Math.abs(y - o.c))[0];
        o.r = 0; o.safe = true;
      });
      say(ahead.length ? `MEGA JUICE 9000! ${b.name} rockets through the exit, bulldozing ${ahead.map(o => o.name).join(' and ')} along.` : `MEGA JUICE 9000! ${b.name} rockets straight through the exit.`);
      break;
    }
    case 'poison':
      if (p.safe) { say('You’re already through the exit. Snack time anyway.'); break; }
      p.poison = true; say(`Sugar crash! ${p.name} sits down with a granola bar and loses their next turn.`); break;
    case 'disease': {
      if (p.safe) { say('You’re already through the exit. The syrup misses you.'); break; }
      p.disease = 2;
      if (eraOf().id === 'sugar') {
        const near = active().filter(o => o !== p && !o.shed && Math.max(Math.abs(o.r - p.r), Math.abs(o.c - p.c)) <= 1);
        near.forEach(o => { o.disease = 2; });
        say(near.length ? `SYRUP SPLASH! ${p.name} and ${near.map(o => o.name).join(', ')} are sticky for 2 turns.` : `Syrup everywhere! ${p.name} is sticky for 2 turns.`);
      } else say(`${p.name} is sticky and moves half speed for 2 turns.`);
      break;
    }
    case 'lost': {
      if (p.safe) { say('You’re already through the exit. You wipe your glasses.'); break; }
      const v = await choose({ prompt: 'Glasses fogged up! Which way do you stumble?', buttons: [{ label: '← Left', value: -1 }, { label: 'Right →', value: 1 }] });
      for (let i = 0; i < 2; i++) {
        const nc = p.c + v;
        if (!inB(p.r, nc) || wallAt(p.r, nc) || snakeAt(p.r, nc) >= 0) break;
        p.c = nc; render(); await sleep(140);
        arrive(p); if (p.safe) break;
      }
      if (!p.safe) say(`${p.name} stumbles ${v < 0 ? 'left' : 'right'} and bonks into nothing.`);
      break;
    }
  }
  render();
}

async function snakeEyes(p) {
  sendToStart(p);
  render();
  await modal(`<div class="body"><div class="bonus">${dieHTML(1)}${dieHTML(1, 'snake')}<div><b>Sugar spike!</b> Double 1s. Your turn is over: back to the start of the realm, and the pancreas moves 2.</div></div><div class="modal-btns"><button class="btn primary" data-v="ok">Ugh. OK</button></div></div>`);
  say(`Sugar spike! ${p.name} goes back to the start.`);
  await snakeMove(2);
  const card = EYES_CARDS[rnd(EYES_CARDS.length)];
  await showCard('eyes', card);
  if (card.id === 'hiss') { p.hiss = true; say(`Existential hiss. Next turn ${p.name} only rolls for the pancreas.`); }
  if (card.id === 'shed') { p.shed = 1; say(`${p.name} sheds their skin. Safe until their next turn, but they can’t move then. Gross.`); }
  if (card.id === 'fortify') {
    const head = G.body[0];
    const side = head[1] < p.c ? -1 : 1;
    const spots = [[p.r - 1, p.c], [p.r, p.c + side], [p.r, p.c - side]];
    let built = 0;
    for (const [r, c] of spots) {
      if (built >= 2) break;
      if (cellFree(r, c) && pathsOK([[r, c]])) { G.walls.push([r, c]); built++; }
    }
    say(built ? `Skippy digs like a maniac! ${built} dirt wall${built > 1 ? 's' : ''} go up around ${p.name}.` : 'Skippy tries to dig but there’s no room. He digs at the air instead.');
  }
  render();
}

// ───────────────────────── turn loop ─────────────────────────
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { /* storage unavailable */ }
}
function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } }

async function playTurn() {
  const p = cur();
  G.dice = null; G.blockade = false; G.squeeze = false; afterFn = null;
  diceView = null;
  save();
  if (p.poison) {
    p.poison = false;
    say(`${p.name} is still recovering from a sugar crash and sits this turn out.`);
    await choose({ prompt: '', buttons: [{ label: 'Next turn', value: 1, cls: 'primary' }] });
    return;
  }
  const hiss = p.hiss; p.hiss = false;
  const shed = p.shed > 0; p.shed = 0;
  const snakeTurn = G.players.length < 3 || G.turn % 2 === 0;

  let prompt = hiss ? 'Existential hiss! Only the pancreas rolls this turn.' : shed ? 'You’re shedding your skin and can’t move this turn.' : 'Roll the dice.';
  for (;;) {
    const v = await choose({ prompt, buttons: [{ label: 'Roll', value: 'roll', cls: 'primary' }, ...extraButtons(p, 'move')] });
    if (v === 'roll') break;
    await useExtra(p, v);
    if (afterFn) { const f = afterFn; afterFn = null; await f(); }
  }

  const you = hiss ? 0 : d6(), sn = d6();
  await rollAnim(you, sn);
  G.dice = { you, sn };
  if (!hiss && you === 1 && sn === 1) { await snakeEyes(p); return; }

  if (!hiss && !shed) {
    let steps = you;
    if (p.disease > 0) { steps = Math.ceil(you / 2); p.disease--; }
    await movePhase(p, steps, `Move up to ${steps} space${steps > 1 ? 's' : ''}${p.disease >= 0 && steps !== you ? ' (sick: half speed)' : ''}. Tap a highlighted square.`);
  } else if (shed) {
    for (;;) {
      const v = await choose({ prompt: 'You can’t move this turn.', buttons: [{ label: 'Continue', value: 'go', cls: 'primary' }, ...extraButtons(p, 'move')] });
      if (v === 'go') break;
      await useExtra(p, v);
      if (afterFn) { const f = afterFn; afterFn = null; await f(); }
    }
  }
  if (allSafe()) return;

  if (hiss || snakeTurn) {
    if (G.blockade) say(`Skippy is still barking. ${FOE} doesn’t dare move.`);
    else if (G.confuse && !hiss) { G.confuse = false; say(`${FOE} is still wiping lemonade out of his eye. He stays put.`); }
    else if (G.digest) { G.digest = false; say(`${FOE} is still digesting. *burp*`); }
    else { say(`${FOE} stomps ${G.dice.sn}. “${taunt()}”`); await sleep(250); await snakeMove(G.dice.sn); }
  } else say(`${FOE} is doing his skincare routine this turn.`);
  if (hiss || allSafe()) { await sleep(400); return; }

  await sleep(350);
  await questionPhase(p, G.dice.sn);
}

async function endTurn() {
  if (allSafe()) await nextEra();
  G.turn++;
  for (let i = 1; i <= G.players.length; i++) {
    const j = (G.cur + i) % G.players.length;
    if (!G.players[j].safe) { G.cur = j; break; }
  }
}

async function nextEra() {
  if (G.era === ERAS.length - 1) { G.over = 'win'; throw END; }
  const done = eraOf().name;
  G.era++;
  setupEra();
  render();
  await modal(`${eraBand()}<div class="body"><p><b>Everyone escaped ${esc(done)}.</b> ${esc(eraOf().intro)}</p><div class="modal-btns"><button class="btn primary" data-v="ok">Onward to ${esc(eraOf().name)}</button></div></div>`);
  G.turn = -1; // so the first turn of the era is turn 0
  G.cur = G.players.length - 1;
}

async function loop() {
  try {
    while (!G.over) { await playTurn(); await endTurn(); }
  } catch (e) {
    if (e !== END) { console.error(e); throw e; }
  }
  await gameOver();
}

async function gameOver() {
  clearSave();
  render();
  const win = G.over === 'win';
  const html = win
    ? `<div class="band" style="background:var(--tim)"><h2>Insulin is back!</h2><p>${FOE} ended with ${G.len} power. ${G.juiceGot || 0} juice boxes were harmed.</p></div><div class="body"><p>Tim slithers into the Insulin Vault, Skippy barks at absolutely everything, and ${FOE} shrinks back to a normal pancreas size. He agrees to go back to his day job, but he keeps the eye patch. He’s earned it.</p>`
    : `<div class="band" style="background:#222"><h2>The pancreas wins</h2><p>${FOE} reached ${G.len} power in ${esc(eraOf().name)}.</p></div><div class="body"><p>He drinks every juice box in the land, puts on a crown, and makes everyone call him “Your Pancreatic Majesty.” Skippy refuses. Good boy, Skippy. Try again?</p>`;
  const v = await modal(`${html}<div class="modal-btns"><button class="btn primary" data-v="again">Play again</button><button class="btn" data-v="home">Home</button></div></div>`);
  if (v === 'again') { newGame(G.players.map(p => ({ name: p.name, ch: p.ch })), G.solo); startGame(true); }
  else showScreen('home');
}

// ───────────────────────── rendering ─────────────────────────
const PANCREAS_SVG = `
  <path d="M-15 6 L-23 23 H23 L15 6Z" fill="#a3122a"/><path d="M-15 6 L-19 23 H-14Z" fill="#7a0d1f"/>
  <path d="M-21 3C-23-8-13-16-3-14C5-19 16-17 20-9C25-1 19 10 9 10C1 15-10 16-16 12C-20 10-21 7-21 3Z" fill="#e8902a" stroke="#7a3f0c" stroke-width="2"/>
  <circle cx="-13" cy="2" r="2" fill="#f5b552"/><circle cx="-9" cy="-9" r="2.2" fill="#f5b552"/><circle cx="14" cy="-11" r="1.8" fill="#f5b552"/><circle cx="17" cy="3" r="1.8" fill="#f5b552"/>
  <path d="M-20-9 L19-1" stroke="#111" stroke-width="1.6"/>
  <ellipse cx="-4" cy="-5" rx="5.5" ry="4.5" fill="#111"/>
  <circle cx="9" cy="-4" r="4.6" fill="#fff" stroke="#7a3f0c" stroke-width="1"/><circle cx="8" cy="-3.5" r="2.1" fill="#111"/>
  <path d="M3-11 L14-7" stroke="#4a2408" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M-9 3Q2 12 13 3Z" fill="#3a0d0d"/><path d="M-6 3.6l1.8 3 1.8-3.4M0 4.4l1.8 3 1.8-3.2M6 4l1.6 2.6 1.6-3.2" fill="#fff"/>`;

function render() {
  if (!G || $('game').hidden) return;
  document.documentElement.style.setProperty('--era', eraOf().color);
  renderEras(); renderBoard(); renderPanel();
}

function renderEras() {
  $('eras').innerHTML = ERAS.map((e, i) =>
    `<div class="era-pill ${i < G.era ? 'done' : ''} ${i === G.era ? 'now' : ''}" title="${e.name}">${eraSVG(e.id)}<span>${i === G.era ? e.name : e.short}</span></div>`).join('');
}

function renderBoard() {
  const W = COLS * S, H = ROWS * S, e = eraOf();
  const svg = $('board');
  svg.setAttribute('viewBox', `-4 -4 ${W + 8} ${H + 8}`);
  let h = `<rect x="-4" y="-4" width="${W + 8}" height="${H + 8}" rx="14" fill="var(--board)"/>`;
  // edges
  h += `<rect x="0" y="0" width="${W}" height="${S}" rx="8" fill="${e.color}" opacity=".16"/>`;
  h += `<rect x="0" y="${H - S}" width="${W}" height="${S}" rx="8" fill="var(--foe)" opacity=".1"/>`;
  // watermark era icon
  h += `<g transform="translate(${W / 2 - 84} ${H / 2 - 84}) scale(3.5)" fill="${e.color}" opacity=".07">${ERA_ICON[e.id]}</g>`;
  // cells
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    h += `<rect x="${c * S + 2}" y="${r * S + 2}" width="${S - 4}" height="${S - 4}" rx="7" fill="${(r + c) % 2 ? 'var(--cell2)' : 'var(--cell)'}" opacity=".9"/>`;
  }
  // highlights
  if (ui.cells) {
    const col = ui.cellStyle === 'wall' ? 'var(--ink)' : ui.cellStyle === 'pick' ? 'var(--gold)' : e.color;
    for (const k of ui.cells.keys()) {
      const r = Math.floor(k / COLS), c = k % COLS;
      h += `<rect class="hl" x="${c * S + 4}" y="${r * S + 4}" width="${S - 8}" height="${S - 8}" rx="6" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>`;
    }
  }
  // sugar pit
  {
    const x = G.rift * S + S / 2, y = (ROWS - 1) * S + S / 2;
    h += `<ellipse cx="${x}" cy="${y}" rx="19" ry="12" fill="#2a0a1a"/><ellipse cx="${x}" cy="${y - 2}" rx="13" ry="6" fill="#d9577a" opacity=".55"/><path d="M${x - 14} ${y - 6} v6 M${x + 12} ${y - 7} v5" stroke="#f7c6d9" stroke-width="3" stroke-linecap="round"/>`;
  }
  // juice boxes
  (G.juice || []).forEach(([r, c], i) => {
    const x = c * S + S / 2, y = r * S + S / 2, col = ['#7b3fa0', '#e07a1f', '#3f9a3a'][(r + c) % 3];
    h += `<g class="juice" transform="translate(${x} ${y})"><g>
      <path d="M3 -12 v-7 l5 -3" stroke="#eee" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="-9" y="-12" width="18" height="24" rx="3" fill="${col}" stroke="rgba(0,0,0,.25)"/>
      <rect x="-6.5" y="-5" width="13" height="10" rx="2" fill="#fff" opacity=".92"/>
      <circle cx="0" cy="0" r="3" fill="${col}"/></g></g>`;
  });
  // portals
  G.portals.forEach(c => {
    const x = c * S + S / 2, y = S / 2;
    h += `<circle cx="${x}" cy="${y}" r="19" fill="${e.color}" opacity=".25"/>
      <circle class="portal-ring" cx="${x}" cy="${y}" r="16" fill="none" stroke="${e.color}" stroke-width="4" stroke-dasharray="14 6"/>
      <circle cx="${x}" cy="${y}" r="8" fill="${e.color}"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.5" fill="#fff" opacity=".8"/>`;
  });
  // walls
  G.walls.forEach(([r, c]) => {
    const x = c * S + 3, y = r * S + 3, w = S - 6;
    h += `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="5" fill="color-mix(in srgb, ${e.color} 55%, #222)"/>
      <path d="M${x} ${y + w / 3}h${w}M${x} ${y + 2 * w / 3}h${w}M${x + w / 2} ${y}v${w / 3}M${x + w / 4} ${y + w / 3}v${w / 3}M${x + 3 * w / 4} ${y + w / 3}v${w / 3}M${x + w / 2} ${y + 2 * w / 3}v${w / 3}" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>`;
  });
  // the evil pancreas and his sugar trail
  const pts = G.body.map(([r, c]) => [c * S + S / 2, r * S + S / 2]);
  if (pts.length > 1) {
    const d = 'M' + pts.map(p => p.join(' ')).join(' L');
    h += `<path d="${d}" fill="none" stroke="var(--foe-dark)" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
      <path d="${d}" fill="none" stroke="var(--foe-light)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  pts.slice(1).forEach(([x, y], i) => {
    const sz = i === pts.length - 2 ? 10 : 14;
    h += `<rect x="${x - sz / 2}" y="${y - sz / 2}" width="${sz}" height="${sz}" rx="3" fill="#fff" stroke="var(--foe)" stroke-width="1.5" transform="rotate(${(i * 37) % 40 - 20} ${x} ${y})"/>
      <path d="M${x - sz / 4} ${y - sz / 4}h.01M${x + sz / 4} ${y + sz / 6}h.01" stroke="var(--foe)" stroke-width="2" stroke-linecap="round"/>`;
  });
  if (pts.length) {
    const [x, y] = pts[0];
    const flip = pts.length > 1 && pts[0][0] < pts[1][0] ? -1 : 1;
    h += `<g transform="translate(${x} ${y})"><g class="foe-bob"><g transform="scale(${flip} 1)">${PANCREAS_SVG}</g></g></g>`;
  }
  // travelers
  const groups = {};
  active().forEach(p => { (groups[K(p.r, p.c)] ||= []).push(p); });
  Object.values(groups).forEach(g => g.forEach((p, i) => {
    const off = g.length > 1 ? (i - (g.length - 1) / 2) * 10 : 0;
    const x = p.c * S + S / 2 + off, y = p.r * S + S / 2 + (g.length > 1 ? (i % 2 ? 4 : -4) : 0);
    const isCur = p === cur() && !G.over;
    h += `<g transform="translate(${x} ${y})">
      ${isCur ? `<circle r="20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` : ''}
      ${p.shed ? `<circle r="20" fill="none" stroke="var(--gold)" stroke-width="3" stroke-dasharray="4 3"/>` : ''}
      <circle r="16" fill="${CH[p.ch].color}" stroke="#fff" stroke-width="2.5"/>
      <g transform="translate(-10 -10) scale(.833)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${CH[p.ch].glyph}</g>
    </g>`;
  }));
  // click targets
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const go = ui.cells && ui.cells.has(K(r, c));
    h += `<rect class="hit${go ? ' go' : ''}" data-k="${K(r, c)}" x="${c * S}" y="${r * S}" width="${S}" height="${S}" fill="transparent"/>`;
  }
  svg.innerHTML = h;
}

function renderDice() {
  const dv = diceView;
  $('dice').innerHTML = dv
    ? dieHTML(dv.you, dv.spin && dv.only !== 'sn' ? 'spin' : '') + dieHTML(dv.sn, 'snake' + (dv.spin ? ' spin' : ''))
    : dieHTML(0) + dieHTML(0, 'snake');
}

function renderPanel() {
  const p = cur();
  const ml = maxLen();
  $('len').textContent = `${G.len} / ${ml}`;
  const lc = $('lencells');
  lc.className = 'lencells' + (G.len >= ml - 4 ? ' danger' : '');
  lc.style.gridTemplateColumns = `repeat(${ml}, minmax(0, 1fr))`;
  lc.innerHTML = Array.from({ length: ml }, (_, i) => `<i class="${i < G.len ? 'on' : ''}"></i>`).join('');

  const ch = CH[p.ch];
  const chips = [];
  chips.push(p.used ? `<span class="chip">${ch.skill} used</span>` : `<span class="chip good">${ch.skill} ready</span>`);
  if (p.attack) chips.push(`<span class="chip good">Fruit Punch ×${p.attack}</span>`);
  if (p.poison) chips.push('<span class="chip bad">Sugar crash</span>');
  if (p.disease) chips.push(`<span class="chip bad">Sticky · ${p.disease}</span>`);
  if (p.hiss) chips.push('<span class="chip bad">Existential hiss</span>');
  if (p.shed) chips.push('<span class="chip good">Shed skin</span>');
  if (eraOf().id === 'lair' && !G.portals.length) chips.push(`<span class="chip">Vault ${G.modernRight}/3</span>`);
  $('who').innerHTML = `${tokSVG(p.ch)}<div><h3>${esc(p.name)}’s turn</h3><p>${ch.name} ${ch.title} · ${ch.skill}: ${ch.text}</p><div class="chips">${chips.join('')}</div></div>`;

  renderDice();
  const many = G.players.length >= 3;
  $('snake-note').textContent = G.digest ? 'The pancreas is digesting: he skips his next move.' : G.confuse ? 'The pancreas has lemonade in his eye: he skips his next roll.'
    : many ? (G.turn % 2 === 0 ? 'The pancreas moves this turn.' : 'The pancreas is busy with skincare this turn.') : '';

  $('event').textContent = G.msg || '';
  $('prompt').textContent = ui.prompt || '';
  const acts = $('actions');
  acts.innerHTML = (ui.buttons || []).map((b, i) => `<button class="btn small ${b.cls || ''}" data-i="${i}">${esc(b.label)}</button>`).join('');

  $('team').innerHTML = G.players.map(o =>
    `<span class="mate${o === p ? ' cur' : ''}${o.safe ? ' safe' : ''}">${tokSVG(o.ch, true)}${esc(o.name)}${o.safe ? ' ✓' : ''}</span>`).join('');
}

// ───────────────────────── screens ─────────────────────────
function showScreen(id) {
  ['home', 'setup', 'game'].forEach(s => { $(s).hidden = s !== id; });
  if (id === 'home') {
    document.documentElement.style.setProperty('--era', ERAS[0].color);
    let has = false;
    try { has = !!localStorage.getItem(SAVE_KEY); } catch (e) { /* ignore */ }
    $('b-continue').hidden = !has;
  }
  window.scrollTo(0, 0);
}

function startGame(fresh) {
  showScreen('game');
  ui = {}; diceView = null;
  render();
  const go = async () => {
    if (fresh) {
      await modal(`${eraBand('A legendary quest against the evil pancreas')}<div class="body"><p class="story">${STORY}</p><p>${esc(ERAS[0].intro)}</p><div class="modal-btns"><button class="btn primary" data-v="ok">LET’S GOOOO</button></div></div>`);
    }
    loop();
  };
  go();
}

let setupMode = 'party', picked = [];
const baseTeam = () => FIXED.map(id => ({ ch: id, name: CH[id].name }));
function openSetup(mode) {
  if (mode === 'solo') { newGame(baseTeam(), true); startGame(true); return; }
  setupMode = mode; picked = baseTeam();
  $('setup-title').textContent = 'Assemble the squad';
  $('setup-sub').textContent = 'Tim and Skippy always come (it’s their quest). Add up to 4 friends for pass and play, and type in who’s playing each one.';
  renderSetup();
  showScreen('setup');
}

function renderSetup() {
  $('chars').innerHTML = CHARS.map(c => {
    const i = picked.findIndex(x => x.ch === c.id);
    const fixed = FIXED.includes(c.id);
    return `<button class="char${i >= 0 ? ' on' : ''}${fixed ? ' fixed' : ''}" data-ch="${c.id}" aria-pressed="${i >= 0}">
      ${tokSVG(c.id)}<b>${c.name} <small>${c.title}</small></b><span class="sk">${c.skill}${fixed ? ' · always in' : ''}</span><span class="tx">${c.text}</span>
      ${i >= 0 ? `<span class="num">${i + 1}</span>` : ''}</button>`;
  }).join('');
  $('team-names').innerHTML = picked.map((x, i) =>
    `<label class="tn">${tokSVG(x.ch, true)}<input id="name-${x.ch}" data-ch="${x.ch}" value="${esc(x.name)}" maxlength="16" aria-label="Name for player ${i + 1}"></label>`).join('');
  const n = picked.length;
  $('b-start').disabled = false;
  $('b-start').textContent = `Start with ${n} heroes`;
}

// ───────────────────────── home art ─────────────────────────
// ───────────────────────── events ─────────────────────────
$('actions').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b || !ui.buttons || !ui.resolve) return;
  ui.resolve(ui.buttons[+b.dataset.i].value);
});
$('board').addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (!t || !ui.cells || !ui.resolve) return;
  const v = ui.cells.get(+t.dataset.k);
  if (v !== undefined) ui.resolve(v);
});
$('b-solo').onclick = () => openSetup('solo');
$('b-party').onclick = () => openSetup('party');
$('b-back').onclick = () => showScreen('home');
$('b-rules').onclick = () => modal(RULES_HTML);
$('b-help').onclick = () => { if ($('modal').hidden) modal(RULES_HTML); };
$('b-menu').onclick = async () => {
  if (!$('modal').hidden) return;
  const v = await modal(`<div class="body"><h3>Menu</h3><p>Your game is saved at the start of every turn.</p><div class="modal-btns"><button class="btn primary" data-v="close">Back to the game</button><button class="btn" data-v="rules">How to play</button><button class="btn" data-v="home">Quit to home</button></div></div>`);
  if (v === 'rules') modal(RULES_HTML);
  if (v === 'home') location.reload();
};
$('b-continue').onclick = () => {
  try { G = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { G = null; }
  if (G && G.players) startGame(false); else showScreen('home');
};
$('chars').addEventListener('click', e => {
  const b = e.target.closest('.char');
  if (!b) return;
  const id = b.dataset.ch, i = picked.findIndex(x => x.ch === id);
  if (FIXED.includes(id)) return;
  if (i >= 0) picked.splice(i, 1);
  else if (picked.length < 6) picked.push({ ch: id, name: CH[id].name });
  renderSetup();
});
$('team-names').addEventListener('input', e => {
  const x = picked.find(p => p.ch === e.target.dataset.ch);
  if (x) x.name = e.target.value;
});
$('b-start').onclick = () => {
  const team = picked.map(x => ({ ch: x.ch, name: (x.name || '').trim() || CH[x.ch].name }));
  newGame(team, setupMode === 'solo');
  startGame(true);
};

// ───────────────────────── boot ─────────────────────────
window.claude?.hot?.snapshot?.(() => (G && !G.over ? G : {}));
const boot = data => {
  if (data && data.players) { G = data; startGame(false); }
  else showScreen('home');
};
if (window.claude?.hot?.ready) window.claude.hot.ready(boot);
else boot(window.claude?.hot?.data ?? {});

// test hook
window.__ts = { get G() { return G; }, get ui() { return ui; } };
}
