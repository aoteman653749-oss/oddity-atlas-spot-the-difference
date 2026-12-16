// scenes-b.js — plates 3–4: the Rainy Bookshop and the Abyss Lounge.

import {
  W, H, rng, rr, circ, ell, poly, line, fill, grad, glow, star, heart, text,
  wallpaper, floor, shelf, bookRow, jar, plant, pendant, bunting, cat, gear, clockFace,
} from './paint.js';

const BOOKS = ['#b5563c', '#2f7f7a', '#e3b959', '#7d4a7e', '#3f6fb5', '#c96f6f', '#3f7d4e', '#d97b2f'];

/* ---------------- Plate 3 · The Rainy Bookshop ---------------- */

function paintBookshop(c, d) {
  wallpaper(c, '#33523f', '#22392c', 'rgba(255,255,255,0.04)', 37, 'diamond');
  floor(c, 512, '#5d3d22', 'rgba(0,0,0,0.3)', '#7d4a4a');

  // tall rainy window, street beyond
  rr(c, 46, 56, 216, 360, 14); fill(c, '#3d2c1c');
  rr(c, 58, 68, 192, 336, 10);
  c.fillStyle = grad(c, 0, 68, 0, 404, [[0, '#5a7186'], [0.7, '#7d93a5'], [1, '#93a7b4']]);
  c.fill();
  c.save();
  rr(c, 58, 68, 192, 336, 10); c.clip();
  // rooftops across the street
  poly(c, [[58, 300], [110, 252], [162, 300]]); fill(c, '#42566a');
  poly(c, [[140, 310], [200, 262], [258, 310]]); fill(c, '#384c60');
  c.fillStyle = '#31445a'; c.fillRect(58, 300, 192, 104);
  const wr = rng(8);
  for (let i = 0; i < 14; i++) {
    c.fillStyle = wr() > 0.45 ? '#ffd98a' : '#26374a';
    c.fillRect(70 + wr() * 164, 312 + wr() * 66, 13, 17);
  }
  // a passer-by with an umbrella
  const umb = d('umbrella') ? '#e3b959' : '#c14b3f';
  c.beginPath(); c.arc(158, 330, 44, Math.PI, 0); c.closePath(); fill(c, umb);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2.5;
  for (const dx of [-30, -15, 0, 15, 30]) line(c, 158, 330, 158 + dx, 330 - Math.sqrt(44 * 44 - dx * dx) + 4);
  line(c, 158, 330, 158, 372);
  c.strokeStyle = '#2c3a48'; c.lineWidth = 4; line(c, 158, 330, 158, 374);
  circ(c, 158, 352, 11); fill(c, '#e8b98f');
  poly(c, [[144, 404], [172, 404], [166, 362], [150, 362]]); fill(c, '#33507e');
  // rain
  const rain = rng(99);
  c.strokeStyle = 'rgba(230,242,250,0.55)'; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = 62 + rain() * 186;
    const y = 72 + rain() * 320;
    line(c, x, y, x - 5, y + 16);
  }
  c.restore();
  c.strokeStyle = '#3d2c1c'; c.lineWidth = 7;
  line(c, 154, 68, 154, 404); line(c, 58, 236, 250, 236);
  rr(c, 40, 410, 228, 14, 5); fill(c, '#4a3220');
  plant(c, 92, 402, 0.8, '#b5563c', '#4da36a', '#f2a7bb');
  bookRow(c, 176, 410, 4, 13, BOOKS, 44);

  // framed map with a marked spot
  rr(c, 292, 66, 150, 104, 6); fill(c, '#6f4520');
  rr(c, 300, 74, 134, 88, 4); fill(c, '#e8d9b0');
  const mr = rng(4);
  c.strokeStyle = 'rgba(120,95,55,0.6)'; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(304, 88 + i * 17);
    c.bezierCurveTo(345, 78 + mr() * 22, 390, 96 + mr() * 18, 430, 86 + i * 17);
    c.stroke();
  }
  ell(c, 348, 112, 30, 17, 0.4); fill(c, '#a8c69a');
  ell(c, 402, 136, 22, 13, -0.3); fill(c, '#a8c69a');
  if (!d('mapstar')) star(c, 398, 104, 11, '#c1272d');
  else star(c, 330, 142, 11, '#c1272d');
  text(c, 'THE OLD COAST', 367, 156, 12, '#6b5636');

  // hanging plant
  line(c, 706, 0, 706, 62);
  c.strokeStyle = '#3d2c1c'; c.lineWidth = 3; line(c, 706, 0, 706, 62);
  plant(c, 706, 104, 1.0, '#3f7d8c', '#4da36a', d('hangplant') ? '#f2a7bb' : null);

  // bookshelves, right wall
  const shelfUnit = (x, y, w, rows, seed) => {
    rr(c, x - 8, y - 8, w + 16, rows * 92 + 16, 8); fill(c, '#4a3220');
    for (let i = 0; i < rows; i++) {
      const sy = y + i * 92 + 78;
      c.fillStyle = '#2c1e10'; c.fillRect(x, y + i * 92, w, 80);
      bookRow(c, x + 6, sy, 9, seed + i * 17, BOOKS, 68);
      rr(c, x - 4, sy, w + 8, 10, 3); fill(c, '#6f4520');
    }
  };
  shelfUnit(478, 196, 252, 3, 51);
  // one spine repainted / one book taken (drawn over the rows)
  rr(c, 560, 196 + 10, 17, 68, 2); fill(c, d('spine') ? '#f2a7bb' : BOOKS[1]);
  c.fillStyle = 'rgba(255,255,255,0.5)';
  c.fillRect(562, 213, 13, 3); c.fillRect(562, 262, 13, 3);
  if (d('gap')) { c.fillStyle = '#2c1e10'; c.fillRect(636, 288 + 8, 20, 72); }
  // leaning ladder
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 9; c.lineCap = 'round';
  line(c, 512, 500, 560, 210); line(c, 556, 500, 604, 210);
  c.lineWidth = 6;
  const rungs = d('ladder') ? 5 : 6;
  for (let i = 0; i < rungs; i++) {
    const t = 0.12 + (i / 6) * 0.8;
    line(c, 512 + 48 * t, 500 - 290 * t, 556 + 48 * t, 500 - 290 * t);
  }

  // reading corner: armchair, lamp, side table
  glow(c, 330, 330, 120, 'rgba(255,205,110,0.28)');
  line(c, 330, 470, 330, 356);
  c.strokeStyle = '#3d2c1c'; c.lineWidth = 6; line(c, 330, 470, 330, 358);
  ell(c, 330, 478, 30, 8); fill(c, '#3d2c1c');
  poly(c, [[292, 362], [368, 362], [348, 306], [312, 306]]);
  fill(c, d('lampshade') ? '#3f7d8c' : '#e0aa5e');
  circ(c, 330, 366, 10); fill(c, '#ffd98a');
  // armchair
  rr(c, 118, 392, 128, 104, 26); fill(c, '#7d4a4a');
  rr(c, 132, 406, 100, 66, 20); fill(c, '#8c5656');
  rr(c, 104, 440, 40, 62, 16); fill(c, '#714242');
  rr(c, 220, 440, 40, 62, 16); fill(c, '#714242');
  rr(c, 140, 462, 84, 34, 12); fill(c, '#966060');
  // cushion: stripes in one picture, plain in the other
  c.save();
  rr(c, 158, 420, 52, 46, 10); c.clip();
  c.fillStyle = '#e3b959'; c.fillRect(158, 420, 52, 46);
  if (!d('cushion')) {
    c.fillStyle = '#b5563c';
    for (let x = 162; x < 210; x += 13) c.fillRect(x, 420, 6, 46);
  }
  c.restore();
  c.fillStyle = '#54350f';
  c.fillRect(128, 496, 14, 26); c.fillRect(222, 496, 14, 26);
  // open book on the chair arm
  poly(c, [[226, 448], [252, 440], [252, 458], [226, 464]]); fill(c, '#fdf6e3');
  poly(c, [[252, 440], [276, 448], [276, 464], [252, 458]]); fill(c, '#f3e8cf');
  // side table with tea (steam comes and goes)
  ell(c, 398, 452, 44, 11); fill(c, '#6f4520');
  line(c, 398, 460, 398, 512);
  c.strokeStyle = '#54350f'; c.lineWidth = 7; line(c, 398, 460, 398, 510);
  poly(c, [[380, 424], [410, 424], [404, 448], [386, 448]]); fill(c, '#fdf6e3');
  c.strokeStyle = '#c96f6f'; c.lineWidth = 3;
  c.beginPath(); c.arc(414, 436, 8, -1.2, 1.2); c.stroke();
  if (!d('steam')) {
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(390, 416); c.quadraticCurveTo(383, 402, 390, 390); c.stroke();
    c.beginPath(); c.moveTo(402, 416); c.quadraticCurveTo(395, 402, 402, 390); c.stroke();
  }
  bookRow(c, 356, 452, 2, 29, BOOKS, 34);

  // globe on a stand
  line(c, 668, 512, 668, 468);
  c.strokeStyle = '#6f4520'; c.lineWidth = 7; line(c, 668, 512, 668, 470);
  ell(c, 668, 518, 30, 8); fill(c, '#6f4520');
  circ(c, 668, 428, 42); fill(c, '#7fb3d8');
  ell(c, 650, 414, 20, 13, 0.5); fill(c, '#7fae6a');
  ell(c, 686, 444, 16, 11, -0.4); fill(c, '#7fae6a');
  if (!d('globe')) { ell(c, 692, 408, 11, 8, 0.3); fill(c, '#7fae6a'); }
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(668, 428, 42, 15, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(668, 428, 15, 42, 0, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#c9a24b'; c.lineWidth = 4;
  c.beginPath(); c.arc(668, 428, 48, -0.4, Math.PI * 0.75); c.stroke();

  cat(c, 452, 566, 0.95, '#5a5a66', d('catbell') ? null : '#e3b959');
  pendant(c, 380, '#33523f');
}

export const bookshop = {
  id: 'bookshop', title: 'The Rainy Bookshop', sub: 'Plate III · mind the puddles', time: 160,
  paint: paintBookshop,
  diffs: [
    { id: 'umbrella', x: 158, y: 318, r: 52, label: 'the umbrella changed colour' },
    { id: 'mapstar', x: 364, y: 122, r: 52, label: 'the map mark moved coasts' },
    { id: 'hangplant', x: 706, y: 84, r: 48, label: 'the hanging plant bloomed' },
    { id: 'spine', x: 568, y: 240, r: 42, label: 'one spine was repainted pink' },
    { id: 'gap', x: 646, y: 332, r: 42, label: 'a book was borrowed' },
    { id: 'ladder', x: 556, y: 360, r: 52, label: 'the ladder lost a rung' },
    { id: 'lampshade', x: 330, y: 336, r: 48, label: 'the reading lamp changed shade' },
    { id: 'cushion', x: 184, y: 443, r: 44, label: 'the cushion lost its stripes' },
    { id: 'steam', x: 396, y: 410, r: 42, label: 'the tea went cold' },
    { id: 'globe', x: 680, y: 424, r: 50, label: 'an island sank' },
  ],
};

/* ---------------- Plate 4 · The Abyss Lounge ---------------- */

function fish(c, x, y, s, col, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ell(c, 0, 0, 26, 14); fill(c, col);
  poly(c, [[-22, 0], [-42, -15], [-42, 15]]); fill(c, col);
  poly(c, [[-2, -12], [12, -24], [16, -10]]); fill(c, 'rgba(255,255,255,0.35)');
  circ(c, 14, -3, 3.6); fill(c, '#12303e');
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3;
  c.beginPath(); c.arc(4, 0, 11, -1.1, 1.1); c.stroke();
  c.restore();
}
function bubbles(c, x, y, n, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const bx = x + (r() - 0.5) * 44;
    const by = y - r() * 90;
    const br = 3 + r() * 6;
    circ(c, bx, by, br);
    c.strokeStyle = 'rgba(220,245,255,0.8)'; c.lineWidth = 2; c.stroke();
    circ(c, bx - br * 0.3, by - br * 0.3, br * 0.28); fill(c, 'rgba(255,255,255,0.85)');
  }
}
function coral(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, a, len, wdt, depth) => {
    if (!depth) return;
    const tx = bx + Math.cos(a) * len;
    const ty = by + Math.sin(a) * len;
    c.lineWidth = wdt;
    line(c, bx, by, tx, ty);
    circ(c, tx, ty, wdt * 0.62); fill(c, col);
    branch(tx, ty, a - 0.45, len * 0.72, wdt * 0.75, depth - 1);
    branch(tx, ty, a + 0.4, len * 0.72, wdt * 0.75, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 34 * s, 10 * s, 3);
}
function seaweed(c, x, y, s, col = '#2e8f6e') {
  c.strokeStyle = col; c.lineWidth = 8 * s; c.lineCap = 'round';
  for (const dx of [-14, 0, 14]) {
    c.beginPath();
    c.moveTo(x + dx * s, y);
    c.bezierCurveTo(x + (dx - 16) * s, y - 40 * s, x + (dx + 16) * s, y - 74 * s, x + dx * s, y - 112 * s);
    c.stroke();
  }
}

