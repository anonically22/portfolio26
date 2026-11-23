# plan.md: Portfolio Rebuild (Anirbaan Sarkar)

This is a restart. Build one site that carries both identities ("anirbaan", the professional, and "anonically22", the creative/dev alias). This plan covers **structure and content only**. Visual design, animations (including ASCII) and the final look come later, so keep styling neutral and swappable.

---

## 0. Working rules (read first)

1. **Handle everything yourself except major commands.** You create, edit, move and delete files, run small local scripts (such as the link checker), and search the repo on your own, without asking.
2. **Major commands are run by the user.** These are: installing or removing dependencies (`npm install` and similar), any `git` command, starting the dev server, building or previewing, and anything that deploys or touches the network or the machine outside the project folder. Print them in a block titled `RUN THESE` with a one-line reason per command, then stop and wait for the user to confirm before continuing. Batch them: one `RUN THESE` block per phase at most.
3. Do not invent content. Everything shown on the site comes from Section 5 of this file. If something is missing, leave a `TODO:` marker in the data file and list it in Section 9.
4. Keep content and presentation separate: all copy lives in `src/data/*.json`, all colours/type/spacing live in `src/styles/tokens.css`. The redesign should only need to touch markup, CSS and motion.
5. After each phase, tick the boxes below and give the user a 3-line summary. No long recaps.

---

## 1. Goal and scope

- One site, one page (`index.html`) plus one legal page (`privacy.html`).
- Sections on the page: Home, About, Experience, Education, Projects, Publications, Skills and Certifications, Hobbies, Contact, plus a footer.
- Must comply with India's DPDP Act, 2023 and DPDP Rules, 2025 (Section 6).
- All links refreshed (Section 7).
- Deployed on Vercel.

**Out of scope for now:** the visual redesign, animations/ASCII art, Services section, FAQ section, blog.

---

## 2. Stack

Vite + vanilla JavaScript (ES modules) + Tailwind CSS + Motion (motion.dev, install it but do not use it yet). No React, no UI framework.

- If the existing repo already has Tailwind v3 configured and working, keep it. Otherwise use Tailwind v4 with the `@tailwindcss/vite` plugin.
- Vite multi-page setup with two inputs: `index.html` and `privacy.html`.
- No third-party requests on first load: no CDN scripts, no Google Fonts, no embeds. Use system fonts for now; fonts will be self-hosted later.

---

## 3. Phase 0: Clean the project

- [ ] Audit the repo. Write `CLEANUP.md` with three lists: **Keep**, **Delete**, **Unsure**.
- [ ] Keep only what the new structure uses. Always keep: `.git`, `.gitignore`, `package.json` (rewrite scripts and dependencies as needed), `vercel.json` if present, `LICENSE` if present, `public/favicon*`.
- [ ] Anything from the old build (old components, unused assets, old planning docs, leftover scaffolds for the separate second site, unused dependencies) goes in **Delete**.
- [ ] Show the user `CLEANUP.md` and wait for approval of the **Unsure** list only. Delete everything on the **Delete** list yourself once the snapshot below has been confirmed by the user.
- [ ] First output a `RUN THESE` block so the user can snapshot the old state before anything is removed:
  - `git checkout -b rebuild`
  - `git add -A && git commit -m "snapshot before rebuild"`

---

## 4. Phase 1: Structure

Target layout:

```
/
├─ index.html
├─ privacy.html
├─ vite.config.js            (multi-page inputs)
├─ vercel.json               (see Section 7)
├─ package.json
├─ public/
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ og-image.png           (placeholder, TODO)
└─ src/
   ├─ main.js                (entry: loads data, renders, inits consent + nav)
   ├─ styles/
   │  ├─ tokens.css          (CSS variables only: colour, type, spacing; neutral placeholders)
   │  ├─ base.css            (reset, element defaults)
   │  └─ index.css           (Tailwind import + section styles)
   ├─ data/
   │  ├─ sections.json       (single source for section ids, labels and order; drives nav and rendering)
   │  ├─ profile.json
   │  ├─ experience.json
   │  ├─ education.json
   │  ├─ projects.json
   │  ├─ publications.json
   │  ├─ skills.json
   │  ├─ hobbies.json
   │  └─ links.json
   └─ js/
      ├─ render.js           (one function per section: data in, DOM out)
      ├─ nav.js              (section anchors, active state)
      ├─ consent.js          (Section 6)
      └─ analytics.js        (Section 6; loads only after consent)

scripts/
└─ check-links.mjs           (Section 7; run by you, not the user)
```

