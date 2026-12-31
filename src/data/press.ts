// Press & Features section.
// `press` = bilingual text (outlet, title, year). `pressCards` = image + optional
// link, SAME ORDER as `press`. A card with no `href` is not clickable (Lady Maria).
// To add: add a row to BOTH arrays at the same position + a cover in
// public/images/press/<slug>/cover.webp.

export const pressCards = [
  { slug: 'tactical-girl', image: '/images/press/tactical-girl/cover.webp', logo: '/images/logos/socials/rookies.svg', href: 'https://www.therookies.co/projects/81038' },
  { slug: 'handless-girl', image: '/images/press/handless-girl/cover.webp', logo: '/images/logos/socials/renderhub.svg', href: 'https://www.renderhub.com/blog/the-handless-girl-and-her-mechanical-grace-in-gears-by-leonardo-betancur-d-az' },
  { slug: 'scifi-environment-ue5', image: '/images/press/scifi-environment-ue5/cover.webp', logo: '/images/logos/socials/80lv.svg', href: 'https://80.lv/articles/creating-a-realistic-sci-fi-environment-with-substance-painter-and-ue5' },
  { slug: 'nokia-handheld', image: '/images/press/nokia-handheld/cover.webp', logo: '/images/logos/socials/80lv.svg', href: 'https://80.lv/articles/artist-imagined-most-famous-nokia-phone-as-handheld' },
  { slug: 'lady-maria', image: '/images/press/lady-maria/cover.webp', logo: '/images/logos/socials/renderout.svg', href: '' },
  { slug: 'scifi-hangar', image: '/images/press/scifi-hangar/cover.webp', logo: '/images/logos/socials/GameArtist.svg', href: 'https://gamesartist.co.uk/hangar-environment-breakdown-leonardo-betancur/' },
] as const;

export const press = {
  en: [
    { outlet: 'The Rookies', title: 'Tactical Girl — Concept made fully in Blender', year: '2025' },
    { outlet: 'RenderHub', title: 'The Handless Girl and Her Mechanical Grace in Gears', year: '2025' },
    { outlet: '80 Level', title: 'Creating a Realistic Sci-Fi Environment with Substance Painter and UE5', year: '2022' },
    { outlet: '80 Level', title: 'Artist Imagined Most Famous Nokia Phone as Handheld', year: '2024' },
    { outlet: 'Renderout!', title: 'Lady María Fan Art made in Blender', year: '2025' },
    { outlet: 'Games Artist UK', title: 'REVOVER: Sci-Fi Hangar — 3D Environment Breakdown', year: '2021' },
  ],
  zh: [
    { outlet: 'The Rookies', title: 'Tactical Girl — 完全在 Blender 中制作的概念', year: '2025' },
    { outlet: 'RenderHub', title: 'The Handless Girl 与她的机械之美', year: '2025' },
    { outlet: '80 Level', title: '用 Substance Painter 与 UE5 制作写实科幻场景', year: '2022' },
    { outlet: '80 Level', title: '把经典诺基亚做成掌机的三维道具', year: '2024' },
    { outlet: 'Renderout!', title: 'Lady María 同人作品（Blender 制作）', year: '2025' },
    { outlet: 'Games Artist UK', title: 'REVOVER：科幻机库 — 三维场景分解', year: '2021' },
  ],
} as const;
