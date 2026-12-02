/**
 * hero.js — Interactive Spider Lily Type Garden integrated into the portfolio hero.
 * Default text: "Anirbaan Sarkar" in Playfair Display Bold with woven red spider lilies.
 * Cycles through 7 distinct animations across loads; hides colour swatches until requested.
 */

function esc(str) {
  if (str == null) return '';
  const d = document.createElement('div');
  d.textContent = String(str);
  return d.innerHTML;
}

const FONT_STACK = '"Playfair Display", Georgia, serif';
const SENTINEL = String.fromCharCode(0x200b);
const DEFAULT_HERO_TEXT = 'Anirbaan Sarkar';
const ANIM_STORAGE_KEY = 'hero-garden-anim-idx';

const ANIM_MODES = ['breathe', 'grow', 'typed', 'wind', 'reach', 'scatter', 'visit'];

// [name, bg, flower, stem & leaf, detail line, type]
// Index 0 matches our current Portrait theme so initial render blends seamlessly.
const PALETTES = [
  ['Portrait', '#F2EDDE', '#E4604D', '#4F7F92', '#B83A2B', '#1E3748'],
  ['Ink noir', '#121C24', '#E4604D', '#4F7F92', '#F2A592', '#F2EDDE'],
  ['Paper', '#F3EEE4', '#FF3B1F', '#1C2B8F', '#FFD2C4', '#1E3748'],
  ['Midnight', '#0D1B4C', '#FF5A4E', '#9FB4FF', '#FFD6CF', '#FBF8EF'],
  ['Citrus', '#0E1A12', '#FF8A00', '#1FA463', '#FFE2B8', '#FFF6E8'],
  ['Orchid', '#140A1F', '#F2A592', '#2FB8A6', '#F2EDDE', '#FBF8EF'],
  ['Moss', '#133A2A', '#FFB7C5', '#7FD18B', '#FBF8EF', '#F6F1E7'],
  ['Tomato', '#E4604D', '#FFF1E0', '#1E3748', '#B83A2B', '#1E3748'],
  ['Butter', '#FFE9A8', '#E4002B', '#0F5132', '#FFC2C2', '#1A1A1A'],
  ['Blush', '#FAD4D8', '#C8102E', '#274690', '#FFE3E6', '#1A1A1A'],
];

const SPIDER_LILY_EMBLEM_SVG = `
  <svg class="brand-mark brand-mark--hero" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 57 C32 48 32 40 32 33" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M32 34 C24 31 15 35 12 41 C17 38 24 37 32 34 Z" fill="var(--coral)"/>
    <path d="M32 34 C40 31 49 35 52 41 C47 38 40 37 32 34 Z" fill="var(--coral)"/>
    <path d="M32 34 C23 26 15 24 11 28 C17 28 24 30 32 34 Z" fill="var(--coral)"/>
    <path d="M32 34 C41 26 49 24 53 28 C47 28 40 30 32 34 Z" fill="var(--coral)"/>
    <path d="M32 34 C28 24 25 17 21 15 C26 19 29 25 32 34 Z" fill="var(--coral-deep)"/>
    <path d="M32 34 C36 24 39 17 43 15 C38 19 35 25 32 34 Z" fill="var(--coral-deep)"/>
    <path d="M32 32 C22 25 13 18 9 12 M32 32 C25 20 20 13 18 8 M32 32 C32 20 32 13 32 7 M32 32 C39 20 44 13 46 8 M32 32 C42 25 51 18 55 12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="9" cy="12" r="2.8" fill="var(--coral)"/>
    <circle cx="18" cy="8" r="2.8" fill="var(--coral)"/>
    <circle cx="32" cy="7" r="2.8" fill="var(--coral)"/>
    <circle cx="46" cy="8" r="2.8" fill="var(--coral)"/>
    <circle cx="55" cy="12" r="2.8" fill="var(--coral)"/>
  </svg>`;

function pickNextAnimation() {
  let nextIdx = 0;
  try {
    const raw = localStorage.getItem(ANIM_STORAGE_KEY);
    if (raw != null && !Number.isNaN(Number(raw))) {
      nextIdx = (Number(raw) + 1) % ANIM_MODES.length;
    } else {
      nextIdx = Math.floor(Math.random() * ANIM_MODES.length);
    }
    localStorage.setItem(ANIM_STORAGE_KEY, String(nextIdx));
  } catch {
    nextIdx = Math.floor(Math.random() * ANIM_MODES.length);
  }
  return ANIM_MODES[nextIdx];
}

export function renderHeroSeigaiha(patternId) {
  const waveCluster = (cx, cy, accentThird = false) => `
    <g fill="var(--sky)" stroke="var(--ink)" stroke-width="1">
      <circle cx="${cx}" cy="${cy}" r="20"/>
      <circle cx="${cx}" cy="${cy}" r="15" ${accentThird ? 'stroke="var(--teal)"' : ''}/>
      <circle cx="${cx}" cy="${cy}" r="10"/>
      <circle cx="${cx}" cy="${cy}" r="5"/>
    </g>`;

  return `
    <svg class="w-full h-full block" viewBox="0 0 160 160" role="presentation" aria-hidden="true">
      <defs>
        <pattern id="${esc(patternId)}" width="40" height="20" patternUnits="userSpaceOnUse">
          ${waveCluster(0, 0)}
          ${waveCluster(40, 0)}
          ${waveCluster(20, 10, true)}
          ${waveCluster(0, 20)}
          ${waveCluster(40, 20)}
        </pattern>
      </defs>
      <rect width="160" height="160" fill="url(#${esc(patternId)})"/>
    </svg>`;
}

export function renderHero(container, site) {
  const hero = site?.hero;
  if (!hero) return;

  const swatchesHTML = PALETTES.map(
    (p, idx) => `
      <button
        type="button"
        class="tg-swatch${idx === 0 ? ' is-active' : ''}"
        data-pal-idx="${idx}"
        aria-label="${esc(p[0])} palette"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
        title="${esc(p[0])}"
        style="background:${esc(p[1])};--sw-ring:${esc(p[5])};"
      >
        <span class="tg-swatch__dot" style="background:${esc(p[2])};"></span>
      </button>`,
  ).join('');

  container.innerHTML = `
    <div class="hero-main-grid">
      <div class="hero-plate-col" id="hero-plate-col">
        <div class="hero-plate-topbar">
          <div class="hero-plate-title">
            <span class="hero-plate-title__fig">${esc(hero.plateLabel || '01 / GARDEN')}</span>
            <span class="hero-plate-title__sub">${esc(hero.plateSub || 'spider lily type')}</span>
          </div>
          <div class="hero-plate-meta">
            <span class="hero-plate-coords">${esc(hero.coordinates || '22.57° N, 88.36° E')}</span>
            <span class="tg-focus-badge" id="tg-focus-badge">Click to edit text</span>
          </div>
        </div>

        <div class="tg-stage-wrap" id="tg-stage-wrap">
          <h1 class="sr-only">${esc(hero.firstName || 'Anirbaan')} ${esc(hero.lastName || 'Sarkar')}</h1>
          <canvas
            id="tg-canvas"
            class="tg-canvas"
            role="img"
            aria-label="Interactive title art displaying Anirbaan Sarkar with woven spider lilies. Click and type to edit."
          ></canvas>
          <input
            id="tg-input"
            class="tg-hidden-input"
            type="text"
            aria-label="Edit the interactive title"
            autocapitalize="off"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
          />
        </div>

        <div class="tg-bar" id="tg-bar">
          <div class="tg-hints">
            <span class="tg-hint--fine">click anywhere to type</span>
            <span class="tg-hint--coarse">tap anywhere to type</span>
            <span>space finishes word</span>
            <span class="tg-hint--fine">backspace steps back</span>
            <span class="tg-hint--coarse">&#9003; steps back</span>
            <span class="tg-hint--fine">enter starts blank</span>
            <span class="tg-hint--coarse">return starts blank</span>
          </div>

          <div class="tg-ctrls">
            <div id="tg-pal-drawer" class="tg-pal" role="group" aria-label="Title colour palette" hidden>
              ${swatchesHTML}
            </div>
            <button
              type="button"
              id="tg-pal-toggle"
              class="tg-btn tg-pal-toggle"
              aria-expanded="false"
              aria-controls="tg-pal-drawer"
              title="Switch colour palette"
              aria-label="Switch colour palette"
            >
              <span class="tg-pal-toggle__dots" aria-hidden="true">
                <span class="tg-pal-toggle__dot" style="background:var(--coral);"></span>
                <span class="tg-pal-toggle__dot" style="background:var(--teal);"></span>
              </span>
            </button>
            <button type="button" id="tg-reset-btn" class="tg-btn" title="Restore default title">Reset</button>
          </div>
        </div>
      </div>

      <aside class="hero-aside-col">
        <div class="hero-crest-cell" aria-hidden="true">
          <span class="hero-crest-cell__rule"></span>
          ${SPIDER_LILY_EMBLEM_SVG}
        </div>

        <div class="hero-folio-cell">
          <span class="hero-folio__dot" aria-hidden="true"></span>
          <span>${esc(hero.folioLabel || 'PORTFOLIO · 2026')}</span>
        </div>

        <div class="hero-aside-body">
          <div class="hero-copy-main">
            <p class="hero-eyebrow ui-label">01 / Introduction</p>
            <p class="hero-role">${esc(hero.role)}</p>
            ${hero.supporting ? `<p class="hero-line">${esc(hero.supporting)}</p>` : ''}
            ${
              hero.alias
                ? `<p class="hero-alias-line">${esc(hero.aliasPrefix || 'Software work lives under my alias,')} <span class="alias-script alias-script--interactive">${esc(hero.alias)}</span>.</p>`
                : ''
            }
            <div class="hero-actions">
              ${
                hero.primaryAction
                  ? `<a href="${esc(hero.primaryAction.href)}" class="hero-cta-primary"><span>${esc(hero.primaryAction.label)}</span><span class="hero-cta-arrow" aria-hidden="true">&darr;</span></a>`
                  : ''
              }
              ${
                hero.secondaryAction
                  ? `<a href="${esc(hero.secondaryAction.href)}" class="hero-cta-secondary link-editorial"><span>${esc(hero.secondaryAction.label)}</span><span class="hero-cta-arrow link-arrow" aria-hidden="true">&rarr;</span></a>`
                  : ''
              }
            </div>
          </div>

          <div class="hero-copy-footer">
            <div class="seigaiha-tile" aria-hidden="true">
              ${renderHeroSeigaiha('seigaiha-hero')}
            </div>
            <a href="#work" class="hero-scroll-cue ui-label">
              <span>Scroll to work</span>
              <span class="hero-cta-arrow" aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  `;
}

