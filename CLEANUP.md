# CLEANUP.md — Repo Audit

## Keep
- `.git/` — version history
- `.gitignore` — will be updated
- `package.json` — will be rewritten (new deps, scripts)
- `public/favicon.svg` — favicon for the new site
- `plan.md` — this rebuild plan

## Delete
- `dist/` — old build output (gitignored, will be regenerated)
- `src/App.jsx` — React app shell, not needed
- `src/main.jsx` — React entry point, replaced by vanilla `src/main.js`
- `src/index.css` — old Tailwind+theme config, replaced by new CSS files
- `src/assets/` — `hero.png`, `react.svg`, `vite.svg` — unused assets
- `src/components/` — all React components (`Footer.jsx`, `Layout.jsx`, `Navbar.jsx`, `WIPBanner.jsx`, `Citation.jsx`)
- `src/pages/` — all React page components (About, Contact, FAQ, Home, Services, Work, NotFound, etc.)
- `public/data/` — old JSON files (experience, education, faq, playground, projects, publications, services) — replaced by `src/data/`
- `public/icons.svg` — old icon sprite
- `index.html` (root) — will be rewritten from scratch
- `vite.config.js` — will be rewritten (remove React plugin, add multi-page)
- `README.md` — boilerplate Vite+React readme, will be replaced
- `.oxlintrc.json` — React-specific linter config, no longer needed
- `package-lock.json` — will be regenerated after dependency changes

## Unsure
_(nothing — all old files are clearly from the React scaffold and are not needed)_
