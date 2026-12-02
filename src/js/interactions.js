/**
 * interactions.js — P1 & P2 micro-interactions (U3-5).
 */

const GRID_STORAGE_KEY = 'portfolio-grid-overlay';

function isEditableTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

/**
 * Simple fuzzy subsequence scorer (returns score > 0 on match, -1 otherwise).
 */
function fuzzyScore(query, text) {
  if (!query) return 1;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const idx = t.indexOf(q);
  if (idx !== -1) return 100 - idx;

  let qi = 0;
  let score = 0;
  let lastMatch = -1;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      score += lastMatch === ti - 1 ? 5 : 2;
      lastMatch = ti;
      qi++;
    }
  }
  return qi === q.length ? score : -1;
}

/**
 * P1-2: Command palette (/ or Cmd/Ctrl+K).
 */
export function initCommandPalette({
  sections = [],
  projects = [],
  links = {},
  onCopyEmail,
  onToggleGrid,
  onViewAllProjects,
  onFocusGarden,
  onResetGarden,
  onToggleColours,
  totalPhotos = 0,
}) {
  const existing = document.getElementById('cmd-palette-backdrop');
  if (existing) existing.remove();

  const commands = [
    ...(onFocusGarden
      ? [
          {
            id: 'hero-focus-garden',
            label: 'Title: edit interactive text',
            keywords: 'hero garden title type spider lily input edit',
            shortcut: 'Hero',
            run: () => onFocusGarden(),
          },
          {
            id: 'hero-reset-garden',
            label: 'Title: restore Anirbaan Sarkar',
            keywords: 'hero garden reset restore anirbaan sarkar',
            shortcut: 'Hero',
            run: () => onResetGarden(),
          },
          {
            id: 'hero-toggle-colours',
            label: 'Title: switch colour palette',
            keywords: 'palette colour color theme swatches',
            shortcut: 'Palette',
            run: () => onToggleColours(),
          },
        ]
      : []),
    ...sections.map((s) => ({
      id: `nav-${s.id}`,
      label: `Go to ${s.label}`,
      keywords: `navigate section ${s.label} ${s.id}`,
      shortcut: 'Section',
      run: () => {
        const target = document.getElementById(s.id);
        if (target) {
          target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        } else {
          window.location.href = `/#${s.id}`;
        }
      },
    })),
    ...projects
      .filter((p) => p.featured && p.links?.live?.url)
      .map((p) => ({
        id: `proj-${p.id}`,
        label: `Open ${p.title} live site`,
        keywords: `project live ${p.title} ${(p.stack || []).join(' ')}`,
        shortcut: 'External',
        run: () => window.open(p.links.live.url, '_blank', 'noopener,noreferrer'),
      })),
    ...(links.github
      ? [
          {
            id: 'open-github',
            label: 'Open GitHub (anonically22)',
            keywords: 'github code repos anonically22',
            shortcut: 'External',
            run: () => window.open(links.github, '_blank', 'noopener,noreferrer'),
          },
        ]
      : []),
    {
      id: 'copy-email',
      label: 'Copy email',
      keywords: 'email contact mail address copy',
      shortcut: 'Action',
      run: () => {
        if (onCopyEmail) {
          onCopyEmail();
        } else if (links.email) {
          navigator.clipboard?.writeText(links.email.replace('mailto:', ''));
        }
      },
    },
    {
      id: 'toggle-grid',
      label: 'Toggle grid overlay',
      keywords: 'grid 12 columns layout overlay inspect',
      shortcut: 'G',
      run: () => onToggleGrid?.(),
    },
    {
      id: 'view-all-projects',
      label: 'View all projects',
      keywords: 'projects index archive work',
      shortcut: 'Index',
      run: () => onViewAllProjects?.(),
    },
    {
      id: 'view-all-photos',
      label: totalPhotos ? `View all ${totalPhotos} photographs` : 'View all photographs',
      keywords: 'photography gallery photos contact sheet',
      shortcut: '/photography',
      run: () => {
        window.location.href = '/photography';
      },
    },
  ];

  const backdrop = document.createElement('div');
  backdrop.id = 'cmd-palette-backdrop';
  backdrop.className = 'palette-backdrop';
  backdrop.hidden = true;

  backdrop.innerHTML = `
    <div
      class="palette-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div class="palette-input-row">
        <span class="palette-prompt" aria-hidden="true">&gt;</span>
        <input
          id="palette-input"
          type="text"
          class="palette-input"
          placeholder="Type a command or search"
          autocomplete="off"
          spellcheck="false"
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls="palette-listbox"
        />
        <button type="button" id="palette-close" class="palette-esc-btn" aria-label="Close command palette">ESC</button>
      </div>
      <ul id="palette-listbox" class="palette-list" role="listbox" aria-label="Commands"></ul>
    </div>
  `;

  document.body.appendChild(backdrop);

  const dialog = backdrop.querySelector('.palette-dialog');
  const input = backdrop.querySelector('#palette-input');
  const listbox = backdrop.querySelector('#palette-listbox');
  const closeBtn = backdrop.querySelector('#palette-close');

  let filtered = commands.slice();
  let activeIndex = 0;
  let lastFocused = null;

  function renderList() {
    if (!filtered.length) {
      input.removeAttribute('aria-activedescendant');
      listbox.innerHTML = `<li class="palette-empty" role="status">No matches</li>`;
      return;
    }

    activeIndex = Math.max(0, Math.min(activeIndex, filtered.length - 1));
    listbox.innerHTML = filtered
      .map((cmd, idx) => {
        const isActive = idx === activeIndex;
        return `
          <li
            id="palette-opt-${cmd.id}"
            role="option"
            aria-selected="${isActive ? 'true' : 'false'}"
            class="palette-item${isActive ? ' is-active' : ''}"
            data-idx="${idx}"
          >
            <span class="palette-item__label">${cmd.label}</span>
            <span class="palette-item__shortcut">${cmd.shortcut}</span>
          </li>`;
      })
      .join('');

    const activeCmd = filtered[activeIndex];
    if (activeCmd) {
      input.setAttribute('aria-activedescendant', `palette-opt-${activeCmd.id}`);
      const activeEl = listbox.querySelector('.palette-item.is-active');
      activeEl?.scrollIntoView({ block: 'nearest' });
    }
  }

  function updateFilter() {
    const q = input.value.trim();
    if (!q) {
      filtered = commands.slice();
    } else {
      filtered = commands
        .map((c) => ({ cmd: c, score: fuzzyScore(q, `${c.label} ${c.keywords}`) }))
        .filter((x) => x.score >= 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.cmd);
    }
    activeIndex = 0;
    renderList();
  }

  function openPalette() {
    if (!backdrop.hidden) return;
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    input.value = '';
    updateFilter();
    requestAnimationFrame(() => input.focus());
  }

  function closePalette() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function runCommand(cmd) {
    closePalette();
    if (cmd && typeof cmd.run === 'function') {
      cmd.run();
    }
  }

  input.addEventListener('input', updateFilter);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        activeIndex = (activeIndex + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[activeIndex]) runCommand(filtered[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  });

  // Focus trap inside palette dialog
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (document.activeElement === input) {
        closeBtn.focus();
      } else {
        input.focus();
      }
    }
  });

  listbox.addEventListener('click', (e) => {
    const li = e.target.closest('.palette-item');
    if (!li) return;
    const idx = Number(li.dataset.idx);
    if (filtered[idx]) runCommand(filtered[idx]);
  });

  closeBtn.addEventListener('click', closePalette);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  document.addEventListener('keydown', (e) => {
    const isMetaK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
    const isSlash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey;

    if (isMetaK) {
      e.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
      return;
    }

    if (isSlash && !isEditableTarget(document.activeElement) && backdrop.hidden) {
      const openDialog = document.querySelector('dialog[open]');
      if (openDialog) return;
      e.preventDefault();
      openPalette();
    }
  });

  document.querySelectorAll('[data-open-palette]').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  return { openPalette, closePalette };
}

