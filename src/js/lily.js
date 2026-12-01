/**
 * lily.js — Pixelated lily canvas renderer (U1-5).
 *
 * Renders cells from src/data/lily-cells.json ([x, y, density, distFromThroat])
 * fitted dynamically to ~85% of the canvas bounding box, centered, in --lily (#7A5B98).
 *
 * Bloom origin is the flower throat so the head opens first, followed by the stem.
 */

const THROAT_X = 68;
const THROAT_Y = 64;
const LILY_COLOR = '#7A5B98';
const BLOOM_DURATION_MS = 2000;
const PUSH_RADIUS_PX = 90;
const MAX_PUSH_CELLS = 6;
const EASE_BACK_MS = 600;
const DRIFT_PERIOD_MS = 8000;
const FILL_RATIO = 0.85;

function seededNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * Computes cell bounding box and normalization metrics for fit-to-canvas scaling.
 */
function computeBounds(rawCells) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const [x, y] of rawCells) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  return {
    minX,
    maxX,
    minY,
    maxY,
    bw: Math.max(1, maxX - minX + 1),
    bh: Math.max(1, maxY - minY + 1),
  };
}

function fitGrid(cssW, cssH, bounds) {
  const cellSize = Math.max(
    1,
    Math.floor(Math.min((cssW * FILL_RATIO) / bounds.bw, (cssH * FILL_RATIO) / bounds.bh)),
  );
  const offsetX = Math.floor((cssW - bounds.bw * cellSize) / 2) - bounds.minX * cellSize;
  const offsetY = Math.floor((cssH - bounds.bh * cellSize) / 2) - bounds.minY * cellSize;
  return { cellSize, offsetX, offsetY };
}

function prepareCells(rawCells) {
  let maxDist = 1;
  const items = rawCells.map(([x, y, density, rawDist]) => {
    const dist = typeof rawDist === 'number' ? rawDist : Math.hypot(x - THROAT_X, y - THROAT_Y);
    if (dist > maxDist) maxDist = dist;
    return {
      x,
      y,
      density,
      dist,
      noise: seededNoise(x, y),
      threshold: 0,
      ox: 0,
      oy: 0,
      shimmerOn: true,
    };
  });

  for (const c of items) {
    const radial = c.dist / maxDist;
    c.threshold = Math.min(1, Math.max(0, radial * 0.8 + c.noise * 0.2));
  }
  return items;
}

/**
 * Draws a crisp static frame fitted to ~85% of the canvas (reduced-motion & About stamp).
 */
export function drawStaticLily(canvas, rawCells) {
  if (!canvas || !rawCells || !rawCells.length) return;
  const bounds = computeBounds(rawCells);

  const render = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(120, Math.round(rect.width || canvas.clientWidth || 260));
    const cssH = Math.max(120, Math.round(rect.height || canvas.clientHeight || (cssW * 5) / 4));

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = LILY_COLOR;

    const { cellSize, offsetX, offsetY } = fitGrid(cssW, cssH, bounds);
    for (const [x, y] of rawCells) {
      ctx.fillRect(offsetX + x * cellSize, offsetY + y * cellSize, cellSize, cellSize);
    }
  };

  render();
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(render);
    ro.observe(canvas);
    return () => ro.disconnect();
  }
  return () => {};
}

/**
 * Initializes the animated hero lily canvas. Returns a cleanup function.
 */
