/**
 * nav.js — Desktop sticky sidebar (>= 960px), mobile top bar + focus-trapped
 * full-screen overlay menu (< 960px), live IST clock, and active tracking.
 */

let activeObserver = null;
let clockInterval = null;

function esc(str) {
  if (str == null) return '';
  const d = document.createElement('div');
  d.textContent = String(str);
  return d.innerHTML;
}

const CIRCLE_MARK_SVG = `
  <svg class="brand-mark" viewBox="0 0 14 14" aria-hidden="true">
    <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="1.25"/>
    <circle cx="7" cy="7" r="2.2" fill="currentColor"/>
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
        ${CIRCLE_MARK_SVG}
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
          ${CIRCLE_MARK_SVG}
          <span>${esc(brandName)}</span>
        </a>
        <button type="button" id="nav-close" class="menu-btn">${esc(menuCloseLabel)}</button>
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
          ${CIRCLE_MARK_SVG}
          <span>${esc(brandName).replace(' ', '<br>')}</span>
        </a>

        <nav class="desktop-sidebar__groups" aria-label="Sections">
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

      <div class="desktop-sidebar__meta">
        <div class="live-ist-clock">${esc(initialTime)}</div>
        <div>${esc(city)}</div>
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

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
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
 * Tracks the currently visible section via IntersectionObserver.
 */
export function initActiveTracking(sections) {
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  if (!sidebarLinks.length) return;

  if (activeObserver) activeObserver.disconnect();

  activeObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          sidebarLinks.forEach((link) => {
            if (link.dataset.section === id) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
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
