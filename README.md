# Leonardo Betancur Díaz · BETA — Portfolio

Personal portfolio for 3D Artist Leonardo Betancur Díaz (`beta3dart`), specialized
in video games and beyond-games experiences. Built with [Astro](https://astro.build/),
bilingual (English `/`, Simplified Chinese `/zh/`), deployed to GitHub Pages.

Live: https://betapandereta.github.io/

## Quick start

```bash
npm install
npm run dev        # local preview at http://localhost:4321
npm run check      # type-check (astro check)
npm run build      # production build into dist/
npm run preview    # serve the built site
```

Images are converted to `.webp` before committing. See
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the image rules.

## How it works, in one paragraph

The home page is a stack of **sections**. Each section is one `.astro`
component in `src/components/sections/` that reads its content from one **data
file** in `src/data/`. `src/components/HomePage.astro` just lists the sections
in order. So: text lives in `src/data/`, layout lives in `src/components/sections/`,
and the order lives in `HomePage.astro`.

## Full documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — folder map, how the site is
  wired, data flow, image and asset rules.
- [`docs/CONTENT.md`](docs/CONTENT.md) — how to add a project, an experience, a
  game, a talk, an award, a press item; and how to add a brand-new section.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml` (GitHub's official Pages
actions) and publishes the site. No manual step.
