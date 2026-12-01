#!/usr/bin/env node

/**
 * generate-lily.mjs — U1-5 procedural three-quarter side-view lily rasterizer.
 *
 * Builds the flower procedurally (stem, alternate leaves, closed upper-left bud,
 * 6 recurved tepals in 3/4 side view with overlap gaps & midribs, solid throat,
 * 6 arching stamens with 3x2 anthers, and central pistil), rasterizes onto a
 * 120x150 grid with crisp 1-cell outlines and 4x4 ordered Bayer dithering, and
 * emits:
 *  - src/data/lily-cells.json           ([x, y, density, distFromThroat])
 *  - public/images/lily-source.svg      (vector/pixel master)
 *  - public/images/lily-preview-120.png (120px wide static preview)
 *  - public/images/lily-preview-300.png (300px wide static preview)
 *  - public/images/lily-preview-600.png (600px wide static preview)
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const COLS = 120;
const ROWS = 150;

// Flower throat (origin for bloom distance)
const THROAT_X = 68;
const THROAT_Y = 64;

// 4x4 Bayer matrix normalized [0, 1)
const BAYER_4 = [
  [ 0,  8,  2, 10],
  [12,  4, 14,  6],
  [ 3, 11,  1,  9],
  [15,  7, 13,  5],
].map((row) => row.map((v) => (v + 0.5) / 16));

// Pixel canvas buffers
// mask: 0 = empty, >0 = shape id
// fill: desired density [0..1], or 1.0 for forced outline/anther/throat
// outline: boolean (1-cell solid outline or solid organ)
const gridShape = Array.from({ length: ROWS }, () => new Int16Array(COLS));
const gridLum = Array.from({ length: ROWS }, () => new Float32Array(COLS));
const gridSolid = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
const gridGap = Array.from({ length: ROWS }, () => new Uint8Array(COLS));

function inBounds(x, y) {
  return x >= 0 && x < COLS && y >= 0 && y < ROWS;
}

function paintPixel(x, y, lum, solid = false, shapeId = 1) {
  const xi = Math.round(x);
  const yi = Math.round(y);
  if (!inBounds(xi, yi)) return;
  gridShape[yi][xi] = shapeId;
  gridLum[yi][xi] = Math.max(gridLum[yi][xi], lum);
  if (solid) gridSolid[yi][xi] = 1;
}

function drawCubic(p0, p1, p2, p3, steps, fn) {
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
    const y = mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
    fn(x, y, t);
  }
}

/**
 * Draws a tapered closed curve with crisp 1-cell border, optional overlap halo,
 * dithered interior, and light midrib channel.
 */
