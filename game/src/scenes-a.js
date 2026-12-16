// scenes-a.js — plates 1–2 of the atlas: the Clockmaker's Workshop and
// the Night Bakery. paint(c, d) draws one picture; d('id') is true only in
// the twin, where that one detail has quietly changed.

import {
  W, H, rng, rr, circ, ell, poly, line, fill, grad, glow, star, heart, text,
  wallpaper, floor, shelf, bookRow, jar, plant, pendant, bunting, cat, gear, clockFace,
} from './paint.js';

/* ---------------- Plate 1 · The Clockmaker's Workshop ---------------- */

function paintWorkshop(c, d) {
  wallpaper(c, '#2e5f5d', '#1d403f', 'rgba(255,255,255,0.045)', 11, 'diamond');
  floor(c, 505, '#6b4423', 'rgba(0,0,0,0.25)', '#8c3b34');

  // arched window with the night outside
  rr(c, 58, 66, 176, 272, 88); fill(c, '#4a3220');
  rr(c, 70, 78, 152, 248, 76);
  c.fillStyle = grad(c, 0, 78, 0, 326, [[0, '#16264d'], [1, '#33507e']]);
  c.fill();
  c.save();
  rr(c, 70, 78, 152, 248, 76); c.clip();
  const r = rng(42);
  for (let i = 0; i < 46; i++) star(c, 76 + r() * 140, 84 + r() * 220, 2 + r() * 2.6, 'rgba(255,240,200,0.9)');
  glow(c, 150, 150, 62, 'rgba(255,236,180,0.35)');
  circ(c, 150, 150, 30); fill(c, '#f7e7b4');
  if (!d('moon')) { circ(c, 166, 140, 26); fill(c, '#1d3460'); } // crescent; twin: full moon
  poly(c, [[60, 326], [120, 268], [180, 326]]); fill(c, '#101d38');
  poly(c, [[150, 326], [205, 282], [235, 326]]); fill(c, '#0c162c');
  c.restore();
  c.strokeStyle = '#4a3220'; c.lineWidth = 7;
  line(c, 146, 80, 146, 326); line(c, 72, 205, 220, 205);
  rr(c, 50, 330, 192, 14, 5); fill(c, '#5d3d22');
  plant(c, 205, 322, 0.85, '#b5563c', '#4da36a', '#f2a7bb');
  jar(c, 92, 330, 30, 40, '#c9853f');

  // calendar page
  rr(c, 252, 62, 74, 96, 5); fill(c, '#fdf6e3');
  c.fillStyle = '#b5563c'; c.fillRect(252, 62, 74, 26);
  text(c, 'DEC', 289, 76, 17, '#fff7e6');
  text(c, d('calendar') ? '13' : '12', 289, 122, 44, '#4a3220');
  circ(c, 266, 62, 5); fill(c, '#c9a24b');
  circ(c, 312, 62, 5); fill(c, '#c9a24b');

  // the great wall clock
  glow(c, 430, 160, 130, 'rgba(255,214,140,0.20)');
  clockFace(c, 430, 160, 80, (10.17 / 12) * Math.PI * 2,
    ((d('clock') ? 35 : 10) / 60) * Math.PI * 2, '#8a5a2b');
  gear(c, 352, 252, 21, '#c9a24b', 9, 0.4);
  gear(c, 508, 252, 16, '#a87f3d', 8, 1.1);
  // pendulum
  line(c, 430, 248, 430, 316);
  c.strokeStyle = '#c9a24b'; c.lineWidth = 4; line(c, 430, 248, 430, 316);
  circ(c, 430, 328, 17); fill(c, '#e3b959');
  circ(c, 430, 328, 17); c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.stroke();

  // pendant lamp
  pendant(c, 648, d('lamp') ? '#7d4a7e' : '#2f7f7a');

  // shelf of little clocks and jars
  shelf(c, 548, 252, 186);
  jar(c, 578, 252, 34, 52, '#7fb3a8');
  jar(c, 614, 252, 28, 40, '#d99a4e');
  // alarm clock
  circ(c, 668, 216, 31); fill(c, d('alarm') ? '#2f7f7a' : '#c14b3f');
  circ(c, 668, 216, 24); fill(c, '#fdf6e3');
  clockFace(c, 668, 216, 23, (7 / 12) * Math.PI * 2, 0, 'rgba(0,0,0,0)');
  circ(c, 646, 188, 10); fill(c, '#c9a24b');
  circ(c, 690, 188, 10); fill(c, '#c9a24b');
  line(c, 650, 244, 642, 254); line(c, 686, 244, 694, 254);
  c.strokeStyle = '#5a4632'; c.lineWidth = 4;
  line(c, 650, 244, 642, 254); line(c, 686, 244, 694, 254);
  bookRow(c, 700, 252, 2, 7, ['#b5563c', '#2f7f7a'], 46);

  // pegboard of tools
  rr(c, 52, 362, 188, 122, 8); fill(c, '#7c5a36');
  c.fillStyle = 'rgba(0,0,0,0.25)';
  for (let x = 66; x < 232; x += 18) for (let y = 376; y < 478; y += 18) { circ(c, x, y, 2); c.fill(); }
  // hammer
  c.save(); c.translate(82, 420); c.rotate(0.25);
  rr(c, -5, -34, 10, 68, 4); fill(c, '#a9763f');
  rr(c, -22, -48, 44, 20, 5); fill(c, '#9aa5ad');
  c.restore();
  // wrench (gone in the twin)
  if (!d('wrench')) {
    c.save(); c.translate(132, 418); c.rotate(-0.2);
    rr(c, -5, -26, 10, 62, 5); fill(c, '#b9c4cc');
    circ(c, 0, -34, 14); fill(c, '#b9c4cc');
    poly(c, [[-4, -52], [14, -40], [2, -30]]); fill(c, '#7c5a36');
    c.restore();
  }
  // screwdrivers
  for (const [x, col] of [[172, '#c14b3f'], [196, '#3f6fb5'], [218, '#e3b959']]) {
    rr(c, x - 6, 384, 12, 34, 5); fill(c, col);
    rr(c, x - 2.5, 418, 5, 42, 2); fill(c, '#b9c4cc');
  }
  gear(c, 96, 466, 13, '#c9a24b', 8, 0.8);
  gear(c, 206, 466, 11, '#8fa3ad', 8, 0.2);

  // workbench
  rr(c, 256, 428, 472, 20, 6); fill(c, '#8a5a2b');
  rr(c, 272, 448, 440, 66, 6); fill(c, '#6f4520');
  for (let i = 0; i < 3; i++) {
    rr(c, 288 + i * 148, 458, 128, 46, 5); fill(c, '#7c5026');
    circ(c, 352 + i * 148, 481, 7); fill(c, '#c9a24b');
  }
  c.fillStyle = '#54350f';
  c.fillRect(276, 514, 18, 52); c.fillRect(690, 514, 18, 52);
  // on the bench: gears, a pocket watch, books, tea, hourglass
  gear(c, 340, 402, 27, d('gear') ? '#b9c4cc' : '#e3b959', 10, 0.3);
  gear(c, 392, 414, 17, '#a87f3d', 8, 1.2);
  circ(c, 452, 408, 21); fill(c, '#c9a24b');
  circ(c, 452, 408, 16); fill(c, '#fdf6e3');
  clockFace(c, 452, 408, 15, (4 / 12) * Math.PI * 2, (20 / 60) * Math.PI * 2, 'rgba(0,0,0,0)');
  circ(c, 452, 382, 6); c.strokeStyle = '#c9a24b'; c.lineWidth = 3; c.stroke();
  // screwdriver lying down
  c.save(); c.translate(528, 414); c.rotate(-0.12);
  rr(c, -34, -7, 40, 14, 6); fill(c, d('driver') ? '#3f6fb5' : '#c14b3f');
  rr(c, 6, -3, 46, 6, 3); fill(c, '#b9c4cc');
  c.restore();
  bookRow(c, 612, 428, 4, 21, ['#7d4a7e', '#2f7f7a', '#b5563c', '#3f6fb5'], 56);
  // hourglass
  poly(c, [[688, 372], [716, 372], [702, 398]]); fill(c, 'rgba(190,225,235,0.75)');
  poly(c, [[688, 428], [716, 428], [702, 402]]); fill(c, 'rgba(190,225,235,0.75)');
  poly(c, [[694, 428], [710, 428], [702, 410]]); fill(c, '#e3b959');
  rr(c, 684, 366, 36, 8, 3); fill(c, '#8a5a2b');
  rr(c, 684, 426, 36, 8, 3); fill(c, '#8a5a2b');
  // teacup with steam
  ell(c, 300, 426, 24, 6); fill(c, '#e8dcc4');
  poly(c, [[282, 402], [318, 402], [312, 424], [288, 424]]); fill(c, '#fdf6e3');
  c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(294, 394); c.quadraticCurveTo(288, 382, 294, 372); c.stroke();
  c.beginPath(); c.moveTo(306, 394); c.quadraticCurveTo(300, 382, 306, 372); c.stroke();

  // toolbox on the floor
  rr(c, 96, 532, 116, 52, 8); fill(c, d('toolbox') ? '#d97b2f' : '#3f7d4e');
  rr(c, 96, 532, 116, 16, 8); fill(c, 'rgba(0,0,0,0.18)');
  c.strokeStyle = '#3d2c1c'; c.lineWidth = 6;
  c.beginPath(); c.arc(154, 534, 26, Math.PI, 0); c.stroke();
  rr(c, 142, 548, 24, 18, 3); fill(c, '#c9a24b');
  // stool
  ell(c, 262, 548, 40, 12); fill(c, '#8a5a2b');
  c.strokeStyle = '#6f4520'; c.lineWidth = 8;
  line(c, 238, 554, 230, 592); line(c, 286, 554, 294, 592);

  cat(c, 604, 562, 1.05, '#e8a04c', d('cat') ? '#2f7f7a' : '#c14b3f');
  bunting(c, 240, 30, 540, 22, 34, ['#c14b3f', '#e3b959', '#2f7f7a', '#f2a7bb'], 9);
}

