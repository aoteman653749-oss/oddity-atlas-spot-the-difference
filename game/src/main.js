// main.js — Oddity Atlas: game state, rendering, input.
// Six hand-drawn-in-code plates, each shown as a pair of near-identical
// pictures. Click a difference on either picture before the sand runs out.
// A magnifying lens follows your cursor; combos, hints and stars reward
// a sharp eye. Everything runs offline from these static files.

import { W, H, rng, rr, circ, ell, poly, line, fill, grad, glow, star, text } from './paint.js';
import { workshop, bakery } from './scenes-a.js';
import { bookshop, abyss } from './scenes-b.js';
import { festival, dragon } from './scenes-c.js';
import { audio } from './audio.js';

const LEVELS = [workshop, bakery, bookshop, abyss, festival, dragon];
const VIEW_W = 1600;
const VIEW_H = 900;
const PANEL_Y = 148;
const PANEL_X = [24, 816];
const SHOT = new URLSearchParams(location.search).get('shot');

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  combo: 0,
  comboT: 0,
  timeLeft: 0,
  hints: 3,
  mistakes: 0,
  hintsUsed: 0,
  paused: false,
  over: false,
  won: false,
  message: '',
  messageT: 0,
  hintId: null,
  hintT: 0,
  wrongMark: null,
  shake: 0,
  particles: [],
  mouse: { x: -999, y: -999, panel: -1 },
  cursor: { panel: 0, x: W / 2, y: H / 2, active: false },
  lens: true,
  buttons: [],
  best: {},
};

try { state.best = JSON.parse(localStorage.getItem('oddity-atlas-best') || '{}'); } catch { state.best = {}; }

let panelCache = [null, null];

function renderPanel(level, twin) {
  const c = document.createElement('canvas');
  c.width = W * 2;
  c.height = H * 2;
  const g = c.getContext('2d');
  g.scale(2, 2);
  const ids = new Set(level.diffs.map((d) => d.id));
  level.paint(g, (id) => twin && ids.has(id));
  return c;
}

function startLevel(i, keepScore = false) {
  state.level = i;
  const lv = LEVELS[i];
  panelCache = [renderPanel(lv, false), renderPanel(lv, true)];
  state.found = new Set();
  if (!keepScore) state.score = 0;
  state.combo = 0;
  state.comboT = 0;
  state.timeLeft = lv.time;
  state.hints = 3;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.paused = false;
  state.over = false;
  state.won = false;
  state.hintId = null;
  state.wrongMark = null;
  state.particles = [];
  state.message = `${lv.title} — find ${lv.diffs.length} differences`;
  state.messageT = 4;
}

function remaining() {
  return LEVELS[state.level].diffs.filter((d) => !state.found.has(d.id));
}

function burst(x, y, panel) {
  const r = rng((Math.random() * 1e9) | 0);
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2;
    const sp = 40 + r() * 150;
    state.particles.push({
      x: PANEL_X[panel] + x, y: PANEL_Y + y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
      life: 0.9, t: 0, col: ['#ffd98a', '#8fe3a8', '#f2a7bb', '#9adbe8'][i % 4],
      r: 2.5 + r() * 3.5,
    });
  }
}

function mark(panel, x, y) {
  if (state.paused || state.over) return;
  audio.unlock();
  const lv = LEVELS[state.level];
  const hit = lv.diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (hit) {
    state.found.add(hit.id);
    state.combo = state.comboT > 0 ? state.combo + 1 : 1;
    state.comboT = 6;
    const gain = 100 + (state.combo - 1) * 25;
    state.score += gain;
    state.message = `Found: ${hit.label}  (+${gain}${state.combo > 1 ? ` · combo ×${state.combo}` : ''})`;
    state.messageT = 3.2;
    if (state.hintId === hit.id) state.hintId = null;
    burst(hit.x, hit.y, 0);
    burst(hit.x, hit.y, 1);
    audio.found(state.combo - 1);
    if (state.found.size === lv.diffs.length) {
      state.won = true;
      state.over = true;
      const bonus = Math.round(state.timeLeft) * 5;
      state.score += bonus;
      state.message = `Plate complete! Time bonus +${bonus}`;
      const stars = starsFor();
      const prev = state.best[lv.id] || { stars: 0, score: 0 };
      state.best[lv.id] = {
        stars: Math.max(prev.stars, stars),
        score: Math.max(prev.score, state.score),
      };
      try { localStorage.setItem('oddity-atlas-best', JSON.stringify(state.best)); } catch { /* offline file */ }
      audio.win();
    }
  } else {
    state.mistakes++;
    state.combo = 0;
    state.comboT = 0;
    state.score = Math.max(0, state.score - 40);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMark = { panel, x, y, t: 0.75 };
    state.shake = 0.3;
    state.message = 'Nothing there — −5 seconds';
    state.messageT = 2;
    audio.wrong();
    if (state.timeLeft <= 0) timeUp();
  }
}

