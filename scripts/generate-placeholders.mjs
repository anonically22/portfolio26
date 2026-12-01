#!/usr/bin/env node

/**
 * generate-placeholders.mjs — creates graphic stamp specimens (photo-01..08.svg)
 * strictly using the site's 4-color palette, plus a valid 1200x630 placeholder
 * public/og-image.png. Replace photos and og-image.png with real assets later.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const IMG_DIR = join(ROOT, 'public', 'images');
mkdirSync(IMG_DIR, { recursive: true });

// 8 Graphic stamp specimens (ratios: wide 16:10, tall 4:5, square 1:1)
const STAMPS = [
  {
    file: 'photo-01.svg',
    w: 1600,
    h: 1000,
    body: `
      <rect width="1600" height="1000" fill="#F2EFE9"/>
      <g stroke="#000000" stroke-width="4" fill="none">
        <line x1="0" y1="680" x2="1600" y2="680"/>
        <line x1="800" y1="680" x2="800" y2="1000"/>
        <line x1="800" y1="680" x2="180" y2="1000"/>
        <line x1="800" y1="680" x2="1420" y2="1000"/>
      </g>
      <circle cx="800" cy="420" r="190" fill="#D1322B"/>
      <rect x="610" y="680" width="380" height="18" fill="#000000"/>
    `,
  },
  {
    file: 'photo-02.svg',
    w: 1280,
    h: 1600,
    body: `
      <rect width="1280" height="1600" fill="#000000"/>
      <path d="M0,1200 Q400,980 640,1080 T1280,960 L1280,1600 L0,1600 Z" fill="#7A5B98"/>
      <rect x="140" y="160" width="1000" height="720" fill="none" stroke="#F2EFE9" stroke-width="4"/>
      <line x1="640" y1="160" x2="640" y2="880" stroke="#F2EFE9" stroke-width="3"/>
      <line x1="140" y1="520" x2="1140" y2="520" stroke="#F2EFE9" stroke-width="3"/>
      <circle cx="960" cy="340" r="76" fill="#FFFFFF"/>
    `,
  },
  {
    file: 'photo-03.svg',
    w: 1200,
    h: 1200,
    body: `
      <rect width="1200" height="1200" fill="#7A5B98"/>
      ${Array.from({ length: 18 }, (_, i) => `<line x1="0" y1="${80 + i * 60}" x2="1200" y2="${80 + i * 60}" stroke="#F2EFE9" stroke-width="4"/>`).join('')}
      <circle cx="600" cy="600" r="300" fill="#F2EFE9" stroke="#000000" stroke-width="6"/>
      <circle cx="600" cy="600" r="140" fill="#000000"/>
    `,
  },
  {
    file: 'photo-04.svg',
    w: 1600,
    h: 1000,
    body: `
      <rect width="1600" height="1000" fill="#FFFFFF"/>
      <rect x="0" y="0" width="1600" height="580" fill="#000000"/>
      <rect x="120" y="110" width="220" height="360" fill="#F2EFE9"/>
      <rect x="400" y="110" width="220" height="360" fill="#F2EFE9"/>
      <rect x="680" y="110" width="220" height="360" fill="#7A5B98"/>
      <rect x="960" y="110" width="220" height="360" fill="#F2EFE9"/>
      <rect x="1240" y="110" width="240" height="360" fill="#D1322B"/>
      <line x1="0" y1="740" x2="1600" y2="740" stroke="#000000" stroke-width="6"/>
      <line x1="0" y1="840" x2="1600" y2="840" stroke="#000000" stroke-width="3"/>
    `,
  },
  {
    file: 'photo-05.svg',
    w: 1200,
    h: 1200,
    body: `
      <rect width="1200" height="1200" fill="#F2EFE9"/>
      <circle cx="600" cy="600" r="420" fill="none" stroke="#000000" stroke-width="10"/>
      <circle cx="600" cy="600" r="360" fill="none" stroke="#7A5B98" stroke-width="4"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        const x2 = (600 + 420 * Math.cos(a)).toFixed(1);
        const y2 = (600 + 420 * Math.sin(a)).toFixed(1);
        return `<line x1="600" y1="600" x2="${x2}" y2="${y2}" stroke="#000000" stroke-width="3"/>`;
      }).join('')}
      <circle cx="600" cy="600" r="36" fill="#D1322B"/>
    `,
  },
  {
    file: 'photo-06.svg',
    w: 1280,
    h: 1600,
    body: `
      <rect width="1280" height="1600" fill="#F2EFE9"/>
      <rect x="100" y="100" width="1080" height="1400" fill="#4A2F6A"/>
      ${Array.from({ length: 24 }, (_, i) => `<line x1="${150 + i * 42}" y1="100" x2="${150 + i * 42}" y2="1500" stroke="#F2EFE9" stroke-width="${i % 3 === 0 ? 4 : 1.5}"/>`).join('')}
      <rect x="260" y="480" width="760" height="640" fill="#000000"/>
      <circle cx="640" cy="800" r="180" fill="#FFFFFF"/>
    `,
  },
  {
    file: 'photo-07.svg',
    w: 1600,
    h: 1000,
    body: `
      <rect width="1600" height="1000" fill="#000000"/>
      <polygon points="0,1000 540,340 1060,1000" fill="#F2EFE9"/>
      <polygon points="620,1000 1120,240 1600,1000" fill="#7A5B98"/>
      <circle cx="320" cy="240" r="96" fill="#D1322B"/>
    `,
  },
  {
    file: 'photo-08.svg',
    w: 1200,
    h: 1200,
    body: `
      <rect width="1200" height="1200" fill="#FFFFFF"/>
      <rect x="120" y="120" width="460" height="460" fill="#000000"/>
      <rect x="620" y="120" width="460" height="460" fill="#7A5B98"/>
      <rect x="120" y="620" width="460" height="460" fill="#F2EFE9" stroke="#000000" stroke-width="6"/>
      <circle cx="850" cy="850" r="220" fill="#D1322B"/>
    `,
  },
];

for (const s of STAMPS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" width="${s.w}" height="${s.h}">${s.body}</svg>\n`;
  writeFileSync(join(IMG_DIR, s.file), svg, 'utf-8');
}

// Generate valid 1200x630 PNG placeholder for public/og-image.png
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff];
  }
  return (c ^ -1) >>> 0;
}
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

const W = 1200;
const H = 630;
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
  const rowStart = y * (W * 3 + 1);
  raw[rowStart] = 0; // filter type 0
  const isBorder = y < 24 || y >= H - 24 || y === 24 || y === H - 25;
  for (let x = 0; x < W; x++) {
    const px = rowStart + 1 + x * 3;
    const isXRule = x === 24 || x === W - 25 || (x === 880 && y > 24 && y < H - 25);
    const isYRule = y === 170 && x > 24 && x < W - 25;
    const isAccentBlock = x > 920 && x < 1140 && y > 370 && y < 590;
    const isDot = (x - 80) ** 2 + (y - 540) ** 2 <= 16 ** 2;

    if ((x === 24 || x === W - 25 || y === 24 || y === H - 25) && x >= 24 && x <= W - 25 && y >= 24 && y <= H - 25) {
      raw[px] = 0; raw[px + 1] = 0; raw[px + 2] = 0;
    } else if (isXRule || isYRule) {
      raw[px] = 0; raw[px + 1] = 0; raw[px + 2] = 0;
    } else if (isDot) {
      raw[px] = 0xd1; raw[px + 1] = 0x32; raw[px + 2] = 0x2b; // --stamp-red
    } else if (isAccentBlock) {
      raw[px] = 0x7a; raw[px + 1] = 0x5b; raw[px + 2] = 0x98; // --lily
    } else if (isBorder) {
      raw[px] = 0xf2; raw[px + 1] = 0xef; raw[px + 2] = 0xe9; // --paper
    } else {
      raw[px] = 0xf2; raw[px + 1] = 0xef; raw[px + 2] = 0xe9; // --paper
    }
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // RGB
const idat = deflateSync(raw, { level: 9 });
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0)),
]);
writeFileSync(join(ROOT, 'public', 'og-image.png'), png);

console.log('Generated 8 photography specimen SVGs and public/og-image.png');