export const workshop = {
  id: 'workshop', title: "The Clockmaker's Workshop", sub: 'Plate I · ten quiet changes', time: 150,
  paint: paintWorkshop,
  diffs: [
    { id: 'moon', x: 150, y: 150, r: 44, label: 'the moon filled in' },
    { id: 'calendar', x: 289, y: 112, r: 42, label: 'the calendar slipped a day' },
    { id: 'clock', x: 430, y: 160, r: 66, label: 'the great clock jumped ahead' },
    { id: 'lamp', x: 648, y: 64, r: 48, label: 'the lampshade changed colour' },
    { id: 'alarm', x: 668, y: 214, r: 44, label: 'the alarm clock was repainted' },
    { id: 'wrench', x: 132, y: 414, r: 44, label: 'the wrench walked away' },
    { id: 'gear', x: 340, y: 402, r: 42, label: 'the brass gear turned to steel' },
    { id: 'driver', x: 528, y: 414, r: 44, label: 'the screwdriver changed its coat' },
    { id: 'toolbox', x: 154, y: 556, r: 52, label: 'the toolbox changed colour' },
    { id: 'cat', x: 590, y: 538, r: 48, label: "the cat's bow was swapped" },
  ],
};

/* ---------------- Plate 2 · The Night Bakery ---------------- */

