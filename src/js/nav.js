/**
 * nav.js — Desktop sticky sidebar (>= 960px), mobile top bar + focus-trapped
 * full-screen overlay menu (< 960px), live IST clock, sliding active marker (P2-3),
 * and sidebar hints (/ to search, G grid).
 */

let activeObserver = null;
let clockInterval = null;

function esc(str) {
  if (str == null) return '';
  const d = document.createElement('div');
  d.textContent = String(str);
  return d.innerHTML;
}

const SPIDER_LILY_MARK_SVG = `
  <svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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

function formatIST() {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    return `${formatted} IST`;
  } catch {
    return 'IST';
  }
}

/**
 * Builds the responsive navigation shell: sticky 220px left sidebar on desktop
 * and 56px top bar + full-screen overlay menu on mobile/tablet.
 */
export function buildNav(navShell, sections, site, profile) {
  const brandName = site?.hero?.stripName || profile?.name || 'Anirbaan Sarkar';
  const city = profile?.location || 'Kolkata, India';
  const menuOpenLabel = site?.microcopy?.menuOpen || 'Menu';
  const menuCloseLabel = site?.microcopy?.menuClose || 'Close';

  const primary = sections.filter((s) => s.group !== 'secondary');
  const secondary = sections.filter((s) => s.group === 'secondary');

  const sidebarPrimaryHTML = primary
    .map(
      (s) =>
        `<li><a href="#${esc(s.id)}" class="sidebar-link nav-link" data-section="${esc(s.id)}">${esc(s.label)}</a></li>`,
    )
    .join('');

  const sidebarSecondaryHTML = secondary
    .map(
      (s) =>
        `<li><a href="#${esc(s.id)}" class="sidebar-link sidebar-link--secondary nav-link" data-section="${esc(s.id)}">${esc(s.label)}</a></li>`,
    )
    .join('');

  const mobilePrimaryHTML = primary
    .map(
      (s) =>
        `<a href="#${esc(s.id)}" class="mobile-menu__item nav-link" data-section="${esc(s.id)}">${esc(s.label)}</a>`,
    )
    .join('');

  const mobileSecondaryHTML = secondary
    .map(
      (s) =>
        `<a href="#${esc(s.id)}" class="mobile-menu__subitem nav-link" data-section="${esc(s.id)}">${esc(s.label)}</a>`,
    )
    .join('');

  const initialTime = formatIST();

  navShell.innerHTML = `
    <!-- Mobile & Tablet Top Bar (< 960px) -->
    <div class="mobile-topbar">
      <a href="#home" class="brand-lockup">
        ${SPIDER_LILY_MARK_SVG}
        <span>${esc(brandName)}</span>
      </a>
      <button type="button" id="nav-toggle" class="menu-btn" aria-expanded="false" aria-controls="mobile-menu">
        ${esc(menuOpenLabel)}
      </button>
    </div>

    <!-- Full-screen Overlay Menu (< 960px) -->
    <div id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation" hidden>
      <div class="mobile-menu__header">
        <a href="#home" class="brand-lockup">
          ${SPIDER_LILY_MARK_SVG}
          <span>${esc(brandName)}</span>
        </a>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="menu-btn" data-open-palette>Search</button>
          <button type="button" id="nav-close" class="menu-btn">${esc(menuCloseLabel)}</button>
        </div>
      </div>
      <div class="mobile-menu__body">
        <div>
          <nav class="mobile-menu__primary" aria-label="Primary mobile navigation">
            ${mobilePrimaryHTML}
          </nav>
          ${
            secondary.length
              ? `<div class="mobile-menu__secondary" aria-label="Secondary mobile navigation">
                  <span class="desktop-sidebar__also">Also</span>
                  ${mobileSecondaryHTML}
                </div>`
              : ''
          }
        </div>
        <div class="mobile-menu__footer">
          <div class="live-ist-clock">${esc(initialTime)}</div>
          <div>${esc(city)}</div>
        </div>
      </div>
    </div>

    <!-- Desktop Fixed/Sticky Left Sidebar (>= 960px) -->
    <aside class="desktop-sidebar" aria-label="Primary navigation">
      <div>
        <a href="#home" class="desktop-sidebar__brand">
          ${SPIDER_LILY_MARK_SVG}
          <span>${esc(brandName).replace(' ', '<br>')}</span>
        </a>

        <nav class="desktop-sidebar__groups" aria-label="Sections">
          <span class="sidebar-active-marker" aria-hidden="true"></span>
          <ul class="desktop-sidebar__list">
            ${sidebarPrimaryHTML}
          </ul>
          ${
            secondary.length
              ? `<hr class="desktop-sidebar__divider" />
                 <p class="desktop-sidebar__also">Also</p>
                 <ul class="desktop-sidebar__list">
                   ${sidebarSecondaryHTML}
                 </ul>`
              : ''
          }
        </nav>
      </div>

      <div class="desktop-sidebar__bottom">
        <div class="desktop-sidebar__hints">
          <button type="button" class="sidebar-hint-btn" data-open-palette>
            <kbd class="sidebar-keycap">/</kbd>
            <span>Search</span>
          </button>
          <button type="button" class="sidebar-hint-btn" data-grid-toggle aria-pressed="false">
            <kbd class="sidebar-keycap">G</kbd>
            <span>Drafting grid</span>
            <span class="sidebar-hint-dot" aria-hidden="true"></span>
          </button>
        </div>
        <div class="desktop-sidebar__meta">
          <div class="live-ist-clock">${esc(initialTime)}</div>
          <div>${esc(city)}</div>
        </div>
      </div>
    </aside>
  `;

  // Update IST clock every 15 seconds so minute changes are prompt
  if (clockInterval) clearInterval(clockInterval);
  const updateClocks = () => {
    const t = formatIST();
    navShell.querySelectorAll('.live-ist-clock').forEach((el) => {
      el.textContent = t;
    });
  };
  clockInterval = setInterval(updateClocks, 15000);

  // Mobile Menu open/close & focus trap
  const openBtn = navShell.querySelector('#nav-toggle');
  const closeBtn = navShell.querySelector('#nav-close');
  const menu = navShell.querySelector('#mobile-menu');

  function getFocusable() {
    return Array.from(
      menu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    );
  }

  function openMenu() {
    menu.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeMenu({ restoreFocus = false } = {}) {
    if (menu.hidden) return;
    menu.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) openBtn.focus();
  }

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu({ restoreFocus: true }));

  menu.querySelectorAll('a, [data-open-palette]').forEach((el) => {
    el.addEventListener('click', () => closeMenu());
  });

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu({ restoreFocus: true });
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/**
 * Tracks the currently visible section via IntersectionObserver and slides
 * the desktop sidebar active marker smoothly (P2-3).
 */
export function initActiveTracking(sections) {
  const sidebarGroups = document.querySelector('.desktop-sidebar__groups');
  const marker = document.querySelector('.sidebar-active-marker');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  if (!sidebarLinks.length) return;

  function moveMarker(link) {
    if (!marker || !sidebarGroups || !link) return;
    const gRect = sidebarGroups.getBoundingClientRect();
    const lRect = link.getBoundingClientRect();
    if (lRect.height === 0) return;
    const top = Math.round(lRect.top - gRect.top);
    marker.style.opacity = '1';
    marker.style.height = `${Math.round(lRect.height)}px`;
    marker.style.transform = `translateY(${top}px)`;
  }

  function setActive(id) {
    let activeLink = null;
    sidebarLinks.forEach((link) => {
      if (link.dataset.section === id) {
        link.setAttribute('aria-current', 'true');
        activeLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (activeLink) moveMarker(activeLink);
  }

  // Initialize on first section
  if (sections[0]?.id) {
    requestAnimationFrame(() => setActive(sections[0].id));
  }

  if (activeObserver) activeObserver.disconnect();

  activeObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    { rootMargin: '-18% 0px -65% 0px' },
  );

  for (const s of sections) {
    const el = document.getElementById(s.id);
    if (el) activeObserver.observe(el);
  }
}
