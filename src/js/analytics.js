/**
 * analytics.js — stub analytics module.
 *
 * TODO: provider — replace with the actual analytics script once a provider
 * (or a cookieless alternative) is chosen.
 *
 * loadAnalytics()   is called ONLY after the user clicks Accept.
 * unloadAnalytics() is called on withdrawal: stops events, removes the
 *                   injected script, and clears provider cookies.
 */

const ANALYTICS_SCRIPT_ID = 'analytics-script';

// TODO: provider-specific configuration
// const CONFIG = { src: '...', siteId: '...' };

let isLoaded = false;

/**
 * Loads the analytics script. Called only after consent is given.
 */
export function loadAnalytics() {
  if (isLoaded) return;
  isLoaded = true;

  // TODO: provider — inject the real analytics script here. Example:
  //
  // const script = document.createElement('script');
  // script.id = ANALYTICS_SCRIPT_ID;
  // script.src = CONFIG.src;
  // script.defer = true;
  // script.dataset.siteId = CONFIG.siteId;
  // document.head.appendChild(script);

  console.info('[analytics] Analytics stub loaded. No provider configured yet.');
}

/**
 * Unloads analytics: stops events, removes the injected script,
 * and clears the provider's cookies where possible.
 */
export function unloadAnalytics() {
  isLoaded = false;

  // Remove the injected script element
  const script = document.getElementById(ANALYTICS_SCRIPT_ID);
  if (script) script.remove();

  // TODO: provider — clear provider-specific cookies here. Example:
  // document.cookie = '_ga=; Max-Age=0; path=/; domain=' + location.hostname;

  console.info('[analytics] Analytics unloaded.');
}
