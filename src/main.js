import './styles/index.css';
import { buildNav, initActiveTracking } from './js/nav.js';
import { initConsent } from './js/consent.js';
import { initHeroLily } from './js/lily.js';
import { initWipBanner } from './js/wipBanner.js';
import {
  renderHero,
  renderWork,
  renderWhatIDo,
  renderAbout,
  renderResearch,
  renderPhotography,
  renderSeigaihaDivider,
  renderContactAndFooter,
} from './js/render.js';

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

  // Privacy page has no #main specimen sections; mount WIP banner and initialize consent
  if (!main) {
    const linksData = await loadJSON('links');
    initWipBanner(linksData?.archive);
    initConsent();
    return;
  }

  const [
    site,
    sections,
    profile,
    projects,
    whatIDo,
    publications,
    photography,
    experience,
    education,
    skills,
    hobbies,
    links,
    lilyCells,
  ] = await Promise.all([
    loadJSON('site'),
    loadJSON('sections'),
    loadJSON('profile'),
    loadJSON('projects'),
    loadJSON('what-i-do'),
    loadJSON('publications'),
    loadJSON('photography'),
    loadJSON('experience'),
    loadJSON('education'),
    loadJSON('skills'),
    loadJSON('hobbies'),
    loadJSON('links'),
    loadJSON('lily-cells'),
  ]);

  if (!sections) {
    console.error('[init] Cannot render: sections.json failed to load.');
    initConsent();
    return;
  }

  // Top under-construction banner
  initWipBanner(links?.archive);

  // Navigation shell (sticky left sidebar >=960px, topbar + overlay menu <960px)
  const navShell = document.getElementById('site-nav');
  if (navShell) buildNav(navShell, sections, site, profile);

  // Page order per U1-4:
  // 1. Home (hero)
  const heroEl = document.createElement('section');
  heroEl.id = 'home';
  renderHero(heroEl, site);
  main.appendChild(heroEl);

  const heroCanvas = heroEl.querySelector('#hero-lily-canvas');
  if (heroCanvas && lilyCells) {
    initHeroLily(heroCanvas, lilyCells);
  }

  // 2. Work (software as anonically22)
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
  renderAbout(aboutEl, profile, { experience, education, skills, hobbies }, lilyCells);
  main.appendChild(aboutEl);

  // 5. Writing and research (secondary, quieter)
  const researchEl = document.createElement('section');
  researchEl.id = 'research';
  researchEl.className = 'section-band';
  renderResearch(researchEl, publications, site?.microcopy);
  main.appendChild(researchEl);

  // 6. Photography (secondary, quieter black panel)
  const photoEl = document.createElement('section');
  photoEl.id = 'photography';
  photoEl.className = 'section-band';
  renderPhotography(photoEl, photography, site?.microcopy);
  main.appendChild(photoEl);

  // Subtle Seigaiha divider before Contact
  const dividerEl = document.createElement('div');
  dividerEl.className = 'seigaiha-divider-band';
  dividerEl.setAttribute('aria-hidden', 'true');
  renderSeigaihaDivider(dividerEl);
  main.appendChild(dividerEl);

  // 7. Contact + Footer strip (always last)
  const contactEl = document.createElement('section');
  contactEl.id = 'contact';
  contactEl.className = 'contact-block';
  const footerEl = document.getElementById('site-footer');
  renderContactAndFooter(contactEl, footerEl, links, profile, site);
  main.appendChild(contactEl);

  // Wire DPDP consent after #cookie-settings exists in DOM
  initConsent();

  // Active nav marker tracking
  initActiveTracking(sections);
}

init();
