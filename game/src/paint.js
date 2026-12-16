// paint.js — shared canvas primitives for the Oddity Atlas scene painters.
// Every scene is drawn entirely in code: no image files, no fonts to load,
// no network. A seeded RNG keeps both twin pictures identical except for
// the deliberate differences.

export const W = 760; // panel width  (logical units)
export const H = 620; // panel height

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function circ(c, x, y, r) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
}
export function ell(c, x, y, rx, ry, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
}
export function poly(c, pts) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
}
export function line(c, x1, y1, x2, y2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}
export function fill(c, color) {
  c.fillStyle = color;
  c.fill();
}
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  circ(c, x, y, r);
  c.fill();
}
export function star(c, x, y, r, color, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath();
  fill(c, color);
}
export function heart(c, x, y, s, color) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
  fill(c, color);
}
export function text(c, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

// Wallpaper: vertical stripes + a scatter of tiny motifs, seeded.
export function wallpaper(c, top, bottom, stripe, seed, motif = 'dot') {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, top], [1, bottom]]);
  c.fillRect(0, 0, W, H);
  c.fillStyle = stripe;
  for (let x = 0; x < W; x += 56) c.fillRect(x, 0, 26, H);
  const r = rng(seed);
  c.fillStyle = 'rgba(255,255,255,0.10)';
  for (let i = 0; i < 90; i++) {
    const x = r() * W;
    const y = r() * 500;
    if (motif === 'star') star(c, x, y, 4, 'rgba(255,255,255,0.13)');
    else if (motif === 'diamond') {
      poly(c, [[x, y - 5], [x + 4, y], [x, y + 5], [x - 4, y]]);
      c.fill();
    } else {
      circ(c, x, y, 2.6);
      c.fill();
    }
  }
}

export function floor(c, y, color, plank, rug = null) {
  c.fillStyle = color;
  c.fillRect(0, y, W, H - y);
  c.strokeStyle = plank;
  c.lineWidth = 2;
  for (let x = -40; x < W + 40; x += 72) line(c, x, H, x + 30, y);
  line(c, 0, y, W, y);
  if (rug) {
    ell(c, 380, y + 78, 300, 42);
    fill(c, rug);
    ell(c, 380, y + 78, 262, 33);
    c.strokeStyle = 'rgba(255,255,255,0.35)';
    c.lineWidth = 3;
    c.stroke();
    ell(c, 380, y + 78, 190, 22);
    c.stroke();
  }
}

export function shelf(c, x, y, w, wood = '#7a4a26', dark = '#5d3719') {
  c.fillStyle = dark;
  c.fillRect(x, y + 8, w, 6);
  rr(c, x - 6, y, w + 12, 12, 4);
  fill(c, wood);
  poly(c, [[x + 14, y + 14], [x + 30, y + 14], [x + 14, y + 34]]);
  fill(c, dark);
  poly(c, [[x + w - 14, y + 14], [x + w - 30, y + 14], [x + w - 14, y + 34]]);
  fill(c, dark);
}

export function bookRow(c, x, y, n, seed, palette, maxH = 64) {
  const r = rng(seed);
  let bx = x;
  for (let i = 0; i < n; i++) {
    const bw = 13 + r() * 12;
    const bh = maxH * (0.72 + r() * 0.28);
    const col = palette[Math.floor(r() * palette.length)];
    rr(c, bx, y - bh, bw, bh, 2);
    fill(c, col);
    c.fillStyle = 'rgba(255,255,255,0.5)';
    c.fillRect(bx + 2, y - bh + 7, bw - 4, 3);
    c.fillRect(bx + 2, y - 12, bw - 4, 3);
    bx += bw + 2.5;
  }
  return bx;
}

export function jar(c, x, y, w, h, body, lid = '#c9a24b') {
  rr(c, x - w / 2, y - h, w, h, 7);
  fill(c, body);
  c.fillStyle = 'rgba(255,255,255,0.35)';
  rr(c, x - w / 2 + 4, y - h + 6, 6, h - 14, 3);
  c.fill();
  rr(c, x - w / 2 - 2, y - h - 9, w + 4, 11, 4);
  fill(c, lid);
}

export function plant(c, x, y, s, pot = '#b5563c', leaf = '#3f8f5f', flower = null) {
  const r = rng(Math.round(x * 7 + y));
  c.strokeStyle = leaf;
  c.lineWidth = 3.5 * s;
  c.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    const len = (34 + r() * 22) * s;
    const tx = x + Math.cos(a) * len;
    const ty = y - 14 * s + Math.sin(a) * len;
    line(c, x, y - 12 * s, tx, ty);
    ell(c, tx, ty, 9 * s, 5 * s, a);
    fill(c, leaf);
    if (flower && i % 2 === 0) {
      circ(c, tx, ty, 5.5 * s);
      fill(c, flower);
      circ(c, tx, ty, 2.2 * s);
      fill(c, '#ffe9a8');
    }
  }
  poly(c, [[x - 20 * s, y - 16 * s], [x + 20 * s, y - 16 * s], [x + 14 * s, y + 16 * s], [x - 14 * s, y + 16 * s]]);
  fill(c, pot);
  rr(c, x - 23 * s, y - 22 * s, 46 * s, 10 * s, 3);
  fill(c, pot);
}

