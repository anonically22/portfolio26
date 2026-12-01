/**
 * render.js — pure section renderers for the Specimen & Stamp Sheet portfolio (Update 1).
 * Data in, semantic DOM out. All external links pass through extLink().
 */

import { drawStaticLily } from './lily.js';

function esc(str) {
  if (str == null) return '';
  const d = document.createElement('div');
  d.textContent = String(str);
  return d.innerHTML;
}

/**
 * Shared helper for ALL external links on the site.
 */
export function extLink(url, text, className = '') {
  if (!url) return '';
  const cls = className ? ` class="${esc(className)}"` : '';
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"${cls}>${esc(text)}</a>`;
}

/**
 * Renders the Seigaiha (wave) SVG pattern with bottom-up overlap order.
 */
function seigaihaSVG(patternId, width = 160, height = 160, cls = 'w-full h-full block') {
  const waveCluster = (cx, cy, accentThird = false) => `
    <g fill="#F2EFE9" stroke="#000000" stroke-width="1">
      <circle cx="${cx}" cy="${cy}" r="20"/>
      <circle cx="${cx}" cy="${cy}" r="15" ${accentThird ? 'stroke="#7A5B98"' : ''}/>
      <circle cx="${cx}" cy="${cy}" r="10"/>
      <circle cx="${cx}" cy="${cy}" r="5"/>
    </g>`;

  return `
    <svg class="${esc(cls)}" viewBox="0 0 ${width} ${height}" role="presentation" aria-hidden="true">
      <defs>
        <pattern id="${esc(patternId)}" width="40" height="20" patternUnits="userSpaceOnUse">
          ${waveCluster(0, 0)}
          ${waveCluster(40, 0)}
          ${waveCluster(20, 10, true)}
          ${waveCluster(0, 20)}
          ${waveCluster(40, 20)}
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#${esc(patternId)})"/>
    </svg>`;
}

/**
 * Renders the 64px red circular postmark SVG (uses Montserrat & Host Grotesk).
 */
function postmarkSVG(year) {
  return `
    <svg class="stamp-postmark" viewBox="0 0 64 64" role="presentation" aria-hidden="true">
      <circle class="stamp-postmark__ring" cx="32" cy="32" r="28" fill="none" stroke="#D1322B" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="22" fill="none" stroke="#D1322B" stroke-width="0.75" stroke-dasharray="2 2"/>
      <line x1="6" y1="32" x2="58" y2="32" stroke="#D1322B" stroke-width="0.75"/>
      <text x="32" y="28" fill="#D1322B" font-family="Montserrat, sans-serif" font-size="7.5" font-weight="600" text-anchor="middle" letter-spacing="1">SPECIMEN</text>
      <text x="32" y="42" fill="#D1322B" font-family="Host Grotesk, sans-serif" font-size="11" font-weight="800" text-anchor="middle">${esc(year)}</text>
    </svg>`;
}

function wireImageFallbacks(container, unavailableText) {
  container.querySelectorAll('img[data-stamp-img]').forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = document.createElement('div');
      fallback.className = 'stamp__fallback';
      fallback.textContent = unavailableText;
      img.replaceWith(fallback);
    });
  });
}

// ---------------------------------------------------------------------------
// 1. Hero (Yuzu card desktop / compact 1-screen mobile)
// ---------------------------------------------------------------------------