function loaf(c, x, y, s, col = '#d99a4e') {
  ell(c, x, y, 30 * s, 17 * s); fill(c, col);
  c.strokeStyle = 'rgba(120,70,25,0.55)'; c.lineWidth = 3 * s; c.lineCap = 'round';
  for (const dx of [-14, 0, 14]) line(c, x + dx * s - 5 * s, y - 10 * s, x + dx * s + 5 * s, y - 3 * s);
}
function cupcake(c, x, y, frosting) {
  poly(c, [[x - 17, y], [x + 17, y], [x + 12, y + 26], [x - 12, y + 26]]); fill(c, '#e8b4c8');
  c.strokeStyle = 'rgba(160,90,120,0.6)'; c.lineWidth = 2;
  line(c, x - 8, y + 3, x - 6, y + 23); line(c, x + 8, y + 3, x + 6, y + 23);
  circ(c, x - 11, y - 4, 11); fill(c, frosting);
  circ(c, x + 11, y - 4, 11); fill(c, frosting);
  circ(c, x, y - 14, 12); fill(c, frosting);
}
function croissant(c, x, y, s = 1) {
  c.strokeStyle = '#d98e3f'; c.lineWidth = 15 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, 17 * s, Math.PI * 0.95, Math.PI * 2.05); c.stroke();
  c.strokeStyle = 'rgba(140,85,30,0.6)'; c.lineWidth = 3 * s;
  for (const a of [1.25, 1.5, 1.75]) {
    line(c, x + Math.cos(a * Math.PI) * 10 * s, y + Math.sin(a * Math.PI) * 10 * s,
      x + Math.cos(a * Math.PI) * 24 * s, y + Math.sin(a * Math.PI) * 24 * s);
  }
}