**Structure and logic requirements**
- [ ] `sections.json` is the only place that lists sections. Nav links, section ids and render order are all generated from it, so an anchor can never point at a section that does not exist.
- [ ] Every URL on the site comes from `links.json`, `projects.json` or `publications.json`. No URL is hardcoded in `index.html`, `privacy.html` or any JS file except the canonical URL in the meta tags (and that one is also read from `links.json` by the check script).
- [ ] `render.js` functions are small and pure: data in, DOM out, no cross-section dependencies. A missing optional field (for example no repo link) skips that element instead of rendering a broken one.
- [ ] If a JSON file fails to load or a required field is missing, log one clear console error naming the file and field, and render the rest of the page.
- [ ] One shared helper builds external links (`target="_blank"`, `rel="noopener noreferrer"`) so none are written by hand.
- [ ] No dead code, no unused dependencies, no commented-out blocks left behind.

Checklist:
- [ ] Semantic HTML: one `<h1>`, `<header>`, `<main>` with one `<section id="...">` per section, `<footer>`.
- [ ] Section ids: `home`, `about`, `experience`, `education`, `projects`, `publications`, `skills`, `hobbies`, `contact`.
- [ ] Every section renders from its JSON file. Add a minimal `<noscript>` fallback with name, role and email.
- [ ] Responsive, keyboard-navigable, visible focus states, `prefers-reduced-motion` respected (nothing animates yet, but set the base rule).
- [ ] Neutral styling only: readable type, a simple column, no decorative design. Do not carry over the old palette or layout.
- [ ] Footer contains: Privacy link, "Cookie settings" button, copyright line.
- [ ] Then output a `RUN THESE` block for installs and the dev server, and wait.

---

## 5. Phase 2: Content (source of truth)

Sources: the user's law-focused CV, the tech CV and the LinkedIn export. Where they conflict, the law-focused CV wins. **Do not publish the phone number anywhere on the site.**

### profile.json
```json
{
  "name": "Anirbaan Sarkar",
  "handles": ["anirbaan", "anonically22"],
  "headline": "LL.B. (IPR) at RGSOIPL, IIT Kharagpur. Building at the intersection of product, AI and intellectual property.",
  "location": "Kolkata, India",
  "email": "anirbaandsarkar@gmail.com",
  "summary": "First-year LL.B. student at Rajiv Gandhi School of Intellectual Property Law, IIT Kharagpur, focused on intellectual property, technology, and data protection law. A B.Tech in Computer Science, with work across design, system architecture, AI/ML, and cybersecurity. IP internship at the Office of the CGPDTM and a published book chapter on the DPDP Act, 2023.",
  "about": "Before law, I graduated in Computer Science Engineering and spent my time building software, conducting AI research, publishing academic work, and designing digital products. That technical foundation shapes how I approach technology law: not only from a legal perspective, but from the viewpoint of someone who has designed, built, and researched modern software systems. Always open to connecting with like-minded folks in the tech and legal ecosystem."
}
```

### experience.json (newest first)
1. **IP Intern**, Office of the Controller General of Patents, Designs & Trade Marks (O/o CGPDTM), Kolkata, WB. Jan 2026 to Feb 2026.
   - Selected through a competitive process for the official internship program of the Indian IP Office.
   - Gained hands-on exposure to IP law in practice, including patent classification and trademark analysis.
   - Prepared academic research documentation on patent and trademark filings, contributing to a structured analysis of the patent and trademark frameworks.
2. **AI/ML Research Intern**, Leonard Corporate Solutions Pvt Ltd, Mumbai, MH (Remote). Nov 2025 to Jan 2026.
   - Worked with the R&D team on applied AI research, building and evaluating machine learning models end-to-end on structured datasets.
   - Handled proprietary models and organizational data under strict confidentiality obligations.

### education.json
1. LL.B. (3-Year Program), 1st Year. Rajiv Gandhi School of Intellectual Property Law, IIT Kharagpur, Kharagpur, WB. 2026 to 2029.
2. B.Tech in Computer Science. Techno India University, Kolkata, WB. 2022 to 2026. Coursework: Machine Learning, Deep Learning, Algorithms, Cloud Computing, Networking, Operating Systems. Research: Cryptographic Forgery Detection in Threshold Key Negotiation (supervised by Dr. Anindya Kumar Biswas).
3. Class 12, CBSE. Khalsa Model Sr Sec School, Kolkata, WB. 2022.
4. Class 10, CBSE. St. Aloysius Sr Sec School, Jabalpur, MP. 2020.

