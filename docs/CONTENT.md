# Adding content

Step-by-step recipes. Every text is bilingual: add it in BOTH `en` and `zh`.
After any change, run `npm run check` and `npm run build`.

---

## Add a project (Work grid)

1. Make the folder `public/projects/<slug>/` and add images:
   - `cover.webp` (large), `thumb.webp` (grid), optional `01.webp`… gallery,
     optional `clip.mp4`.
   - `<slug>` is lowercase with dashes, e.g. `space-station-room`.
2. Create `src/content/projects/en/<slug>.md` and `src/content/projects/zh/<slug>.md`.
   Copy an existing file and fill the front-matter. Required fields:
   `title, summary, slug, locale, categories ([props] or [environments]),
   image, imageAlt, engine, polycount, textures, software, yearClient,
   artstation, order`. Optional: `thumb, cover, gallery, video, fab, press,
   featured, lead`.
3. The `software` field drives the tool icons on hover (matched by name to
   `data/logos.ts` → `toolLogos`).

The schema is enforced by `src/content.config.ts`; a missing required field
fails the build with a clear message.

---

## Add an experience

Edit `src/data/experience.ts`, add one card to `experienceCards` (newest first):

```ts
{
  slug: 'studio-name', role: 'Role', studio: 'Studio',
  location: 'City, Country', dates: 'Mon YYYY – Mon YYYY',
  image: '/images/work/studio-name.webp',
  logo: '/images/logos/studios/studio-name.svg',   // OR logos: [ ... ] for several
  summary: 'What you did there.',
}
```

Put the photo in `public/images/work/`, the logo in
`public/images/logos/studios/`. The card links to `/experience/<slug>`
(a placeholder detail page is generated automatically).

The long bilingual role text lives in the same file under `experience.en` /
`experience.zh` (used by the detail page).

---

## Add a game (Featured Collaborations)

Edit `src/data/titles.ts`. Add ONE row to BOTH arrays, at the SAME position:

```ts
// in shipped.en  AND  shipped.zh
{ title: 'Game', meta: 'Studio · Platform', detail: 'What you did.', href: 'https://...' },

// in shippedMedia (same index)
{ slug: 'game', image: '/images/titles/game/cover.webp', logo: '/images/titles/game/logo.svg' },
```

Add `cover.webp` and `logo.svg` under `public/images/titles/<slug>/`.
The whole card links to `href`; the logo shows on image hover.

---

## Add a talk (Speaking and Teaching)

Edit `src/data/talks.ts`, add an entry to `talks.en` and `talks.zh`:

```ts
{
  kicker: 'Event · Place · Year',
  image: '/images/talks/<file>.webp',
  month: '', year: '',            // kept for data, not rendered
  title: 'Talk title',
  body: 'Short description.',
  links: [ { label: 'YouTube', href: 'https://...' }, { label: 'Course', href: '...' } ],
}
```

Link icons are chosen by label automatically: YouTube, Bilibili, Course, else a
generic web icon (icons live in `public/images/logos/socials/`). The card links
to the YouTube link if present, otherwise the first link.

---

## Add an award

Edit `src/data/awards.ts`. Add ONE row to BOTH arrays, SAME position:

```ts
// in awards.en  AND  awards.zh
{ title: 'Award name', meta: 'Event · Category' },

// in awardCards (same index)
{ slug: 'award', image: '/images/awards/award/cover.webp',
  logo: '/images/logos/socials/rookies.svg', href: 'https://...' },
```

Add `cover.webp` under `public/images/awards/<slug>/`.

---

## Add a press item

Edit `src/data/press.ts`, add to `press.en` and `press.zh`:

```ts
{ outlet: 'Outlet', title: 'Headline', href: 'https://...', note: 'One line.' }
```

---

## Add a brand-new section

1. Create the content file: `src/data/<topic>.ts`.
2. Create the component: `src/components/sections/<Topic>Section.astro`.
   It takes `locale`, reads from `src/data/<topic>.ts`, and renders a
   `<section class="band" id="<topic>">`. Copy an existing section as a
   starting point.
3. Add it to `src/components/HomePage.astro`:
   - import it at the top,
   - drop `<TopicSection locale={locale} />` where you want it in the order.
4. If it needs new UI labels, add them to `src/i18n.ts` under `ui.en` / `ui.zh`.

That's it. The section appears in the chosen order on the home page.

---

## Reorder sections

Move the matching line in `src/components/HomePage.astro`. Nothing else.
