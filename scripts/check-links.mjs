#!/usr/bin/env node

/**
 * check-links.mjs — verifies every link, anchor, and URL across the site.
 *
 * Checks:
 *  1. sections.json has all required section ids
 *  2. No empty or malformed URLs in any data file
 *  3. mailto: in links.json matches the profile email
 *  4. privacy.html exists
 *  5. index.html footer links to privacy.html
 *  6. No hardcoded URLs in HTML/JS source (outside data files)
 *  7. External URLs are reachable (warnings, not failures)
 */

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DATA_DIR = join(ROOT, 'src', 'data');
const SRC_DIR = join(ROOT, 'src');

let passed = 0;
let failed = 0;
let warned = 0;
const results = [];

function pass(check) { results.push({ s: 'PASS', check }); passed++; }
function fail(check) { results.push({ s: 'FAIL', check }); failed++; }
function warn(check) { results.push({ s: 'WARN', check }); warned++; }

function readJSON(name) {
  const p = join(DATA_DIR, `${name}.json`);
  return JSON.parse(readFileSync(p, 'utf-8'));
}

// ── 1. Load core data ──────────────────────────────────────────────────────

const sections     = readJSON('sections');
const profile      = readJSON('profile');
const links        = readJSON('links');
const projects     = readJSON('projects');
const publications = readJSON('publications');

// ── 2. Required section ids ────────────────────────────────────────────────

const sectionIds = new Set(sections.map(s => s.id));
const required = ['home', 'work', 'what-i-do', 'about', 'research', 'photography', 'contact'];

for (const id of required) {
  sectionIds.has(id)
    ? pass(`Section "${id}" in sections.json`)
    : fail(`Section "${id}" MISSING from sections.json`);
}

// ── 3. URL validation in data files ────────────────────────────────────────

function collectURLs(data, source) {
  const urls = [];
  const walk = (obj, path) => {
    if (obj == null) return;
    if (typeof obj === 'string' && (obj.startsWith('http') || obj.startsWith('mailto:'))) {
      urls.push({ url: obj, field: path, source });
    } else if (Array.isArray(obj)) {
      obj.forEach((v, i) => walk(v, `${path}[${i}]`));
    } else if (typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) walk(v, path ? `${path}.${k}` : k);
    }
  };
  walk(data, '');
  return urls;
}

const allURLs = [
  ...collectURLs(links, 'links.json'),
  ...collectURLs(projects, 'projects.json'),
  ...collectURLs(publications, 'publications.json'),
];

for (const { url, field, source } of allURLs) {
  if (!url || url.trim() === '') {
    fail(`Empty URL: ${source} → ${field}`);
  } else {
    try { new URL(url); pass(`Valid URL: ${source} → ${field}`); }
    catch { fail(`Malformed URL: ${source} → ${field} = "${url}"`); }
  }
}

// ── 4. Email consistency ───────────────────────────────────────────────────

const profileEmail = profile.email;
const linksEmail = (links.email || '').replace('mailto:', '');

profileEmail === linksEmail
  ? pass('Email matches: profile.json ↔ links.json')
  : fail(`Email mismatch: profile "${profileEmail}" ≠ links "${linksEmail}"`);

// ── 5. privacy.html exists ─────────────────────────────────────────────────

existsSync(join(ROOT, 'privacy.html'))
  ? pass('privacy.html exists')
  : fail('privacy.html is MISSING');

// ── 6. Footer links to privacy.html ────────────────────────────────────────

const indexHTML = readFileSync(join(ROOT, 'index.html'), 'utf-8');

indexHTML.includes('/privacy.html')
  ? pass('index.html has link to /privacy.html')
  : fail('index.html MISSING link to /privacy.html');

// ── 7. Hardcoded URL scan ──────────────────────────────────────────────────

const allowedURLs = new Set([
  links.site,
  `${links.site}/og-image.png`,
  links.linkedin,
  links.github,
  links.twitter,
  links.email,
]);

function scanFile(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const urlRe = /https?:\/\/[^\s"'`<>)]+/g;
  const matches = content.match(urlRe) || [];
  const rel = filePath.split(ROOT + sep)[1] || filePath;

  const flagged = matches.filter(u =>
    !allowedURLs.has(u) &&
    !u.startsWith('https://schema.org') &&
    !u.startsWith('http://www.w3.org/2000/svg') &&
    !u.startsWith('https://fonts.googleapis.com') &&
    !u.startsWith('https://fonts.gstatic.com') &&
    !u.includes('vite.dev'),
  );

  if (flagged.length === 0) {
    pass(`No unexpected URLs in ${rel}`);
  } else {
    for (const u of flagged) warn(`Hardcoded URL in ${rel}: ${u}`);
  }

  // Also check mailto: links match profile email
  const mailtos = content.match(/mailto:[^\s"'<>]+/g) || [];
  for (const m of mailtos) {
    const addr = m.replace('mailto:', '');
    if (addr !== profileEmail) {
      fail(`Mismatched mailto in ${rel}: ${m} (expected ${profileEmail})`);
    }
  }
}

// Scan HTML files at root
for (const f of ['index.html', 'privacy.html']) {
  const p = join(ROOT, f);
  if (existsSync(p)) scanFile(p);
}

// Scan JS files in src/ (not data/)
function walkDir(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'data' && entry.name !== 'node_modules') walkDir(full);
    } else if (entry.name.endsWith('.js')) {
      scanFile(full);
    }
  }
}
walkDir(SRC_DIR);

// ── 8. External URL reachability ───────────────────────────────────────────

const externalURLs = [...new Set(allURLs.filter(u => u.url.startsWith('http')).map(u => u.url))];

for (const url of externalURLs) {
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      res = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(8000) });
    }
    if (res.ok || (res.status >= 300 && res.status < 400)) {
      pass(`Reachable: ${url} (${res.status})`);
    } else {
      warn(`HTTP ${res.status}: ${url}`);
    }
  } catch (e) {
    warn(`Unreachable: ${url} (${e.message})`);
  }
}

// ── Results ────────────────────────────────────────────────────────────────

console.log('\n' + '═'.repeat(64));
console.log(' LINK CHECK RESULTS');
console.log('═'.repeat(64));
for (const r of results) {
  const icon = r.s === 'PASS' ? '✓' : r.s === 'FAIL' ? '✗' : '⚠';
  console.log(` ${icon} [${r.s}] ${r.check}`);
}
console.log('═'.repeat(64));
console.log(` PASS: ${passed}   FAIL: ${failed}   WARN: ${warned}`);

if (failed > 0) {
  console.log('\n ❌  Check FAILED.\n');
  process.exit(1);
} else {
  console.log('\n ✅  All checks passed.\n');
}
