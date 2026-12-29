// Awards section.
// `awards` = bilingual text; `awardCards` = image + logo + link, SAME ORDER as `awards`.
// To add an award: add a row to BOTH arrays in the same position.

export const awardCards = [
  { slug: 'runner-up', image: '/images/awards/runner-up/cover.webp', logo: '/images/logos/socials/rookies.svg', href: 'https://www.therookies.co/contests/269/results' },
  { slug: 'excellence', image: '/images/awards/excellence/cover.webp', logo: '/images/logos/socials/rookies.svg', href: 'https://www.therookies.co/entries/14772' },
] as const;

export const awards = {
  en: [
    {
      title: 'Runner Up — Career Opportunities, Realworld One',
      meta: 'The Rookie Awards 2022 · Game Development',
    },
    {
      title: 'Excellence Award & Finalist',
      meta: 'The Rookie Awards 2022 · Game Development',
    },
  ],
  zh: [
    {
      title: '亚军 — Career Opportunities · Realworld One',
      meta: 'The Rookie Awards 2022 · 游戏开发组',
    },
    {
      title: 'Excellence Award 与 Finalist',
      meta: 'The Rookie Awards 2022 · 游戏开发组',
    },
  ],
} as const;
