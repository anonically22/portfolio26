# portfolio26

Personal portfolio & specimen sheet for Anirbaan Sarkar (`anonically22`), built with Vite, Tailwind CSS v4, and vanilla JavaScript.

## Scripts

- `npm run dev` — runs `npm run photos` first, then starts the Vite dev server.
- `npm run build` — runs `npm run photos` first, then builds `dist/`.
- `npm run photos` — processes source photographs in `photography/` into `public/gallery/thumb/*.webp` (900px) and `public/gallery/full/*.webp` (2400px), strips EXIF/GPS metadata from outputs, and writes `src/generated/photos.json`.
- `npm run check-links` — validates section IDs, data URLs, and route links.

## Photography Source Library (`photography/`)

High-resolution original photographs in `photography/` can be large. Decide how to store them in Git before adding full-resolution DSLR/mirrorless exports:

- **Option A (Git LFS):** Track `photography/*.jpg` (and `.png`/`.webp`/`.tif`) with Git LFS so source originals travel with the repository without bloating Git history.
- **Option B (Keep out of Git):** Add `photography/*.jpg` to `.gitignore` and keep `photography/index.json` tracked, syncing source files via cloud storage / local backup while committing the generated `public/gallery/` WebP files or running `npm run photos` in CI.