function rasterizeShape({
  id,
  pointsFn,
  uSteps = 90,
  vSteps = 28,
  baseDensity = 0.85,
  tipDensity = 0.25,
  hasMidrib = true,
  overlapGap = false,
}) {
  // Sample polygon grid inside [u: 0..1, v: -1..1]
  const localMask = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
  const localLum = Array.from({ length: ROWS }, () => new Float32Array(COLS));
  const localMid = Array.from({ length: ROWS }, () => new Uint8Array(COLS));

  for (let ui = 0; ui <= uSteps; ui++) {
    const u = ui / uSteps;
    for (let vi = -vSteps; vi <= vSteps; vi++) {
      const v = vi / vSteps;
      const [px, py] = pointsFn(u, v);
      const xi = Math.round(px);
      const yi = Math.round(py);
      if (!inBounds(xi, yi)) continue;

      localMask[yi][xi] = 1;
      // Radial-longitudinal density falloff (0.85 base -> 0.25 tip)
      const longFalloff = baseDensity + (tipDensity - baseDensity) * Math.pow(u, 1.15);
      const edgeFalloff = 1 - Math.pow(Math.abs(v), 2.4) * 0.25;
      localLum[yi][xi] = Math.max(localLum[yi][xi], Math.max(0.15, longFalloff * edgeFalloff));

      // Midrib channel from base to 85% length, ~1 cell wide
      if (hasMidrib && u > 0.08 && u < 0.85 && Math.abs(v) < 0.085) {
        localMid[yi][xi] = 1;
      }
    }
  }

  // Detect 1-cell solid outline of localMask (4-connected boundary)
  const localEdge = Array.from({ length: ROWS }, () => new Uint8Array(COLS));
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!localMask[y][x]) continue;
      const up = y > 0 ? localMask[y - 1][x] : 0;
      const dn = y < ROWS - 1 ? localMask[y + 1][x] : 0;
      const lf = x > 0 ? localMask[y][x - 1] : 0;
      const rt = x < COLS - 1 ? localMask[y][x + 1] : 0;
      if (!up || !dn || !lf || !rt) {
        localEdge[y][x] = 1;
      }
    }
  }

  // Optional 1-cell overlap gap halo outside edge before painting front shape
  if (overlapGap) {
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (!localEdge[y][x]) continue;
        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
          const nx = x + dx;
          const ny = y + dy;
          if (inBounds(nx, ny) && !localMask[ny][nx] && gridShape[ny][nx] > 0 && gridShape[ny][nx] !== id) {
            gridGap[ny][nx] = 1;
          }
        }
      }
    }
  }

  // Commit front shape over earlier layers
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!localMask[y][x]) continue;
      gridGap[y][x] = 0;
      gridShape[y][x] = id;
      if (localEdge[y][x]) {
        gridSolid[y][x] = 1;
        gridLum[y][x] = 1.0;
      } else {
        gridSolid[y][x] = 0;
        gridLum[y][x] = localMid[y][x] ? 0.12 : localLum[y][x];
      }
    }
  }
}

/**
 * Helper: builds a curved, pointed, recurved lily tepal mapper (u in [0,1], v in [-1,1]).
 * Base at (bx, by), spine angle `angle` (radians, pointing outward from throat),
 * length `len`, max half-width `halfW`, spine curve `bend`, tip recurve `recurve`.
 */
function makeTepal({ bx, by, angle, len, halfW, bend = 0, recurve = 0 }) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const nx = -sin;
  const ny = cos;

  return (u, v) => {
    // Tip narrows to sharp point; widest around u = 0.37
    const widthProfile =
      u < 0.37
        ? Math.sin((u / 0.37) * (Math.PI / 2)) * 0.92 + 0.08
        : Math.pow(Math.cos(((u - 0.37) / 0.63) * (Math.PI / 2)), 0.85);

    // Recurved tip bends cleanly in the last 30%
    const tRec = Math.max(0, (u - 0.68) / 0.32);
    const spineOffset = bend * Math.sin(u * Math.PI * 0.9) + recurve * tRec * tRec;

    // Slight foreshortening curve along s
    const along = u * len - Math.abs(recurve) * 0.22 * tRec * tRec;
    const across = spineOffset + v * halfW * widthProfile;

    return [bx + cos * along + nx * across, by + sin * along + ny * across];
  };
}

// ---------------------------------------------------------------------------
// 1. Stem: bottom-left (26, 145) -> throat (68, 64), 3 cells -> 2 cells wide
// ---------------------------------------------------------------------------
drawCubic([24, 145], [38, 120], [50, 92], [THROAT_X, THROAT_Y], 220, (x, y, t) => {
  const halfR = t < 0.5 ? 1.25 : 0.85;
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (Math.hypot(dx, dy) <= halfR) {
        paintPixel(x + dx, y + dy, 0.95, true, 1);
      }
    }
  }
});

// ---------------------------------------------------------------------------
// 2. Two long lance-shaped leaves on alternate sides along the stem
// ---------------------------------------------------------------------------
// Left lower arching leaf (rises from stem around y=126 upward-left)
rasterizeShape({
  id: 2,
  pointsFn: makeTepal({
    bx: 33,
    by: 127,
    angle: -2.48,
    len: 32,
    halfW: 4.4,
    bend: -3.0,
    recurve: -5.5,
  }),
  baseDensity: 0.80,
  tipDensity: 0.34,
  hasMidrib: true,
});

