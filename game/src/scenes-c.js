// scenes-c.js — plates 5–6: the Balloon Festival and the Dragon's Library.

import {
  W, H, rng, rr, circ, ell, poly, line, fill, grad, glow, star, heart, text,
  wallpaper, floor, shelf, bookRow, jar, plant, pendant, bunting, cat, gear, clockFace,
} from './paint.js';

const BOOKS = ['#b5563c', '#2f7f7a', '#e3b959', '#7d4a7e', '#3f6fb5', '#c96f6f', '#3f7d4e', '#d97b2f'];

/* ---------------- Plate 5 · The Balloon Festival ---------------- */

function balloon(c, x, y, s, stripes, pattern = 'stripes') {
  c.save();
  c.translate(x, y); c.scale(s, s);
  c.beginPath();
  c.moveTo(0, 78);
  c.bezierCurveTo(-86, 30, -78, -84, 0, -96);
  c.bezierCurveTo(78, -84, 86, 30, 0, 78);
  c.closePath();
  c.clip();
  if (pattern === 'dots') {
    c.fillStyle = stripes[0]; c.fillRect(-90, -100, 180, 185);
    const r = rng(7);
    for (let i = 0; i < 26; i++) {
      circ(c, -76 + r() * 152, -88 + r() * 158, 8 + r() * 7);
      fill(c, stripes[1 + (i % (stripes.length - 1))]);
    }
  } else {
    const n = stripes.length;
    for (let i = 0; i < n; i++) {
      c.fillStyle = stripes[i];
      const x0 = -90 + (i / n) * 180;
      c.beginPath();
      c.moveTo(x0, -100);
      c.quadraticCurveTo(x0 + 26, 0, 0, 82);
      c.lineTo(0, 82);
      c.quadraticCurveTo(x0 + 90 / n + 26, 0, x0 + 180 / n, -100);
      c.closePath(); c.fill();
    }
  }
  ell(c, -30, -48, 20, 40, 0.35); fill(c, 'rgba(255,255,255,0.28)');
  c.restore();
  // rigging + basket
  c.strokeStyle = 'rgba(90,60,35,0.85)'; c.lineWidth = 2.6 * s;
  line(c, x - 34 * s, y + 62 * s, x - 24 * s, y + 104 * s);
  line(c, x + 34 * s, y + 62 * s, x + 24 * s, y + 104 * s);
  line(c, x, y + 78 * s, x, y + 104 * s);
  rr(c, x - 30 * s, y + 102 * s, 60 * s, 42 * s, 6 * s); fill(c, '#a9763f');
  c.strokeStyle = 'rgba(90,60,35,0.55)'; c.lineWidth = 2.4 * s;
  for (const dy of [114, 128]) line(c, x - 30 * s, y + dy * s, x + 30 * s, y + dy * s);
  for (const dx of [-15, 0, 15]) line(c, x + dx * s, y + 102 * s, x + dx * s, y + 144 * s);
}

