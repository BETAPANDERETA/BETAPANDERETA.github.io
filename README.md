# Leonardo Betancur Díaz · BETA

Static portfolio for 3D Environment, Prop, and Helmet Artist Leonardo Betancur Díaz (`beta3dart`). Built with Astro for GitHub Pages at [https://betapandereta.github.io/](https://betapandereta.github.io/). The portfolio lists all 19 public ArtStation projects in the same order as ArtStation.

- English: `/`
- Simplified Chinese: `/zh/`
- Spanish (`/es/`) can be added later by extending `src/i18n.ts` and `src/content/projects/`.

## Local development

```bash
npm install
npm run check
npm run build
npm run preview
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml` with GitHub’s official Pages actions. Enable **Settings → Pages → GitHub Actions** on `BETAPANDERETA/BETAPANDERETA.github.io`.

Artwork is stored locally in `public/images/projects/` so the site does not hotlink ArtStation.
