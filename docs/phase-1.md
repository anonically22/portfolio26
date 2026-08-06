# Phase 1: Project Architecture & Setup

## Overview

Portfolio 26 is built on a scalable, data-driven architecture using React (JavaScript), Vite, Tailwind CSS, Framer Motion, and React Router DOM. The architecture emphasizes modularity, separation of concerns, and zero-route-change content updates.

---

## 1. Folder Structure

```
portfolio26/
├── docs/
│   └── phase-1.md
├── public/
│   └── photos/
│       ├── cover/
│       ├── street/
│       ├── landscape/
│       ├── travel/
│       └── misc/
├── src/
│   ├── animations/
│   │   ├── fade.js
│   │   ├── stagger.js
│   │   ├── page.js
│   │   └── index.js
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   └── SEO.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Container.jsx
│   │   │   └── Section.jsx
│   │   └── ui/
│   ├── content/
│   │   ├── projects/
│   │   │   ├── substrack.json
│   │   │   ├── quire.json
│   │   │   └── wellness.json
│   │   ├── research/
│   │   └── writings/
│   ├── data/
│   │   ├── site.json
│   │   ├── navigation.json
│   │   ├── socials.json
│   │   ├── projects.json
│   │   ├── research.json
│   │   └── writings.json
│   ├── hooks/
│   │   ├── useProject.js
│   │   └── usePhotos.js
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── lib/
│   │   └── contentLoader.js
│   ├── pages/
│   │   ├── Home/
│   │   │   └── index.jsx
│   │   ├── Project/
│   │   │   ├── ProjectsList.jsx
│   │   │   └── ProjectDetail.jsx
│   │   ├── Research/
│   │   │   └── index.jsx
│   │   ├── Contact/
│   │   │   └── index.jsx
│   │   └── NotFound/
│   │       └── index.jsx
│   ├── router/
│   │   └── routes.jsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── cn.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 2. Architectural Decisions

1. **JavaScript Only (No TypeScript)**: Clean standard ES modules leveraging Vite's instant HMR and dynamic import capabilities.
2. **Decoupled Data & Content Architecture**:
   - `src/data/projects.json` serves strictly as a lightweight index array containing metadata (`id`, `slug`, `title`, `featured`, `contentFile`).
   - Individual project details reside in isolated JSON files within `src/content/projects/` (`substrack.json`, `quire.json`, etc.).
   - Adding a new project requires **only** creating a JSON in `src/content/projects/` and adding one line to `src/data/projects.json`.
3. **Dynamic Content Loader (`src/lib/contentLoader.js`)**:
   - Utilizes Vite's `import.meta.glob` to eager-load and dynamic-merge content files at runtime without manual import statements or route additions.
4. **Photography Asset Auto-Detection (`src/hooks/usePhotos.js`)**:
   - Uses `import.meta.glob` targeting `/public/photos/**/*.{jpg,jpeg,png,webp,avif}` to automatically discover and categorize photos placed in `public/photos/` subfolders (`cover/`, `street/`, `landscape/`, `travel/`, `misc/`). Supports scaling from 10 to 100+ images without code changes.
5. **Centralized Motion System (`src/animations/`)**:
   - Isolated Framer Motion variant exports (`fade`, `stagger`, `page`) ready to power seamless, editorial micro-interactions in future phases.

---

## 3. Data Flow

```
[src/content/projects/*.json] ──┐
                                ├──> [src/lib/contentLoader.js] ──> [useProject hook] ──> [ProjectDetail Page]
[src/data/projects.json] ───────┘
```

1. **Page Load**: `ProjectDetail.jsx` extracts `:slug` parameter from the URL using React Router `useParams`.
2. **Hook Execution**: `useProject(slug)` invokes `getProjectBySlug(slug)` from `contentLoader.js`.
3. **Dynamic Resolution**: `contentLoader.js` locates the project entry in `projects.json`, grabs its corresponding `content` filename, reads the content via `import.meta.glob`, merges the data objects, and returns it to the component.

---

## 4. Routing Strategy

- **Declarative Router**: Powered by `react-router-dom` in `src/router/routes.jsx`.
- **Layout Persistence**: All primary views render inside `MainLayout.jsx` with shared header/footer slots.
- **Configured Routes**:
  - `/` → `Home`
  - `/projects` → `ProjectsList`
  - `/projects/:slug` → `ProjectDetail`
  - `/research` → `Research`
  - `/contact` → `Contact`
  - `*` → `NotFound` (404 fallback)

---

## 5. Future Phases Overview

- **Phase 2: Core Design System & Editorial Typography**: Colors, CSS custom properties, grid layouts, baseline typographic hierarchy.
- **Phase 3: Navigation & Global Layout**: Interactive navbar, drawer menu, responsive footer.
- **Phase 4: Section Components**: Hero, Featured Work grid, Experience timeline, Writing index.
- **Phase 5: Dynamic Gallery & Photography**: Lightbox, masonry layout powered by `usePhotos`.
- **Phase 6: Framer Motion Integration**: Page transitions, scroll-triggered reveals, micro-interactions.

---

## 6. Pending Tasks

- [ ] Execute `npm install` for project dependencies.
- [ ] Verify local dev server startup (`npm run dev`).