// Right lower-mid upward lance leaf (sits cleanly below the flower head in open space)
rasterizeShape({
  id: 3,
  pointsFn: makeTepal({
    bx: 39,
    by: 117,
    angle: -0.34,
    len: 33,
    halfW: 4.3,
    bend: -2.2,
    recurve: 4.5,
  }),
  baseDensity: 0.80,
  tipDensity: 0.34,
  hasMidrib: true,
});

// ---------------------------------------------------------------------------
// 3. Side stem & closed teardrop bud, upper left (clear of flower head)
// ---------------------------------------------------------------------------
drawCubic([48, 97], [38, 76], [30, 62], [26, 46], 95, (x, y) => {
  paintPixel(x, y, 0.95, true, 4);
  paintPixel(x + 1, y, 0.95, true, 4);
});

rasterizeShape({
  id: 5,
  pointsFn: makeTepal({
    bx: 26,
    by: 47,
    angle: -1.84,
    len: 22,
    halfW: 5.0,
    bend: 1.5,
    recurve: 2.0,
  }),
  baseDensity: 0.86,
  tipDensity: 0.45,
  hasMidrib: true,
  overlapGap: true,
});

// ---------------------------------------------------------------------------
// 4. Flower head (3/4 side view, facing upper-right ~30 deg from vertical)
//    Paint rear tepals first, then front tepals with overlap gaps!
// ---------------------------------------------------------------------------
// Rear upper-left tepal
rasterizeShape({
  id: 10,
  pointsFn: makeTepal({
    bx: THROAT_X - 2,
    by: THROAT_Y - 2,
    angle: -1.85,
    len: 45,
    halfW: 11.5,
    bend: -3.5,
    recurve: -10.5,
  }),
  baseDensity: 0.76,
  tipDensity: 0.24,
  hasMidrib: true,
});

// Rear upper-right tepal (tall crowning tepal tilted ~30 deg right)
rasterizeShape({
  id: 11,
  pointsFn: makeTepal({
    bx: THROAT_X + 1,
    by: THROAT_Y - 3,
    angle: -1.04,
    len: 52,
    halfW: 13.5,
    bend: -2.0,
    recurve: -9.0,
  }),
  baseDensity: 0.82,
  tipDensity: 0.24,
  hasMidrib: true,
  overlapGap: true,
});

// Right outer sweeping tepal (inner-wide look, recurving down-right)
rasterizeShape({
  id: 12,
  pointsFn: makeTepal({
    bx: THROAT_X + 3,
    by: THROAT_Y + 1,
    angle: -0.32,
    len: 46,
    halfW: 13.0,
    bend: 3.5,
    recurve: 12.0,
  }),
  baseDensity: 0.82,
  tipDensity: 0.25,
  hasMidrib: true,
  overlapGap: true,
});

// Left-facing side tepal sweeping out left-upward
rasterizeShape({
  id: 13,
  pointsFn: makeTepal({
    bx: THROAT_X - 3,
    by: THROAT_Y + 1,
    angle: -2.55,
    len: 41,
    halfW: 11.0,
    bend: 2.5,
    recurve: -9.5,
  }),
  baseDensity: 0.82,
  tipDensity: 0.26,
  hasMidrib: true,
  overlapGap: true,
});

// Front lower-right tepal (foreground petal curving down-right)
rasterizeShape({
  id: 14,
  pointsFn: makeTepal({
    bx: THROAT_X + 1,
    by: THROAT_Y + 3,
    angle: 0.42,
    len: 39,
    halfW: 12.2,
    bend: 2.0,
    recurve: 9.0,
  }),
  baseDensity: 0.86,
  tipDensity: 0.28,
  hasMidrib: true,
  overlapGap: true,
});

// Front lower-center tepal overlapping trumpet throat (pointing forward/down-left)
rasterizeShape({
  id: 15,
  pointsFn: makeTepal({
    bx: THROAT_X - 2,
    by: THROAT_Y + 2,
    angle: 2.15,
    len: 34,
    halfW: 11.2,
    bend: -3.5,
    recurve: -8.0,
  }),
  baseDensity: 0.86,
  tipDensity: 0.28,
  hasMidrib: true,
  overlapGap: true,
});

