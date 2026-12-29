# 3D Professional Portfolio

A bilingual portfolio website for a 3D game artist, showcasing shipped game
collaborations, studio experience, talks and awards. Fast, static, and built to
be easy to extend.

Live: https://betapandereta.github.io/

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-18%2B-5FA04E?logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-EN%20%2F%20ZH-0A7E8C)

## Tech stack

| Area | Tech |
|---|---|
| Framework | [Astro](https://astro.build/) — static site, zero client framework |
| Language | TypeScript |
| Content | Astro content collections (Markdown) + typed data files |
| Styling | Plain CSS (`src/styles/global.css`) |
| Interactivity | A little vanilla JS (filter, video, scroll reveals) |
| Languages | English (`/`) and Simplified Chinese (`/zh/`) |
| Hosting | GitHub Pages (auto-deploy on push to `main`) |

## Requirements

- **Node.js 18+** and **npm** (ships with Node).
- Optional, only to re-encode images to `.webp`: **ffmpeg**.

## Install and run

```bash
npm install        # install dependencies (run once, or after pulling changes)
npm run dev        # start the local dev server
npm run check      # type-check (astro check)
npm run build      # production build into dist/
npm run preview    # serve the already-built site from dist/
```

`npm install` pulls everything needed to modify the project. The only
dependencies are Astro and its `@astrojs/mdx` integration; the rest are dev
tools (TypeScript, `@astrojs/check`, Node types).

### Preview your changes locally

After `npm run dev`, open **http://localhost:4321/** in your browser. That is
the English site. For the Chinese site, open **http://localhost:4321/zh/**.

The dev server reloads on save, so editing a file in `src/` updates the browser
right away. Stop the server with `Ctrl + C`.

> On Windows PowerShell, if `npm` is blocked by the execution policy, run
> `npm.cmd run dev` instead of `npm run dev`.

## Deploy to the web

Deployment is automatic. The steps to publish a change:

```bash
git add -A
git commit -m "your message"
git push origin main
```

That push triggers `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages. In about 1–2 minutes the change is live at
**https://betapandereta.github.io/**.

You can watch the run under the repo's **Actions** tab; a green check means it
deployed. There is no manual build or upload step.

## How it works, in one paragraph

The home page is a stack of **sections**. Each section is one `.astro`
component in `src/components/sections/` that reads its content from one **data
file** in `src/data/`. `src/components/HomePage.astro` just lists the sections
in order. So: text lives in `src/data/`, layout lives in
`src/components/sections/`, and the order lives in `HomePage.astro`.

## Documentation

- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — folder map, how the site is
  wired, data flow, the section list, and image/asset rules.
- **[docs/CONTENT.md](docs/CONTENT.md)** — step-by-step recipes to add a project,
  experience, game, talk, award or press item, and how to add a brand-new section.


