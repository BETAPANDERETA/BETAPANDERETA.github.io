# Architecture

How the portfolio is wired, so you can change it with confidence.

## Stack

- **Astro** — static site generator. No client framework; a little vanilla JS
  for the work filter, video playback and scroll reveals.
- **Bilingual** — every piece of text exists in `en` and `zh`. English is served
  at `/`, Chinese at `/zh/`.
- **GitHub Pages** — static hosting. A push to `main` builds and deploys.

## Folder map

```
public/                      Static assets, served as-is at the site root.
  images/
    logos/
      studios/               Studio logos (Stack marquee + experience hover).
      tools/                 Software logos (Stack marquee + project hover).
      socials/               Social / link icons (hero, talk links).
    work/                    Experience card photos.
    awards/<slug>/           Award card images.
    titles/<slug>/           Game cover + logo.
    talks/                   Talk thumbnails.
  projects/<slug>/           Per-project media: thumb, cover, gallery, clip.
  videos/                    Hero and highlight loop videos + posters.

src/
  data/                      ALL CONTENT. One file per topic (see below).
  components/
    sections/                One .astro per home-page section.
    HomePage.astro           Lists the sections in order. Nothing else.
    Header.astro, Footer.astro, MobileNav.astro   Chrome around the page.
    ProjectCard.astro        One card in the Work grid.
    ProjectDetail.astro      A project's /work/<slug> detail page body.
    ArtworkFrame.astro       Image frame helper.
  content/projects/          Project entries as Markdown (en/ and zh/).
  content.config.ts          Schema for a project entry (Astro content collection).
  layouts/BaseLayout.astro   HTML shell: head, SEO, header, footer.
  pages/                     Routes. index (home), work/[slug], experience/[slug], 404.
  i18n.ts                    UI strings (buttons, labels) in en + zh.
  styles/global.css          All styling.
  lib/urls.ts                withBase() helper for asset paths.

docs/                        This documentation.
```

## Data flow

```
src/data/<topic>.ts   ──▶   src/components/sections/<Topic>Section.astro   ──▶   HomePage.astro
   (content)                      (layout for that content)                    (order on the page)
```

- **Content** (titles, descriptions, links, image paths) lives in `src/data/`.
- **Layout** (how that content looks) lives in the matching section component.
- **Order** of sections lives in `HomePage.astro`.

Projects are the exception: each project is a Markdown file under
`src/content/projects/<locale>/<slug>.md`, validated by `content.config.ts`,
and rendered by `ProjectCard` (grid) and `ProjectDetail` (detail page).

## Home-page sections, in order

| Section | Component | Data |
|---|---|---|
| Hero | `HeroSection.astro` | inline in the component |
| Stack (logo marquees) | `StackSection.astro` | `data/logos.ts` |
| Experience | `ExperienceSection.astro` | `data/experience.ts` |
| Work (Portfolio grid) | `WorkSection.astro` | `content/projects/` |
| Featured Collaborations | `TitlesSection.astro` | `data/titles.ts` |
| Speaking and Teaching | `TalksSection.astro` | `data/talks.ts` |
| Awards | `AwardsSection.astro` | `data/awards.ts` |
| Press | `PressSection.astro` | `data/press.ts` |
| Contact | `ContactSection.astro` | `data/site.ts` |

`HomeScripts.astro` holds the page's client-side JS (filter, video, reveals,
year counter). It respects `prefers-reduced-motion`.

## UI strings (i18n)

Short interface words (button labels, section kickers) live in `src/i18n.ts`
under `ui.en` and `ui.zh`. Long content does NOT go here — it goes in `src/data/`.
A section reads a label with `copy.<key>`.

## Image and asset rules

- **Format:** `.webp` for photos, `.svg` for logos. Convert before committing.
- **Convert a jpg/png to webp** (ffmpeg):
  ```bash
  ffmpeg -y -i cover.jpg -vf "scale='min(1280,iw)':-1" -qscale 78 cover.webp
  ```
  Then delete the source file.
- **Sizes:** project thumb ≤ ~70 KB, cover ≤ ~200 KB, long side ≤ ~1600 px.
  Videos short and ≤ ~5 MB.
- **Never commit** raw Blender files, huge PNGs or uncompressed textures.
- A file at `public/images/x/y.webp` is referenced in code as `/images/x/y.webp`
  (drop the `public/`).

## Why it's modular

Each thing you add touches exactly one place:

- a studio logo → `data/logos.ts`
- an experience → `data/experience.ts`
- a game → `data/titles.ts`
- a talk → `data/talks.ts`
- an award → `data/awards.ts`
- a project → a folder + a Markdown file
- a whole new section → a file in `sections/` + a line in `HomePage.astro`

See [`CONTENT.md`](CONTENT.md) for the step-by-step recipes.