/**
 * Initializes the interactive Spider Lily Type Garden engine inside heroEl.
 */
export function initHeroInteractions(heroEl) {
  const plateCol = heroEl.querySelector('#hero-plate-col');
  const stageWrap = heroEl.querySelector('#tg-stage-wrap');
  const cv = heroEl.querySelector('#tg-canvas');
  const inp = heroEl.querySelector('#tg-input');
  const focusBadge = heroEl.querySelector('#tg-focus-badge');
  const resetBtn = heroEl.querySelector('#tg-reset-btn');
  const palToggle = heroEl.querySelector('#tg-pal-toggle');
  const palDrawer = heroEl.querySelector('#tg-pal-drawer');
  const swatchBtns = Array.from(heroEl.querySelectorAll('.tg-swatch'));

  if (!cv || !stageWrap) return {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const loadAnimMode = reducedMotion ? 'static' : pickNextAnimation();

  const engine = {
    W: 0,
    H: 0,
    dpr: 1,
    g: cv.getContext('2d'),
    letters: [],
    uid: 1,
    cache: {},
    Sd: 0,
    St: 0,
    cx: 0,
    cy: 0,
    ctx_: 0,
    cty: 0,
    wrapped: false,
    t0: performance.now(),
    animStart: performance.now(),
    lastKey: 0,
    rand: Math.random,
    fa: {},
    mx: null,
    my: null,
    flies: [],
    perch: [],
    gifts: [],
    boil: !reducedMotion,
    recoil: 20,
    density: 1,
    paletteIdx: 0,
    userEdited: false,
    stageVisible: true,
    composing: false,
    iv: SENTINEL,
    _kd: false,
    _fl: 0,
    lt: 0,
    _light: null,
    _scatterOrder: [],

    // ---------- math helpers ----------
    h(n) {
      const x = Math.sin(n) * 43758.5453;
      return x - Math.floor(x);
    },
    spr(t, k = 7, w = 16) {
      if (t <= 0) return 0;
      if (reducedMotion) return 1;
      return 1 - Math.exp(-t * k) * Math.cos(t * w);
    },
    eo(t) {
      if (t <= 0) return 0;
      if (t >= 1 || reducedMotion) return 1;
      return 1 - Math.pow(1 - t, 3);
    },
    rng(seed) {
      let s = seed | 0;
      return () => {
        s = (s + 0x6d2b79f5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    bez(a, b, c, d, n) {
      const P = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const u = 1 - t;
        P.push([
          u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
          u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
        ]);
      }
      return P;
    },
    at(P, u) {
      const n = P.length;
      const i = Math.min(n - 2, Math.max(1, Math.round(u * (n - 1))));
      return [P[i], Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0])];
    },
    jit(id, f, amp) {
      if (!amp) return [0, 0, 0];
      return [
        (this.h(id * 1.37 + f * 7.13) * 2 - 1) * amp,
        (this.h(id * 2.71 + f * 3.11) * 2 - 1) * amp,
        (this.h(id * 5.3 + f * 1.7) * 2 - 1) * 0.035,
      ];
    },
    path(c, p, closed) {
      const n = p.length;
      if (n < 2) return;
      const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (closed) {
        const s = m(p[n - 1], p[0]);
        c.moveTo(s[0], s[1]);
        for (let i = 0; i < n; i++) {
          const q = m(p[i], p[(i + 1) % n]);
          c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
        }
        c.closePath();
      } else {
        c.moveTo(p[0][0], p[0][1]);
        for (let i = 1; i < n - 1; i++) {
          const q = m(p[i], p[i + 1]);
          c.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
        }
        c.lineTo(p[n - 1][0], p[n - 1][1]);
      }
    },
    backend(g) {
      return {
        fill: (p, col) => {
          g.beginPath();
          this.path(g, p, true);
          g.fillStyle = col;
          g.fill();
        },
        stroke: (p, col, w) => {
          g.beginPath();
          this.path(g, p, false);
          g.strokeStyle = col;
          g.lineWidth = w;
          g.lineCap = 'round';
          g.lineJoin = 'round';
          g.stroke();
        },
        rect: (x, y, w, h, col) => {
          g.fillStyle = col;
          g.fillRect(x, y, w, h);
        },
        text: (ch, x, y, S, col) => {
          g.font = `700 ${S}px ${FONT_STACK}`;
          g.textAlign = 'center';
          g.textBaseline = 'alphabetic';
          g.fillStyle = col;
          g.fillText(ch, x, y);
        },
      };
    },
    vine(base, dir, len, amp, waves, ph, bend, n = 40) {
      const P = [[base[0], base[1]]];
      const step = len / n;
      let x = base[0];
      let y = base[1];
      for (let i = 1; i <= n; i++) {
        const u = i / n;
        const a = dir + bend * u + amp * Math.sin(u * Math.PI * waves + ph) * Math.min(1, u * 3);
        x += Math.cos(a) * step;
        y += Math.sin(a) * step;
        P.push([x, y]);
      }
      return P;
    },
    curl(P, sign, rad) {
      const n = P.length;
      const e = P[n - 1];
      const a = Math.atan2(e[1] - P[n - 2][1], e[0] - P[n - 2][0]);
      const c = [e[0] - Math.sin(a) * sign * rad, e[1] + Math.cos(a) * sign * rad];
      const a0 = Math.atan2(e[1] - c[1], e[0] - c[0]);
      for (let i = 1; i <= 14; i++) {
        const u = i / 14;
        const t = a0 + sign * u * Math.PI * 1.6;
        const rr = rad * (1 - 0.5 * u);
        P.push([c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]);
      }
      return P;
    },
    weave(r, startLayer) {
      const cuts = [];
      const nc = 1 + Math.floor(r() * 3);
      for (let i = 0; i < nc; i++) cuts.push(0.15 + r() * 0.7);
      cuts.sort((a, b) => a - b);
      const segs = [];
      let u0 = 0;
      let layer = startLayer;
      for (const c of cuts) {
        if (c <= u0) continue;
        segs.push({ u0, u1: c, layer });
        if (r() < 0.3) {
          const g = 0.02 + r() * 0.03;
          u0 = Math.min(0.98, c + g);
        } else {
          u0 = c;
        }
        layer = 1 - layer;
      }
      segs.push({ u0, u1: 1, layer });
      return segs;
    },
    layerAt(segs, u) {
      for (const s of segs) if (u >= s.u0 && u <= s.u1) return s.layer;
      return segs[segs.length - 1].layer;
    },

    // ---------- palette ----------
    pal() {
      const p = PALETTES[this.paletteIdx] || PALETTES[0];
      if (this.paletteIdx === 0) {
        return {
          name: p[0],
          bg: p[1],
          C: {
            red: p[2],
            blue: p[3],
            line: p[4],
            text: p[5],
            vein: p[1],
            reds: ['#E4604D', '#D14836', '#EB7C65', '#B83A2B'],
            petalAlts: ['#F2A592', '#E4604D', '#DF6B52', '#C94433'],
            lines: ['#B83A2B', '#922A1E', '#C44736'],
            anthers: ['#DF9F46', '#B83A2B', '#1E3748'],
            blues: ['#4F7F92', '#2F5C70', '#6794A1', '#3B6D80'],
            veins: ['#F2EDDE', '#DCE6E6'],
          },
        };
      }
      return {
        name: p[0],
        bg: p[1],
        C: {
          red: p[2],
          blue: p[3],
          line: p[4],
          text: p[5],
          vein: p[1],
          reds: [p[2]],
          petalAlts: [p[2], p[4]],
          lines: [p[4]],
          anthers: [p[4]],
          blues: [p[3]],
          veins: [p[1]],
        },
      };
    },
    setPalette(idx) {
      this.paletteIdx = Math.max(0, Math.min(PALETTES.length - 1, idx));
      const { bg, C } = this.pal();
      if (plateCol) {
        plateCol.style.setProperty('--tg-plate-bg', bg);
        plateCol.style.setProperty('--tg-plate-fg', C.text);
        plateCol.style.setProperty('--tg-plate-accent', C.red);
      }
      swatchBtns.forEach((b, i) => {
        const active = i === this.paletteIdx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      this.paint(performance.now(), document.activeElement === inp);
    },

    // ---------- layout ----------
    resize() {
      const r = stageWrap.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      if (!r.width || !r.height) return;
      this.W = r.width;
      this.H = r.height;
      this.dpr = d;
      cv.width = Math.round(r.width * d);
      cv.height = Math.round(r.height * d);
      this.layout(true);
    },
    mw(ch) {
      if (this.cache[ch] != null) return this.cache[ch];
      this.g.font = `700 100px ${FONT_STACK}`;
      let w = this.g.measureText(ch).width / 100;
      if (ch === ' ') w *= 1.4;
      return (this.cache[ch] = w);
    },
    layoutCore(A, W, H, prevWrapped) {
      const maxW = W * 0.84;
      const S0 = H * 0.25;
      const LH = 2.05;
      const ws = A.map((l) => this.mw(l.ch));
      const words = [];
      let cur = null;
      A.forEach((l, i) => {
        if (l.ch === ' ') {
          if (cur) {
            words.push(cur);
            cur = null;
          }
          words.push({ sp: true, idx: [i] });
        } else {
          if (!cur) cur = { idx: [] };
          cur.idx.push(i);
        }
      });
      if (cur) words.push(cur);
      const lineW = (li, S) => {
        let e = li.length;
        while (e > 0 && A[li[e - 1]].ch === ' ') e--;
        let w = 0;
        for (let k = 0; k < e; k++) w += ws[li[k]];
        return w * S;
      };
      const wrap = (S) => {
        const lines = [[]];
        let lw = 0;
        for (const w of words) {
          const ww = w.idx.reduce((s, i) => s + ws[i], 0) * S;
          if (!w.sp && lw > 0 && lw + ww > maxW) {
            lines.push([]);
            lw = 0;
          }
          lines[lines.length - 1].push(...w.idx);
          lw += ww;
        }
        return lines;
      };
      let lines = [A.map((_, i) => i)];
      const unit = lineW(lines[0], 1);
      let S = unit > 0 ? Math.min(S0, maxW / unit) : S0;
      const multi = words.filter((w) => !w.sp).length > 1;
      let wrapped = multi && (S < H * 0.14 || (prevWrapped && S < H * 0.18));
      if (wrapped) {
        let lo = H * 0.04;
        let hi = H * 0.18;
        for (let k = 0; k < 22; k++) {
          const mid = (lo + hi) / 2;
          const ls = wrap(mid);
          const ok = ls.every((li) => lineW(li, mid) <= maxW) && ls.length * LH * mid <= H * 0.78;
          if (ok) lo = mid;
          else hi = mid;
        }
        S = lo;
        lines = wrap(S);
        if (lines.length < 2) wrapped = false;
      }
      const n = lines.length;
      const lh = LH * S;
      lines.forEach((li, k) => {
        let x = W / 2 - lineW(li, S) / 2;
        const y = H / 2 + (k - (n - 1) / 2) * lh + 0.33 * S;
        li.forEach((i) => {
          const l = A[i];
          const w = ws[i] * S;
          l.tx = x + w / 2;
          l.ty = y;
          l.tw = w;
          l.line = k;
          x += w;
        });
      });
      return { S, wrapped, n };
    },
    layout(snap) {
      if (!this.W) return;
      const A = this.letters.filter((l) => !l.dead);
      const res = this.layoutCore(A, this.W, this.H, this.wrapped);
      this.wrapped = res.wrapped;
      A.forEach((l) => {
        if (l.x == null) {
          l.x = l.tx;
          l.y = l.ty;
        }
      });
      const S = res.S;
      const last = A[A.length - 1];
      this.St = S;
      this.ctx_ = last ? last.tx + last.tw / 2 + 0.07 * S : this.W / 2;
      this.cty = last ? last.ty - 0.33 * S : this.H / 2;
      if (snap || !this.Sd) {
        this.Sd = S;
        this.cx = this.ctx_;
        this.cy = this.cty;
        A.forEach((l) => {
          l.x = l.tx;
          l.y = l.ty;
        });
      }
    },

    // ---------- butterflies & pointer/light lean ----------
    near(x, y) {
      if (this.mx != null) return [this.mx, this.my];
      if (this._light) return this._light;
      return null;
    },
    faceTurn(e, x, y) {
      let wx = 0;
      let wy = 0;
      const A = this.near(x, y);
      if (A) {
        const dx = A[0] - x;
        const dy = A[1] - y;
        const d = Math.hypot(dx, dy);
        const reach = 280;
        if (d < reach && d > 0.001) {
          const w = 1 - d / reach;
          const s = w * w * (3 - 2 * w) * Math.min(1, d / 38);
          wx = (dx / d) * s;
          wy = (dy / d) * s;
        }
      }
      const c = this.fa[e.id] || [0, 0];
      c[0] += (wx - c[0]) * 0.09;
      c[1] += (wy - c[1]) * 0.09;
      this.fa[e.id] = c;
      return c;
    },
    spawnFly(cx, cy) {
      if (reducedMotion) return;
      if (this.flies.length >= 6) {
        const o = this.flies.find((f) => f.st !== 'leave');
        if (o) this.flyOff(o);
      }
      const taken = new Set(this.flies.filter((f) => f.st !== 'leave').map((f) => f.pid));
      let best = null;
      let bd = 1e9;
      for (const p of this.perch) {
        if (taken.has(p.id)) continue;
        const d = Math.hypot(p.x - cx, p.y - cy);
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
      const left = cx < this.W / 2;
      const sz = Math.max(9, this.Sd * 0.09);
      this.flies.push({
        x: left ? -40 : this.W + 40,
        y: cy + (Math.random() - 0.5) * this.H * 0.4,
        vx: 0,
        vy: 0,
        st: best ? 'fly' : 'wander',
        pid: best ? best.id : null,
        hx: cx,
        hy: cy,
        t0: performance.now(),
        ph: Math.random() * 6,
        sz,
        seed: Math.random() * 100,
        ang: 0,
      });
    },
    flyOff(f) {
      f.st = 'leave';
      f.pid = null;
      f.ex = f.x < this.W / 2 ? -80 : this.W + 80;
      f.ey = f.y - this.H * 0.3;
    },
    drawFlies(B, now, C) {
      const dt = Math.min(48, now - (this._fl || now));
      this._fl = now;
      const byId = {};
      for (const p of this.perch) byId[p.id] = p;
      this.flies = this.flies.filter((f) => {
        const t = (now - f.t0) / 1000;
        let tx;
        let ty;
        if (f.st === 'sit' || f.st === 'fly') {
          const p = byId[f.pid];
          if (!p) this.flyOff(f);
          else {
            tx = p.x + p.R * 0.05;
            ty = p.y - p.R * 0.65;
          }
        }
        if (f.st === 'wander') {
          tx = f.hx + Math.sin(t * 1.3 + f.seed) * 70;
          ty = f.hy + Math.sin(t * 2.1 + f.seed) * 40;
          if (t > 3.5) this.flyOff(f);
        }
        if (f.st === 'leave') {
          tx = f.ex;
          ty = f.ey;
        }
        if (f.st === 'sit') {
          f.x += (tx - f.x) * 0.35;
          f.y += (ty - f.y) * 0.35;
          f.ang *= 0.85;
          f.ph += dt * 0.004;
          const burst = Math.sin((now / 1000) * 0.9 + f.seed) > 0.75;
          f.open = burst
            ? 0.2 + 0.8 * Math.abs(Math.cos((now / 1000) * 9 + f.seed))
            : 0.25 + 0.15 * Math.sin(f.ph);
        } else {
          const dx = tx - f.x;
          const dy = ty - f.y;
          const d = Math.hypot(dx, dy) || 1;
          const sp = f.st === 'leave' ? 0.42 : Math.min(0.34, 0.06 + d * 0.0016);
          const flut = Math.sin(t * 7 + f.seed) * 0.12;
          const wob = Math.cos(t * 4.3 + f.seed) * 0.1;
          const ax = (dx / d) * sp + wob - f.vx;
          const ay = (dy / d) * sp + flut - f.vy;
          f.vx += (ax * 0.06 * dt) / 16;
          f.vy += (ay * 0.06 * dt) / 16;
          f.x += f.vx * dt;
          f.y += f.vy * dt + Math.sin(t * 13 + f.seed) * 0.6;
          f.ang += (Math.max(-0.5, Math.min(0.5, f.vx * 1.4)) - f.ang) * 0.1;
          f.open = Math.abs(Math.cos(t * 17 + f.seed));
          if (f.st === 'fly' && d < 5) {
            f.st = 'sit';
            f.ph = 0;
          }
          if (f.st === 'leave' && (f.x < -60 || f.x > this.W + 60 || f.y < -60)) return false;
        }
        this.butterfly(B, f.x, f.y, f.sz, f.ang, f.open, C);
        return true;
      });
    },
    drawVisitButterfly(B, tt, C) {
      const ps = this.perch.slice().sort((a, b) => a.x - b.x);
      if (!ps.length) return;
      const p1 = ps[Math.floor(ps.length * 0.25)];
      const p2 = ps[Math.min(ps.length - 1, Math.floor(ps.length * 0.75))];
      const A = [-60, this.H * 0.35];
      const s1 = [p1.x, p1.y - p1.R * 0.65];
      const s2 = [p2.x, p2.y - p2.R * 0.65];
      const E = [this.W + 60, this.H * 0.28];
      const sz = Math.max(10, this.Sd * 0.09);
      const t = tt / 1000;
      const eo = (v) => this.eo(Math.max(0, Math.min(1, v)));
      const leg = (a, b, u, lift) => {
        const e = eo(u);
        return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(e * Math.PI) * lift];
      };
      let p;
      let flying = true;
      let vx = 0;
      if (t < 1.9) {
        p = leg(A, s1, t / 1.9, 110);
        vx = 1;
      } else if (t < 3.6) {
        p = s1;
        flying = false;
      } else if (t < 4.9) {
        p = leg(s1, s2, (t - 3.6) / 1.3, 100);
        vx = s2[0] > s1[0] ? 1 : -1;
      } else if (t < 6.1) {
        p = s2;
        flying = false;
      } else {
        p = leg(s2, E, (t - 6.1) / 1.4, 55);
        vx = 1;
      }
      let o;
      let ang;
      if (flying) {
        o = Math.abs(Math.cos(t * 17));
        p = [p[0] + Math.sin(t * 7) * 5, p[1] + Math.sin(t * 13) * 3];
        ang = vx * 0.3;
      } else {
        const burst = (t > 2.5 && t < 2.9) || (t > 5.3 && t < 5.6);
        o = burst ? 0.2 + 0.8 * Math.abs(Math.cos(t * 9)) : 0.3 + 0.1 * Math.sin(t * 3);
        ang = 0;
      }
      this.butterfly(B, p[0], p[1], sz, ang, o, C);
    },
    butterfly(B, x, y, s, ang, o, C) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const T = (px, py) => [x + (px * ca - py * sa) * s, y + (px * sa + py * ca) * s];
      const wing = (cx, cy, rx, ry, a, side) => {
        const pts = [];
        const c = Math.cos(a);
        const sn = Math.sin(a);
        for (let k = 0; k < 22; k++) {
          const th = (k / 22) * Math.PI * 2;
          const r = 1 + 0.08 * Math.sin(th * 3);
          const lx = Math.cos(th) * rx * r;
          const ly = Math.sin(th) * ry * r;
          pts.push(T(side * (cx + lx * c - ly * sn) * (0.12 + 0.88 * o), cy + lx * sn + ly * c));
        }
        return pts;
      };
      for (const sd of [-1, 1]) {
        B.fill(wing(0.46, 0.28, 0.36, 0.3, 0.5, sd), C.text);
        B.fill(wing(0.55, -0.32, 0.55, 0.36, -0.55, sd), C.text);
        if (o > 0.35) B.fill(wing(0.66, -0.4, 0.13, 0.11, 0, sd), C.red);
      }
      const body = [];
      for (let k = 0; k < 18; k++) {
        const th = (k / 18) * Math.PI * 2;
        body.push(T(Math.cos(th) * 0.08, Math.sin(th) * 0.48));
      }
      B.fill(body, C.blue);
      const lw = Math.max(0.8, s * 0.05);
      B.stroke([T(0, -0.42), T(-0.14, -0.72), T(-0.24, -0.86)], C.blue, lw);
      B.stroke([T(0, -0.42), T(0.14, -0.72), T(0.24, -0.86)], C.blue, lw);
    },

    // ---------- growth ----------
    wordParams(ws) {
      const r = this.rng(ws * 7 + 13);
      const dens = this.density;
      return {
        lilyP: 0.3 + r() * 0.3,
        leafy: (0.6 + r() * 0.8) * dens,
        dens,
        lean: (r() - 0.5) * 0.6,
        big: 0.85 + r() * 0.45,
        curvy: 0.8 + r() * 0.6,
        bridgeP: Math.min(0.95, (0.45 + r() * 0.35) * dens),
        w: 0.5,
      };
    },
    grow(r, E, nid, p, o) {
      const tip = o.tip || (r() < p.lilyP ? 'lily' : r() < 0.45 ? 'fan' : r() < 0.6 ? 'leaf' : 'curl');
      let P =
        o.pts ||
        this.vine(
          o.base,
          o.dir,
          o.len,
          (0.35 + r() * 0.45) * p.curvy,
          1 + r() * 1.6,
          r() * 6.28,
          (r() - 0.5) * 1.2,
          40,
        );
      if (tip === 'curl') P = this.curl(P, r() < 0.5 ? -1 : 1, 0.05 + r() * 0.05);
      const segs = this.weave(r, o.layer0 != null ? o.layer0 : r() < 0.5 ? 0 : 1);
      const dur = Math.max(320, (o.len || 0.8) * 620);
      E.push({ t: 'stem', id: nid(), pts: P, segs, d0: o.d0, dur, w: o.depth ? 0.82 : 1 });

      const nl = Math.floor(r() * 2.8 * p.leafy);
      let sd = r() < 0.5 ? -1 : 1;
      for (let i = 0; i < nl; i++) {
        const u = 0.25 + r() * 0.6;
        const [q, a] = this.at(P, u);
        sd = -sd;
        E.push({
          t: 'leaf',
          id: nid(),
          x: q[0],
          y: q[1],
          a: a + sd * (0.55 + r() * 0.5),
          L: (0.14 + r() * 0.2) * (o.depth ? 0.8 : 1),
          bend: (r() - 0.5) * 1.2,
          layer: this.layerAt(segs, u),
          d0: o.d0 + dur * u,
        });
      }

      const [tp, ta] = this.at(P, 1);
      const td = o.d0 + dur * 0.8;
      const tl = this.layerAt(segs, 1);

      if (tip === 'lily') {
        const R = (0.14 + r() * 0.14) * p.big * (o.depth ? 0.75 : 1);
        const over = tp[1] > -0.78 && tp[1] < 0.05 && Math.abs(tp[0]) < p.w * 0.5;
        const layer = over ? (r() < 0.22 ? 1 : 0) : r() < 0.6 ? 1 : tl;
        E.push({
          t: 'lily',
          id: nid(),
          x: tp[0],
          y: tp[1],
          R,
          rot: ta + Math.PI / 2 + (r() - 0.5) * 0.65,
          ph1: r() * 6.28,
          ph2: r() * 6.28,
          layer,
          d0: td,
        });
        if (r() < 0.2) {
          const oo = ta + (r() < 0.5 ? 1 : -1) * 1.3;
          E.push({
            t: 'lily',
            id: nid(),
            x: tp[0] + Math.cos(oo) * R * 1.4,
            y: tp[1] + Math.sin(oo) * R * 1.4,
            R: R * (0.6 + r() * 0.3),
            rot: oo + Math.PI / 2 + (r() - 0.5) * 0.8,
            ph1: r() * 6.28,
            ph2: r() * 6.28,
            layer,
            d0: td + 120,
          });
        }
      } else if (tip === 'fan') {
        const spread = 0.6 + r() * 0.3;
        for (let j = 0; j < 2; j++) {
          E.push({
            t: 'leaf',
            id: nid(),
            x: tp[0],
            y: tp[1],
            a: ta + (j - 0.5) * spread,
            L: 0.2 + r() * 0.2,
            bend: (j - 0.5) * 0.8,
            layer: tl,
            d0: td + j * 60,
          });
        }
      } else if (tip === 'leaf') {
        E.push({
          t: 'leaf',
          id: nid(),
          x: tp[0],
          y: tp[1],
          a: ta + (r() - 0.5) * 0.3,
          L: 0.16 + r() * 0.16,
          bend: r() - 0.5,
          layer: tl,
          d0: td,
        });
      }

      if (!o.depth && r() < 0.3) {
        const u = 0.35 + r() * 0.35;
        const [q, a] = this.at(P, u);
        this.grow(r, E, nid, p, {
          base: q,
          dir: a + (r() < 0.5 ? -1 : 1) * (0.7 + r() * 0.4),
          len: (o.len || 0.8) * (0.35 + r() * 0.2),
          d0: o.d0 + dur * u,
          depth: 1,
          layer0: this.layerAt(segs, u),
        });
      }
      return P;
    },
    gen(l) {
      const r = this.rng((l.ws ^ Math.imul(l.wi + 1, 2654435761)) + Math.floor(this.rand() * 1e6));
      const p = this.wordParams(l.ws);
      const E = [];
      let k0 = 0;
      const nid = () => l.id * 100 + k0++;
      const w = this.mw(l.ch);
      const inX = () => (r() - 0.5) * w * 0.7;
      p.w = w;
      const nUp = 1 + (r() < 0.45 * p.dens ? 1 : 0);
      for (let i = 0; i < nUp; i++) {
        this.grow(r, E, nid, p, {
          base: [inX(), -r() * 0.3],
          dir: -Math.PI / 2 + p.lean * 0.5 + (r() - 0.5) * 0.7,
          len: 0.6 + r() * 0.5,
          d0: 40 + i * 130,
          tip: l.wi === 0 && i === 0 ? 'lily' : null,
        });
      }
      if (r() < 0.4 * p.dens) {
        this.grow(r, E, nid, p, {
          base: [inX(), -0.1 - r() * 0.35],
          dir: Math.PI / 2 + (r() - 0.5) * 0.8,
          len: 0.35 + r() * 0.35,
          d0: 160,
        });
      }
      if (l.prev && r() < p.bridgeP) {
        const px = -(this.mw(l.prev.ch) + w) / 2;
        const a = [inX(), -0.05 - r() * 0.55];
        const b = [px + (r() - 0.5) * 0.25, -0.05 - r() * 0.55];
        const bulge = (r() < 0.55 ? -1 : 1) * (0.4 + r() * 0.4);
        const dx = b[0] - a[0];
        let P = this.bez(a, [a[0] + dx * 0.15, a[1] + bulge], [b[0] - dx * 0.15, b[1] + bulge * 0.9], b, 40);
        if (r() < 0.45) P = P.slice(0, Math.floor(P.length * (0.7 + r() * 0.2)));
        this.grow(r, E, nid, p, {
          pts: P,
          len: Math.abs(dx) + Math.abs(bulge),
          d0: 90,
          tip: r() < 0.5 ? 'curl' : r() < 0.5 ? 'leaf' : 'lily',
        });
      }
      if (l.wi === 0) {
        this.grow(r, E, nid, p, {
          base: [-w * 0.3, -0.15 - r() * 0.4],
          dir: Math.PI + (r() - 0.5) * 1.2,
          len: 0.45 + r() * 0.3,
          d0: 120,
          tip: 'curl',
        });
      }
      l.els = E;
      l.endEls = null;
      const T = [];
      const tr = this.rng(l.id * 977 + Math.floor(this.rand() * 1e6));
      this.grow(tr, T, () => l.id * 100 + 90 + T.length, p, {
        base: [w * 0.25, -0.1 - tr() * 0.45],
        dir: (tr() - 0.5) * 1.4,
        len: 0.45 + tr() * 0.25,
        d0: 0,
        tip: 'curl',
        depth: 1,
      });
      l.tend = T.filter((e) => e.t === 'stem').slice(0, 1);
    },
    genEnd(l, rel) {
      const r = this.rng(l.ws + l.wi * 31 + Math.floor(this.rand() * 1e6));
      const p = this.wordParams(l.ws);
      const E = [];
      let k0 = 50;
      const nid = () => l.id * 100 + k0++;
      const w = this.mw(l.ch);
      const n = 1 + Math.floor(r() * 2.5);
      p.w = w;
      for (let i = 0; i < n; i++) {
        const dir = -Math.PI / 2 + 0.6 + (i - (n - 1) / 2) * 0.9 + (r() - 0.5) * 0.4;
        this.grow(r, E, nid, p, {
          base: [(r() - 0.2) * w * 0.6, -r() * 0.5],
          dir,
          len: 0.4 + r() * 0.45,
          d0: rel + 40 + i * 90,
          depth: 1,
          tip: i === 0 || r() < 0.5 ? 'lily' : 'fan',
        });
      }
      l.endEls = E;
    },

    // ---------- drawing primitives ----------
    strokeRange(B, P, a, b, col, w) {
      const n = P.length - 1;
      const ia = a * n;
      const ib = b * n;
      const lerp = (t) => {
        const i = Math.min(n - 1, Math.floor(t));
        const f = t - i;
        return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
      };
      const pts = [lerp(ia)];
      for (let i = Math.floor(ia) + 1; i < ib; i++) pts.push(P[i]);
      pts.push(lerp(ib));
      if (pts.length >= 2) B.stroke(pts, col, w);
    },
    leaf(B, bx, by, a, L, bend, leafCol, veinCol) {
      if (L < 0.5) return;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = -sa;
      const py = ca;
      const ax = (u) => {
        const b = Math.sin(Math.PI * u) * bend * 0.16 * L;
        return [bx + ca * u * L + px * b, by + sa * u * L + py * b];
      };
      const hw = (u) => L * 0.12 * Math.sin(Math.PI * Math.pow(u, 0.72));
      const N = 12;
      const s1 = [];
      const s2 = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const c = ax(u);
        const w = hw(u);
        s1.push([c[0] + px * w, c[1] + py * w]);
        s2.push([c[0] - px * w, c[1] - py * w]);
      }
      const tip = ax(1);
      const base = ax(0);
      B.fill([base, ...s1.slice(1, N), tip, tip, ...s2.slice(1, N).reverse(), base], leafCol || this.cc.blue);
      if (L > 6) {
        const v = [];
        for (let i = 0; i <= 8; i++) v.push(ax(0.08 + (0.76 * i) / 8));
        B.stroke(v, veinCol || this.cc.vein, Math.max(0.75, L * 0.025));
      }
    },

    spiderLily(B, cx, cy, R, rot, e, a, tl) {
      const sBase = this.spr(a / 1000, 7.5, 13);
      if (sBase <= 0.005 || R < 1.5) return;

      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const tm = tl ? Math.hypot(tl[0], tl[1]) : 0;
      const ux = tm ? tl[0] / tm : 0;
      const uy = tm ? tl[1] / tm : 0;
      const leanX = tl ? tl[0] * R * 0.35 : 0;
      const leanY = tl ? tl[1] * R * 0.35 : 0;

      const T = (x, y, swayFactor = 0) => {
        let dx = x * cr - y * sr;
        let dy = x * sr + y * cr;
        if (tm && swayFactor > 0) {
          const dot = dx * ux + dy * uy;
          dx += leanX * swayFactor - dot * ux * 0.12 * swayFactor;
          dy += leanY * swayFactor - dot * uy * 0.12 * swayFactor;
        }
        return [cx + dx, cy + dy];
      };

      const lw = Math.max(0.85, R * 0.048);
      const seedIdx = Math.abs(e?.id ?? 0);
      const reds = this.cc.reds || [this.cc.red];
      const alts = this.cc.petalAlts || [this.cc.red];
      const ribs = this.cc.lines || [this.cc.line];
      const anthers = this.cc.anthers || [this.cc.line];
      const petalMain = reds[seedIdx % reds.length];
      const petalAlt = alts[(seedIdx + 1) % alts.length];
      const ribCol = ribs[seedIdx % ribs.length];
      const antherCol = anthers[seedIdx % anthers.length];

      for (let i = 0; i < 6; i++) {
        const s = this.spr((a - i * 48) / 1000, 8, 14);
        if (s <= 0.01) continue;

        const baseAng = -Math.PI / 2 + (i - 2.5) * 0.56 + 0.12 * Math.sin(e.ph1 + i * 1.7);
        const curlSign = i < 3 ? -1 : 1;
        const curlAng = curlSign * (0.68 + 0.25 * Math.sin(e.ph2 + i)) * Math.min(1.1, s);
        const len = R * (0.9 + 0.12 * Math.cos(e.ph1 + i)) * Math.min(1.05, s);
        const maxHalfW = R * 0.105;
        const waveAmp = R * 0.042;

        const steps = 11;
        const spine = [];
        let px = 0;
        let py = 0;
        const ds = len / steps;
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          spine.push({ x: px, y: py, u });
          const curA = baseAng + curlAng * Math.pow(u, 1.75);
          px += Math.cos(curA) * ds;
          py += Math.sin(curA) * ds;
        }

        const left = [];
        const right = [];
        for (let k = 0; k <= steps; k++) {
          const cur = spine[k];
          const nxt = spine[Math.min(steps, k + 1)];
          const prv = spine[Math.max(0, k - 1)];
          const tx = nxt.x - prv.x;
          const ty = nxt.y - prv.y;
          const tLen = Math.hypot(tx, ty) || 1;
          const nx = -ty / tLen;
          const ny = tx / tLen;
          const prof = Math.sin(Math.pow(cur.u, 0.65) * Math.PI);
          const w = Math.max(0.4, maxHalfW * prof);
          const wave = Math.sin(cur.u * Math.PI * 3.8 + e.ph2 + i) * waveAmp * Math.sin(cur.u * Math.PI);

          left.push(T(cur.x + nx * (w + wave * 0.6), cur.y + ny * (w + wave * 0.6), cur.u * 0.25));
          right.push(T(cur.x - nx * (w - wave * 0.6), cur.y - ny * (w - wave * 0.6), cur.u * 0.25));
        }

        const poly = [...left, ...right.slice(0, -1).reverse()];
        B.fill(poly, i % 2 === 0 ? petalMain : petalAlt);

        if (R >= 10 && s > 0.35) {
          const rib = spine.slice(1, steps - 1).map((p) => T(p.x, p.y, p.u * 0.25));
          if (rib.length >= 2) B.stroke(rib, ribCol, lw * 0.85);
        }
      }

      const stProg = this.eo((a - 140) / 560);
      if (stProg > 0.02 && R > 3) {
        const count = 7;
        for (let j = 0; j < count; j++) {
          const isPistil = j === 6;
          const spread = isPistil
            ? 0.08 * Math.sin(e.ph1)
            : (j - 2.5) * 0.38 + 0.1 * Math.cos(e.ph2 + j * 1.3);
          const ang0 = -Math.PI / 2 + spread;
          const stLen = R * (isPistil ? 1.85 : 1.42 + 0.25 * Math.sin(e.ph1 + j * 2.1)) * stProg;
          const bendSign = spread < 0 ? -1 : 1;
          const bendAmt = bendSign * (0.45 + 0.22 * Math.sin(e.ph2 + j));
          const upHook = -0.35;

          const steps = 10;
          const stPts = [];
          let sx = 0;
          let sy = 0;
          const ds = stLen / steps;
          for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            stPts.push(T(sx, sy, u * 0.9));
            const curA = ang0 + bendAmt * Math.sin(u * Math.PI * 0.85) + upHook * u * u;
            sx += Math.cos(curA) * ds;
            sy += Math.sin(curA) * ds;
          }

          B.stroke(stPts, j % 2 === 0 ? petalMain : petalAlt, lw * (isPistil ? 1.05 : 0.9));

          if (stProg > 0.35 && R >= 6) {
            const tip = stPts[stPts.length - 1];
            const prev = stPts[stPts.length - 2];
            const ta = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
            const arx = Math.max(1.8, R * (isPistil ? 0.085 : 0.11));
            const ary = Math.max(1.1, R * (isPistil ? 0.085 : 0.055));
            const anther = [];
            for (let m = 0; m < 10; m++) {
              const th = (m / 10) * Math.PI * 2;
              const lx = Math.cos(th) * arx;
              const ly = Math.sin(th) * ary;
              anther.push([
                tip[0] + lx * Math.cos(ta) - ly * Math.sin(ta),
                tip[1] + lx * Math.sin(ta) + ly * Math.cos(ta),
              ]);
            }
            B.fill(anther, isPistil ? ribCol : antherCol);
          }
        }
      }
    },

    // ---------- render ----------
    mainState() {
      return {
        letters: this.letters,
        S: this.Sd,
        C: this.pal().C,
        boil: this.boil,
        recoil: this.recoil,
        speed: 1,
        wither: 260,
        face: true,
      };
    },
    wpt(st, l, x, y) {
      if (!reducedMotion && !st.disableBirthBob && l.birth != null && this._now != null) {
        const t = ((this._now - l.birth) * (st.speed || 1)) / 1000;
        if (t > 0 && t < 2.5) {
          const hh = Math.max(0, (l.y - y) / st.S);
          const dmp = Math.exp(-t * 3.2);
          const dir = l.id % 2 ? 1 : -1;
          x += st.S * 0.07 * hh * dmp * Math.sin(t * 11) * dir;
          y += st.S * 0.035 * hh * dmp * Math.sin(t * 11 + 1.2);
        }
      }
      if (st.face && l.lean) {
        const hh = Math.min(2.5, Math.max(0, (l.y - y) / st.S));
        const f = hh * hh * 0.5 + hh * 0.5;
        x += l.lean[0] * st.S * 0.1 * f;
        y += l.lean[1] * st.S * 0.05 * f;
      }
      return st.warp ? st.warp(x, y, l) : [x, y];
    },
    drawStem(B, e, l, age, kk, st, f, amp, layer, frO) {
      const S = st.S;
      const fr = frO != null ? frO : this.eo((age - e.d0) / e.dur) * kk;
      if (fr <= 0) return;
      const j = this.jit(e.id, f, amp);
      const P = e.pts.map((p) => this.wpt(st, l, l.x + p[0] * S + j[0], l.y + p[1] * S + j[1]));
      const blues = st.C.blues || [st.C.blue];
      const stemCol = blues[Math.abs(e.id) % blues.length];
      for (const sg of e.segs) {
        if (sg.layer !== layer) continue;
        const b = Math.min(sg.u1, fr);
        if (b <= sg.u0) continue;
        this.strokeRange(B, P, sg.u0, b, stemCol, S * 0.022 * (e.w || 1));
      }
    },
    drawEl(B, e, l, age, kk, st, f, amp) {
      const S = st.S;
      const j = this.jit(e.id, f, amp);
      const wx = (x, y) => this.wpt(st, l, l.x + x * S + j[0], l.y + y * S + j[1]);
      const rw = st.rotw ? st.rotw(e) : 0;
      if (e.t === 'leaf') {
        const sc = this.spr((age - e.d0) / 1000, 7, 15) * kk;
        if (sc <= 0) return;
        const p = wx(e.x, e.y);
        const blues = st.C.blues || [st.C.blue];
        const veins = st.C.veins || [st.C.vein];
        const leafCol = blues[Math.abs(e.id) % blues.length];
        const veinCol = veins[Math.abs(e.id) % veins.length];
        this.leaf(B, p[0], p[1], e.a + j[2] + rw, e.L * S * sc, e.bend, leafCol, veinCol);
      } else if (e.t === 'lily') {
        const a = age - e.d0;
        if (a < 0 || kk <= 0.001) return;
        const p = wx(e.x, e.y);
        const tl = st.face ? this.faceTurn(e, p[0], p[1]) : null;
        if ((st.face || st.perchOn) && !l.dead && a > 700) {
          this.perch.push({ id: e.id, x: p[0], y: p[1], R: e.R * S * kk });
        }
        this.spiderLily(
          B,
          p[0],
          p[1],
          e.R * S * kk,
          e.rot + j[2] + rw + (tl ? tl[0] * 0.22 : 0),
          e,
          a,
          tl,
        );
      }
    },
    render(B, now, st) {
      const S = st.S;
      const L = st.letters;
      const act = L.filter((l) => !l.dead);
      const sp = st.speed || 1;
      this.cc = st.C;
      this._now = now;
      if (st.face || st.perchOn) this.perch = [];
      if (st.face) {
        for (const l of L) {
          let tx = 0;
          let ty = 0;
          const A = !l.dead && l.ch !== ' ' ? this.near(l.x, l.y - S * 0.6) : null;
          if (A) {
            const dx = A[0] - l.x;
            const dy = A[1] - (l.y - S * 0.6);
            const d = Math.hypot(dx, dy);
            const reach = Math.max(260, S * 3.2);
            if (d < reach && d > 1) {
              const w = 1 - d / reach;
              const s = w * w * (3 - 2 * w);
              tx = (dx / d) * s;
              ty = (dy / d) * s;
            }
          }
          const c = l.lean || (l.lean = [0, 0]);
          c[0] += (tx - c[0]) * 0.07;
          c[1] += (ty - c[1]) * 0.07;
        }
      }
      const f = st.boil ? Math.floor(now / 120) : 0;
      const amp = st.boil ? Math.max(0.8, S * 0.01) : 0;
      const kd = (l) => (l.dead != null ? 1 - this.eo((now - l.dead) / st.wither) : 1);
      const draw = (layer) => {
        for (const l of L) {
          if (l.ch === ' ' || !l.els) continue;
          const age = (now - l.birth) * sp;
          const kk = kd(l);
          const each = (e) => {
            if (e.t === 'stem') this.drawStem(B, e, l, age, kk, st, f, amp, layer);
            else if (e.layer === layer) this.drawEl(B, e, l, age, kk, st, f, amp);
          };
          l.els.forEach(each);
          if (l.endEls) l.endEls.forEach(each);
          const i = act.indexOf(l);
          const nx = i >= 0 ? act[i + 1] : null;
          if (l.tend && (l.dead != null || !nx || nx.ch === ' ')) {
            let fr = this.eo(((now - l.tb) * sp - 150) / 450);
            if (l.cut != null) {
              fr *= 1 - this.eo(((now - l.cut) * sp) / 150) * Math.min(0.85, st.recoil / (0.6 * S));
            }
            for (const e of l.tend) this.drawStem(B, e, l, age, kk, st, f, amp, layer, fr * kk);
          }
        }
      };
      draw(0);
      for (const l of L) {
        if (l.ch !== ' ' && (st.textAll || l.dead == null)) B.text(l.ch, l.x, l.y, S, st.C.text);
      }
      draw(1);
    },

    /**
     * Paints either the active load animation (out of 7 presets) or live user-typed garden.
     */
    paint(now, caret) {
      if (!this.W || !this.H) return;
      const g = this.g;
      const d = this.dpr;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.fillStyle = this.pal().bg;
      g.fillRect(0, 0, this.W, this.H);

      const B = this.backend(g);
      const st = this.mainState();
      this._light = null;

      if (!this.userEdited && !reducedMotion) {
        const mode = loadAnimMode;
        const elapsed = now - this.animStart;
        const L = this.letters;
        const n = L.length || 1;
        const S = this.Sd || 80;

        if (mode === 'breathe') {
          const T = 3200;
          const ph = ((elapsed % T) / T) * Math.PI * 2;
          L.forEach((l, i) => {
            l.birth = now - 5000 + i * 0;
            l.tb = l.birth;
            l.dead = null;
          });
          st.disableBirthBob = true;
          st.warp = (x, y, l) => {
            const h = Math.max(0, (l.y - y) / S);
            return [
              x + Math.sin(ph + l.x * 0.004 + h * 1.1) * S * 0.032 * h,
              y + Math.cos(ph + x * 0.003) * S * 0.01 * h,
            ];
          };
          st.rotw = (e) => Math.sin(ph + e.id * 0.7) * 0.14;
          this.render(B, now, st);
        } else if (mode === 'grow') {
          const T = 6800;
          const tt = elapsed % T;
          const step = Math.min(115, 2800 / n);
          // Map virtual tt clock into render(now) by passing tt directly
          L.forEach((l, i) => {
            l.birth = 180 + i * step;
            l.tb = l.birth;
            l.cut = l.ch !== ' ' && L[i + 1]?.ch === ' ' ? l.birth + step : null;
            l.dead = tt >= 5200 + (n - 1 - i) * 45 ? 5200 + (n - 1 - i) * 45 : null;
          });
          st.wither = 520;
          st.textAll = true;
          this.render(B, tt, st);
        } else if (mode === 'scatter') {
          const T = 6800;
          const tt = elapsed % T;
          L.forEach((l, i) => {
            const b = this._scatterOrder[i] ?? i * 160;
            l.birth = b;
            l.tb = b;
            l.cut = null;
            l.dead = tt >= 5300 + i * 12 ? 5300 + i * 12 : null;
          });
          st.wither = 520;
          st.textAll = true;
          this.render(B, tt, st);
        } else if (mode === 'typed') {
          const T = 6400;
          const tt = elapsed % T;
          const step = Math.min(110, 2600 / n);
          L.forEach((l, i) => {
            l.birth = 260 + i * step;
            l.tb = l.birth;
            l.cut = l.ch !== ' ' && L[i + 1]?.ch === ' ' ? l.birth + step : null;
            l.dead = null;
          });
          st.letters = L.filter((l) => tt >= l.birth);
          st.textAll = false;
          this.render(B, tt, st);
          const born = st.letters;
          const last = born[born.length - 1];
          if (Math.floor(tt / 400) % 2 === 0 || (last && tt - last.birth < 260)) {
            const cx = last ? last.tx + last.tw / 2 + 0.07 * S : this.W / 2;
            const cy = last ? last.ty - 0.33 * S : this.H / 2;
            const w = Math.max(2, S * 0.03);
            B.rect(cx - w / 2, cy - (0.8 * S) / 2, w, 0.8 * S, st.C.text);
          }
        } else if (mode === 'wind') {
          const T = 4200;
          const tt = elapsed % T;
          const u = tt / T;
          const front = -0.35 + u * 1.9;
          L.forEach((l) => {
            l.birth = now - 5000;
            l.tb = l.birth;
            l.dead = null;
          });
          st.disableBirthBob = true;
          st.warp = (x, y, l) => {
            const hh = Math.max(0, (l.y - y) / S);
            const dist = x / Math.max(1, this.W) - front;
            const gVal = dist < 0 ? Math.exp(dist * 2.2) * Math.cos(-dist * 9) : Math.exp(-dist * dist * 30);
            const idle = Math.sin((tt / 1000) * 1.6 + x * 0.01) * 0.012;
            return [
              x + (gVal * 0.14 + idle) * S * hh * hh * 0.6 + (gVal * 0.14 + idle) * S * hh * 0.4,
              y + Math.abs(gVal) * 0.025 * S * hh,
            ];
          };
          st.rotw = (e) => {
            const dist = e.x / Math.max(1, this.W) - front;
            return (dist < 0 ? Math.exp(dist * 2.2) * Math.cos(-dist * 9) : Math.exp(-dist * dist * 30)) * 0.35;
          };
          this.render(B, now, st);
        } else if (mode === 'reach') {
          const T = 6000;
          const tt = elapsed % T;
          const ph = (tt / T) * Math.PI * 2;
          const lx = this.W * 0.5 + Math.sin(ph) * this.W * 0.36;
          const ly = this.H * 0.48 + Math.sin(ph * 2) * this.H * 0.24;
          this._light = [lx, ly];
          L.forEach((l) => {
            l.birth = now - 5000;
            l.tb = l.birth;
            l.dead = null;
          });
          st.disableBirthBob = true;
          st.warp = (x, y, l) => {
            const dx = lx - l.x;
            const dy = ly - (l.y - S * 0.6);
            const dist = Math.hypot(dx, dy) || 1;
            const w = Math.max(0, 1 - dist / Math.max(320, this.W * 0.55));
            const s = w * w * (3 - 2 * w);
            const hh = Math.min(2.5, Math.max(0, (l.y - y) / S));
            const f = hh * hh * 0.5 + hh * 0.5;
            return [x + (dx / dist) * s * S * 0.13 * f, y + (dy / dist) * s * S * 0.06 * f];
          };
          st.rotw = (e) => Math.sin(Math.atan2(ly - e.y, lx - e.x)) * 0.16;
          this.render(B, now, st);
          const r = Math.max(6, S * 0.08);
          const orb = [];
          for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            orb.push([lx + Math.cos(a) * r, ly + Math.sin(a) * r]);
          }
          B.fill(orb, st.C.line);
        } else if (mode === 'visit') {
          const T = 7500;
          const tt = elapsed % T;
          const ph = (tt / T) * Math.PI * 2;
          L.forEach((l) => {
            l.birth = now - 5000;
            l.tb = l.birth;
            l.dead = null;
          });
          st.disableBirthBob = true;
          st.perchOn = true;
          st.warp = (x, y, l) => {
            const hh = Math.max(0, (l.y - y) / S);
            return [x + Math.sin(ph + l.x * 0.004 + hh) * S * 0.015 * hh, y];
          };
          this.render(B, now, st);
          this.drawVisitButterfly(B, tt, st.C);
        } else {
          this.render(B, now, st);
        }
      } else {
        this.render(B, now, st);
      }

      this.drawFlies(B, now, st.C);

      if (caret && this.gifts && this.gifts.length) {
        const LIFE = 60000;
        this.gifts = this.gifts.filter((gf) => now - gf.t0 < LIFE);
        for (const gf of this.gifts) {
          const age = now - gf.t0;
          const w = 1 - this.eo((age - (LIFE - 2200)) / 2200);
          g.globalAlpha = Math.max(0, w);
          this.spiderLily(
            B,
            gf.x * this.W,
            gf.y * this.H + (1 - w) * this.Sd * 0.3,
            this.Sd * 0.25 * (0.65 + 0.35 * w),
            gf.rot + (1 - w) * 0.6,
            gf.e,
            age,
            null,
          );
        }
        g.globalAlpha = 1;
      }

      if (caret) {
        const S = this.Sd;
        const on = now - this.lastKey < 500 || Math.floor(now / 530) % 2 === 0;
        const hf = this.eo((now - this.t0) / 600);
        if (on && hf > 0) {
          const h = 0.8 * S * hf;
          const w = Math.max(2, S * 0.03);
          B.rect(this.cx - w / 2, this.cy - h / 2, w, h, st.C.text);
        }
      }
    },

    // ---------- typing & seeding ----------
    seedText(textStr, seedVal = 7) {
      this.letters = [];
      this.userEdited = false;
      this.animStart = performance.now();
      this.rand = this.rng(seedVal);
      const now = performance.now();
      let prev = null;
      const scatterR = this.rng(seedVal * 31 + 5);
      this._scatterOrder = [];

      for (let i = 0; i < textStr.length; i++) {
        const ch = textStr[i];
        this._scatterOrder.push(180 + scatterR() * 2200);
        if (ch === ' ') {
          if (prev && prev.ch !== ' ') {
            prev.cut = now;
            this.genEnd(prev, 60);
          }
          const sp = { ch: ' ', id: this.uid++, birth: now, els: [] };
          this.letters.push(sp);
          prev = sp;
          continue;
        }
        const same = prev && prev.ch !== ' ';
        const l = {
          ch,
          id: this.uid++,
          birth: reducedMotion ? now - 5000 : now + i * 35,
          tb: reducedMotion ? now - 5000 : now + i * 35,
          ws: same ? prev.ws : Math.floor(this.rand() * 1e9),
          wi: same ? prev.wi + 1 : 0,
          prev: same ? prev : null,
        };
        this.gen(l);
        this.letters.push(l);
        prev = l;
      }
      this.rand = Math.random;
      this.layout(true);
    },
    ensureEditableMode() {
      if (this.userEdited) return;
      this.userEdited = true;
      const now = performance.now();
      this.letters.forEach((l) => {
        l.birth = now - 5000;
        l.tb = l.birth;
        l.dead = null;
      });
    },
    wither(now) {
      this.ensureEditableMode();
      const A = this.letters.filter((l) => !l.dead);
      const last = A[A.length - 1];
      if (!last) return;
      last.dead = now;
      const pv = A[A.length - 2];
      if (pv && pv.ch !== ' ') {
        pv.cut = null;
        pv.endEls = null;
        pv.tb = now;
      }
      this.layout();
    },
    add(ch, now) {
      this.ensureEditableMode();
      const A = this.letters.filter((l) => !l.dead);
      const last = A[A.length - 1];
      if (ch === ' ') {
        if (last && last.ch !== ' ') {
          last.cut = now;
          this.genEnd(last, now - last.birth);
        }
        this.letters.push({ ch: ' ', id: this.uid++, birth: now, els: [] });
        this.layout();
        return;
      }
      const same = last && last.ch !== ' ';
      const l = {
        ch,
        id: this.uid++,
        birth: now,
        tb: now,
        ws: same ? last.ws : Math.floor(this.rand() * 1e9),
        wi: same ? last.wi + 1 : 0,
        prev: same ? last : null,
      };
      this.gen(l);
      this.letters.push(l);
      this.layout();
    },
    mark() {
      this.lastKey = performance.now();
      this._kd = true;
      setTimeout(() => {
        this._kd = false;
      }, 0);
    },
    inputDiff(el) {
      const S = SENTINEL;
      if (this._kd) {
        this.iv = this.composing ? el.value : S;
        if (!this.composing) el.value = S;
        return;
      }
      const old = this.iv == null ? S : this.iv;
      const cur = el.value;
      let p = 0;
      while (p < old.length && p < cur.length && old[p] === cur[p]) p++;
      let dels = old.length - p;
      if (p === 0 && old[0] === S && old.length > 1) dels -= 1;
      const now = performance.now();
      this.lastKey = now;
      for (let i = 0; i < dels; i++) this.wither(now);
      for (const ch of cur.slice(p)) {
        if (ch === S) continue;
        if (ch.charCodeAt(0) === 10) {
          this.ensureEditableMode();
          this.letters = [];
          this.layout();
        } else {
          this.add(ch, now);
        }
      }
      if (this.composing) {
        this.iv = cur;
      } else {
        el.value = S;
        this.iv = S;
      }
    },
  };

  // ---------- wire events ----------
  engine.resize();
  engine.setPalette(0);
  engine.seedText(DEFAULT_HERO_TEXT, 7);

  if (document.fonts) {
    document.fonts.load(`700 100px ${FONT_STACK}`).then(() => {
      engine.cache = {};
      engine.layout(true);
      engine.paint(performance.now(), document.activeElement === inp);
    }).catch(() => {});
  }

  const updateFocusBadge = () => {
    if (!focusBadge) return;
    const focused = document.activeElement === inp;
    focusBadge.textContent = focused
      ? 'Typing — Esc when done'
      : isTouch
        ? 'Tap to edit text'
        : 'Click to edit text';
    stageWrap.classList.toggle('is-typing', focused);
  };
  updateFocusBadge();

  if (inp) {
    inp.value = SENTINEL;
    inp.addEventListener('focus', updateFocusBadge);
    inp.addEventListener('blur', updateFocusBadge);
    inp.addEventListener('compositionstart', () => {
      engine.composing = true;
    });
    inp.addEventListener('compositionend', () => {
      engine.composing = false;
      setTimeout(() => {
        if (!engine.composing) engine.inputDiff(inp);
      }, 0);
    });
    inp.addEventListener('input', () => engine.inputDiff(inp));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        inp.blur();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const now = performance.now();
      if (e.key === 'Backspace') {
        e.preventDefault();
        engine.mark();
        engine.wither(now);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        engine.mark();
        engine.ensureEditableMode();
        engine.letters = [];
        engine.layout();
        return;
      }
      if (e.key.length === 1) {
        e.preventDefault();
        engine.mark();
        engine.add(e.key, now);
      }
    });
  }

  let lastTap = null;
  let lastPlant = 0;

  stageWrap.addEventListener('pointerdown', (e) => {
    if (e.target !== cv) return;
    const rect = cv.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = performance.now();
    if (
      lastTap &&
      now - lastTap.t < 340 &&
      Math.hypot(x - lastTap.x, y - lastTap.y) < 40 &&
      now - lastPlant > 1200
    ) {
      lastPlant = now;
      lastTap = null;
      engine.spawnFly(x, y);
    } else {
      lastTap = { t: now, x, y };
    }
    if (inp && e.pointerType === 'mouse') {
      inp.focus({ preventScroll: true });
    }
  });

  stageWrap.addEventListener('click', (e) => {
    if (e.target === cv && inp) {
      inp.focus({ preventScroll: true });
    }
  });

  stageWrap.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = cv.getBoundingClientRect();
    engine.mx = e.clientX - rect.left;
    engine.my = e.clientY - rect.top;
  });

  stageWrap.addEventListener('pointerleave', () => {
    engine.mx = null;
    engine.my = null;
  });

  stageWrap.addEventListener('pointerup', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') {
      engine.mx = null;
      engine.my = null;
    }
  });

  function togglePaletteDrawer(forceState) {
    if (!palDrawer || !palToggle) return;
    const opening = typeof forceState === 'boolean' ? forceState : palDrawer.hidden;
    palDrawer.hidden = !opening;
    palToggle.setAttribute('aria-expanded', String(opening));
  }

  palToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePaletteDrawer();
  });

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      engine.setPalette(Number(btn.dataset.palIdx));
    });
  });

  resetBtn?.addEventListener('click', () => {
    engine.seedText(DEFAULT_HERO_TEXT, 7);
    engine.paint(performance.now(), document.activeElement === inp);
  });

  // Main animation loop (pauses when off-screen or tab hidden)
  let rafId = null;
  function frameLoop() {
    rafId = null;
    if (!engine.stageVisible || document.hidden) return;
    const now = performance.now();
    const dt = Math.min(64, now - (engine.lt || now));
    engine.lt = now;

    const k = 1 - Math.exp(-dt / 80);
    engine.Sd += (engine.St - engine.Sd) * k;
    engine.cx += (engine.ctx_ - engine.cx) * k;
    engine.cy += (engine.cty - engine.cy) * k;
    for (const l of engine.letters) {
      if (!l.dead && l.tx != null) {
        l.x += (l.tx - l.x) * k;
        l.y += (l.ty - l.y) * k;
      }
    }
    engine.letters = engine.letters.filter((l) => !(l.dead != null && !engine.userEdited ? false : l.dead && now - l.dead > 300));
    engine.paint(now, document.activeElement === inp);

    if (!reducedMotion) {
      rafId = requestAnimationFrame(frameLoop);
    }
  }

  function ensureLoop() {
    if (rafId == null && engine.stageVisible && !document.hidden) {
      engine.lt = performance.now();
      rafId = requestAnimationFrame(frameLoop);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      engine.stageVisible = Boolean(entries[0]?.isIntersecting);
      if (engine.stageVisible) ensureLoop();
      else if (rafId != null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0.05 },
  );
  io.observe(stageWrap);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden) {
      ensureLoop();
    }
  });

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => {
      engine.resize();
      engine.paint(performance.now(), document.activeElement === inp);
    });
    ro.observe(stageWrap);
  }

  ensureLoop();
  if (reducedMotion) {
    engine.paint(performance.now(), false);
  }

  return {
    focusGarden: () => inp?.focus({ preventScroll: true }),
    resetGarden: () => {
      engine.seedText(DEFAULT_HERO_TEXT, 7);
      engine.paint(performance.now(), document.activeElement === inp);
    },
    toggleColours: () => togglePaletteDrawer(),
  };
}