export function pendant(c, x, shade, bulb = '#ffd98a') {
  line(c, x, 0, x, 44);
  c.strokeStyle = 'rgba(40,30,20,0.8)';
  c.lineWidth = 3;
  line(c, x, 0, x, 44);
  glow(c, x, 86, 95, 'rgba(255,205,110,0.35)');
  poly(c, [[x - 42, 82], [x + 42, 82], [x + 18, 40], [x - 18, 40]]);
  fill(c, shade);
  circ(c, x, 88, 13);
  fill(c, bulb);
}

export function bunting(c, x0, y0, x1, y1, sag, palette, seed = 5, swapIndex = -1, swapColor = null) {
  const r = rng(seed);
  c.strokeStyle = 'rgba(60,40,25,0.75)';
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.stroke();
  const n = 11;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const qx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const qy = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    let col = palette[Math.floor(r() * palette.length)];
    if (i === swapIndex && swapColor) col = swapColor;
    poly(c, [[qx - 15, qy], [qx + 15, qy], [qx, qy + 34]]);
    fill(c, col);
  }
}

export function cat(c, x, y, s, fur, bow) {
  // sleeping curled cat
  ell(c, x, y, 52 * s, 30 * s);
  fill(c, fur);
  circ(c, x - 38 * s, y - 16 * s, 26 * s);
  fill(c, fur);
  poly(c, [[x - 58 * s, y - 32 * s], [x - 48 * s, y - 52 * s], [x - 36 * s, y - 36 * s]]);
  fill(c, fur);
  poly(c, [[x - 30 * s, y - 38 * s], [x - 18 * s, y - 54 * s], [x - 12 * s, y - 34 * s]]);
  fill(c, fur);
  c.strokeStyle = 'rgba(0,0,0,0.35)';
  c.lineWidth = 2.5 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(x - 46 * s, y - 16 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  c.beginPath();
  c.arc(x - 28 * s, y - 16 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.stroke();
  // tail curling round the front
  c.strokeStyle = fur;
  c.lineWidth = 13 * s;
  c.beginPath();
  c.arc(x + 8 * s, y + 4 * s, 44 * s, 0.1 * Math.PI, 0.75 * Math.PI);
  c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.25)';
  c.lineWidth = 4 * s;
  for (const a of [0.3, 0.45, 0.6]) {
    line(c, x + 8 * s + Math.cos(a * Math.PI) * 38 * s, y + 4 * s + Math.sin(a * Math.PI) * 38 * s,
      x + 8 * s + Math.cos(a * Math.PI) * 50 * s, y + 4 * s + Math.sin(a * Math.PI) * 50 * s);
  }
  if (bow) {
    poly(c, [[x - 14 * s, y - 44 * s], [x - 34 * s, y - 56 * s], [x - 32 * s, y - 34 * s]]);
    fill(c, bow);
    poly(c, [[x - 14 * s, y - 44 * s], [x + 4 * s, y - 56 * s], [x + 2 * s, y - 34 * s]]);
    fill(c, bow);
    circ(c, x - 14 * s, y - 44 * s, 6 * s);
    fill(c, bow);
  }
}

export function gear(c, x, y, r, color, teeth = 9, rot = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    c.save();
    c.rotate((i / teeth) * Math.PI * 2);
    rr(c, -r * 0.16, -r * 1.18, r * 0.32, r * 0.42, 3);
    c.fill();
    c.restore();
  }
  circ(c, 0, 0, r);
  c.fill();
  circ(c, 0, 0, r * 0.42);
  fill(c, 'rgba(0,0,0,0.28)');
  circ(c, 0, 0, r * 0.2);
  fill(c, color);
  c.restore();
}

export function clockFace(c, x, y, r, hourAngle, minAngle, rim = '#8a5a2b', face = '#fdf6e3') {
  circ(c, x, y, r + 7);
  fill(c, rim);
  circ(c, x, y, r);
  fill(c, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    c.strokeStyle = '#5a4632';
    c.lineWidth = big ? 4 : 2;
    line(c, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8,
      x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92);
  }
  c.strokeStyle = '#3d2c1c';
  c.lineCap = 'round';
  c.lineWidth = r * 0.09;
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52);
  c.lineWidth = r * 0.06;
  line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78);
  circ(c, x, y, r * 0.09);
  fill(c, '#b5563c');
}