function starsFor() {
  const faults = state.mistakes + state.hintsUsed * 2;
  if (faults <= 1) return 3;
  if (faults <= 5) return 2;
  return 1;
}

function timeUp() {
  state.over = true;
  state.won = false;
  state.message = 'The sand ran out — the dashed rings show what hid from you';
  audio.lose();
}

function useHint() {
  if (state.paused || state.over || state.hints <= 0) return;
  const left = remaining();
  if (!left.length) return;
  audio.unlock();
  state.hints--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - 60);
  const pick = left[(Math.random() * left.length) | 0];
  state.hintId = pick.id;
  state.hintT = 2.8;
  state.message = 'The lens glimmers somewhere… (−60)';
  state.messageT = 2.4;
  audio.hint();
}

/* ------------------------------ drawing ------------------------------ */

function drawBackground(t) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, VIEW_H, [[0, '#241a3d'], [0.55, '#2e2148'], [1, '#1c1430']]);
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const r = rng(1234);
  for (let i = 0; i < 110; i++) {
    const x = r() * VIEW_W;
    const y = r() * VIEW_H;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i * 1.7));
    star(ctx, x, y, 1.6 + r() * 2.2, `rgba(255,240,200,${0.25 * tw})`);
  }
}

function button(x, y, w, h, label, action, opts = {}) {
  const hover = state.mouse.x >= x && state.mouse.x <= x + w && state.mouse.y >= y && state.mouse.y <= y + h;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = opts.active ? '#e3b959' : hover ? 'rgba(255,233,168,0.28)' : 'rgba(255,255,255,0.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,168,0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 19,
    opts.active ? '#3d2c1c' : '#ffe9a8', 'center', 700, 'Verdana, sans-serif');
  state.buttons.push({ x, y, w, h, action });
}