// ---------------------------------------------------------------------------
// 5. Solid dense trumpet throat at the base of the tepals
// ---------------------------------------------------------------------------
for (let dy = -6; dy <= 6; dy++) {
  for (let dx = -6; dx <= 6; dx++) {
    if (Math.hypot(dx * 1.1, dy * 0.95) <= 5.2) {
      paintPixel(THROAT_X + dx, THROAT_Y + dy, 1.0, true, 20);
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Six arching filaments + oblong 3x2 anthers + longer central pistil
//    Painted cleanly on top with 1-cell breathing gap along filament so readable at 300px!
// ---------------------------------------------------------------------------
const STAMEN_CURVES = [
  { ctrl1: [71, 43], ctrl2: [77, 29], end: [81, 16], angle: 0.3 },
  { ctrl1: [76, 46], ctrl2: [88, 34], end: [99, 23], angle: 0.6 },
  { ctrl1: [80, 52], ctrl2: [94, 46], end: [108, 41], angle: 0.95 },
  { ctrl1: [64, 44], ctrl2: [61, 30], end: [63, 18], angle: -0.2 },
  { ctrl1: [83, 60], ctrl2: [97, 60], end: [110, 58], angle: 1.2 },
  { ctrl1: [74, 48], ctrl2: [84, 38], end: [91, 29], angle: 0.45 },
];

for (const st of STAMEN_CURVES) {
  // Clean 1-cell breathing halo around upper filament & anther so stamens pop over tepals
  drawCubic([THROAT_X, THROAT_Y - 2], st.ctrl1, st.ctrl2, st.end, 75, (x, y, t) => {
    if (t > 0.28) {
      const xi = Math.round(x);
      const yi = Math.round(y);
      for (const [dx, dy] of [[0,-1],[0,1],[-1,0],[1,0]]) {
        const nx = xi + dx;
        const ny = yi + dy;
        if (inBounds(nx, ny) && !gridSolid[ny][nx]) gridGap[ny][nx] = 1;
      }
    }
  });
  drawCubic([THROAT_X, THROAT_Y - 2], st.ctrl1, st.ctrl2, st.end, 75, (x, y) => {
    const xi = Math.round(x);
    const yi = Math.round(y);
    if (inBounds(xi, yi)) {
      gridGap[yi][xi] = 0;
      paintPixel(xi, yi, 1.0, true, 30);
    }
  });

  // Solid 3x2 oblong anther at tip with halo
  const [ax, ay] = st.end;
  const ca = Math.cos(st.angle);
  const sa = Math.sin(st.angle);
  for (let u = -2; u <= 2; u++) {
    for (let v = -1.5; v <= 1.5; v += 0.5) {
      const hx = Math.round(ax + u * ca - v * sa);
      const hy = Math.round(ay + u * sa + v * ca);
      if (inBounds(hx, hy) && !gridSolid[hy][hx]) gridGap[hy][hx] = 1;
    }
  }
  for (let u = -1.2; u <= 1.2; u += 0.6) {
    for (let v = -0.6; v <= 0.6; v += 0.6) {
      const px = Math.round(ax + u * ca - v * sa);
      const py = Math.round(ay + u * sa + v * ca);
      if (inBounds(px, py)) {
        gridGap[py][px] = 0;
        paintPixel(px, py, 1.0, true, 31);
      }
    }
  }
}

// Longer central pistil + stigma head
drawCubic([THROAT_X, THROAT_Y - 2], [79, 44], [91, 29], [100, 17], 85, (x, y, t) => {
  const xi = Math.round(x);
  const yi = Math.round(y);
  if (t > 0.3 && inBounds(xi, yi + 1) && !gridSolid[yi + 1][xi]) gridGap[yi + 1][xi] = 1;
  if (inBounds(xi, yi)) {
    gridGap[yi][xi] = 0;
    paintPixel(xi, yi, 1.0, true, 32);
  }
});
// Stigma cap (2x2 + crown)
for (const [dx, dy] of [[0,0],[1,0],[0,-1],[1,-1],[-1,0]]) {
  paintPixel(100 + dx, 17 + dy, 1.0, true, 32);
}

// ---------------------------------------------------------------------------
// 7. Apply 4x4 ordered Bayer dithering & emit [x, y, density, distFromThroat]
// ---------------------------------------------------------------------------
const cells = [];
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    if (gridShape[y][x] === 0 || gridGap[y][x] === 1) continue;

    const dist = Number(Math.hypot(x - THROAT_X, y - THROAT_Y).toFixed(2));
    if (gridSolid[y][x]) {
      cells.push([x, y, 4, dist]);
      continue;
    }

    const lum = gridLum[y][x];
    const threshold = BAYER_4[y % 4][x % 4];
    if (lum > threshold) {
      const density = lum >= 0.7 ? 4 : lum >= 0.45 ? 3 : lum >= 0.25 ? 2 : 1;
      cells.push([x, y, density, dist]);
    }
  }
}

mkdirSync(join(ROOT, 'src', 'data'), { recursive: true });
mkdirSync(join(ROOT, 'public', 'images'), { recursive: true });

writeFileSync(join(ROOT, 'src', 'data', 'lily-cells.json'), JSON.stringify(cells), 'utf-8');

const rects = cells.map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS} ${ROWS}" width="1200" height="1500" shape-rendering="crispEdges" role="img" aria-label="Three-quarter side-view pixelated lily">
  <g fill="#7A5B98">${rects}</g>
