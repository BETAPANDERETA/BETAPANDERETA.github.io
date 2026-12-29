// Featured Collaborations (shipped titles).
// `shipped` = bilingual text (title, studio meta, description, link).
// `shippedMedia` = card image + game logo shown on hover, SAME ORDER as `shipped`.
// To add a game: add a row to BOTH arrays in the same position.

export const shipped = {
  en: [
    {
      title: 'DayZ · ZNTK',
      meta: 'ZNTK community',
      detail: "Delivered production-ready military gear for the server, specializing in tactical helmets. Owned the complete asset pipeline, from high-poly sculpting and retopology to UV mapping, baking, and PBR texturing, aligned with each studio's art direction. Also contributed select environment assets.",
      href: 'https://zenitka.com/',
    },
    {
      title: 'ARMA Reforger · FFAA',
      meta: 'FFAA community',
      detail: "Produced optimized military equipment, primarily tactical helmets, across the full production pipeline: high-poly, low-poly, UVs, baking, and PBR texturing, in line with the studio's standards. Additionally supported environment asset creation.",
      href: 'https://www.ffaa.es/',
    },
    {
      title: 'Contenders Arena',
      meta: 'Gamecan · Steam',
      detail: 'Delivered props and game-ready assets across varying scopes, from high-poly sculpting to low-poly optimization, UVs, and texturing. Supported art direction by executing and refining sci-fi concepts to match the target vision, and successfully implemented a hybrid workflow between Blender and other 3D packages to streamline asset production. Also contributed environment work through trimsheets, UV optimization, and collision setup.',
      href: 'https://store.steampowered.com/app/2445510/Contenders_Arena/',
    },
    {
      title: 'Echo Prime Living Quarters',
      meta: 'Dekogon · Fab',
      detail: "Led the complete environment pipeline, concepts, modular sets, trimsheets, and in-engine materials, delivering one of Dekogon's highest-rated packs.",
      href: 'https://www.fab.com/listings/293c874b-41d0-4e77-84e2-6a0d15cf6dba',
    },
    {
      title: 'Roadside VOL.3 - Rural Props',
      meta: 'Dekogon · Fab',
      detail: 'Collaborated on the production of several assets for this rural pack, carrying each from high-poly through final textures while adhering to the provided direction and references.',
      href: 'https://www.fab.com/listings/5dc0f765-3e66-4385-8209-a863a6d89d1d',
    },
    {
      title: 'Undeads',
      meta: 'Whimsy Games',
      detail: 'Created sci-fi assets such as drones, each taken from concept to final game-ready model. Successfully implemented a hybrid CAD-to-game workflow using Plasticity and Blender to drive their production.',
      href: 'https://store.steampowered.com/app/2664670/Undeads/',
    },
    {
      title: 'Oh, Hel No!',
      meta: 'Gamecan · Steam',
      detail: "Handled concepting and produced several environment assets, along with the full placeholder for the game's main character.",
      href: 'https://store.steampowered.com/app/3225370/Oh_Hel_No/',
    },
  ],
  zh: [
    {
      title: 'DayZ · ZNTK',
      meta: 'ZNTK 社区',
      detail: '为该服务器制作可进游戏的军事装备，专注战术头盔。负责完整的资产流程，从高模雕刻、拓扑到 UV、烘焙与 PBR 贴图，并遵循各工作室的美术指导。此外也参与制作部分场景资产。',
      href: 'https://zenitka.com/',
    },
    {
      title: 'ARMA Reforger · FFAA',
      meta: 'FFAA 社区',
      detail: '制作优化的军事装备，以战术头盔为主，覆盖完整生产流程：高模、低模、UV、烘焙与 PBR 贴图，符合工作室标准。并额外支持场景资产制作。',
      href: 'https://www.ffaa.es/',
    },
    {
      title: 'Contenders Arena',
      meta: 'Gamecan · Steam',
      detail: '交付不同范围的道具与可进游戏资产，从高模雕刻到低模优化、UV 与贴图。协助美术指导执行并打磨科幻概念以匹配目标方向，并成功落地 Blender 与其他三维软件之间的混合流程以提升资产产能。也通过 Trimsheet、UV 优化与碰撞设置参与场景制作。',
      href: 'https://store.steampowered.com/app/2445510/Contenders_Arena/',
    },
    {
      title: 'Echo Prime Living Quarters',
      meta: 'Dekogon · Fab',
      detail: '主导完整的场景流程：概念、模块化套件、Trimsheet 与引擎内材质，交付了 Dekogon 评分最高的套件之一。',
      href: 'https://www.fab.com/listings/293c874b-41d0-4e77-84e2-6a0d15cf6dba',
    },
    {
      title: 'Roadside VOL.3 - Rural Props',
      meta: 'Dekogon · Fab',
      detail: '参与该乡村道具包中多个资产的制作，从高模到最终贴图，并遵循所提供的方向与参考。',
      href: 'https://www.fab.com/listings/5dc0f765-3e66-4385-8209-a863a6d89d1d',
    },
    {
      title: 'Undeads',
      meta: 'Whimsy Games',
      detail: '制作无人机等科幻资产，每件从概念到最终可进游戏模型。成功落地基于 Plasticity 与 Blender 的 CAD 到游戏混合流程以推进生产。',
      href: 'https://store.steampowered.com/app/2664670/Undeads/',
    },
    {
      title: 'Oh, Hel No!',
      meta: 'Gamecan · Steam',
      detail: '负责概念设计并制作多个场景资产，以及游戏主角的完整占位模型。',
      href: 'https://store.steampowered.com/app/3225370/Oh_Hel_No/',
    },
  ],
} as const;

export const shippedMedia = [
  { slug: 'dayz-zntk', image: '/images/titles/dayz-zntk/cover.webp', logo: '/images/titles/dayz-zntk/logo.svg' },
  { slug: 'arma-reforger', image: '/images/titles/arma-reforger/cover.webp', logo: '/images/titles/arma-reforger/logo.svg' },
  { slug: 'contenders-arena', image: '/images/titles/contenders-arena/cover.webp', logo: '/images/titles/contenders-arena/logo.svg' },
  { slug: 'echo-prime', image: '/images/titles/echo-prime/cover.webp', logo: '/images/titles/echo-prime/logo.svg' },
  { slug: 'roadside-vol3', image: '/images/titles/roadside-vol3/cover.webp', logo: '/images/titles/roadside-vol3/logo.svg' },
  { slug: 'undeads', image: '/images/titles/undeads/cover.webp', logo: '/images/titles/undeads/logo.svg' },
  { slug: 'oh-hel-no', image: '/images/titles/oh-hel-no/cover.webp', logo: '/images/titles/oh-hel-no/logo.svg' },
] as const;