function drawHeader(t) {
  const lv = LEVELS[state.level];
  text(ctx, 'ODDITY ATLAS', 28, 40, 40, '#f2d06b', 'left', 700, 'Georgia, serif');
  text(ctx, 'spot the difference · six curious plates', 30, 74, 17, 'rgba(255,240,220,0.75)', 'left', 400, 'Georgia, serif');

  // level pills
  LEVELS.forEach((l, i) => {
    const x = 470 + i * 62;
    const best = state.best[l.id];
    button(x, 22, 52, 40, `${i + 1}`, () => startLevel(i), { active: i === state.level, size: 20 });
    if (best) {
      for (let s = 0; s < best.stars; s++) star(ctx, x + 14 + s * 13, 74, 6, '#f2d06b');
    }
  });

  // remaining counter — the number that matters
  const left = remaining().length;
  rr(ctx, 868, 16, 224, 58, 29);
  ctx.fillStyle = 'rgba(227,185,89,0.16)';
  ctx.fill();
  ctx.strokeStyle = '#e3b959';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, `${left}`, 916, 46, 42, '#ffe9a8', 'center', 700, 'Georgia, serif');
  text(ctx, left === 1 ? 'difference\nto find' : 'differences\nto find', 962, 46, 16, 'rgba(255,240,220,0.9)', 'left', 400, 'Verdana, sans-serif');

  text(ctx, `SCORE ${state.score}`, 1140, 34, 24, '#fff7e6', 'left', 700, 'Verdana, sans-serif');
  if (state.combo > 1 && state.comboT > 0) {
    text(ctx, `combo ×${state.combo}`, 1140, 64, 19, '#f6b26b', 'left', 700, 'Verdana, sans-serif');
  } else {
    text(ctx, lv.sub, 1140, 64, 16, 'rgba(255,240,220,0.65)', 'left', 400, 'Georgia, serif');
  }

  button(1368, 20, 96, 40, `Hint ×${state.hints}`, useHint, { size: 18 });
  button(1472, 20, 104, 40, state.paused ? 'Resume' : 'Pause', () => { state.paused = !state.paused; }, { size: 18 });
  button(1368, 68, 96, 36, 'Restart', () => startLevel(state.level), { size: 16 });
  button(1472, 68, 104, 36, audio.muted ? 'Sound off' : 'Sound on', () => audio.toggleMute(), { size: 16 });

  text(ctx, lv.title, 28, 122, 30, '#fff7e6', 'left', 700, 'Georgia, serif');
  text(ctx, 'original', PANEL_X[0] + W - 6, 122, 17, 'rgba(255,240,220,0.6)', 'right', 400, 'Georgia, serif');
  text(ctx, 'the twin', PANEL_X[1] + 6, 122, 17, 'rgba(255,240,220,0.6)', 'left', 400, 'Georgia, serif');

  // timer bar
  const frac = Math.max(0, state.timeLeft / lv.time);
  rr(ctx, 24, 132, VIEW_W - 48, 9, 4.5);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  const urgent = state.timeLeft < 20 && !state.over;
  rr(ctx, 24, 132, (VIEW_W - 48) * frac, 9, 4.5);
  ctx.fillStyle = urgent
    ? (Math.sin(t * 9) > 0 ? '#e85d5d' : '#c1272d')
    : grad(ctx, 24, 0, VIEW_W - 24, 0, [[0, '#4dc9a8'], [0.6, '#e3b959'], [1, '#f2994a']]);
  ctx.fill();
  const mm = Math.floor(state.timeLeft / 60);
  const ss = String(Math.floor(state.timeLeft % 60)).padStart(2, '0');
  text(ctx, `${mm}:${ss}`, VIEW_W - 28, 122, 24, urgent ? '#ff9a9a' : '#ffe9a8', 'right', 700, 'Verdana, sans-serif');
}