</svg>
`;
writeFileSync(join(ROOT, 'public', 'images', 'lily-source.svg'), svg, 'utf-8');

// ---------------------------------------------------------------------------
// 8. Export static PNG previews at 120px, 300px, and 600px wide for review
// ---------------------------------------------------------------------------
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff];
  return (c ^ -1) >>> 0;
}
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function writePreviewPNG(targetWidth, outPath) {
  let minX = COLS, maxX = 0, minY = ROWS, maxY = 0;
  for (const [x, y] of cells) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const W = targetWidth;
  const H = Math.round((targetWidth * ROWS) / COLS);
  const cellSize = Math.max(1, Math.floor(Math.min((W * 0.85) / bw, (H * 0.85) / bh)));
  const ox = Math.floor((W - bw * cellSize) / 2) - minX * cellSize;
  const oy = Math.floor((H - bh * cellSize) / 2) - minY * cellSize;

  const raw = Buffer.alloc((W * 3 + 1) * H);
  // Fill background --paper #F2EFE9
  for (let y = 0; y < H; y++) {
    const row = y * (W * 3 + 1);
    raw[row] = 0;
    for (let x = 0; x < W; x++) {
      const p = row + 1 + x * 3;
      raw[p] = 0xf2;
      raw[p + 1] = 0xef;
      raw[p + 2] = 0xe9;
    }
  }
  // Draw cells in --lily #7A5B98
  for (const [cx, cy] of cells) {
    const px0 = ox + cx * cellSize;
    const py0 = oy + cy * cellSize;
    for (let dy = 0; dy < cellSize; dy++) {
      const py = py0 + dy;
      if (py < 0 || py >= H) continue;
      const row = py * (W * 3 + 1);
      for (let dx = 0; dx < cellSize; dx++) {
        const px = px0 + dx;
        if (px < 0 || px >= W) continue;
        const p = row + 1 + px * 3;
        raw[p] = 0x7a;
        raw[p + 1] = 0x5b;
        raw[p + 2] = 0x98;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  writeFileSync(outPath, png);
}

mkdirSync(join(ROOT, 'idea'), { recursive: true });
for (const w of [120, 300, 600]) {
  writePreviewPNG(w, join(ROOT, 'idea', `lily-preview-${w}.png`));
}

console.log(`Generated ${cells.length} lily cells (${COLS}x${ROWS}) + 120/300/600px previews.`);
