# Portfolio v2 — Build Plan

**Stack:** React (JS, no TypeScript) + Vite + Tailwind CSS + Framer Motion
**Palette:** Frosted Fern — `#748469` `#ABB290` `#AAC1B1` `#F9EAD7` `#F6F6EE`
**Core idea:** Not a resume with a photography tab bolted on. One continuous site — the tone drifts from technical/professional at the top to personal/photographic further down, with no hard seam between them. No "Work" vs "About Me" navigation split.
**Status:** Current site (anirbaan-sarkar-2025.vercel.app) stays live. New site shows a redirect banner to the current one until there's a showable version — banner comes out in Phase 5, not before.

---

## Agent rule (applies to every phase below)

> If completing this phase requires deleting, renaming, or moving any existing file or folder, **do not execute it yourself.** Instead, output the exact shell command(s) needed (`rm`, `mv`, `mkdir -p`, etc.) in a code block and stop there — I'll run them myself and confirm before you continue.

This rule is repeated inside each prompt so it survives being pasted in isolation.

---

## Site structure (target)

```
src/
  components/
    RedirectBanner.jsx     — dismissible/persistent banner, toggled by one constant
    Nav.jsx
    Hero.jsx
    WorkGrid.jsx
    ProjectCard.jsx
    PhotoGrid.jsx
    PhotoLightbox.jsx
    Footer.jsx
  data/
    projects.json          — single source of truth for all project cards + detail pages
    photos.json            — manifest of photo filenames + captions/order
  pages/
    Home.jsx                — the full one-scroll experience
    ProjectDetail.jsx       — dynamic route, reads one entry from projects.json
  App.jsx
  main.jsx

public/
  photos/                  — actual image files live here (not bundled through src/assets)
```

**Why `public/photos/` and not `src/assets/photos/`:** you're going from ~10 to 20–30 images. Files in `public/` don't need an import statement per image or a rebuild to add one — drop a file in the folder, add one line to `photos.json`, done. This directly supports "add more without touching the main code."

---

## `projects.json` schema

```json
[
  {
    "slug": "substrack",
    "title": "SubsTrack",
    "category": "Full-Stack / Product",
    "year": "2025",
    "role": "Design & Development",
    "tools": ["React", "Supabase", "Tailwind"],
    "summary": "One-line description used on the card.",
    "cover": "/photos/... or a project image path",
    "description": "Longer case-study text for the detail page. Can include multiple paragraphs.",
    "gallery": ["/images/projects/substrack/1.jpg", "/images/projects/substrack/2.jpg"],
    "links": { "live": "https://...", "github": "https://..." }
  }
]
```

Adding a new project = adding one object to this array. `ProjectDetail.jsx` reads its slug from the URL and finds the matching entry — no per-project component or route needs to be created.

## `photos.json` schema

```json
[
  { "file": "01.jpg", "caption": "optional caption or leave empty" },
  { "file": "02.jpg", "caption": "" }
]
```

`PhotoGrid.jsx` maps over this array and pulls each image from `/public/photos/{file}`. Scaling from 10 to 30 photos is just adding lines here and dropping files in the folder.

---

## Phase 1 — Foundation & design system

```
Set up the design foundation for the new portfolio, building on the existing project scaffold (Vite + React JS + Tailwind + Framer Motion already initialized).

1. Update tailwind.config.js with the Frosted Fern palette as named colors:
   - fern-dark: #748469
   - fern-sage: #ABB290
   - fern-mist: #AAC1B1
   - fern-peach: #F9EAD7
   - fern-cream: #F6F6EE
   Use fern-cream or fern-peach as the likely base background — confirm against existing global styles before overwriting anything.

2. Set up the font stack (I'll confirm exact typefaces separately — for now use a serif for display headings and a clean sans for body text, defined as CSS variables so swapping fonts later is a one-line change).

3. Create the folder structure below if it doesn't already exist. If any of these folders/files already exist with different content, DO NOT overwrite or delete them — output the mv/rm commands per the agent rule above and stop for my confirmation.

   src/components/, src/data/, src/pages/, public/photos/

4. Create empty placeholder files:
   - src/data/projects.json — empty array []
   - src/data/photos.json — empty array []
   - public/photos/.gitkeep — so the empty folder is tracked in git

5. Create RedirectBanner.jsx: a slim top banner, controlled by a single exported constant (e.g. `const SHOW_BANNER = true`) at the top of the file. When true, it renders a fixed/sticky bar linking to https://anirbaan-sarkar-2025.vercel.app with text "This site is under construction — visit my current portfolio". Style it to sit outside the main color system (dark/neutral bar) so it reads as a system notice, not part of the site's design.

Do not build any page content yet — this phase is scaffolding only.
```

---

## Phase 2 — Hero + layout shell