function drawPanel(panel, t) {
  const lv = LEVELS[state.level];
  const shakeX = state.shake > 0 ? Math.sin(t * 70) * 5 * state.shake * 3 : 0;
  const x = PANEL_X[panel] + shakeX;
  const y = PANEL_Y;
  // gilt frame
  rr(ctx, x - 7, y - 7, W + 14, H + 14, 16);
  ctx.fillStyle = grad(ctx, x, y, x + W, y + H, [[0, '#c9a24b'], [0.5, '#8a6a34'], [1, '#e3b959']]);
  ctx.fill();
  ctx.save();
  rr(ctx, x, y, W, H, 10);
  ctx.clip();
  ctx.drawImage(panelCache[panel], x, y, W, H);
  // drifting dust motes
  const r = rng(panel * 31 + 7);
  for (let i = 0; i < 22; i++) {
    const mx = x + ((r() * W + t * (6 + r() * 10)) % W);
    const my = y + ((r() * H + Math.sin(t * 0.6 + i) * 14 + H) % H);
    circ(ctx, mx, my, 1.8);
    fill(ctx, 'rgba(255,244,214,0.35)');
  }
  ctx.restore();

  // found markers, numbered in the order found, on both pictures
  [...state.found].forEach((id, idx) => {
    const d = lv.diffs.find((v) => v.id === id);
    const rad = Math.max(27, d.r * 0.78);
    circ(ctx, x + d.x, y + d.y, rad);
    ctx.strokeStyle = 'rgba(46,160,90,0.95)';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    circ(ctx, x + d.x, y + d.y, rad + 3.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();
    circ(ctx, x + d.x + rad * 0.78, y + d.y - rad * 0.78, 13);
    fill(ctx, '#2ea05a');
    text(ctx, `${idx + 1}`, x + d.x + rad * 0.78, y + d.y - rad * 0.78 + 1, 16, '#fff', 'center', 700, 'Verdana, sans-serif');
  });

  // hint glimmer
  if (state.hintId && state.hintT > 0) {
    const d = lv.diffs.find((v) => v.id === state.hintId);
    const pulse = 34 + Math.sin(t * 6) * 9;
    circ(ctx, x + d.x, y + d.y, pulse);
    ctx.strokeStyle = 'rgba(255,217,138,0.95)';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    glow(ctx, x + d.x, y + d.y, 58, 'rgba(255,217,138,0.35)');
  }

  // on time-up, reveal the rest dashed
  if (state.over && !state.won) {
    for (const d of remaining()) {
      circ(ctx, x + d.x, y + d.y, Math.max(27, d.r * 0.78));
      ctx.strokeStyle = 'rgba(232,93,93,0.95)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([8, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // wrong-click cross
  if (state.wrongMark && state.wrongMark.panel === panel) {
    const { x: wx, y: wy, t: wt } = state.wrongMark;
    ctx.strokeStyle = `rgba(232,93,93,${Math.min(1, wt * 2)})`;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    line(ctx, x + wx - 16, y + wy - 16, x + wx + 16, y + wy + 16);
    line(ctx, x + wx + 16, y + wy - 16, x + wx - 16, y + wy + 16);
  }

  // keyboard cursor
  if (state.cursor.active && state.cursor.panel === panel && !state.over) {
    const cx = x + state.cursor.x;
    const cy = y + state.cursor.y;
    circ(ctx, cx, cy, 30);
    ctx.strokeStyle = '#ffe9a8';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.lineWidth = 2.5;
    line(ctx, cx - 42, cy, cx - 18, cy);
    line(ctx, cx + 18, cy, cx + 42, cy);
    line(ctx, cx, cy - 42, cx, cy - 18);
    line(ctx, cx, cy + 18, cx, cy + 42);
  }
}

function drawLens() {
  if (!state.lens || state.paused || state.over) return;
  const { x: mx, y: my, panel } = state.mouse;
  if (panel < 0) return;
  const px = mx - PANEL_X[panel];
  const py = my - PANEL_Y;
  const R = 98;
  const zoom = 1.9;
  ctx.save();
  circ(ctx, mx, my, R);
  ctx.clip();
  ctx.fillStyle = '#1c1430';
  ctx.fillRect(mx - R, my - R, R * 2, R * 2);
  ctx.drawImage(
    panelCache[panel],
    (px - R / zoom) * 2, (py - R / zoom) * 2, (R * 2 / zoom) * 2, (R * 2 / zoom) * 2,
    mx - R, my - R, R * 2, R * 2,
  );
  ctx.restore();
  circ(ctx, mx, my, R);
  ctx.strokeStyle = '#e3b959';
  ctx.lineWidth = 7;
  ctx.stroke();
  circ(ctx, mx, my, R + 5);
  ctx.strokeStyle = 'rgba(61,44,28,0.9)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // handle
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  line(ctx, mx + R * 0.72, my + R * 0.72, mx + R * 1.28, my + R * 1.28);
  ctx.strokeStyle = '#c9a24b';
  ctx.lineWidth = 5;
  line(ctx, mx + R * 0.72, my + R * 0.72, mx + R * 1.28, my + R * 1.28);
  // glass shine
  ell(ctx, mx - R * 0.42, my - R * 0.5, R * 0.3, R * 0.16, -0.6);
  fill(ctx, 'rgba(255,255,255,0.20)');
  circ(ctx, mx, my, 3.5);
  fill(ctx, 'rgba(255,233,168,0.9)');
}

function drawFooter() {
  const lv = LEVELS[state.level];
  // progress dots
  lv.diffs.forEach((d, i) => {
    const x = VIEW_W / 2 - (lv.diffs.length - 1) * 17 + i * 34;
    circ(ctx, x, 800, 11);
    if (state.found.has(d.id)) {
      fill(ctx, '#2ea05a');
      text(ctx, '✓', x, 801, 14, '#fff', 'center', 700, 'Verdana, sans-serif');
    } else {
      ctx.strokeStyle = 'rgba(255,233,168,0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });
  if (state.message && state.messageT > 0) {
    text(ctx, state.message, VIEW_W / 2, 838, 24, '#ffe9a8', 'center', 700, 'Georgia, serif');
  }
  text(ctx,
    'click either picture · the lens follows your cursor (L toggles) · arrows + Enter work too · H hint · P pause · R restart · 1–6 plates',
    VIEW_W / 2, 874, 17, 'rgba(255,240,220,0.6)', 'center', 400, 'Verdana, sans-serif');
}

function drawOverlay() {
  if (state.paused && !state.over) {
    ctx.fillStyle = 'rgba(20,14,36,0.72)';
    ctx.fillRect(0, PANEL_Y - 10, VIEW_W, H + 20);
    text(ctx, 'Paused', VIEW_W / 2, 440, 64, '#ffe9a8', 'center', 700, 'Georgia, serif');
    text(ctx, 'the plates wait, patiently', VIEW_W / 2, 492, 24, 'rgba(255,240,220,0.85)', 'center', 400, 'Georgia, serif');
    button(VIEW_W / 2 - 90, 530, 180, 52, 'Resume', () => { state.paused = false; }, { size: 22 });
    return;
  }
  if (!state.over) return;
  const lv = LEVELS[state.level];
  ctx.fillStyle = 'rgba(20,14,36,0.55)';
  ctx.fillRect(0, PANEL_Y - 10, VIEW_W, H + 20);
  const bw = 620;
  const bh = 360;
  const bx = (VIEW_W - bw) / 2;
  const by = 300;
  rr(ctx, bx, by, bw, bh, 24);
  ctx.fillStyle = grad(ctx, bx, by, bx, by + bh, [[0, '#3a2a5e'], [1, '#2a1e48']]);
  ctx.fill();
  ctx.strokeStyle = '#e3b959';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (state.won) {
    text(ctx, 'Plate complete!', VIEW_W / 2, by + 62, 48, '#ffe9a8', 'center', 700, 'Georgia, serif');
    const stars = starsFor();
    for (let i = 0; i < 3; i++) {
      star(ctx, VIEW_W / 2 - 74 + i * 74, by + 138, 34, i < stars ? '#f2d06b' : 'rgba(255,255,255,0.18)');
    }
    text(ctx, `${lv.title} · score ${state.score}`, VIEW_W / 2, by + 198, 26, '#fff7e6', 'center', 400, 'Georgia, serif');
    text(ctx, `${state.mistakes} wrong clicks · ${state.hintsUsed} hints`, VIEW_W / 2, by + 234, 20, 'rgba(255,240,220,0.75)', 'center', 400, 'Verdana, sans-serif');
    if (state.level < LEVELS.length - 1) {
      button(VIEW_W / 2 - 210, by + 272, 196, 54, 'Next plate →', () => startLevel(state.level + 1, true), { size: 22, active: true });
    } else {
      text(ctx, 'the whole atlas, solved — bravo!', VIEW_W / 2, by + 296, 24, '#8fe3a8', 'center', 700, 'Georgia, serif');
    }
    button(VIEW_W / 2 + 14, by + 272, 196, 54, 'Play again', () => startLevel(state.level), { size: 22 });
  } else {
    text(ctx, 'Time up', VIEW_W / 2, by + 62, 48, '#ff9a9a', 'center', 700, 'Georgia, serif');
    text(ctx, `you found ${state.found.size} of ${lv.diffs.length} on ${lv.title}`, VIEW_W / 2, by + 130, 26, '#fff7e6', 'center', 400, 'Georgia, serif');
    text(ctx, 'the dashed rings show the rest', VIEW_W / 2, by + 170, 21, 'rgba(255,240,220,0.75)', 'center', 400, 'Georgia, serif');
    button(VIEW_W / 2 - 110, by + 220, 220, 56, 'Try again', () => startLevel(state.level), { size: 23, active: true });
  }
}

/* ------------------------------ loop ------------------------------ */

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = SHOT ? 2.4 : now / 1000;
  if (!SHOT) {
    if (!state.paused && !state.over) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
    }
    if (state.comboT > 0) state.comboT -= dt;
    if (state.messageT > 0) state.messageT -= dt;
    if (state.hintT > 0) state.hintT -= dt;
    if (state.shake > 0) state.shake -= dt;
    if (state.wrongMark) {
      state.wrongMark.t -= dt;
      if (state.wrongMark.t <= 0) state.wrongMark = null;
    }
    for (const p of state.particles) {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
    }
    state.particles = state.particles.filter((p) => p.t < p.life);
  }

  state.buttons = [];
  drawBackground(t);
  drawHeader(t);
  drawPanel(0, t);
  drawPanel(1, t);
  drawLens();
  for (const p of state.particles) {
    circ(ctx, p.x, p.y, p.r * (1 - p.t / p.life));
    fill(ctx, p.col);
  }
  drawFooter();
  drawOverlay();
  requestAnimationFrame(frame);
}

/* ------------------------------ input ------------------------------ */

function toView(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((e.clientY - rect.top) / rect.height) * VIEW_H,
  };
}
function panelAt(x, y) {
  for (let p = 0; p < 2; p++) {
    if (x >= PANEL_X[p] && x <= PANEL_X[p] + W && y >= PANEL_Y && y <= PANEL_Y + H) return p;
  }
  return -1;
}

canvas.addEventListener('pointermove', (e) => {
  const { x, y } = toView(e);
  state.mouse = { x, y, panel: panelAt(x, y) };
});
canvas.addEventListener('pointerleave', () => {
  state.mouse = { x: -999, y: -999, panel: -1 };
});
canvas.addEventListener('pointerdown', (e) => {
  const { x, y } = toView(e);
  audio.unlock();
  const btn = [...state.buttons].reverse().find(
    (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h,
  );
  if (btn) { btn.action(); return; }
  const p = panelAt(x, y);
  if (p >= 0) mark(p, x - PANEL_X[p], y - PANEL_Y);
});

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) || e.key === 'Tab') e.preventDefault();
  audio.unlock();
  const cur = state.cursor;
  const step = e.shiftKey ? 6 : 22;
  if (k === 'arrowleft') { cur.active = true; cur.x = Math.max(0, cur.x - step); }
  else if (k === 'arrowright') { cur.active = true; cur.x = Math.min(W, cur.x + step); }
  else if (k === 'arrowup') { cur.active = true; cur.y = Math.max(0, cur.y - step); }
  else if (k === 'arrowdown') { cur.active = true; cur.y = Math.min(H, cur.y + step); }
  else if (e.key === 'Tab') { cur.active = true; cur.panel = 1 - cur.panel; }
  else if (k === 'enter' || k === ' ') mark(cur.panel, cur.x, cur.y);
  else if (k === 'h') useHint();
  else if (k === 'p') state.paused = !state.paused;
  else if (k === 'r') startLevel(state.level);
  else if (k === 'm') audio.toggleMute();
  else if (k === 'l') state.lens = !state.lens;
  else if (k === 'n' && state.won && state.level < LEVELS.length - 1) startLevel(state.level + 1, true);
  else if (/^[1-6]$/.test(k)) startLevel(Number(k) - 1);
});

