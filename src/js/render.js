/**
 * render.js — pure section renderers for the Specimen & Stamp Sheet portfolio (Update 3).
 * Data in, semantic DOM out. All external links pass through extLink().
 */

import portraitUrl from '../assets/profile/portrait.jpg';

const PROJECT_IMAGES = import.meta.glob('../assets/projects/*.png', {
  eager: true,
  import: 'default',
});

const INDEX_ORDER = [
  'peekr',
  'labthread',
  'mrinjoy-partners',
  'substrack',
  'workbench',
  'portfolio-v2',
  'second-look',
];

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
 * Renders the Seigaiha (wave) SVG pattern using the portrait palette:
 * --ink strokes on --sky, with one wave band accented in --teal.
 */
function seigaihaSVG(patternId, width = 160, height = 160, cls = 'w-full h-full block') {
  const waveCluster = (cx, cy, accentThird = false) => `
    <g fill="var(--sky)" stroke="var(--ink)" stroke-width="1">
      <circle cx="${cx}" cy="${cy}" r="20"/>
      <circle cx="${cx}" cy="${cy}" r="15" ${accentThird ? 'stroke="var(--teal)"' : ''}/>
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
 * Renders the 64px coral circular postmark SVG.
 */
function postmarkSVG(year) {
  return `
    <svg class="stamp-postmark" viewBox="0 0 64 64" role="presentation" aria-hidden="true">
      <circle class="stamp-postmark__ring" cx="32" cy="32" r="28" fill="none" stroke="var(--coral-deep)" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="22" fill="none" stroke="var(--coral-deep)" stroke-width="0.75" stroke-dasharray="2 2"/>
      <line x1="6" y1="32" x2="58" y2="32" stroke="var(--coral-deep)" stroke-width="0.75"/>
      <text x="32" y="28" fill="var(--coral-deep)" font-family="Montserrat, sans-serif" font-size="7.5" font-weight="600" text-anchor="middle" letter-spacing="1">KOLKATA</text>
      <text x="32" y="42" fill="var(--coral-deep)" font-family="Host Grotesk, sans-serif" font-size="11" font-weight="800" text-anchor="middle">${esc(year)}</text>
    </svg>`;
}

function wireImageFallbacks(container, fallbackLabel) {
  container.querySelectorAll('img[data-stamp-img]').forEach((img) => {
    img.addEventListener('error', () => {
      const title = img.dataset.projectTitle;
      const fallback = document.createElement('div');
      fallback.className = title ? 'stamp__fallback stamp__fallback--project' : 'stamp__fallback';
      if (title) {
        fallback.innerHTML = `<span class="stamp__fallback-title">${esc(title)}</span><span>${esc(fallbackLabel)}</span>`;
      } else {
        fallback.textContent = fallbackLabel;
      }
      img.replaceWith(fallback);
    });
  });
}

// ---------------------------------------------------------------------------
// 1. Hero moved to src/js/hero.js (Update 3.5)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 2. Work (Uniform 4:3 Stamp Grid + All-projects index)
// ---------------------------------------------------------------------------

export function renderWork(container, projects, microcopy) {
  if (!projects || !projects.length) return;

  const unavailableText = microcopy?.imageUnavailable || 'Preview coming';
  const workIntro =
    microcopy?.workIntro || 'Software I design and build, published as anonically22. More projects are on the way.';
  const featured = projects.filter((p) => p.featured);

  const indexItems = [...projects].sort((a, b) => {
    const ia = INDEX_ORDER.indexOf(a.id);
    const ib = INDEX_ORDER.indexOf(b.id);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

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

      const previewSrc = PROJECT_IMAGES[`../assets/projects/${proj.id}.png`];
      const frameMediaHTML = previewSrc
        ? `<img
            data-stamp-img
            data-project-title="${esc(proj.title)}"
            src="${esc(previewSrc)}"
            alt="${esc(proj.imageAlt || proj.title)}"
            class="stamp__image"
            loading="lazy"
          />`
        : `<div class="stamp__fallback stamp__fallback--project">
            <span class="stamp__fallback-title">${esc(proj.title)}</span>
            <span>${esc(unavailableText)}</span>
          </div>`;

      return `
        <article class="work-card" data-track="${esc(proj.track || 'dev')}">
          <div class="stamp-postmark-host">
            <div class="stamp stamp--project" tabindex="0">
              <div class="stamp__frame">
                ${frameMediaHTML}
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
                ? `<div id="case-${esc(proj.id)}" class="mt-4 pt-3 border-t border-[var(--ink)]" hidden>
                    ${proj.description ? `<p class="text-sm" style="margin:0;">${esc(proj.description)}</p>` : ''}
                    ${highlightsHTML}
                  </div>`
                : ''
            }
          </div>
        </article>`;
    })
    .join('');

  const archiveHTML = indexItems.length
    ? `
      <div class="work-archive-bar">
        <button type="button" id="toggle-all-projects" class="link-editorial bg-transparent border-0 cursor-pointer text-base" style="font-weight:600;" aria-expanded="false" aria-controls="all-projects-list">
          View all projects
        </button>
      </div>
      <div id="all-projects-list" class="work-archive-list" hidden>
        ${indexItems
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
                  <p class="ui-label" style="color:var(--teal-deep);margin:4px 0 0;">${esc(proj.kind)}${proj.year ? ` &middot; ${esc(proj.year)}` : ''}</p>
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
      <p class="section-intro">${esc(workIntro)}</p>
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
// 4. About (Cropped 3:4 Portrait stamp + two-identity copy + Facts Strip)
// ---------------------------------------------------------------------------

export function renderAbout(container, profile, cvData) {
  const about = profile?.about;
  if (!about) return;

  const { experience, education, skills, hobbies } = cvData || {};
  const aliasName = about.alias || 'anonically22';

  const paragraphsHTML = (about.paragraphs || [])
    .map((p) => {
      const escaped = esc(p).replace(
        '{{ALIAS}}',
        `<span class="alias-script" style="color:var(--teal-deep);">${esc(aliasName)}</span>`,
      );
      return `<p style="margin:0;">${escaped}</p>`;
    })
    .join('');

  const fullBioSections = [];
  if (experience && experience.length) {
    fullBioSections.push(`
      <div class="p-6 md:px-10 border-b border-[var(--ink)]">
        <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;margin:0 0 16px;">Experience</h3>
        <div class="space-y-6">
          ${experience
            .map(
              (job) => `
              <div>
                <p style="font-weight:700;margin:0;">${esc(job.role)} &middot; ${esc(job.company)}</p>
                <p style="font-size:0.875rem;color:var(--teal-deep);margin:2px 0 8px;">${esc(job.location)} &middot; ${esc(job.startDate)} &ndash; ${esc(job.endDate)}</p>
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
      <div class="p-6 md:px-10 border-b border-[var(--ink)]">
        <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.35rem;margin:0 0 16px;">Education</h3>
        <div class="space-y-4">
          ${education
            .map((edu) => {
              const years = edu.startYear ? `${esc(edu.startYear)} &ndash; ${esc(edu.endYear)}` : esc(edu.endYear || '');
              return `
                <div>
                  <p style="font-weight:700;margin:0;">${esc(edu.degree)}</p>
                  <p style="font-size:0.9375rem;margin:2px 0;">${esc(edu.institution)}, ${esc(edu.location)}${years ? ` (${years})` : ''}</p>
                  ${edu.coursework ? `<p style="font-size:0.875rem;color:var(--teal-deep);margin:4px 0 0;">Coursework: ${esc(edu.coursework)}</p>` : ''}
                  ${edu.research ? `<p style="font-size:0.875rem;color:var(--teal-deep);margin:2px 0 0;">Research: ${esc(edu.research)}</p>` : ''}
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
            <div class="stamp stamp--portrait" tabindex="0">
              <div class="stamp__frame">
                <img
                  data-stamp-img
                  src="${esc(portraitUrl)}"
                  alt="${esc(profile.avatarAlt || profile.name)}"
                  class="stamp__image"
                  loading="lazy"
                />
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

  wireImageFallbacks(container, 'Portrait unavailable');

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
                    ? `<p class="prose-measure" style="margin:0;${isMuted ? 'color:var(--ink-soft);' : ''}">${esc(pub.summary)}</p>`
                    : ''
                }
                ${
                  pub.identifier || pub.url
                    ? `<p style="margin:10px 0 0;font-size:0.875rem;">
                        ${pub.url ? extLink(pub.url, pub.identifier || 'Read paper', 'link-editorial') : `<span style="color:var(--teal-deep);font-weight:600;">${esc(pub.identifier)}</span>`}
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
// 6. Photography (Ink panel, mixed orientation stamps, develop + AF lock)
// ---------------------------------------------------------------------------

export function renderPhotoStampHTML(item) {
  const variantClass =
    item.orientation === 'tall'
      ? 'stamp--tall'
      : item.orientation === 'square'
        ? 'stamp--square'
        : 'stamp--wide';

  const caption = item.year ? `${item.place}, ${item.year}` : item.place;

  return `
    <div class="photo-sheet__item">
      <button
        type="button"
        class="photo-stamp-btn"
        data-photo-id="${esc(item.id)}"
        data-photo-src="${esc(item.full)}"
        data-photo-alt="${esc(item.alt)}"
        data-photo-caption="${esc(caption)}"
        data-photo-denom="${esc(item.denomination)}"
        aria-label="Photograph: ${esc(caption)}, stamp ${esc(item.denomination)}"
      >
        <span class="stamp ${variantClass}">
          <span class="stamp__frame photo-stamp-frame">
            <img
              data-stamp-img
              src="${esc(item.thumb)}"
              alt="${esc(item.alt)}"
              width="${esc(item.width)}"
              height="${esc(item.height)}"
              class="stamp__image photo-stamp-img"
              loading="lazy"
            />
            <span class="photo-stamp-tint" aria-hidden="true"></span>
            <span class="af-bracket af-bracket--tl" aria-hidden="true"></span>
            <span class="af-bracket af-bracket--tr" aria-hidden="true"></span>
            <span class="af-bracket af-bracket--bl" aria-hidden="true"></span>
            <span class="af-bracket af-bracket--br" aria-hidden="true"></span>
          </span>
          <span class="stamp__footer">
            <span class="stamp__caption">${esc(item.place)}</span>
            <span class="stamp__denomination">${esc(item.denomination)}</span>
          </span>
        </span>
      </button>
    </div>`;
}

export function renderPhotography(container, manifest, microcopy, { showAll = false } = {}) {
  const allPhotos = manifest?.photos || [];
  if (!allPhotos.length) return;

  const unavailableText = microcopy?.imageUnavailable || 'Preview coming';
  const closeLabel = microcopy?.lightboxClose || 'Close';
  const featuredLimit = Number(manifest?.featuredLimit) || 8;
  const totalCount = Number(manifest?.totalCount) || allPhotos.length;

  const items = showAll
    ? allPhotos
    : allPhotos.filter((p) => p.featured).slice(0, featuredLimit);

  const stampsHTML = items.map(renderPhotoStampHTML).join('');

  container.innerHTML = `
    <div class="photo-panel">
      <div class="photo-panel__header">
        <h2 class="section-title--secondary">Photography</h2>
        <p class="section-intro" style="color:rgba(242,237,222,0.85);">Frames I kept. Each one is a stamp from somewhere I stood.</p>
      </div>
      <div class="photo-sheet">
        ${stampsHTML}
      </div>
      ${
        !showAll
          ? `<div class="photo-panel__footer">
              <a href="/photography" class="link-editorial--inverse" style="font-weight:600;">
                <span>View all ${esc(totalCount)} photographs</span>
                <span class="link-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </div>`
          : ''
      }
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
// 7. Seigaiha Divider & Contact / Footer (Ink Block + P1-6 Rubber-stamp copy)
// ---------------------------------------------------------------------------

export function renderSeigaihaDivider(container) {
  container.innerHTML = seigaihaSVG('seigaiha-divider', 1400, 40, 'seigaiha-divider-svg');
}

export function renderContactAndFooter(contactEl, footerEl, links, profile, site) {
  const emailUrl = links?.email || '';
  const emailDisplay = profile?.email || emailUrl.replace('mailto:', '');
  const copiedText = site?.microcopy?.copiedEmail || 'Copied';
  const fallbackText = site?.microcopy?.copyFallback || 'Press Ctrl or Cmd + C';
  const aliasName = site?.hero?.alias || 'anonically22';

  const socialItems = [];
  if (links?.github) socialItems.push(extLink(links.github, 'GitHub', 'link-editorial--inverse'));
  if (links?.linkedin) socialItems.push(extLink(links.linkedin, 'LinkedIn', 'link-editorial--inverse'));
  if (links?.twitter) socialItems.push(extLink(links.twitter, 'Twitter', 'link-editorial--inverse'));

  contactEl.innerHTML = `
    <div class="contact-block__body">
      <h2 class="contact-block__heading">${esc(links?.contact?.heading || "Let's build something.")}</h2>
      <p class="prose-measure" style="margin:0;color:rgba(242,237,222,0.85);font-size:1.125rem;">
        ${esc(links?.contact?.subline || '')}
      </p>

      ${
        emailUrl
          ? `<div class="contact-email-row">
              <a id="contact-email-link" href="${esc(emailUrl)}" class="link-editorial--inverse contact-email-link">${esc(emailDisplay)}</a>
              <span class="copy-stamp-wrap">
                <button type="button" id="copy-email-btn" class="btn-inverse" data-email="${esc(emailDisplay)}">Copy email</button>
                <svg id="copied-postmark" class="copied-postmark" viewBox="0 0 64 64" role="presentation" aria-hidden="true">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="var(--coral)" stroke-width="2.2"/>
                  <circle cx="32" cy="32" r="22" fill="none" stroke="var(--coral)" stroke-width="1" stroke-dasharray="2 2"/>
                  <text x="32" y="35" fill="var(--coral)" font-family="Montserrat, sans-serif" font-size="10" font-weight="800" text-anchor="middle" letter-spacing="1.2">COPIED</text>
                </svg>
              </span>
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
  const postmarkEl = contactEl.querySelector('#copied-postmark');
  const emailLink = contactEl.querySelector('#contact-email-link');
  let copyTimer = null;

  async function triggerCopy() {
    if (!copyBtn) return;
    const addr = copyBtn.dataset.email || '';
    try {
      await navigator.clipboard.writeText(addr);
      copyBtn.textContent = copiedText;
      if (postmarkEl) {
        postmarkEl.classList.remove('is-stamping');
        void postmarkEl.offsetWidth;
        postmarkEl.classList.add('is-stamping');
      }
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = 'Copy email';
        postmarkEl?.classList.remove('is-stamping');
      }, 1600);
    } catch {
      if (emailLink && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      copyBtn.textContent = fallbackText;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = 'Copy email';
      }, 3000);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', triggerCopy);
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
          <a href="#top" class="link-editorial--inverse">${esc(f.backToTopLabel || 'Back to top')}</a>
        </div>
      </div>
    `;
  }

  return { triggerCopy };
}