```
Build the hero and base layout shell.

Agent rule: if this requires deleting or moving any existing file/folder, output the shell command(s) and stop for my confirmation instead of executing it.

1. Hero style: hybrid — large typographic statement paired with ONE strong photographic image (not a gallery, not a slideshow). Placeholder image path: /photos/hero.jpg (I'll drop the actual file in later — use a solid fern-sage colored div as a placeholder box with the correct aspect ratio so layout doesn't shift when the real image is added).

2. The heading text should NOT read like a resume opener ("I'm a developer who..."). Draft 2-3 short options for a more personal, understated line and I'll pick one — think closer to a name/identity statement than a job title. Leave this as a clearly marked TODO/comment in the code with your draft options, don't hardcode a final choice.

3. Build Nav.jsx — minimal, no hard "Work / About / Photography" tab split. A single set of anchor links that scroll down the one continuous page (e.g. Selected Work, Notes, Photography, Contact) rather than routing to separate pages. Style should feel quiet, consistent with the current site's restraint, not the heavy nav-takeover style of the roshan-sahu.com reference.

4. Set up smooth scroll behavior (CSS scroll-behavior or Framer Motion scroll utilities — your call on which fits the stack better) since the whole site is one continuous page.

5. Wire RedirectBanner into the layout root (App.jsx) so it persists across the page.

Do not build Work/Photography section content yet — this phase is hero + shell only.
```

---

## Phase 3 — Work section (JSON-driven, individual project pages)

```
Build the Work section and individual project detail pages.

Agent rule: if this requires deleting or moving any existing file/folder, output the shell command(s) and stop for my confirmation instead of executing it.

1. Populate src/data/projects.json with placeholder entries for these projects (I'll refine copy later): SubsTrack, Second Look, Workbench. Use the schema already defined in the project (slug, title, category, year, role, tools, summary, cover, description, gallery, links). Use placeholder text/paths where I haven't given specifics.

2. Build WorkGrid.jsx: reads from projects.json, renders ProjectCard.jsx for each entry. Card shows cover image (placeholder-safe), title, category, summary. Keep this restrained — no hover-image-cycling carousel like the reference site unless it can be done subtly; a clean single-image card with a quiet hover state (slight scale/opacity shift via Framer Motion) is enough.

3. Set up routing (React Router, if not already installed — check package.json first and install only if missing) for /work/:slug pointing to ProjectDetail.jsx.

4. Build ProjectDetail.jsx: reads the matching project by slug from projects.json, renders title, meta (year/role/tools), description, gallery images, and links. If the slug doesn't match any entry, render a simple "project not found" state, don't crash.

5. Confirm: adding a new project should require ONLY adding an object to projects.json — no new component, no new route file. Test this by adding one dummy project entry and confirming it appears in the grid and its detail page renders correctly, then remove the dummy entry (ask before removing if it means editing a file I might want to review first).
```

---

## Phase 4 — Photography section (the transition zone)

```
Build the photography section — this is the section where the site's tone shifts from professional to personal. It should not feel like a new "page" or a hard cut from Work above it.

Agent rule: if this requires deleting or moving any existing file/folder, output the shell command(s) and stop for my confirmation instead of executing it.

1. Populate src/data/photos.json with 10 placeholder entries (file: "01.jpg" through "10.jpg", empty captions). Actual image files will be added by me to public/photos/ separately — don't generate or fetch placeholder images, just build the component to expect files at those paths (broken image icons are fine for now).

2. Build PhotoGrid.jsx: reads photos.json, renders an image grid. Given this will scale to 20-30 images, use a layout that holds up at that scale — masonry or a responsive grid, your call, but avoid anything that assumes exactly 10 items.

3. Build PhotoLightbox.jsx: clicking a photo opens it larger (modal/lightbox), with next/prev navigation through the set. Keep the interaction quiet — fade/scale transition via Framer Motion, not a jarring snap.

4. Transition handling: add a short section BEFORE the photo grid — a few lines of personal text (I'll write the actual copy later, use a TODO placeholder paragraph) that functions as the bridge between "Selected Work" above and the photography below, so the shift in tone doesn't feel abrupt. Style-wise this can loosen slightly from the Work section's grid structure — more whitespace, maybe a slightly looser type treatment — without breaking the overall design system.

5. Do NOT put photography behind a separate nav tab or route. It should sit in the natural scroll order of the single page, per the site structure decided in Phase 2.
```

---

## Phase 5 — Motion polish, contact, and going live

```
Final polish pass and prep for launch.

Agent rule: if this requires deleting or moving any existing file/folder, output the shell command(s) and stop for my confirmation instead of executing it.

1. Add section-to-section scroll-triggered entrance animations (Framer Motion's whileInView) across Hero, Work, transition text, and Photography — consistent timing/easing across all of them so the whole page feels like one authored motion system, not different components with different defaults.

2. Build a simple Contact/Footer section — consistent with current site's contact block (email links, socials), styled in the Frosted Fern palette.

3. Responsive pass: check the hero, work grid, and photo grid/lightbox at mobile widths specifically — flag anything that breaks rather than silently patching with !important overrides.

4. Performance check on the photo grid once real images are added later (this step is a reminder for that future point, not to action now): confirm PhotoGrid can lazy-load images (loading="lazy" at minimum) so 20-30 photos don't tank initial load.

5. DO NOT remove or flip SHOW_BANNER in RedirectBanner.jsx yet — that only happens when I explicitly say the site is ready to go live. Leave it as the last manual step, and tell me clearly when everything else is done and that constant is the only thing standing between this and public.
```

---

## Open items (not blocking, revisit later)

- Final font pairing — you mentioned having fonts in mind but not confirmed; Phase 1 uses placeholders so this swaps in easily.
- Final hero line — left as a draft-and-pick TODO in Phase 2 rather than guessed at now.
- Actual photo files and captions — you'll drop these into `public/photos/` and `photos.json` yourself once phases 1-4 are built.