export function initHeroLily(canvas, rawCells) {
  if (!canvas || !rawCells || !rawCells.length) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) {
    return drawStaticLily(canvas, rawCells);
  }

  const bounds = computeBounds(rawCells);
  const cells = prepareCells(rawCells);
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let cssW = 0;
  let cssH = 0;
  let cellSize = 3;
  let offsetX = 0;
  let offsetY = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(120, Math.round(rect.width || canvas.clientWidth || 320));
    cssH = Math.max(120, Math.round(rect.height || canvas.clientHeight || (cssW * 5) / 4));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const fit = fitGrid(cssW, cssH, bounds);
    cellSize = fit.cellSize;
    offsetX = fit.offsetX;
    offsetY = fit.offsetY;
  }

  resize();

  let visible = true;
  let tabActive = !document.hidden;
  let shimmerDropped = false;
  let slowFrameCount = 0;
  let lastFrameTime = performance.now();
  const startTime = performance.now();
  let lastShimmerTick = startTime;
  let rafId = 0;

  let pointerX = -9999;
  let pointerY = -9999;
  let pointerActive = false;
  let tapRipple = null;
  let scrollThin = 0;

  function updateScrollThin() {
    const hero = canvas.closest('section') || canvas;
    const rect = hero.getBoundingClientRect();
    if (rect.height <= 0) return;
    const out = Math.max(0, -rect.top / rect.height);
    scrollThin = Math.min(0.65, out * 0.85);
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
    pointerActive = true;
  }

  function onPointerLeave() {
    pointerActive = false;
  }

  function onPointerDown(e) {
    const rect = canvas.getBoundingClientRect();
    tapRipple = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      at: performance.now(),
    };
  }

  function drawFrame(now) {
    rafId = 0;
    if (!visible || !tabActive) return;

    const dt = now - lastFrameTime;
    lastFrameTime = now;

    if (!shimmerDropped) {
      if (dt > 16.7 && now - startTime > 300) {
        slowFrameCount++;
        if (slowFrameCount >= 30) shimmerDropped = true;
      } else {
        slowFrameCount = Math.max(0, slowFrameCount - 1);
      }
    }

    // Start frame 0 with throat core visible so initial paint never looks blank
    const elapsed = Math.max(0, now - startTime);
    const bloomProgress = Math.min(1, 0.12 + 0.88 * (elapsed / BLOOM_DURATION_MS));

    const driftPhase = (now / DRIFT_PERIOD_MS) * Math.PI * 2;
    const driftX = shimmerDropped ? 0 : Math.sin(driftPhase) * 1.4;
    const driftY = shimmerDropped ? 0 : Math.cos(driftPhase * 0.5) * 1.0;

    if (!shimmerDropped && bloomProgress >= 1 && now - lastShimmerTick > 450) {
      lastShimmerTick = now;
      for (const c of cells) {
        if (c.density <= 2 && Math.random() < 0.05) {
          c.shimmerOn = !c.shimmerOn;
        }
      }
    }

    let rippleStrength = 0;
    if (tapRipple) {
      const repElapsed = now - tapRipple.at;
      if (repElapsed < EASE_BACK_MS) {
        rippleStrength = 1 - repElapsed / EASE_BACK_MS;
      } else {
        tapRipple = null;
      }
    }

    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = LILY_COLOR;

    const easeAlpha = Math.min(1, Math.max(16, dt) / (EASE_BACK_MS * 0.25));

    for (const c of cells) {
      if (bloomProgress < c.threshold) continue;
      if (scrollThin > 0 && c.threshold > 1 - scrollThin) continue;
      if (!shimmerDropped && c.density <= 2 && !c.shimmerOn) continue;

      const basePx = offsetX + (c.x + (c.density <= 2 ? driftX : driftX * 0.35)) * cellSize;
      const basePy = offsetY + (c.y + (c.density <= 2 ? driftY : driftY * 0.35)) * cellSize;

      let targetOx = 0;
      let targetOy = 0;

      if (pointerActive) {
        const dx = basePx - pointerX;
        const dy = basePy - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.1 && dist < PUSH_RADIUS_PX) {
          const force = (1 - dist / PUSH_RADIUS_PX) * MAX_PUSH_CELLS;
          targetOx += (dx / dist) * force;
          targetOy += (dy / dist) * force;
        }
      }

      if (tapRipple && rippleStrength > 0) {
        const dx = basePx - tapRipple.x;
        const dy = basePy - tapRipple.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.1 && dist < PUSH_RADIUS_PX * 1.25) {
          const force = (1 - dist / (PUSH_RADIUS_PX * 1.25)) * MAX_PUSH_CELLS * rippleStrength;
          targetOx += (dx / dist) * force;
          targetOy += (dy / dist) * force;
        }
      }

      c.ox += (targetOx - c.ox) * easeAlpha;
      c.oy += (targetOy - c.oy) * easeAlpha;

      const drawX = Math.round(basePx + c.ox * cellSize);
      const drawY = Math.round(basePy + c.oy * cellSize);
      ctx.fillRect(drawX, drawY, cellSize, cellSize);
    }

    if (!shimmerDropped || bloomProgress < 1 || pointerActive || tapRipple) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function startLoop() {
    if (!rafId && visible && tabActive) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // Draw immediately on init so static/full-page captures see the lily right away
  drawFrame(performance.now());

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        visible = entry.isIntersecting;
        if (visible) startLoop();
        else stopLoop();
      }
    },
    { threshold: 0.05 },
  );
  io.observe(canvas);

  let ro = null;
  if (typeof ResizeObserver === 'function') {
    ro = new ResizeObserver(() => {
      resize();
      if (!rafId && visible && tabActive) startLoop();
    });
    ro.observe(canvas);
  }

  function onVisibility() {
    tabActive = !document.hidden;
    if (tabActive) startLoop();
    else stopLoop();
  }

  canvas.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
  canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('scroll', updateScrollThin, { passive: true });
  window.addEventListener('resize', resize, { passive: true });

  startLoop();

  return () => {
    stopLoop();
    io.disconnect();
    if (ro) ro.disconnect();
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('scroll', updateScrollThin);
    window.removeEventListener('resize', resize);
  };
}