### projects.json
1. **SubsTrack**: Personal Finance and Subscription Intelligence. React, Vite, Supabase, Tailwind CSS, Framer Motion. Live: https://subs-track-one.vercel.app | Repo: https://github.com/anonically22/SubsTrack
   - Full-stack finance platform with a real-time subscription ledger, behavioural spending analytics and automated pattern detection; Supabase backend with Row-Level Security.
   - Shipped as a PWA with home-screen install; versioned release pipeline (v1.0 to v1.3), modular Vite build, synchronized light/dark theme engine.
2. **Workbench**: Browser-Based UI/Dev Toolkit. React, Vite, Tailwind CSS v4, React Router v6. Live: https://workbench-nine.vercel.app | Repo: https://github.com/anonically22/workbench
   - 50+ tools for UI/UX designers and frontend developers covering colour, layout, image processing and developer utilities.
   - Lazy-loaded route architecture; local-first, all tools run 100% client-side with no server calls or user tracking.
3. **Second Look**: AI-Powered Component Audit Platform. React 18, Tailwind CSS, Supabase, Vercel Functions, OpenRouter API. Live: https://secondlook-two.vercel.app | Repo: https://github.com/anonically22/secondlook
   - Detects design drift, duplicated components, hierarchy failures, spacing inconsistencies and accessibility issues across digital products.
   - Hybrid audit pipeline: DOM crawling, component detection, heuristic scoring and AI-powered analysis producing structured audit reports.

