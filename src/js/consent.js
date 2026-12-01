/**
 * consent.js — DPDP Act compliant cookie consent banner in specimen card style.
 *
 * - Equal-weight Accept / Decline buttons on first visit.
 * - Saves choice in localStorage as consent.v1.
 * - Footer "Cookie settings" reopens the banner.
 */

import { loadAnalytics, unloadAnalytics } from './analytics.js';

const STORAGE_KEY = 'consent.v1';

export function initConsent() {
  const stored = getConsent();

  if (stored && stored.analytics === true) {
    loadAnalytics();
  }

  if (!stored) {
    showBanner();
  }

  const btn = document.getElementById('cookie-settings');
  if (btn) {
    btn.addEventListener('click', () => showBanner(true));
  }
}

function getConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setConsent(analytics) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ analytics, ts: new Date().toISOString(), version: 1 }),
  );
}

function showBanner(isSettingsPanel = false) {
  document.getElementById('consent-banner')?.remove();

  const banner = document.createElement('div');
  banner.id = 'consent-banner';
  banner.className = 'consent-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', isSettingsPanel ? 'Cookie settings' : 'Cookie consent');

  const bodyText = isSettingsPanel
    ? 'Analytics cookies are off unless you turn them on. Your choice is saved in this browser.'
    : 'This site uses optional analytics cookies to understand how it is used. Nothing loads unless you accept. You can change your choice any time from Cookie settings in the footer.';

  banner.innerHTML = `
    <div style="padding: 20px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">
      <div style="max-width: 62ch;">
        ${isSettingsPanel ? '<p style="font-weight:600;margin:0 0 6px 0;">Cookie settings</p>' : ''}
        <p style="font-size: 0.9375rem; margin: 0;">
          ${bodyText}
          <a href="/privacy.html" class="link-editorial" style="margin-left: 4px;">Read the privacy notice</a>.
        </p>
      </div>
      <div style="display: flex; gap: 12px; flex-shrink: 0;">
        <button type="button" id="consent-accept" class="consent-btn consent-btn--primary">Accept</button>
        <button type="button" id="consent-decline" class="consent-btn">Decline</button>
      </div>
    </div>
  `;

  document.body.appendChild(banner);

  banner.querySelector('#consent-accept').addEventListener('click', () => {
    setConsent(true);
    loadAnalytics();
    banner.remove();
  });

  banner.querySelector('#consent-decline').addEventListener('click', () => {
    setConsent(false);
    unloadAnalytics();
    banner.remove();
  });
}