function paintAbyss(c, d) {
  wallpaper(c, '#173d4d', '#0f2c3a', 'rgba(140,210,225,0.05)', 53, 'dot');
  // riveted hull plates
  c.fillStyle = 'rgba(255,255,255,0.16)';
  for (let x = 24; x < W; x += 48) { circ(c, x, 18, 4); c.fill(); circ(c, x, H - 16, 4); c.fill(); }
  floor(c, 528, '#274b57', 'rgba(0,0,0,0.35)', '#1d5f63');

  const porthole = (x, y, r, draw) => {
    circ(c, x, y, r + 16); fill(c, '#8a6a34');
    circ(c, x, y, r + 9); fill(c, '#c9a24b');
    c.save();
    circ(c, x, y, r); c.clip();
    c.fillStyle = grad(c, 0, y - r, 0, y + r, [[0, '#2e7fa8'], [1, '#144a6e']]);
    c.fillRect(x - r, y - r, r * 2, r * 2);
    const lr = rng(x);
    c.fillStyle = 'rgba(190,235,250,0.16)';
    for (let i = 0; i < 4; i++) {
      poly(c, [[x - r + lr() * r, y - r], [x - r + 30 + lr() * r, y - r], [x - r + 70 + lr() * r, y + r], [x - r + 20 + lr() * r, y + r]]);
      c.fill();
    }
    draw();
    c.restore();
    c.fillStyle = '#6e5326';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      circ(c, x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12), 4.5); c.fill();
    }
  };

  porthole(140, 178, 86, () => {
    fish(c, 118, 160, 0.95, '#f6b26b');
    fish(c, 176, 212, 0.7, '#f2a7bb', -1);
    bubbles(c, 196, 250, d('bubbles') ? 4 : 11, 17);
    seaweed(c, 84, 268, 0.8);
    coral(c, 196, 268, 0.75, '#e87a8a');
  });
  porthole(380, 168, 96, () => {
    fish(c, 356, 146, 1.25, d('bigfish') ? '#8fd0c2' : '#f2994a');
    fish(c, 438, 206, 0.8, '#7fb3e8', -1);
    fish(c, 322, 222, 0.62, '#f2d06b');
    bubbles(c, 452, 252, 8, 23);
    coral(c, 312, 268, 0.9, '#c96fb0');
    seaweed(c, 452, 268, 0.9, '#35a37c');
  });
  porthole(620, 178, 86, () => {
    fish(c, 586, 138, 0.8, '#a8d8c8');
    fish(c, 656, 226, 0.66, '#f6b26b', -1);
    if (!d('turtle')) {
      ell(c, 626, 196, 34, 22); fill(c, '#4da36a');
      ell(c, 626, 192, 24, 15); fill(c, '#6fbf85');
      circ(c, 664, 190, 10); fill(c, '#4da36a');
      circ(c, 667, 187, 2.4); fill(c, '#12303e');
      ell(c, 604, 216, 13, 7, 0.7); fill(c, '#4da36a');
      ell(c, 648, 218, 13, 7, -0.7); fill(c, '#4da36a');
    }
    bubbles(c, 566, 256, 7, 31);
    coral(c, 676, 268, 0.8, '#f2994a');
  });

  // jellyfish lamps
  const jelly = (x, col) => {
    glow(c, x, 66, 72, 'rgba(170,225,245,0.30)');
    c.beginPath(); c.arc(x, 62, 34, Math.PI, 0); c.closePath(); fill(c, col);
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    for (const dx of [-24, -12, 0, 12, 24]) {
      c.beginPath();
      c.moveTo(x + dx, 62);
      c.quadraticCurveTo(x + dx - 7, 84, x + dx + 3, 106);
      c.stroke();
    }
    circ(c, x - 10, 44, 4); fill(c, 'rgba(255,255,255,0.7)');
  };
  jelly(258, d('jelly') ? '#f2a7bb' : '#9adbe8');
  jelly(502, '#c9b8f2');

  // depth sign
  rr(c, 318, 296, 124, 46, 9); fill(c, '#0f2c3a');
  rr(c, 318, 296, 124, 46, 9); c.strokeStyle = '#c9a24b'; c.lineWidth = 3; c.stroke();
  text(c, d('depth') ? '260 m' : '200 m', 380, 320, 28, '#9adbe8', 'center', 700, 'Verdana, sans-serif');

  // diver's helmet on a shelf
  shelf(c, 56, 428, 168, '#5d4630', '#42301e');
  circ(c, 118, 386, 40); fill(c, '#c9853f');
  circ(c, 118, 390, 27); fill(c, '#8a5a2b');
  circ(c, 118, 390, 21); fill(c, '#bfe6f2');
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 3;
  line(c, 97, 390, 139, 390); line(c, 118, 369, 118, 411);
  if (!d('helmet')) {
    c.strokeStyle = '#c14b3f'; c.lineWidth = 7;
    c.beginPath(); c.arc(118, 386, 36, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  rr(c, 84, 422, 68, 10, 4); fill(c, '#8a5a2b');
  jar(c, 196, 428, 30, 46, '#7fb3a8');
  bookRow(c, 160, 428, 2, 41, BOOKS, 40);

  // gauge panel
  rr(c, 540, 356, 176, 96, 10); fill(c, '#274b57');
  rr(c, 540, 356, 176, 96, 10); c.strokeStyle = '#c9a24b'; c.lineWidth = 3; c.stroke();
  for (const [gx, ang] of [[588, -0.7], [668, d('gauge') ? 0.9 : -0.2]]) {
    circ(c, gx, 404, 30); fill(c, '#fdf6e3');
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
      c.strokeStyle = '#5a4632'; c.lineWidth = 2.5;
      line(c, gx + Math.cos(a) * 21, 404 + Math.sin(a) * 21, gx + Math.cos(a) * 26, 404 + Math.sin(a) * 26);
    }
    c.strokeStyle = '#c1272d'; c.lineWidth = 4; c.lineCap = 'round';
    const na = -Math.PI / 2 + ang;
    line(c, gx, 404, gx + Math.cos(na) * 22, 404 + Math.sin(na) * 22);
    circ(c, gx, 404, 5); fill(c, '#5a4632');
  }
  for (let i = 0; i < 3; i++) { circ(c, 566 + i * 26, 438, 6); fill(c, ['#c14b3f', '#e3b959', '#4da36a'][i]); }

  // the great tank along the bottom
  rr(c, 238, 392, 288, 142, 14); fill(c, '#8a6a34');
  rr(c, 248, 402, 268, 112, 10);
  c.fillStyle = grad(c, 0, 402, 0, 514, [[0, '#2e8fb8'], [1, '#17597e']]);
  c.fill();
  c.save();
  rr(c, 248, 402, 268, 112, 10); c.clip();
  ell(c, 382, 522, 190, 26); fill(c, '#e8d9a8');
  seaweed(c, 282, 514, 0.85);
  seaweed(c, 492, 514, 0.75, '#35a37c');
  coral(c, 330, 516, 0.8, '#e87a8a');
  coral(c, 452, 516, 0.65, '#c96fb0');
  fish(c, 330, 442, 0.8, '#f2d06b');
  fish(c, 448, 430, 0.66, '#f2a7bb', -1);
  bubbles(c, 300, 500, 6, 47);
  // starfish
  star(c, 282, 498, 17, d('starfish') ? '#b48ce8' : '#f2994a', -Math.PI / 2);
  star(c, 282, 498, 8, 'rgba(255,255,255,0.35)');
  // clam with (or without) its pearl
  ell(c, 382, 502, 30, 13); fill(c, '#c96fb0');
  c.beginPath(); c.arc(382, 502, 30, Math.PI, 0); c.closePath(); fill(c, '#e0a3d0');
  if (!d('pearl')) {
    glow(c, 382, 492, 30, 'rgba(255,250,230,0.7)');
    circ(c, 382, 492, 10); fill(c, '#fdfaf2');
    circ(c, 378, 488, 3.4); fill(c, 'rgba(190,220,235,0.9)');
  }
  // treasure chest, lid shut or ajar
  rr(c, 452, 482, 62, 34, 5); fill(c, '#7c5026');
  c.fillStyle = '#c9a24b'; c.fillRect(478, 482, 10, 34);
  if (d('chest')) {
    c.save(); c.translate(452, 482); c.rotate(-0.55);
    rr(c, 0, -20, 62, 20, 9); fill(c, '#8a5a2b');
    c.restore();
    for (let i = 0; i < 6; i++) { circ(c, 462 + i * 9, 478 - (i % 2) * 6, 6); fill(c, '#f2d06b'); }
    glow(c, 483, 472, 40, 'rgba(255,220,120,0.5)');
  } else {
    c.beginPath(); c.arc(483, 482, 31, Math.PI, 0); c.closePath(); fill(c, '#8a5a2b');
    c.fillStyle = '#c9a24b'; c.fillRect(478, 452, 10, 30);
  }
  rr(c, 476, 492, 14, 16, 3); fill(c, '#e3b959');
  c.restore();
  poly(c, [[286, 514], [336, 402], [366, 402], [316, 514]]); fill(c, 'rgba(255,255,255,0.16)');

  // anemone pot + ship's wheel
  plant(c, 668, 500, 1.0, '#274b57', d('anemone') ? '#f2a7bb' : '#35a37c', d('anemone') ? '#fff' : '#9adbe8');
  c.save(); c.translate(112, 524);
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 8;
  circ(c, 0, 0, 40); c.stroke();
  c.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    line(c, Math.cos(a) * 12, Math.sin(a) * 12, Math.cos(a) * 54, Math.sin(a) * 54);
    circ(c, Math.cos(a) * 56, Math.sin(a) * 56, 6); fill(c, '#8a5a2b');
  }
  circ(c, 0, 0, 13); fill(c, '#c9a24b');
  c.restore();
}

export const abyss = {
  id: 'abyss', title: 'The Abyss Lounge', sub: 'Plate IV · two hundred metres down', time: 160,
  paint: paintAbyss,
  diffs: [
    { id: 'bubbles', x: 196, y: 212, r: 48, label: 'the bubbles thinned out' },
    { id: 'bigfish', x: 356, y: 146, r: 56, label: 'the big fish changed colour' },
    { id: 'turtle', x: 626, y: 196, r: 52, label: 'the turtle swam off' },
    { id: 'jelly', x: 258, y: 66, r: 50, label: 'a jellyfish lamp blushed pink' },
    { id: 'depth', x: 380, y: 320, r: 50, label: 'the lounge sank deeper' },
    { id: 'helmet', x: 118, y: 380, r: 50, label: "the helmet lost its red stripe" },
    { id: 'gauge', x: 668, y: 404, r: 44, label: 'the pressure needle jumped' },
    { id: 'starfish', x: 282, y: 498, r: 42, label: 'the starfish turned violet' },
    { id: 'pearl', x: 382, y: 494, r: 44, label: 'the pearl was taken' },
    { id: 'chest', x: 483, y: 478, r: 50, label: 'the treasure chest opened' },
  ],
};