function paintFestival(c, d) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#f7b267'], [0.45, '#f4845f'], [0.75, '#c96f8a'], [1, '#7d5a8c']]);
  c.fillRect(0, 0, W, H);
  // low sun + clouds
  glow(c, 118, 108, 130, 'rgba(255,224,150,0.55)');
  circ(c, 118, 108, 44); fill(c, '#ffe3a3');
  const cloud = (x, y, s, col = 'rgba(255,240,225,0.92)') => {
    ell(c, x, y, 52 * s, 20 * s); fill(c, col);
    ell(c, x - 34 * s, y + 6 * s, 34 * s, 15 * s); fill(c, col);
    ell(c, x + 36 * s, y + 6 * s, 36 * s, 16 * s); fill(c, col);
    ell(c, x + 4 * s, y - 14 * s, 34 * s, 18 * s); fill(c, col);
  };
  cloud(300, 74, 0.9);
  cloud(690, 190, 0.75, 'rgba(255,226,210,0.9)');
  cloud(96, 252, 0.65, 'rgba(255,226,210,0.85)');
  // birds (one fewer in the twin)
  c.strokeStyle = 'rgba(70,45,70,0.8)'; c.lineWidth = 3; c.lineCap = 'round';
  const birds = d('birds') ? [[356, 132], [398, 108]] : [[356, 132], [398, 108], [436, 142]];
  for (const [bx, by] of birds) {
    c.beginPath(); c.arc(bx - 9, by, 9, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(bx + 9, by, 9, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  }

  // distant balloons
  if (!d('tinyballoon')) balloon(c, 472, 118, 0.34, ['#7fb3e8', '#fdf3e3', '#7fb3e8', '#fdf3e3']);
  balloon(c, 612, 150, 0.62, d('pattern')
    ? ['#7d4a7e', '#f2d06b', '#f2a7bb', '#a8d8c8']
    : ['#7d4a7e', '#fdf3e3', '#7d4a7e', '#fdf3e3', '#7d4a7e'],
    d('pattern') ? 'dots' : 'stripes');
  // the great balloon
  balloon(c, 252, 212, 1.18, d('stripe')
    ? ['#c14b3f', '#fdf3e3', '#2f7f7a', '#fdf3e3', '#c14b3f', '#fdf3e3', '#c14b3f']
    : ['#c14b3f', '#fdf3e3', '#e3b959', '#fdf3e3', '#c14b3f', '#fdf3e3', '#c14b3f']);
  // flag on its basket
  line(c, 252, 330, 252, 366);
  c.strokeStyle = '#6b4423'; c.lineWidth = 3.5; line(c, 252, 332, 252, 368);
  poly(c, [[252, 332], [284, 340], [252, 350]]);
  fill(c, d('flag') ? '#3f6fb5' : '#e3b959');

  // kite
  c.save(); c.translate(706, 300); c.rotate(0.3);
  poly(c, [[0, -38], [27, 0], [0, 46], [-27, 0]]); fill(c, '#3f7d8c');
  poly(c, [[0, -38], [27, 0], [0, 0]]); fill(c, '#f2d06b');
  poly(c, [[0, 46], [-27, 0], [0, 0]]); fill(c, '#c96f6f');
  c.restore();
  c.strokeStyle = 'rgba(90,60,35,0.7)'; c.lineWidth = 2.2;
  c.beginPath(); c.moveTo(700, 342); c.quadraticCurveTo(676, 392, 694, 436); c.stroke();
  const bows = d('kite') ? 2 : 4;
  for (let i = 0; i < bows; i++) {
    const bx = 692 - i * 4 + (i % 2) * 10;
    const by = 356 + i * 24;
    poly(c, [[bx, by], [bx - 12, by - 7], [bx - 11, by + 7]]); fill(c, '#f2a7bb');
    poly(c, [[bx, by], [bx + 12, by - 7], [bx + 11, by + 7]]); fill(c, '#f2a7bb');
  }

  // hills
  ell(c, 120, 660, 420, 190); fill(c, '#5d7d4a');
  ell(c, 660, 680, 440, 210); fill(c, '#4c6b3e');
  ell(c, 380, 700, 520, 190); fill(c, '#688a52');
  const fr = rng(15);
  for (let i = 0; i < 130; i++) {
    const x = fr() * W;
    const y = 500 + fr() * 112;
    circ(c, x, y, 2.6);
    fill(c, ['#f2d06b', '#f2a7bb', '#fdf3e3'][i % 3]);
  }

  // windmill on the right hill
  poly(c, [[632, 512], [692, 512], [680, 420], [644, 420]]); fill(c, '#e8dcc4');
  poly(c, [[638, 422], [686, 422], [662, 392]]); fill(c, '#b5563c');
  rr(c, 652, 472, 20, 40, 9); fill(c, '#6b4423');
  circ(c, 662, 446, 9); fill(c, '#ffd98a');
  c.save(); c.translate(662, 404); c.rotate(0.4);
  const blades = d('windmill') ? 3 : 4;
  for (let i = 0; i < blades; i++) {
    c.save(); c.rotate((i / blades) * Math.PI * 2);
    poly(c, [[0, 0], [13, -58], [26, -52], [8, 0]]); fill(c, '#fdf3e3');
    c.strokeStyle = 'rgba(90,60,35,0.6)'; c.lineWidth = 2; c.stroke();
    c.restore();
  }
  circ(c, 0, 0, 8); fill(c, '#8a5a2b');
  c.restore();

  // festival tents + bunting
  const tent = (x, y, s, col) => {
    poly(c, [[x - 62 * s, y], [x + 62 * s, y], [x, y - 78 * s]]); fill(c, col);
    poly(c, [[x - 62 * s, y], [x - 20 * s, y], [x, y - 78 * s]]); fill(c, 'rgba(255,255,255,0.75)');
    poly(c, [[x + 20 * s, y], [x + 62 * s, y], [x, y - 78 * s]]); fill(c, 'rgba(255,255,255,0.75)');
    poly(c, [[x - 17 * s, y], [x + 17 * s, y], [x, y - 46 * s]]); fill(c, '#4a3220');
    line(c, x, y - 78 * s, x, y - 98 * s);
    c.strokeStyle = '#6b4423'; c.lineWidth = 3; line(c, x, y - 78 * s, x, y - 98 * s);
    poly(c, [[x, y - 98 * s], [x + 24 * s, y - 91 * s], [x, y - 84 * s]]); fill(c, '#f2d06b');
  };
  tent(128, 566, 1.0, d('tent') ? '#3f7d8c' : '#c14b3f');
  tent(548, 580, 0.82, '#7d4a7e');
  bunting(c, 196, 492, 486, 500, 44, ['#c14b3f', '#f2d06b', '#2f7f7a', '#f2a7bb'],
    19, d('bunting') ? 5 : -1, '#3f6fb5');
  line(c, 196, 492, 196, 560); line(c, 486, 500, 486, 566);
  c.strokeStyle = '#6b4423'; c.lineWidth = 4;
  line(c, 196, 492, 196, 560); line(c, 486, 500, 486, 566);

  // apple tree
  c.strokeStyle = '#6b4423'; c.lineWidth = 15; c.lineCap = 'round';
  line(c, 420, 580, 420, 512);
  line(c, 420, 536, 392, 506); line(c, 420, 530, 450, 502);
  for (const [tx, ty, tr] of [[420, 472, 52], [378, 496, 38], [462, 496, 38], [420, 506, 42]]) {
    circ(c, tx, ty, tr); fill(c, '#4c7d44');
  }
  circ(c, 402, 452, 30); fill(c, '#5d8f52');
  const ar = rng(26);
  const apples = d('apples') ? 5 : 11;
  for (let i = 0; i < 11; i++) {
    const ax = 372 + ar() * 96;
    const ay = 436 + ar() * 76;
    if (i < apples) { circ(c, ax, ay, 7); fill(c, '#c1272d'); circ(c, ax - 2, ay - 2, 2.2); fill(c, 'rgba(255,255,255,0.8)'); }
  }

  // picnic blanket + dog
  c.save(); c.translate(300, 582); c.rotate(-0.04);
  rr(c, -74, -20, 148, 44, 6); fill(c, '#fdf3e3');
  c.fillStyle = 'rgba(193,75,63,0.75)';
  for (let x = -74; x < 74; x += 24) c.fillRect(x, -20, 12, 44);
  for (let y = -20; y < 24; y += 22) c.fillRect(-74, y, 148, 10);
  c.restore();
  jar(c, 262, 576, 26, 34, '#f2a7bb');
  ell(c, 316, 578, 24, 9); fill(c, '#e8dcc4');
  for (let i = 0; i < 4; i++) { circ(c, 304 + i * 9, 572 - (i % 2) * 5, 7); fill(c, '#c1272d'); }
  // dog, spots come and go
  ell(c, 404, 574, 34, 19); fill(c, '#f2e3ce');
  circ(c, 436, 558, 17); fill(c, '#f2e3ce');
  ell(c, 428, 546, 8, 15, 0.5); fill(c, '#b5563c');
  circ(c, 442, 556, 3); fill(c, '#3d2c1c');
  circ(c, 452, 564, 4.5); fill(c, '#3d2c1c');
  c.strokeStyle = '#f2e3ce'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(372, 566); c.quadraticCurveTo(354, 550, 360, 536); c.stroke();
  c.fillStyle = '#f2e3ce';
  rr(c, 382, 586, 11, 20, 5); c.fill();
  rr(c, 418, 586, 11, 20, 5); c.fill();
  if (!d('dog')) {
    ell(c, 396, 568, 13, 9, 0.4); fill(c, '#b5563c');
    ell(c, 420, 580, 9, 7, -0.3); fill(c, '#b5563c');
  }
  c.strokeStyle = '#c14b3f'; c.lineWidth = 6;
  c.beginPath(); c.arc(430, 566, 13, 0.3, 2.4); c.stroke();
}

export const festival = {
  id: 'festival', title: 'The Balloon Festival', sub: 'Plate V · golden hour, held aloft', time: 160,
  paint: paintFestival,
  diffs: [
    { id: 'birds', x: 398, y: 124, r: 56, label: 'a bird flew off' },
    { id: 'tinyballoon', x: 472, y: 118, r: 50, label: 'the far balloon vanished' },
    { id: 'pattern', x: 612, y: 150, r: 62, label: 'stripes became spots' },
    { id: 'stripe', x: 252, y: 196, r: 72, label: 'the great balloon changed a stripe' },
    { id: 'flag', x: 266, y: 342, r: 42, label: 'the basket flag changed colour' },
    { id: 'kite', x: 690, y: 388, r: 48, label: 'the kite lost two bows' },
    { id: 'windmill', x: 662, y: 404, r: 60, label: 'the windmill lost a blade' },
    { id: 'tent', x: 128, y: 522, r: 62, label: 'the big tent was repainted' },
    { id: 'bunting', x: 341, y: 524, r: 52, label: 'one bunting flag turned blue' },
    { id: 'apples', x: 420, y: 476, r: 58, label: 'half the apples were picked' },
  ],
};

/* ---------------- Plate 6 · The Dragon's Library ---------------- */

function candle(c, x, y, s, lit = true) {
  rr(c, x - 8 * s, y - 34 * s, 16 * s, 34 * s, 4 * s); fill(c, '#f2e3ce');
  ell(c, x, y + 3 * s, 17 * s, 5 * s); fill(c, '#c9a24b');
  if (lit) {
    glow(c, x, y - 46 * s, 42 * s, 'rgba(255,196,100,0.45)');
    ell(c, x, y - 46 * s, 7 * s, 13 * s); fill(c, '#ffb84d');
    ell(c, x, y - 42 * s, 3.6 * s, 7 * s); fill(c, '#ffe9a8');
  }
}
function potion(c, x, y, s, col) {
  circ(c, x, y - 20 * s, 20 * s); fill(c, col);
  rr(c, x - 7 * s, y - 52 * s, 14 * s, 22 * s, 4 * s); fill(c, col);
  rr(c, x - 8 * s, y - 60 * s, 16 * s, 10 * s, 3 * s); fill(c, '#a9763f');
  circ(c, x - 7 * s, y - 28 * s, 6 * s); fill(c, 'rgba(255,255,255,0.55)');
  circ(c, x + 6 * s, y - 14 * s, 4 * s); fill(c, 'rgba(255,255,255,0.5)');
}

function paintDragon(c, d) {
  wallpaper(c, '#3d2c52', '#2a1e3e', 'rgba(255,255,255,0.035)', 61, 'star');
  floor(c, 516, '#4a3220', 'rgba(0,0,0,0.35)', '#5d3a6e');

  // arched window, moon and owl
  rr(c, 576, 52, 140, 210, 70); fill(c, '#2c1e10');
  rr(c, 586, 62, 120, 190, 60);
  c.fillStyle = grad(c, 0, 62, 0, 252, [[0, '#1c2a52'], [1, '#3a4a7e']]);
  c.fill();
  c.save();
  rr(c, 586, 62, 120, 190, 60); c.clip();
  const sr = rng(71);
  for (let i = 0; i < 34; i++) star(c, 592 + sr() * 108, 68 + sr() * 170, 2.4, 'rgba(255,240,200,0.9)');
  glow(c, 646, 112, 56, 'rgba(255,236,180,0.4)');
  circ(c, 646, 112, 27); fill(c, '#f7e7b4');
  circ(c, 636, 104, 5); fill(c, 'rgba(210,190,140,0.7)');
  circ(c, 654, 120, 4); fill(c, 'rgba(210,190,140,0.7)');
  // owl on the sill branch
  c.strokeStyle = '#2c1e10'; c.lineWidth = 8; c.lineCap = 'round';
  line(c, 592, 226, 700, 214);
  ell(c, 646, 196, 21, 27); fill(c, '#8a6a4a');
  ell(c, 646, 206, 14, 17); fill(c, '#e8dcc4');
  circ(c, 638, 182, 10); fill(c, '#e8dcc4');
  circ(c, 654, 182, 10); fill(c, '#e8dcc4');
  if (d('owl')) {
    c.strokeStyle = '#3d2c1c'; c.lineWidth = 3;
    c.beginPath(); c.arc(638, 182, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    c.beginPath(); c.arc(654, 182, 6, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  } else {
    circ(c, 638, 182, 4.6); fill(c, '#2a1e3e');
    circ(c, 654, 182, 4.6); fill(c, '#2a1e3e');
    circ(c, 639.5, 180.5, 1.6); fill(c, '#fff');
    circ(c, 655.5, 180.5, 1.6); fill(c, '#fff');
  }
  poly(c, [[642, 190], [650, 190], [646, 197]]); fill(c, '#e3b959');
  poly(c, [[628, 172], [634, 158], [640, 172]]); fill(c, '#8a6a4a');
  poly(c, [[652, 172], [658, 158], [664, 172]]); fill(c, '#8a6a4a');
  c.restore();
  c.strokeStyle = '#2c1e10'; c.lineWidth = 6;
  line(c, 646, 64, 646, 252);

  // rune scroll on the wall
  rr(c, 252, 64, 118, 92, 6); fill(c, '#e8d9b0');
  ell(c, 252, 110, 9, 46); fill(c, '#d9c48f');
  ell(c, 370, 110, 9, 46); fill(c, '#d9c48f');
  text(c, d('rune') ? '☾' : '☀', 311, 102, 52, '#7d4a7e');
  c.strokeStyle = 'rgba(120,95,55,0.7)'; c.lineWidth = 2.5;
  line(c, 282, 134, 340, 134); line(c, 292, 144, 330, 144);

  // left bookcase with potions
  rr(c, 40, 84, 176, 392, 10); fill(c, '#2c1e10');
  for (let i = 0; i < 4; i++) {
    const sy = 84 + i * 98 + 86;
    c.fillStyle = '#1e1409'; c.fillRect(50, 84 + i * 98, 156, 84);
    if (i === 0) {
      potion(c, 88, sy, 0.95, d('potion') ? '#f2994a' : '#4dc9a8');
      potion(c, 138, sy, 0.8, '#b48ce8');
      potion(c, 180, sy, 0.66, '#7fb3e8');
    } else if (i === 2) {
      bookRow(c, 56, sy, 5, 83, BOOKS, 66);
      candle(c, 186, sy, 0.9, true);
    } else {
      bookRow(c, 56, sy, 8, 67 + i * 13, BOOKS, 68);
    }
    rr(c, 44, sy, 168, 10, 3); fill(c, '#4a3220');
  }
  // wizard hat on a stand
  line(c, 128, 516, 128, 560);
  c.strokeStyle = '#2c1e10'; c.lineWidth = 7; line(c, 128, 512, 128, 558);
  ell(c, 128, 564, 32, 8); fill(c, '#2c1e10');
  ell(c, 128, 512, 56, 13); fill(c, '#4a3570');
  poly(c, [[92, 510], [150, 392], [168, 510]]); fill(c, '#5d4390');
  c.beginPath();
  c.moveTo(150, 392);
  c.quadraticCurveTo(186, 420, 172, 448);
  c.quadraticCurveTo(158, 428, 142, 424);
  c.closePath(); fill(c, '#5d4390');
  const hatStars = d('hat') ? 2 : 5;
  const hr = rng(97);
  for (let i = 0; i < 5; i++) {
    const hx = 112 + hr() * 44;
    const hy = 440 + hr() * 56;
    if (i < hatStars) star(c, hx, hy, 8, '#f2d06b');
  }
  c.fillStyle = '#e3b959'; c.fillRect(96, 492, 66, 12);

  // floating books
  const floatBook = (x, y, col, rot) => {
    c.save(); c.translate(x, y); c.rotate(rot);
    rr(c, -26, -34, 52, 68, 5); fill(c, col);
    rr(c, -19, -27, 38, 54, 3); c.strokeStyle = 'rgba(255,233,168,0.8)'; c.lineWidth = 2.5; c.stroke();
    star(c, 0, 0, 11, '#f2d06b');
    c.restore();
    glow(c, x, y + 52, 34, 'rgba(180,140,255,0.35)');
  };
  floatBook(462, 216, d('floatbook') ? '#3f7d8c' : '#b5563c', -0.14);
  floatBook(540, 150, '#2f7f7a', 0.18);
  floatBook(428, 120, '#7d4a7e', 0.08);

  // candelabra
  line(c, 540, 372, 540, 300);
  c.strokeStyle = '#8a6a34'; c.lineWidth = 6; line(c, 540, 372, 540, 302);
  ell(c, 540, 378, 28, 8); fill(c, '#8a6a34');
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(540, 322); c.quadraticCurveTo(500, 322, 498, 296); c.stroke();
  c.beginPath(); c.moveTo(540, 322); c.quadraticCurveTo(580, 322, 582, 296); c.stroke();
  candle(c, 498, 296, 0.85, true);
  candle(c, 540, 300, 0.95, true);
  candle(c, 582, 296, 0.85, !d('candle'));

  // crystal ball table
  ell(c, 646, 452, 62, 13); fill(c, '#4a3220');
  line(c, 646, 460, 646, 522);
  c.strokeStyle = '#35220f'; c.lineWidth = 9; line(c, 646, 460, 646, 520);
  ell(c, 646, 528, 36, 9); fill(c, '#35220f');
  glow(c, 646, 402, 84, 'rgba(150,190,255,0.4)');
  circ(c, 646, 402, 44); fill(c, 'rgba(150,195,245,0.55)');
  circ(c, 646, 402, 44); c.strokeStyle = 'rgba(220,240,255,0.8)'; c.lineWidth = 3; c.stroke();
  if (d('crystal')) {
    text(c, '☾', 646, 402, 46, '#fdf6e3');
  } else {
    star(c, 646, 402, 20, '#fdf6e3');
    star(c, 622, 380, 8, 'rgba(255,255,255,0.85)');
    star(c, 668, 424, 7, 'rgba(255,255,255,0.85)');
  }
  ell(c, 628, 378, 13, 20, 0.5); fill(c, 'rgba(255,255,255,0.5)');
  poly(c, [[618, 448], [674, 448], [660, 428], [632, 428]]); fill(c, '#8a6a34');

  // broom in the corner
  c.save(); c.translate(714, 470); c.rotate(0.16);
  rr(c, -4, -120, 8, 128, 4); fill(c, '#8a5a2b');
  poly(c, [[-4, 4], [-26, 74], [22, 74], [4, 4]]); fill(c, '#d9b45e');
  c.strokeStyle = 'rgba(140,105,40,0.7)'; c.lineWidth = 2.5;
  for (const dx of [-16, -6, 4, 14]) line(c, dx * 0.3, 10, dx, 70);
  rr(c, -15, 2, 30, 12, 4); fill(c, d('broom') ? '#3f7d8c' : '#c14b3f');
  c.restore();

  // cauldron
  glow(c, 262, 512, 70, 'rgba(120,255,190,0.28)');
  ell(c, 262, 540, 58, 42); fill(c, '#2e2e38');
  ell(c, 262, 506, 52, 15); fill(c, '#1e1e26');
  ell(c, 262, 504, 45, 12); fill(c, d('cauldron') ? '#b48ce8' : '#4dc97e');
  const br = rng(103);
  for (let i = 0; i < 7; i++) {
    circ(c, 232 + br() * 60, 492 - br() * 16, 4 + br() * 6);
    fill(c, d('cauldron') ? 'rgba(200,170,255,0.85)' : 'rgba(170,255,205,0.85)');
  }
  c.strokeStyle = '#2e2e38'; c.lineWidth = 7;
  line(c, 228, 572, 220, 594); line(c, 296, 572, 304, 594);
  c.save(); c.translate(300, 478); c.rotate(0.5);
  rr(c, -4, -52, 8, 60, 4); fill(c, '#a9763f');
  c.restore();

  // the dragon, curled round its hoard of books
  const body = '#3f9e6e';
  const belly = d('dragon') ? '#f2a7bb' : '#f2e3b8';
  // tail sweeping round the front
  c.strokeStyle = body; c.lineWidth = 34; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(486, 520);
  c.quadraticCurveTo(380, 578, 292, 540);
  c.stroke();
  poly(c, [[292, 540], [262, 522], [268, 556]]); fill(c, '#2f7d55');
  // body
  ell(c, 420, 470, 96, 74); fill(c, body);
  ell(c, 420, 492, 62, 50); fill(c, belly);
  c.strokeStyle = 'rgba(160,120,60,0.55)'; c.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    c.beginPath(); c.arc(420, 462 + i * 20, 46 - i * 5, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke();
  }
  // wing
  c.beginPath();
  c.moveTo(462, 424);
  c.quadraticCurveTo(556, 356, 584, 428);
  c.quadraticCurveTo(548, 420, 540, 456);
  c.quadraticCurveTo(512, 438, 496, 472);
  c.quadraticCurveTo(478, 448, 462, 424);
  c.closePath(); fill(c, '#2f7d55');
  c.strokeStyle = 'rgba(20,70,45,0.6)'; c.lineWidth = 3;
  line(c, 462, 424, 584, 428); line(c, 462, 424, 540, 456); line(c, 462, 424, 496, 472);
  // neck + head
  c.strokeStyle = body; c.lineWidth = 44;
  c.beginPath();
  c.moveTo(366, 440);
  c.quadraticCurveTo(330, 372, 356, 322);
  c.stroke();
  ell(c, 372, 306, 44, 34, -0.15); fill(c, body);
  ell(c, 404, 320, 26, 18, -0.1); fill(c, '#57b57f');
  circ(c, 418, 314, 4); fill(c, '#1e4630');
  circ(c, 366, 296, 9); fill(c, '#fdf6e3');
  circ(c, 368, 297, 4.6); fill(c, '#1e2a3e');
  circ(c, 369.5, 295.5, 1.7); fill(c, '#fff');
  // horns + ear frill
  poly(c, [[340, 282], [322, 244], [356, 272]]); fill(c, '#f2e3b8');
  poly(c, [[366, 276], [362, 236], [386, 268]]); fill(c, '#f2e3b8');
  poly(c, [[334, 306], [302, 292], [316, 328]]); fill(c, '#2f7d55');
  // gentle smoke rings
  c.strokeStyle = 'rgba(230,230,245,0.65)'; c.lineWidth = 3.5;
  circ(c, 436, 296, 9); c.stroke();
  circ(c, 456, 272, 13); c.stroke();
  // front leg + claws resting on a book
  ell(c, 352, 524, 30, 20, 0.3); fill(c, body);
  for (const dx of [-14, 0, 14]) {
    poly(c, [[352 + dx, 538], [358 + dx, 552], [344 + dx, 550]]); fill(c, '#f2e3b8');
  }
  // hoard: books, coins, a gem
  bookRow(c, 452, 556, 4, 109, BOOKS, 48);
  const cr = rng(113);
  for (let i = 0; i < 16; i++) {
    ell(c, 470 + cr() * 110, 560 + cr() * 26, 11, 5);
    fill(c, '#f2d06b');
    ell(c, 470 + cr() * 110, 560 + cr() * 26, 11, 5);
    c.strokeStyle = 'rgba(160,120,40,0.6)'; c.lineWidth = 1.6; c.stroke();
  }
  poly(c, [[524, 540], [542, 556], [524, 580], [506, 556]]);
  fill(c, d('gem') ? '#7fb3e8' : '#e85d75');
  poly(c, [[524, 540], [542, 556], [524, 556]]); fill(c, 'rgba(255,255,255,0.45)');
  jar(c, 596, 580, 34, 48, '#b48ce8');
  candle(c, 330, 596, 0.8, true);
}

export const dragon = {
  id: 'dragon', title: "The Dragon's Library", sub: 'Plate VI · the final plate', time: 170,
  paint: paintDragon,
  diffs: [
    { id: 'owl', x: 646, y: 192, r: 48, label: 'the owl fell asleep' },
    { id: 'rune', x: 311, y: 104, r: 52, label: 'the scroll traded sun for moon' },
    { id: 'potion', x: 88, y: 150, r: 50, label: 'the potion turned orange' },
    { id: 'hat', x: 134, y: 466, r: 58, label: 'the hat lost three stars' },
    { id: 'floatbook', x: 462, y: 216, r: 50, label: 'a floating book changed cover' },
    { id: 'candle', x: 582, y: 268, r: 44, label: 'one candle went out' },
    { id: 'crystal', x: 646, y: 402, r: 54, label: 'the crystal shows a moon now' },
    { id: 'broom', x: 712, y: 478, r: 48, label: "the broom's ribbon changed colour" },
    { id: 'cauldron', x: 262, y: 510, r: 56, label: 'the brew turned violet' },
    { id: 'dragon', x: 420, y: 486, r: 66, label: "the dragon's belly blushed pink" },
  ],
};
