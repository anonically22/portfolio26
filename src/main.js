import './styles/index.css';
import { buildNav, initActiveTracking } from './js/nav.js';
import { initConsent } from './js/consent.js';
import { renderHero, initHeroInteractions } from './js/hero.js';
import { initWipBanner } from './js/wipBanner.js';
import photosManifest from './generated/photos.json';
import {
  renderWork,
  renderWhatIDo,
  renderAbout,
  renderResearch,
  renderPhotography,
  renderSeigaihaDivider,
  renderContactAndFooter,
} from './js/render.js';
import {
  initCommandPalette,
  initPhotoDevelop,
  initGridOverlay,
  initStampTilt,
  initTabTitle,
  initConsoleHello,
} from './js/interactions.js';

async function loadJSON(name) {
  try {
    const mod = await import(`./data/${name}.json`);
    return mod.default;
  } catch (e) {
    console.error(`[data] Failed to load ${name}.json:`, e.message);
    return null;
  }
}

async function init() {
  const main = document.getElementById('main');
  const isPhotographyRoute = document.body.dataset.page === 'photography';

  // Non-home routes (privacy.html, photography.html)
  if (!main) {
    const [linksData, siteData] = await Promise.all([loadJSON('links'), loadJSON('site')]);
    initWipBanner(linksData?.archive);
    initConsent();
    initTabTitle(siteData?.microcopy?.hiddenTitle || 'Still developing...');

    if (isPhotographyRoute) {
      const photoRoot = document.getElementById('photography-page-root');
      if (photoRoot) {
        renderPhotography(photoRoot, photosManifest, siteData?.microcopy, { showAll: true });
        initPhotoDevelop(photoRoot);
      }
    }
    return;
  }

  const [
    site,
    sections,
    profile,
    projects,
    whatIDo,
    publications,
    experience,
    education,
    skills,
    hobbies,
    links,
  ] = await Promise.all([
    loadJSON('site'),
    loadJSON('sections'),
    loadJSON('profile'),
    loadJSON('projects'),
    loadJSON('what-i-do'),
    loadJSON('publications'),
    loadJSON('experience'),
    loadJSON('education'),
    loadJSON('skills'),
    loadJSON('hobbies'),
    loadJSON('links'),
  ]);

  if (!sections) {
    console.error('[init] Cannot render: sections.json failed to load.');
    initConsent();
    return;
  }

  // Top under-construction banner (controlled by SHOW_CONSTRUCTION_BANNER in wipBanner.js)
  initWipBanner(links?.archive);

  // Navigation shell (sticky left sidebar >=960px, topbar + overlay menu <960px)
  const navShell = document.getElementById('site-nav');
  if (navShell) buildNav(navShell, sections, site, profile);

  // 1. Home (hero: Montserrat wordmark + woven spider lily + craft stamps)
  const heroEl = document.createElement('section');
  heroEl.id = 'home';
  heroEl.className = 'hero-section';
  renderHero(heroEl, site);
  main.appendChild(heroEl);
  const heroCtrl = initHeroInteractions(heroEl);

  // 2. Work
  const workEl = document.createElement('section');
  workEl.id = 'work';
  workEl.className = 'section-band';
  renderWork(workEl, projects, site?.microcopy);
  main.appendChild(workEl);

  // 3. What I do
  const whatEl = document.createElement('section');
  whatEl.id = 'what-i-do';
  whatEl.className = 'section-band';
  renderWhatIDo(whatEl, whatIDo);
  main.appendChild(whatEl);

  // 4. About
  const aboutEl = document.createElement('section');
  aboutEl.id = 'about';
  aboutEl.className = 'section-band';
  renderAbout(aboutEl, profile, { experience, education, skills, hobbies });
  main.appendChild(aboutEl);

  // 5. Writing and research
  const researchEl = document.createElement('section');
  researchEl.id = 'research';
  researchEl.className = 'section-band';
  renderResearch(researchEl, publications, site?.microcopy);
  main.appendChild(researchEl);

  // 6. Photography (featured sheet from generated manifest)
  const photoEl = document.createElement('section');
  photoEl.id = 'photography';
  photoEl.className = 'section-band';
  renderPhotography(photoEl, photosManifest, site?.microcopy, { showAll: false });
  main.appendChild(photoEl);

  // Subtle Seigaiha divider before Contact
  const dividerEl = document.createElement('div');
  dividerEl.className = 'seigaiha-divider-band';
  dividerEl.setAttribute('aria-hidden', 'true');
  renderSeigaihaDivider(dividerEl);
  main.appendChild(dividerEl);

  // 7. Contact + Footer strip
  const contactEl = document.createElement('section');
  contactEl.id = 'contact';
  contactEl.className = 'contact-block';
  const footerEl = document.getElementById('site-footer');
  const contactCtrl = renderContactAndFooter(contactEl, footerEl, links, profile, site);
  main.appendChild(contactEl);

  // Wire DPDP consent after #cookie-settings exists in DOM
  initConsent();

  // Active nav marker tracking (P2-3)
  initActiveTracking(sections);

  // Micro-interactions (P1 & P2)
  initPhotoDevelop(photoEl);
  const gridCtrl = initGridOverlay();
  initStampTilt(workEl);
  initTabTitle(site?.microcopy?.hiddenTitle || 'Still developing...');
  initConsoleHello(links?.github);

  const smoothScroll = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  initCommandPalette({
    sections,
    projects: projects || [],
    links: links || {},
    totalPhotos: photosManifest?.totalCount || 0,
    onCopyEmail: () => {
      contactEl.scrollIntoView({ behavior: smoothScroll() });
      contactCtrl?.triggerCopy?.();
    },
    onToggleGrid: () => gridCtrl.toggle(),
    onViewAllProjects: () => {
      const btn = document.getElementById('toggle-all-projects');
      const list = document.getElementById('all-projects-list');
      if (btn && list && list.hidden) btn.click();
      (list || workEl).scrollIntoView({ behavior: smoothScroll() });
    },
    onFocusGarden: () => {
      heroEl.scrollIntoView({ behavior: smoothScroll() });
      heroCtrl?.focusGarden?.();
    },
    onResetGarden: () => {
      heroEl.scrollIntoView({ behavior: smoothScroll() });
      heroCtrl?.resetGarden?.();
    },
    onToggleColours: () => {
      heroEl.scrollIntoView({ behavior: smoothScroll() });
      heroCtrl?.toggleColours?.();
    },
  });
}

init();