export function renderHero(container, site) {
  const hero = site?.hero;
  if (!hero) return;

  container.innerHTML = `
    <div class="hero-top">
      <div class="hero-title-cell">
        <h1 class="hero-h1">
          <span class="hero-h1__line">${esc(hero.firstName)}</span>
          <span class="hero-h1__line">${esc(hero.lastName)}</span>
        </h1>
      </div>
      <div class="hero-bengali-cell">
        <span class="hero-bengali-text" lang="bn">${esc(hero.bengaliName)}</span>
      </div>
    </div>

    <div class="hero-body">
      <div class="hero-lily-col">
        <div class="hero-lily-wrap">
          <canvas id="hero-lily-canvas" class="hero-lily-canvas" role="img" aria-label="Pixelated lily"></canvas>
        </div>
      </div>

      <div class="hero-aside-col">
        <div class="hero-aside-copy">
          <p class="hero-role">${esc(hero.role)}</p>
          ${hero.supporting ? `<p class="hero-line">${esc(hero.supporting)}</p>` : ''}
          ${
            hero.alias
              ? `<p class="hero-alias-line">${esc(hero.aliasPrefix)} <span class="alias-script">${esc(hero.alias)}</span>.</p>`
              : ''
          }
          <div class="hero-actions">
            ${hero.primaryAction ? `<a href="${esc(hero.primaryAction.href)}" class="link-editorial" style="font-weight:600;">${esc(hero.primaryAction.label)}</a>` : ''}
            ${hero.secondaryAction ? `<a href="${esc(hero.secondaryAction.href)}" class="link-editorial">${esc(hero.secondaryAction.label)}</a>` : ''}
          </div>
        </div>

        <div class="hero-aside-footer">
          <div class="seigaiha-tile">
            ${seigaihaSVG('seigaiha-hero', 160, 160)}
          </div>
        </div>
      </div>
    </div>

    <div class="boxed-strip">
      <div class="boxed-strip__left">
        <span class="availability-dot" aria-hidden="true"></span>
        <span>${esc(hero.availability)}</span>
      </div>
      <div class="boxed-strip__right">
        <span>${esc(hero.stripName)}</span>
      </div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 2. Work (Uniform 4:3 Stamp Grid, 3 cols >=1280 / 2 cols 640-1279 / 1 col <640)
// ---------------------------------------------------------------------------

export function renderWork(container, projects, microcopy) {
  if (!projects || !projects.length) return;

  const unavailableText = microcopy?.imageUnavailable || 'Image unavailable';
  const featured = projects.filter((p) => p.featured);
  const archive = projects.filter((p) => !p.featured);

  const cardsHTML = featured
    .map((proj) => {
      const linkParts = [];
      if (proj.links?.live?.url) {
        linkParts.push(extLink(proj.links.live.url, proj.links.live.label || 'Live', 'link-editorial'));
      }
      if (proj.links?.repo?.url) {
        linkParts.push(extLink(proj.links.repo.url, proj.links.repo.label || 'GitHub', 'link-editorial'));
      }
      if (proj.links?.caseStudy) {
        linkParts.push(
          `<button type="button" class="link-editorial bg-transparent border-0 cursor-pointer text-base case-study-toggle" data-project-id="${esc(proj.id)}" aria-expanded="false" aria-controls="case-${esc(proj.id)}">Case study</button>`,
        );
      }

      const highlightsHTML =
        proj.highlights && proj.highlights.length
          ? `<ul class="mt-2 space-y-1 text-sm" style="list-style:square;padding-left:18px;margin-bottom:0;">
              ${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>`
          : '';

      return `
        <article class="work-card" data-track="${esc(proj.track || 'dev')}">
          <div class="stamp-postmark-host">
            <div class="stamp stamp--project" tabindex="0">
              <div class="stamp__frame">
                <img
                  data-stamp-img
                  src="${esc(proj.image)}"
                  alt="${esc(proj.imageAlt || proj.title)}"
                  class="stamp__image"
                  loading="lazy"
                />
              </div>
              <div class="stamp__footer">
                <span class="stamp__caption">${esc(proj.title)}</span>
                <span class="stamp__denomination">${esc(proj.denomination || '')}</span>
              </div>
            </div>
            ${proj.year ? postmarkSVG(proj.year) : ''}
          </div>

          <div class="work-card__body">
            <h3 class="work-card__title">${esc(proj.title)}</h3>
            <p class="work-card__summary">${esc(proj.summary)}</p>
            ${
              proj.stack && proj.stack.length
                ? `<div class="work-card__tags">${proj.stack.map((s) => `<span>${esc(s)}</span>`).join('<span>&middot;</span>')}</div>`
                : ''
            }
            <div class="work-card__links">${linkParts.join('')}</div>
            ${
              proj.links?.caseStudy
                ? `<div id="case-${esc(proj.id)}" class="mt-4 pt-3 border-t border-black" hidden>
                    ${proj.description ? `<p class="text-sm" style="margin:0;">${esc(proj.description)}</p>` : ''}
                    ${highlightsHTML}
                  </div>`
                : ''
            }
          </div>
        </article>`;
    })
    .join('');

  const archiveHTML = archive.length
    ? `
      <div class="work-archive-bar">
        <button type="button" id="toggle-all-projects" class="link-editorial bg-transparent border-0 cursor-pointer text-base" style="font-weight:600;" aria-expanded="false" aria-controls="all-projects-list">
          View all projects
        </button>
      </div>
      <div id="all-projects-list" class="work-archive-list" hidden>
        ${archive
          .map((proj) => {
            const pLinks = [];
            if (proj.links?.live?.url) {
              pLinks.push(extLink(proj.links.live.url, proj.links.live.label || 'Live', 'link-editorial'));
            }
            if (proj.links?.repo?.url) {
              pLinks.push(extLink(proj.links.repo.url, proj.links.repo.label || 'GitHub', 'link-editorial'));
            }
            return `
              <div class="work-archive-item">
                <div>
                  <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.15rem;margin:0;">${esc(proj.title)}</h3>
                  <p class="ui-label" style="color:var(--lily-deep);margin:4px 0 0;">${esc(proj.kind)}${proj.year ? ` &middot; ${esc(proj.year)}` : ''}</p>
                </div>
                <p class="prose-measure" style="margin:0;">${esc(proj.summary)}</p>
                <div style="display:flex;gap:14px;flex-wrap:wrap;">${pLinks.join('')}</div>
              </div>`;
          })
          .join('')}
      </div>`
    : '';

  container.innerHTML = `
    <div class="section-header-band">
      <h2 class="section-title">Selected work</h2>
      <p class="section-intro">Software I design and build, published under my developer alias. More projects are on the way.</p>
    </div>
    <div class="work-grid-wrap">
      <div class="work-grid">
        ${cardsHTML}
      </div>
    </div>
    ${archiveHTML}
  `;

  wireImageFallbacks(container, unavailableText);

  container.querySelectorAll('.case-study-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const isHidden = panel.hidden;
      panel.hidden = !isHidden;
      btn.setAttribute('aria-expanded', String(isHidden));
    });
  });

  const toggleAllBtn = container.querySelector('#toggle-all-projects');
  const allList = container.querySelector('#all-projects-list');
  if (toggleAllBtn && allList) {
    toggleAllBtn.addEventListener('click', () => {
      const opening = allList.hidden;
      allList.hidden = !opening;
      toggleAllBtn.setAttribute('aria-expanded', String(opening));
      toggleAllBtn.textContent = opening ? 'Show fewer projects' : 'View all projects';
    });
  }
}

// ---------------------------------------------------------------------------
// 3. What I Do (3 equal ruled columns)
// ---------------------------------------------------------------------------

export function renderWhatIDo(container, whatIDo) {
  if (!whatIDo || !whatIDo.columns) return;

  container.innerHTML = `
    <div class="section-header-band">
      <h2 class="section-title">${esc(whatIDo.heading)}</h2>
      <p class="section-intro">${esc(whatIDo.intro)}</p>
    </div>
    <div class="three-col-grid">
      ${whatIDo.columns
        .map(
          (col) => `
          <div class="three-col-cell">
            <h3 class="three-col-cell__title">${esc(col.title)}</h3>
            <p class="prose-measure" style="margin:0;">${esc(col.text)}</p>
          </div>`,
        )
        .join('')}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 4. About (Portrait stamp + two-identity copy with 2nd alias placement)
// ---------------------------------------------------------------------------

export function renderAbout(container, profile, cvData, lilyCells) {
  const about = profile?.about;
  if (!about) return;

  const { experience, education, skills, hobbies } = cvData || {};
  const aliasName = about.alias || 'anonically22';

  const paragraphsHTML = (about.paragraphs || [])
    .map((p) => {
      const escaped = esc(p).replace(
        '{{ALIAS}}',
        `<span class="alias-script" style="color:var(--lily-deep);">${esc(aliasName)}</span>`,
      );
      return `<p style="margin:0;">${escaped}</p>`;
    })
    .join('');

  const fullBioSections = [];
  if (experience && experience.length) {
    fullBioSections.push(`
      <div class="p-6 md:px-10 border-b border-black">
        <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;margin:0 0 16px;">Experience</h3>
        <div class="space-y-6">
          ${experience
            .map(
              (job) => `
              <div>
                <p style="font-weight:700;margin:0;">${esc(job.role)} &middot; ${esc(job.company)}</p>
                <p style="font-size:0.875rem;color:var(--lily-deep);margin:2px 0 8px;">${esc(job.location)} &middot; ${esc(job.startDate)} &ndash; ${esc(job.endDate)}</p>
                ${
                  job.bullets && job.bullets.length
                    ? `<ul style="margin:0;padding-left:18px;list-style:square;font-size:0.9375rem;" class="prose-measure space-y-1">
                        ${job.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
                      </ul>`
                    : ''
                }
              </div>`,
            )
            .join('')}
        </div>
      </div>`);
  }

  if (education && education.length) {
    fullBioSections.push(`
      <div class="p-6 md:px-10 border-b border-black">
        <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;margin:0 0 16px;">Education</h3>
        <div class="space-y-4">
          ${education
            .map((edu) => {
              const years = edu.startYear ? `${esc(edu.startYear)} &ndash; ${esc(edu.endYear)}` : esc(edu.endYear || '');
              return `
                <div>
                  <p style="font-weight:700;margin:0;">${esc(edu.degree)}</p>
                  <p style="font-size:0.9375rem;margin:2px 0;">${esc(edu.institution)}, ${esc(edu.location)}${years ? ` (${years})` : ''}</p>
                  ${edu.coursework ? `<p style="font-size:0.875rem;color:var(--lily-deep);margin:4px 0 0;">Coursework: ${esc(edu.coursework)}</p>` : ''}
                  ${edu.research ? `<p style="font-size:0.875rem;color:var(--lily-deep);margin:2px 0 0;">Research: ${esc(edu.research)}</p>` : ''}
                </div>`;
            })
            .join('')}
        </div>
      </div>`);
  }

  if (skills) {
    fullBioSections.push(`
      <div class="p-6 md:px-10">
        <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;margin:0 0 16px;">Skills &amp; Certifications</h3>
        <div class="space-y-3 prose-measure">
          ${(skills.categories || [])
            .map(
              (cat) => `
              <p style="margin:0;font-size:0.9375rem;"><strong>${esc(cat.label)}:</strong> ${cat.items.map((i) => esc(i)).join(' &middot; ')}</p>`,
            )
            .join('')}
          ${
            skills.certifications && skills.certifications.length
              ? `<p style="margin:8px 0 0;font-size:0.9375rem;"><strong>Certifications:</strong> ${skills.certifications.map((c) => `${esc(c.issuer)} &mdash; ${esc(c.title)} (${esc(c.year)})`).join('; ')}</p>`
              : ''
          }
          ${
            hobbies && hobbies.length
              ? `<p style="margin:8px 0 0;font-size:0.9375rem;"><strong>Interests:</strong> ${hobbies.map((h) => esc(h.title)).join(' &middot; ')}</p>`
              : ''
          }
        </div>
      </div>`);
  }

  container.innerHTML = `
    <div class="about-layout">
      <div class="about-portrait-col">
        <div class="about-portrait-stamp">
          <div class="stamp-postmark-host">
            <div class="stamp stamp--tall" tabindex="0">
              <div class="stamp__frame" style="background-color:var(--paper);">
                <canvas id="about-lily-canvas" class="stamp__image" role="img" aria-label="Static pixelated lily standing in for portrait"></canvas>
              </div>
              <div class="stamp__footer">
                <span class="stamp__caption">${esc(profile.name)}</span>
                <span class="stamp__denomination">26</span>
              </div>
            </div>
            ${postmarkSVG('2026')}
          </div>
        </div>
      </div>

      <div class="about-copy-col">
        <div class="about-copy-inner">
          <h2 class="section-title" style="margin-bottom:24px;">${esc(about.heading)}</h2>
          <div class="space-y-4 prose-measure">
            ${paragraphsHTML}
          </div>
          ${
            about.closingLink && fullBioSections.length
              ? `<div style="margin-top:24px;">
                  <button type="button" id="toggle-full-bio" class="link-editorial bg-transparent border-0 cursor-pointer text-base" style="font-weight:600;" aria-expanded="false" aria-controls="full-bio-drawer">
                    ${esc(about.closingLink)}
                  </button>
                </div>`
              : ''
          }
        </div>

        <div class="about-facts-strip">
          ${(about.facts || [])
            .map(
              (f) => `
              <div class="about-fact-cell">
                <div class="about-fact-cell__label">${esc(f.label)}</div>
                <div style="font-size:0.9375rem;">${esc(f.value)}</div>
              </div>`,
            )
            .join('')}
        </div>
      </div>
    </div>

    ${
      fullBioSections.length
        ? `<div id="full-bio-drawer" class="full-bio-drawer" hidden>
            ${fullBioSections.join('')}
          </div>`
        : ''
    }
  `;

  const aboutCanvas = container.querySelector('#about-lily-canvas');
  if (aboutCanvas && lilyCells) {
    requestAnimationFrame(() => drawStaticLily(aboutCanvas, lilyCells));
  }

  const bioBtn = container.querySelector('#toggle-full-bio');
  const bioDrawer = container.querySelector('#full-bio-drawer');
  if (bioBtn && bioDrawer) {
    bioBtn.addEventListener('click', () => {
      const opening = bioDrawer.hidden;
      bioDrawer.hidden = !opening;
      bioBtn.setAttribute('aria-expanded', String(opening));
      bioBtn.textContent = opening ? 'Hide full bio' : about.closingLink;
    });
  }
}

// ---------------------------------------------------------------------------
// 5. Writing and research (Secondary / quieter section)
// ---------------------------------------------------------------------------

export function renderResearch(container, publications, microcopy) {
  const emptyText = microcopy?.emptyResearch || 'Nothing here yet.';

  const entriesHTML =
    publications && publications.length
      ? publications
          .map((pub) => {
            const statusText = pub.statusLine || [pub.venue, pub.year].filter(Boolean).join(', ');
            const isMuted = Boolean(pub.isPlaceholder);

            return `
              <article class="research-entry">
                <h3 class="research-entry__title">${esc(pub.title)}</h3>
                <div class="research-entry__meta">
                  ${statusText ? `<span>${esc(statusText)}</span>` : ''}
                  ${pub.published ? '<span class="tag--published">Published</span>' : ''}
                </div>
                ${
                  pub.summary
                    ? `<p class="prose-measure" style="margin:0;${isMuted ? 'color:var(--lily-deep);' : ''}">${esc(pub.summary)}</p>`
                    : ''
                }
                ${
                  pub.identifier || pub.url
                    ? `<p style="margin:10px 0 0;font-size:0.875rem;">
                        ${pub.url ? extLink(pub.url, pub.identifier || 'Read paper', 'link-editorial') : `<span style="color:var(--lily-deep);font-weight:600;">${esc(pub.identifier)}</span>`}
                      </p>`
                    : ''
                }
              </article>`;
          })
          .join('')
      : `<div class="research-entry"><p style="margin:0;">${esc(emptyText)}</p></div>`;

  container.innerHTML = `
    <div class="research-layout">
      <div class="research-layout__aside">
        <h2 class="section-title--secondary">Writing and research</h2>
        <p class="section-intro">Books and papers in law and security, plus ongoing work.</p>
      </div>
      <div>
        ${entriesHTML}
      </div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 6. Photography (Secondary / quieter black panel, mixed stamp sheet)
// ---------------------------------------------------------------------------

export function renderPhotography(container, photography, microcopy) {
  if (!photography || !photography.items) return;

  const unavailableText = microcopy?.imageUnavailable || 'Image unavailable';
  const closeLabel = microcopy?.lightboxClose || 'Close';

  const stampsHTML = photography.items
    .map((item) => {
      const variantClass =
        item.variant === 'tall'
          ? 'stamp--tall'
          : item.variant === 'square'
            ? 'stamp--square'
            : 'stamp--wide';

      return `
        <div class="photo-sheet__item">
          <button
            type="button"
            class="photo-stamp-btn"
            data-photo-id="${esc(item.id)}"
            data-photo-src="${esc(item.image)}"
            data-photo-alt="${esc(item.alt)}"
            data-photo-caption="${esc(item.caption)}"
            data-photo-denom="${esc(item.denomination)}"
            aria-label="Open photograph: ${esc(item.caption)}, stamp ${esc(item.denomination)}"
          >
            <span class="stamp ${variantClass}">
              <span class="stamp__frame" style="display:block;">
                <img
                  data-stamp-img
                  src="${esc(item.image)}"
                  alt="${esc(item.alt)}"
                  class="stamp__image"
                  loading="lazy"
                />
              </span>
              <span class="stamp__footer">
                <span class="stamp__caption">${esc(item.caption)}</span>
                <span class="stamp__denomination">${esc(item.denomination)}</span>
              </span>
            </span>
          </button>
        </div>`;
    })
    .join('');

  container.innerHTML = `
    <div class="photo-panel">
      <div class="photo-panel__header">
        <h2 class="section-title--secondary">${esc(photography.heading)}</h2>
        <p class="section-intro" style="color:rgba(255,255,255,0.85);">${esc(photography.intro)}</p>
      </div>
      <div class="photo-sheet">
        ${stampsHTML}
      </div>
    </div>

    <dialog id="photo-lightbox" class="lightbox-dialog" aria-labelledby="lightbox-caption">
      <div class="lightbox-dialog__bar">
        <span id="lightbox-caption" class="stamp__caption"></span>
        <button type="button" id="lightbox-close" class="consent-btn" style="padding:6px 14px;">${esc(closeLabel)}</button>
      </div>
      <div class="lightbox-dialog__body">
        <img id="lightbox-img" src="" alt="" class="lightbox-dialog__img" />
      </div>
    </dialog>
  `;

  wireImageFallbacks(container, unavailableText);

  const dialog = container.querySelector('#photo-lightbox');
  const closeBtn = container.querySelector('#lightbox-close');
  const lbImg = container.querySelector('#lightbox-img');
  const lbCaption = container.querySelector('#lightbox-caption');

  let lastTrigger = null;

  container.querySelectorAll('.photo-stamp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      lastTrigger = btn;
      lbImg.src = btn.dataset.photoSrc || '';
      lbImg.alt = btn.dataset.photoAlt || '';
      lbCaption.textContent = `${btn.dataset.photoCaption || ''} — No. ${btn.dataset.photoDenom || ''}`;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      closeBtn.focus();
    });
  });

  function closeLightbox() {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTrigger) lastTrigger.focus();
  }

  closeBtn.addEventListener('click', closeLightbox);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeLightbox();
  });
  dialog.addEventListener('cancel', () => {
    if (lastTrigger) lastTrigger.focus();
  });
}

// ---------------------------------------------------------------------------
// 7. Seigaiha Divider & Contact / Footer (3rd & final alias placement)
// ---------------------------------------------------------------------------

export function renderSeigaihaDivider(container) {
  container.innerHTML = seigaihaSVG('seigaiha-divider', 1400, 40, 'seigaiha-divider-svg');
}

export function renderContactAndFooter(contactEl, footerEl, links, profile, site) {
  const emailUrl = links?.email || '';
  const emailDisplay = profile?.email || emailUrl.replace('mailto:', '');
  const copiedText = site?.microcopy?.copiedEmail || 'Copied';
  const aliasName = site?.hero?.alias || 'anonically22';

  const socialItems = [];
  if (links?.github) socialItems.push(extLink(links.github, 'GitHub', 'link-editorial--inverse'));
  if (links?.linkedin) socialItems.push(extLink(links.linkedin, 'LinkedIn', 'link-editorial--inverse'));
  if (links?.twitter) socialItems.push(extLink(links.twitter, 'Twitter', 'link-editorial--inverse'));

  contactEl.innerHTML = `
    <div class="contact-block__body">
      <h2 class="contact-block__heading">${esc(links?.contact?.heading || "Let's build something.")}</h2>
      <p class="prose-measure" style="margin:0;color:rgba(255,255,255,0.85);font-size:1.125rem;">
        ${esc(links?.contact?.subline || '')}
      </p>

      ${
        emailUrl
          ? `<div class="contact-email-row">
              <a href="${esc(emailUrl)}" class="link-editorial--inverse contact-email-link">${esc(emailDisplay)}</a>
              <button type="button" id="copy-email-btn" class="btn-inverse" data-email="${esc(emailDisplay)}">Copy email</button>
            </div>`
          : ''
      }

      <p class="contact-alias-signoff">
        Software work: <span class="alias-script">${esc(aliasName)}</span>
      </p>

      ${
        socialItems.length
          ? `<div style="display:flex;flex-wrap:wrap;gap:24px;margin-top:32px;font-size:1rem;font-weight:600;">
              ${socialItems.join('')}
            </div>`
          : ''
      }
    </div>
  `;

  const copyBtn = contactEl.querySelector('#copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const addr = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(addr);
        copyBtn.textContent = copiedText;
        setTimeout(() => {
          copyBtn.textContent = 'Copy email';
        }, 2000);
      } catch {
        copyBtn.textContent = addr;
      }
    });
  }

  if (footerEl) {
    const f = site?.footer || {};
    footerEl.innerHTML = `
      <div class="footer-strip">
        <div class="footer-strip__left">
          <span>${esc(f.copyright || '© 2026 Anirbaan Sarkar')}</span>
        </div>
        <div class="footer-strip__right">
          <a href="/privacy.html" class="link-editorial--inverse">${esc(f.privacyLabel || 'Privacy')}</a>
          <button type="button" id="cookie-settings" class="link-editorial--inverse bg-transparent border-0 cursor-pointer" style="font-family:inherit;font-size:inherit;font-weight:inherit;letter-spacing:inherit;text-transform:inherit;">${esc(f.cookieLabel || 'Cookie settings')}</button>
          <a href="#home" class="link-editorial--inverse">${esc(f.backToTopLabel || 'Back to top')}</a>
        </div>
      </div>
    `;
  }
}