/* ------------------------------ boot / shots ------------------------------ */

function setupShot(name) {
  const presets = {
    cover: { level: 0, found: 4, score: 620, time: 96, combo: 3, lensDiff: 4 },
    bakery: { level: 1, found: 5, score: 890, time: 88, combo: 2, lensDiff: 6 },
    abyss: { level: 3, found: 4, score: 1240, time: 104, combo: 4, lensDiff: 6 },
    bookshop: { level: 2, found: 4, score: 700, time: 100, combo: 2, lensDiff: 0 },
    festival: { level: 4, found: 4, score: 900, time: 110, combo: 3, lensDiff: 6 },
    dragon: { level: 5, found: 6, score: 1680, time: 112, combo: 3, lensDiff: 6 },
  };
  const p = presets[name] || presets.cover;
  startLevel(p.level);
  const lv = LEVELS[p.level];
  state.found = new Set(lv.diffs.slice(0, p.found).map((d) => d.id));
  state.score = p.score;
  state.timeLeft = p.time;
  state.combo = p.combo;
  state.comboT = 5;
  state.hints = 2;
  const target = lv.diffs[p.lensDiff];
  state.mouse = { x: PANEL_X[1] + target.x, y: PANEL_Y + target.y, panel: 1 };
  state.message = `Found: ${lv.diffs[p.found - 1].label}  (+150 · combo ×${p.combo})`;
  state.messageT = 99;
}

if (SHOT) setupShot(SHOT);
else startLevel(0);
requestAnimationFrame(frame);