function paintBakery(c, d) {
  wallpaper(c, '#f6e3d3', '#eecdb4', 'rgba(190,110,90,0.10)', 23, 'dot');
  floor(c, 512, '#a9714b', 'rgba(0,0,0,0.18)', '#c96f6f');

  // striped awning with scalloped edge
  for (let i = 0; i < 10; i++) {
    let col = i % 2 ? '#fdf3e3' : '#c14b3f';
    if (d('awning') && i === 5) col = '#2f7f7a';
    c.fillStyle = col;
    c.fillRect(i * 76, 0, 76, 74);
    circ(c, i * 76 + 38, 74, 38); c.fill();
  }
  c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(0, 96, W, 10);

  // string lights
  c.strokeStyle = 'rgba(90,60,40,0.7)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(16, 118); c.quadraticCurveTo(380, 168, 744, 118); c.stroke();
  const bulbCols = ['#ffd98a', '#f2a7bb', '#a8d8c8', '#ffd98a', '#f6b26b'];
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 380 + t * t * 744;
    const y = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 168 + t * t * 118;
    let col = bulbCols[i % bulbCols.length];
    if (d('bulb') && i === 3) col = '#7fb3e8';
    glow(c, x, y + 14, 26, 'rgba(255,214,140,0.4)');
    line(c, x, y, x, y + 7);
    circ(c, x, y + 15, 8); fill(c, col);
  }

  // hanging sign
  line(c, 96, 128, 96, 158); line(c, 160, 128, 160, 158);
  c.strokeStyle = '#6b4423'; c.lineWidth = 3;
  line(c, 96, 128, 96, 158); line(c, 160, 128, 160, 158);
  rr(c, 62, 158, 132, 62, 10); fill(c, '#3f5d50');
  rr(c, 70, 166, 116, 46, 7); c.strokeStyle = '#e3b959'; c.lineWidth = 2.5; c.stroke();
  text(c, d('sign') ? 'OVEN' : 'OPEN', 128, 190, 32, '#ffe9a8', 'center', 700, 'Georgia, serif');
  heart(c, 128, 238, 9, '#c96f6f');

  // menu board
  rr(c, 576, 150, 150, 150, 8); fill(c, '#4a3220');
  rr(c, 586, 160, 130, 130, 5); fill(c, '#2e3b36');
  text(c, 'MENU', 651, 182, 24, '#ffe9a8');
  c.strokeStyle = 'rgba(255,233,168,0.6)'; c.lineWidth = 2; line(c, 606, 198, 696, 198);
  text(c, 'cake', 612, 222, 19, '#f6e3d3', 'left', 400, 'Georgia, serif');
  text(c, d('menu') ? '8' : '5', 692, 222, 21, '#f6e3d3', 'right');
  text(c, 'tart', 612, 250, 19, '#f6e3d3', 'left', 400, 'Georgia, serif');
  text(c, '4', 692, 250, 21, '#f6e3d3', 'right');
  text(c, 'bun', 612, 278, 19, '#f6e3d3', 'left', 400, 'Georgia, serif');
  text(c, '3', 692, 278, 21, '#f6e3d3', 'right');

  // bread shelves (left)
  shelf(c, 42, 316, 196, '#8a5a2b');
  loaf(c, 82, 298, 1);
  if (!d('loaf')) loaf(c, 148, 298, 1.05, '#c9853f');
  loaf(c, 212, 298, 0.95);
  shelf(c, 42, 404, 196, '#8a5a2b');
  jar(c, 76, 404, 34, 54, '#f2a7bb');
  jar(c, 122, 404, 30, 44, '#a8d8c8');
  loaf(c, 182, 388, 0.9, '#e0aa5e');
  plant(c, 222, 396, 0.7, '#3f7d8c', '#4da36a', '#f6b26b');

  // glass display case
  rr(c, 262, 322, 308, 186, 12); fill(c, '#8a5a2b');
  rr(c, 274, 334, 284, 122, 9);
  c.fillStyle = grad(c, 0, 334, 0, 456, [[0, 'rgba(214,238,244,0.92)'], [1, 'rgba(178,216,228,0.92)']]);
  c.fill();
  c.fillStyle = '#fdf3e3'; c.fillRect(274, 392, 284, 7);
  // top row: cupcakes + the cherry cake
  cupcake(c, 312, 366, '#f2a7bb');
  cupcake(c, 362, 366, d('frosting') ? '#8fd0c2' : '#f6b26b');
  // layer cake
  ell(c, 478, 390, 46, 9); fill(c, '#e8dcc4');
  rr(c, 440, 352, 76, 36, 6); fill(c, '#fdf3e3');
  c.fillStyle = '#c96f6f'; c.fillRect(440, 366, 76, 8);
  ell(c, 478, 352, 38, 10); fill(c, '#f2a7bb');
  for (const dx of [-26, 0, 26]) { circ(c, 478 + dx, 344, 8); fill(c, '#fdf3e3'); }
  if (!d('cherry')) {
    circ(c, 478, 332, 9); fill(c, '#c1272d');
    circ(c, 475, 329, 3); fill(c, 'rgba(255,255,255,0.8)');
    c.strokeStyle = '#3f7d4e'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(478, 324); c.quadraticCurveTo(486, 316, 492, 318); c.stroke();
  }
  // bottom row: croissants and tarts
  croissant(c, 316, 434);
  croissant(c, 372, 434, 0.92);
  if (d('croissant')) croissant(c, 428, 434, 0.92);
  for (const x of [486, 532]) {
    ell(c, x, 440, 24, 10); fill(c, '#d99a4e');
    circ(c, x - 8, 434, 7); fill(c, '#c1272d');
    circ(c, x + 7, 432, 7); fill(c, '#7d4a7e');
    circ(c, x, 428, 6); fill(c, '#f2a7bb');
  }
  // glass shine + price tags
  poly(c, [[300, 456], [360, 334], [396, 334], [336, 456]]); fill(c, 'rgba(255,255,255,0.20)');
  for (const x of [312, 416, 516]) {
    rr(c, x - 20, 462, 40, 22, 4); fill(c, '#fdf6e3');
    text(c, '✿', x, 474, 15, '#c96f6f');
  }
  rr(c, 262, 500, 308, 14, 5); fill(c, '#6f4520');

  // counter with the brass scale
  rr(c, 592, 428, 140, 16, 5); fill(c, '#8a5a2b');
  rr(c, 604, 444, 116, 66, 6); fill(c, '#7c5026');
  line(c, 662, 428, 662, 372);
  c.strokeStyle = '#a87f3d'; c.lineWidth = 6; line(c, 662, 428, 662, 374);
  line(c, 612, 380, 712, 380);
  c.lineWidth = 5; line(c, 612, 380, 712, 380);
  circ(c, 662, 374, 8); fill(c, '#e3b959');
  for (const px of [612, 712]) {
    c.strokeStyle = '#a87f3d'; c.lineWidth = 2.5;
    line(c, px, 380, px - 20, 408); line(c, px, 380, px + 20, 408);
    c.beginPath(); c.arc(px, 404, 24, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke();
    ell(c, px, 410, 25, 7); fill(c, '#c9a24b');
  }
  loaf(c, 612, 398, 0.62);
  const weights = d('scale') ? 3 : 2;
  for (let i = 0; i < weights; i++) {
    circ(c, 700 + i * 13, 400 - (i === 2 ? 11 : 0), 8); fill(c, '#5a4632');
  }
  jar(c, 616, 428, 26, 38, '#f6b26b');

  // little café table with a vase
  ell(c, 140, 478, 66, 14); fill(c, '#fdf3e3');
  ell(c, 140, 474, 66, 14); fill(c, '#fffaf0');
  line(c, 140, 488, 140, 548);
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 7; line(c, 140, 488, 140, 546);
  ell(c, 140, 552, 34, 8); fill(c, '#8a5a2b');
  poly(c, [[128, 474], [152, 474], [147, 440], [133, 440]]); fill(c, '#3f7d8c');
  const flowerCol = d('vase') ? '#7d4a7e' : '#c14b3f';
  for (const [dx, dy] of [[-16, -52], [0, -64], [16, -52]]) {
    c.strokeStyle = '#3f8f5f'; c.lineWidth = 3;
    line(c, 140, 442, 140 + dx, 474 + dy);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(c, 140 + dx + Math.cos(a) * 8, 474 + dy + Math.sin(a) * 8, 7);
      fill(c, flowerCol);
    }
    circ(c, 140 + dx, 474 + dy, 5); fill(c, '#ffe9a8');
  }
  // teapot + cup on the table
  ell(c, 96, 462, 20, 15); fill(c, '#c96f6f');
  circ(c, 96, 446, 5); fill(c, '#a34f4f');
  poly(c, [[114, 458], [128, 450], [116, 468]]); fill(c, '#c96f6f');
  poly(c, [[176, 458], [198, 458], [194, 474], [180, 474]]); fill(c, '#fdf6e3');

  cat(c, 648, 566, 0.95, '#f2e3ce', d('cat') ? '#c14b3f' : '#3f7d8c');
  bunting(c, 250, 150, 560, 146, 30, ['#c96f6f', '#f6b26b', '#a8d8c8', '#f2a7bb'], 31);
}

export const bakery = {
  id: 'bakery', title: 'The Night Bakery', sub: 'Plate II · still warm from the oven', time: 150,
  paint: paintBakery,
  diffs: [
    { id: 'awning', x: 418, y: 46, r: 46, label: 'one awning stripe turned teal' },
    { id: 'bulb', x: 205, y: 140, r: 40, label: 'a string light turned blue' },
    { id: 'sign', x: 128, y: 190, r: 52, label: 'the sign now promises an oven' },
    { id: 'menu', x: 668, y: 226, r: 44, label: 'the cake got pricier' },
    { id: 'loaf', x: 148, y: 294, r: 44, label: 'a loaf was taken' },
    { id: 'frosting', x: 362, y: 356, r: 40, label: 'the frosting changed flavour' },
    { id: 'cherry', x: 478, y: 340, r: 42, label: 'someone ate the cherry' },
    { id: 'croissant', x: 428, y: 434, r: 42, label: 'an extra croissant appeared' },
    { id: 'scale', x: 706, y: 396, r: 42, label: 'a third weight joined the scale' },
    { id: 'vase', x: 140, y: 424, r: 48, label: 'the table flowers changed colour' },
  ],
};
