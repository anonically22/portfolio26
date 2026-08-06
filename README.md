# Portfolio 26

A timeless, editorial-style personal portfolio website. 

The goal of this project is to build a minimal, calm, intentional, and highly typographic personal website. The implementation focuses on being production-ready, modular, maintainable, and easily extensible over the next several years.

## Tech Stack

- **React JS** (Vanilla React, no TypeScript)
- **Tailwind CSS** for minimal, atomic styling
- **Framer Motion** for subtle and intentional animations
- **React Router DOM** for routing
- **JSON-based content architecture** (Data-driven approach avoiding hardcoded content)

## Design Philosophy

The aesthetic principles guiding the design are:
- Editorial
- Minimal
- Typography-first
- Whitespace-heavy
- Calm
- Premium
- Timeless

*Avoids glassmorphism, excessive gradients, neon colors, unnecessary animations, oversized shadows, and template-like UI.*

## Architecture

This project is structured for high scalability.

- **Content Architecture**: Everything possible (navigation, projects, research, social links, SEO, skills) is loaded from JSON.
- **Projects**: Each project is data-driven via a central `projects.json` mapping to individual JSON files inside `src/content/projects/`, ensuring the site naturally grows without needing route or component modifications.
- **Photography**: Prepared for handling an expanding gallery structurally within `public/photos/`.
- **Motion**: A dedicated `src/animations/` folder will act as the single source of truth for motion variants to maintain consistent and intentional animations.

## Getting Started

First, ensure you have the required dependencies installed:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Contributing Guidelines

- **No automated destructive actions:** Deletions, renaming, and overwrites of core files must be reviewed manually.
- **Dependency Management:** New dependencies should be evaluated. Keep the stack light and intentional.
- **Data-Driven:** When adding new content, prefer adding it to JSON data files rather than hardcoding it into components.

---
*Inspired by portfolios that value typography and whitespace. Built for scalability.*