### publications.json (newest first)
1. **Data Handlers and Digital Rights: A Critical Study of the DPDP Act, 2023.** 2026. Book chapter in *Justice, Rights and Governance: Contemporary Legal Issues in India*, eds. Dr. Ritu and Dr. Sushila, Jus Scriptum Law Books, Gwalior. ISBN 978-81-687078-7-0. Doctrinal analysis of India's data protection framework under the DPDP Act, 2023 and DPDP Rules, 2025, examining how it balances individual privacy against State and industry interests.
2. **Secure Key Association, Forger Identification and Dealer Forgery Detection for a (t,n) Threshold Setup.** IEEE REACS 2025, Gwalior, India. DOI: 10.1109/REACS67479.2025.11413338 (link: https://doi.org/10.1109/REACS67479.2025.11413338). Peer-reviewed research on forgery detection in threshold secret sharing and secure key negotiation; advised by Dr. Anindya Kumar Biswas.
3. **Fundamentals of Intellectual Property Rights and Higher Education.** 2024. Book chapter in *Academic Integrity*, ed. Dr. Sambhu Nath Halder, Shimurali Sachinandan College of Education.
4. **Advanced Cyber Security Threat Detection and Mitigation Strategies.** Ongoing, 2025. Supervised by Dr. Anindya Kumar Biswas. (Appears only on the tech CV; keep it but add `"confirm": true` in the JSON and list it in Section 9.)

### skills.json
- Technical strengths: AI/ML, data analysis, cybersecurity, system design, UI/UX.
- Languages: Python, Java, C++, JavaScript, SQL.
- Frameworks and libraries: React, Node.js, TensorFlow, Pandas, Framer Motion.
- Tools and platforms: Git, AWS, PostgreSQL, Supabase, Vercel, Vite.
- Domains: Machine Learning, Deep Learning, Data Analysis, Full-Stack Development, Cryptographic Security, IP Law, IT Law.
- Certifications: Oracle, Certified Data Science Professional (Cloud Infrastructure), 2025. IBM, Exploratory Data Analysis for Machine Learning, 2026.

### hobbies.json
Photography, cycling, video and photo editing. Copy is not written yet: add `"copy": "TODO"` per item and render only the titles.

### links.json
See Section 7.

### Contact section
Heading, one line of text, and a single `mailto:` link to the email above. No form, no phone number.

---

## 6. Phase 3: DPDP Act compliance

The site's data touchpoints are (a) analytics cookies and (b) emails sent via `mailto:`. Design around that.

**Consent banner (`consent.js`)**
- [ ] On first visit, show a banner: short plain-language text, **Accept** and **Decline** buttons of equal visual weight, link to `/privacy.html`. No pre-ticked options, no dark patterns.
- [ ] Store the choice in `localStorage` under `consent.v1` as `{ analytics: boolean, ts: ISO string, version: 1 }`.
- [ ] Footer "Cookie settings" button reopens the banner so consent can be withdrawn as easily as it was given.
- [ ] Declining must leave the site fully usable.

**Analytics (`analytics.js`)**
- [ ] Export `loadAnalytics()` and `unloadAnalytics()`. `loadAnalytics()` is called **only** after Accept (and on later visits if consent is stored as true). Nothing analytics-related runs, loads or sets cookies before that.
- [ ] Provider is not chosen yet: leave a stub with a `TODO: provider` comment and a single config constant. Do not add any real tracking script.
- [ ] On withdrawal, call `unloadAnalytics()`: stop sending events, remove the injected script and clear the provider's cookies where possible.

**No other third-party calls:** no external fonts, scripts, embeds or pixels on page load.

**`privacy.html`** (plain-language notice, marked "Draft, last updated {date}"). It must cover:
- [ ] Who is responsible: Anirbaan Sarkar, with contact email.
- [ ] What is processed and why: analytics data (only if you accept), and emails you choose to send (opened in your own mail client; the site itself collects nothing from the contact link).
- [ ] Purposes: understanding site usage; replying to messages.
- [ ] Retention: `TODO: user to confirm retention period`.
- [ ] Your rights under the DPDP Act: access, correction, erasure, withdrawal of consent, grievance redressal, and nomination.
- [ ] How to withdraw consent (Cookie settings link) and how to raise a grievance (email).
- [ ] Right to complain to the Data Protection Board of India after approaching the grievance contact first.
- [ ] Statement that the site is not directed at children.
- [ ] A line that the notice is available in English (translations can be added later).

The user will review the legal wording himself; do not add disclaimers beyond the "Draft" label.

---

## 7. Phase 4: Links and basics

`links.json`:
```json
{
  "email": "mailto:anirbaandsarkar@gmail.com",
  "linkedin": "https://www.linkedin.com/in/anirbaansarkar",
  "github": "https://github.com/anonically22",
  "site": "https://anirbaansarkar.vercel.app"
}
```
- [ ] All external links: `target="_blank"` with `rel="noopener noreferrer"`.
- [ ] Write `scripts/check-links.mjs` and run it yourself after every phase. It must fail loudly on: an internal `#anchor` with no matching section id, a nav entry with no section, a malformed or empty URL in any data file, a `mailto:` that does not match the profile email, a URL hardcoded outside the data files, and a missing `privacy.html` link in the footer. It should also try each external URL (HEAD, falling back to GET) and report non-2xx/3xx results as warnings, not failures, since some sites block bots. Print a short pass/fail table.
- [ ] No links to the old separate second site anywhere. The old address is `TODO: user to provide` and should redirect to the new site via `vercel.json` once known (301). Leave a commented example in `vercel.json`.
- [ ] `<title>`, meta description, canonical URL, Open Graph and Twitter tags using the profile data.
- [ ] `robots.txt`, favicon, `lang="en"`.
- [ ] Add a JSON-LD `Person` block (name, URL, sameAs for LinkedIn and GitHub, alumniOf). Include `jobTitle` only if the user confirms the wording.

---

## 8. Phase 5: Verify

- [ ] Run `scripts/check-links.mjs` yourself and fix everything it flags.
- [ ] Output a `RUN THESE` block for `build` and `preview` (major commands), then wait.
- [ ] With a fresh browser profile: confirm no analytics requests, no cookies set and no third-party requests before clicking Accept.
- [ ] Decline leaves everything working. Cookie settings reopens the banner and withdrawal stops analytics.
- [ ] Every link in `links.json` and `projects.json` resolves.
- [ ] Layout holds at 360px, 768px and 1280px widths. Tab order and focus are sensible.
- [ ] No leftover files from the old project. Report the final file tree to the user.

---

## 9. Open items for the user

- Analytics provider choice, or a cookieless alternative.
- Retention period for the privacy notice.
- Old second-site URL for the redirect.
- Confirm "Advanced Cyber Security Threat Detection" is still ongoing and should be listed.
- Hobbies copy.
- Services and FAQ content (deferred; not built in this pass).
- OG image.
- Visual design, animations and ASCII work (next pass).