/**
 * P1-3: Develop on hover / touch IntersectionObserver (photography).
 */
export function initPhotoDevelop(root = document) {
  const buttons = Array.from(root.querySelectorAll('.photo-stamp-btn'));
  if (!buttons.length) return;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    buttons.forEach((b) => b.classList.add('is-developed'));
    return;
  }

  if (isTouch && typeof IntersectionObserver === 'function') {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-developed');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: 0.01 },
    );
    buttons.forEach((btn) => io.observe(btn));
  }
}

/**
 * P1-5: 12-column grid overlay (G key or sidebar toggle) + stamp size chip.
 */
export function initGridOverlay() {
  const contentCol = document.querySelector('.site-content-col');
  if (!contentCol) return { toggle: () => {} };

  let overlay = contentCol.querySelector('.grid-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'grid-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = Array.from({ length: 12 }, (_, i) => {
      const n = String(i + 1).padStart(2, '0');
      return `<div class="grid-overlay__col"><span class="grid-overlay__num">${n}</span></div>`;
    }).join('');
    contentCol.appendChild(overlay);
  }

  let active = false;
  try {
    active = localStorage.getItem(GRID_STORAGE_KEY) === 'true';
  } catch {
    active = false;
  }

  function applyState(next) {
    active = Boolean(next);
    document.body.classList.toggle('is-grid-overlay', active);
    document.querySelectorAll('[data-grid-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem(GRID_STORAGE_KEY, String(active));
    } catch {
      // Ignore storage failures
    }
  }

  applyState(active);

  // Stamp size chip when grid overlay is active
  let sizeChip = document.getElementById('stamp-size-chip');
  if (!sizeChip) {
    sizeChip = document.createElement('div');
    sizeChip.id = 'stamp-size-chip';
    sizeChip.className = 'stamp-size-chip';
    sizeChip.hidden = true;
    document.body.appendChild(sizeChip);
  }

  function showChipForStamp(stamp) {
    if (!active || !stamp) {
      sizeChip.hidden = true;
      return;
    }
    const rect = stamp.getBoundingClientRect();
    sizeChip.textContent = `${Math.round(rect.width)} x ${Math.round(rect.height)}`;
    sizeChip.style.left = `${Math.round(rect.left + 8)}px`;
    sizeChip.style.top = `${Math.round(rect.top + 8)}px`;
    sizeChip.hidden = false;
  }

  document.addEventListener('pointerover', (e) => {
    if (!active) return;
    const stamp = e.target.closest('.stamp');
    if (stamp) showChipForStamp(stamp);
  });

  document.addEventListener('pointerout', (e) => {
    if (!active) return;
    const stamp = e.target.closest('.stamp');
    if (stamp && !stamp.contains(e.relatedTarget)) {
      sizeChip.hidden = true;
    }
  });

  document.querySelectorAll('[data-grid-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => applyState(!active));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (isEditableTarget(document.activeElement)) return;
    const palette = document.getElementById('cmd-palette-backdrop');
    if (palette && !palette.hidden) return;
    const openDialog = document.querySelector('dialog[open]');
    if (openDialog) return;
    e.preventDefault();
    applyState(!active);
  });

  return {
    toggle: () => applyState(!active),
    isActive: () => active,
  };
}

/**
 * P2-1: Project stamp subtle 3D tilt (max 4 deg, fine pointers only).
 */
export function initStampTilt(root = document) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  root.querySelectorAll('.stamp--project').forEach((stamp) => {
    stamp.addEventListener('pointermove', (e) => {
      const rect = stamp.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
      const rotY = (nx * 4).toFixed(2);
      const rotX = (-ny * 4).toFixed(2);
      stamp.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    stamp.addEventListener('pointerleave', () => {
      stamp.style.transform = '';
    });
  });
}

/**
 * P2-4: Tab title changes to "Still developing..." when hidden and restores original title.
 */
export function initTabTitle(hiddenTitle = 'Still developing...') {
  const originalTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? hiddenTitle : originalTitle;
  });
}

/**
 * P2-5: One styled console greeting for developers.
 */
export function initConsoleHello(repoUrl) {
  const url = repoUrl || 'https://github.com/anonically22';
  console.log(
    '%c Anirbaan Sarkar (anonically22) %c Developer, designer & IPR researcher — %s',
    'background:#1E3748;color:#F2EDDE;padding:3px 6px;font-weight:700;',
    'color:#2F5C70;padding:3px 4px;',
    url,
  );
}
