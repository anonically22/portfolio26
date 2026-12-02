/**
 * wipBanner.js — dismissible top under-construction banner linking to the 2025 portfolio.
 */

export const SHOW_CONSTRUCTION_BANNER = true;

const STORAGE_KEY = 'wip-banner-dismissed';

const ARROW_UP_RIGHT_SVG = `
  <svg class="wip-banner__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 7h10v10"></path>
    <path d="M7 17 17 7"></path>
  </svg>`;

const CLOSE_SVG = `
  <svg class="wip-banner__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 6 6 18"></path>
    <path d="m6 6 12 12"></path>
  </svg>`;

/**
 * Mounts the sitewide WIP banner at the top of `document.body` unless disabled or dismissed.
 * @param {string} archiveUrl - Destination URL for the previous portfolio.
 */
export function initWipBanner(archiveUrl) {
  if (!SHOW_CONSTRUCTION_BANNER || !archiveUrl) {
    document.documentElement.style.setProperty('--wip-offset', '0px');
    return;
  }

  try {
    if (sessionStorage.getItem(STORAGE_KEY) === 'true') return;
  } catch {
    // Ignore storage access errors and still show the banner.
  }

  document.getElementById('wip-banner')?.remove();

  const banner = document.createElement('div');
  banner.id = 'wip-banner';
  banner.className = 'wip-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Site status');

  banner.innerHTML = `
    <div class="wip-banner__inner">
      <span class="wip-banner__status">
        <span class="wip-banner__dot" aria-hidden="true"></span>
        <span>This site is under construction.</span>
      </span>
      <a id="wip-banner-link" class="wip-banner__link" target="_blank" rel="noopener noreferrer">
        <span>Visit the current portfolio</span>
        ${ARROW_UP_RIGHT_SVG}
      </a>
    </div>
    <button type="button" id="wip-banner-dismiss" class="wip-banner__dismiss" aria-label="Dismiss banner">
      ${CLOSE_SVG}
    </button>
  `;

  banner.querySelector('#wip-banner-link').href = archiveUrl;

  const updateOffset = () => {
    const h = banner.isConnected ? banner.offsetHeight : 0;
    document.documentElement.style.setProperty('--wip-offset', `${h}px`);
  };

  banner.querySelector('#wip-banner-dismiss').addEventListener('click', () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage write errors.
    }
    banner.remove();
    document.documentElement.style.setProperty('--wip-offset', '0px');
  });

  document.body.prepend(banner);
  updateOffset();

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(updateOffset);
    ro.observe(banner);
  }
}
