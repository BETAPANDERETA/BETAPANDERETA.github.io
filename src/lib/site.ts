import type { Locale } from '../i18n';

export const SITE = {
  name: 'Leonardo Betancur Díaz',
  handle: 'beta3dart',
  mark: 'BETA',
  artstation: 'https://www.artstation.com/beta3dart',
  linkedin: 'https://www.linkedin.com/in/leonardo-betancur-diaz-ab82b5228',
  github: 'https://github.com/BETAPANDERETA',
  youtube: 'https://www.youtube.com/channel/UCC3szOLAW2Xn3DNMomYFIcw',
  rookies: 'https://www.therookies.co/u/BETA',
  talent: 'https://80.lv/talent/p/leonardof-betancurd',
  ogImage: '/images/og.jpg',
} as const;

export const titles = {
  en: 'Leonardo Betancur Díaz · BETA · 3D Environment & Prop Artist',
  zh: 'Leonardo Betancur Díaz · BETA · 三维场景与道具美术',
} as const;

export const descriptions = {
  en: '3D Environment & Prop Artist for AAA games. Modular environments, hard-surface props, and real-time scenes in Unreal Engine 5, Blender, Plasticity, and Substance. Production credits include Streamline Studios, Gamecan, Globant (contractor for TiMi / Tencent), and Dekogon.',
  zh: '面向 3A 游戏的三维场景与道具美术。擅长模块化场景、硬表面道具与实时画面，使用 Unreal Engine 5、Blender、Plasticity 与 Substance。曾任职或外包合作于 Streamline Studios、Gamecan、Globant（TiMi / 腾讯外包项目）及 Dekogon 等团队。',
} as const;

export function pageTitle(locale: Locale, page?: string): string {
  return page ? `${page} · ${SITE.mark}` : titles[locale];
}

export const experience = {
  en: [
    {
      role: '3D Artist',
      studio: 'Freelance & Outsourcer',
      location: 'Bogotá, Colombia',
      dates: 'Feb 2025 – Present',
      points: [
        'Created optimized tactical gear for DayZ (ZNTK) and ARMA Reforger (FFAA), including Combat, AirFrame, and OPS helmets, balancing visual fidelity with multiplayer server budgets.',
        'Worked as a 3D outsource artist for Dekogon on a modular environment package built to AAA modularity and texturing standards.',
        'Delivered props and environments for Magic Media, Whimsy Games, and Orbifold Studios, adapting to each IP pipeline.',
      ],
    },
    {
      role: 'Experienced 3D Artist',
      studio: 'Gamecan',
      location: 'Pärnu, Estonia',
      dates: 'Nov 2023 – Nov 2024',
      points: [
        'Built modular sci-fi assets for Contenders Arena and Oh, Hel No!, with lightmap UVs and custom convex collision geometry.',
        'Documented a hybrid Plasticity + Blender hard-surface workflow for the studio pipeline.',
        'Supported cross-department QA and helped design colleagues adopt Plasticity for hard-surface generation.',
      ],
    },
    {
      role: 'Senior 3D Artist',
      studio: 'Streamline Studios',
      location: 'Bogotá, Colombia',
      dates: 'Feb 2023 – Nov 2023',
      points: [
        'Guided the Colombian prop art team on game-ready props and environments: high-poly sculpt, bake, and Unreal Engine 4/5 shader setup.',
        'Optimized 3D assets for PICO VR and Beyond Games against polygon and draw-call budgets.',
        'Joined QA reviews with Concept Art to check 3D viability of early designs.',
      ],
    },
    {
      role: 'Mid 3D Artist',
      studio: 'Globant Artworks Hub',
      location: 'Buenos Aires, Argentina',
      dates: 'Jul 2022 – Feb 2023',
      points: [
        'Delivered set dressing and prop assets as an external contractor for TiMi (Tencent) and Virgin Games.',
        'Helped integrate Blender into the studio pipeline, using sculpting tools to prototype and finish high-poly concepts and environments.',
      ],
    },
    {
      role: 'Course Author & 3D Art Instructor',
      studio: 'Wingfox',
      location: 'Guangzhou, China',
      dates: 'Feb 2022 – May 2022',
      points: [
        'Authored and taught a 39-hour sci-fi environment course covering decal techniques and trimsheet workflows.',
      ],
    },
    {
      role: 'Junior Texture Artist',
      studio: 'RAZBAM Simulations',
      location: 'Manta, Ecuador',
      dates: 'Dec 2021 – Jan 2022',
      points: ['UV unwrapping and PBR texturing for detailed aircraft in DCS World.'],
    },
  ],
  zh: [
    {
      role: '三维美术',
      studio: '自由职业 / 外包',
      location: '哥伦比亚 · 波哥大',
      dates: '2025.02 – 至今',
      points: [
        '为 DayZ（ZNTK）与 ARMA Reforger（FFAA）社区制作优化战术装备，包括 Combat、AirFrame 与 OPS 头盔，在多人服务器性能预算内保持视觉完成度。',
        '作为 Dekogon 三维外包美术，参与符合 3A 模块化与贴图标准的场景套件制作。',
        '为 Magic Media、Whimsy Games 与 Orbifold Studios 交付道具与场景，并按各 IP 流程调整制作方式。',
      ],
    },
    {
      role: '资深三维美术',
      studio: 'Gamecan',
      location: '爱沙尼亚 · 帕尔努',
      dates: '2023.11 – 2024.11',
      points: [
        '与美术指导合作，为 Contenders Arena 与 Oh, Hel No! 制作模块化科幻资产，并完成光照贴图 UV 与自定义凸包碰撞。',
        '落地并文档化 Plasticity + Blender 硬表面混合流程，协助团队资产生产。',
        '参与跨部门 QA，并协助设计同事掌握 Plasticity 硬表面工作流。',
      ],
    },
    {
      role: '高级三维美术',
      studio: 'Streamline Studios',
      location: '哥伦比亚 · 波哥大',
      dates: '2023.02 – 2023.11',
      points: [
        '带领哥伦比亚道具组完成可进游戏的道具与场景，覆盖高模雕刻、烘焙与 Unreal Engine 4/5 着色器搭建。',
        '为 PICO VR 与 Beyond Games 项目按多边形与 Draw Call 预算优化资产。',
        '与概念组一起做 QA，评估前期设计的三维落地可行性。',
      ],
    },
    {
      role: '中级三维美术',
      studio: 'Globant Artworks Hub',
      location: '阿根廷 · 布宜诺斯艾利斯',
      dates: '2022.07 – 2023.02',
      points: [
        '作为外包美术师，为 TiMi（腾讯）与 Virgin Games 交付场景布置与道具资产。',
        '协助将 Blender 接入工作室既有流程，用雕刻模块完成高模概念与场景原型。',
      ],
    },
    {
      role: '课程作者 / 三维美术讲师',
      studio: 'Wingfox 翼狐',
      location: '中国 · 广州',
      dates: '2022.02 – 2022.05',
      points: ['编写并讲授写实科幻场景课程，重点覆盖贴花与 Trimsheet 流程，总时长 39 小时。'],
    },
    {
      role: '初级贴图美术',
      studio: 'RAZBAM Simulations',
      location: '厄瓜多尔 · 曼塔',
      dates: '2021.12 – 2022.01',
      points: ['为 DCS World 飞行模拟中的飞机模型完成 UV 与 PBR 贴图。'],
    },
  ],
} as const;

export const shipped = {
  en: [
    {
      title: 'Contenders Arena',
      meta: 'Gamecan · Steam Next Fest demo',
      detail: 'Game-ready sci-fi assets with lightmap UV optimization and custom collision. Featured on GameRant.',
      href: 'https://gamerant.com/contenders-arena-hands-on-preview/',
    },
    {
      title: 'Oh, Hel No!',
      meta: 'Gamecan · Steam Next Fest demo',
      detail: 'Optimized stylized assets and props for real-time engine integration.',
    },
    {
      title: 'Undeads',
      meta: 'Whimsy Games',
      detail: 'Weapons, props, and stylized hard-surface assets using Plasticity + Blender.',
      href: 'https://undeads.com/',
    },
    {
      title: 'Dekogon Modular Package',
      meta: 'Dekogon · Fab',
      detail: 'Modular environment suite with trimsheets, optimized geometry, and production materials.',
      href: 'https://www.fab.com/sellers/Dekogon',
    },
    {
      title: 'ARMA Reforger · FFAA',
      meta: 'FFAA community',
      detail: 'High-performance Spanish Armed Forces tactical gear for multiplayer servers.',
      href: 'https://www.ffaa.es/devhub/news/3',
    },
    {
      title: 'DayZ · ZNTK',
      meta: 'ZNTK community',
      detail: 'Optimized tactical helmets and gear for an active survival multiplayer server.',
    },
  ],
  zh: [
    {
      title: 'Contenders Arena',
      meta: 'Gamecan · Steam Next Fest 试玩',
      detail: '可进游戏的科幻资产，含光照贴图 UV 优化与自定义碰撞。GameRant 曾报道。',
      href: 'https://gamerant.com/contenders-arena-hands-on-preview/',
    },
    {
      title: 'Oh, Hel No!',
      meta: 'Gamecan · Steam Next Fest 试玩',
      detail: '面向实时引擎的风格化资产与道具优化。',
    },
    {
      title: 'Undeads',
      meta: 'Whimsy Games',
      detail: '武器、道具与风格化硬表面资产，采用 Plasticity + Blender 混合流程。',
      href: 'https://undeads.com/',
    },
    {
      title: 'Dekogon 模块化场景包',
      meta: 'Dekogon · Fab',
      detail: '完整模块化场景套件，含 Trimsheet、优化几何与生产级材质。',
      href: 'https://www.fab.com/sellers/Dekogon',
    },
    {
      title: 'ARMA Reforger · FFAA',
      meta: 'FFAA 社区',
      detail: '面向多人服务器的西班牙武装力量高性能战术装备。',
      href: 'https://www.ffaa.es/devhub/news/3',
    },
    {
      title: 'DayZ · ZNTK',
      meta: 'ZNTK 社区',
      detail: '为活跃生存类多人服务器制作的高完成度战术头盔与装备。',
    },
  ],
} as const;

export const talks = {
  en: [
    {
      kicker: 'Blender Conference 2025 · Amsterdam',
      image: '/images/talks/bcon25.jpg',
      month: 'Sep',
      year: '2025',
      title: 'The Sculpting, Modeling and Node tools — key players in the game art pipeline',
      body: 'How Blender sculpting, modeling, and node tools sit inside production pipelines for environment, prop art, and character concepting.',
      links: [
        { label: 'Official page', href: 'https://conference.blender.org/2025/presentations/4024/' },
        { label: 'YouTube', href: 'https://www.youtube.com/watch?v=ETzWo2xUCbE' },
        { label: 'Bilibili', href: 'https://www.bilibili.com/video/BV1BTW5z7ErH/' },
      ],
    },
    {
      kicker: 'Be with Artists 115 · Trinumedia · 2026',
      image: '/images/talks/be-with-artists-115.jpg',
      month: 'Live',
      year: '2026',
      title: 'Career & Work in Games',
      body: 'Live Q&A on game-art career path, studio collaboration, and production sculpting and asset work.',
      links: [
        { label: 'Event page', href: 'https://www.trinumedia.com/events/bewithartists' },
        { label: 'YouTube live', href: 'https://www.youtube.com/live/Lop60y0m4-Y' },
      ],
    },
    {
      kicker: 'Wingfox · Guangzhou · 2022',
      image: '/images/talks/wingfox-scifi-course.jpg',
      month: 'Feb',
      year: '2022',
      title: 'Sci-Fi Environment Creation — Decals & Trimsheets',
      body: '39-hour, 116-lesson course on modular sci-fi environments in Blender, Substance Painter, Marmoset, and Unreal Engine 5.',
      links: [
        { label: 'Course', href: 'https://www.wingfox.com/c/8879_1528_23593' },
        { label: '80 Level', href: 'https://80.lv/articles/creating-a-realistic-sci-fi-environment-with-substance-painter-and-ue5' },
      ],
    },
  ],
  zh: [
    {
      kicker: 'Blender 大会 2025 · 阿姆斯特丹',
      image: '/images/talks/bcon25.jpg',
      month: '9月',
      year: '2025',
      title: '雕刻、建模与节点工具：游戏美术流程中的关键角色',
      body: '讲解如何把 Blender 的雕刻、建模与节点工具接入场景、道具与角色概念的实际制作流程。中文观众可直接在哔哩哔哩观看。',
      links: [
        { label: '哔哩哔哩', href: 'https://www.bilibili.com/video/BV1BTW5z7ErH/' },
        { label: '官方页面', href: 'https://conference.blender.org/2025/presentations/4024/' },
        { label: 'YouTube', href: 'https://www.youtube.com/watch?v=ETzWo2xUCbE' },
      ],
    },
    {
      kicker: 'Be with Artists 115 · Trinumedia · 2026',
      image: '/images/talks/be-with-artists-115.jpg',
      month: '直播',
      year: '2026',
      title: '游戏行业职业路径与制作经验',
      body: '直播问答，讨论游戏美术职业发展、工作室协作，以及雕刻与资产制作实践。',
      links: [
        { label: '活动页面', href: 'https://www.trinumedia.com/events/bewithartists' },
        { label: 'YouTube 直播', href: 'https://www.youtube.com/live/Lop60y0m4-Y' },
      ],
    },
    {
      kicker: 'Wingfox 翼狐 · 广州 · 2022',
      image: '/images/talks/wingfox-scifi-course.jpg',
      month: '2月',
      year: '2022',
      title: '科幻场景制作 — 贴花与 Trimsheet',
      body: '39 小时、116 课时课程，覆盖 Blender、Substance Painter、Marmoset 与 Unreal Engine 5 的模块化科幻场景流程。',
      links: [
        { label: '课程', href: 'https://www.wingfox.com/c/8879_1528_23593' },
        { label: '80 Level', href: 'https://80.lv/articles/creating-a-realistic-sci-fi-environment-with-substance-painter-and-ue5' },
      ],
    },
  ],
} as const;

export const press = {
  en: [
    {
      outlet: '80 Level',
      title: 'Space Complex Rest Room — environment feature',
      href: 'https://www.therookies.co/entries/14828',
      note: 'Trimsheets, decals, and procedural materials in Unreal Engine 5. Also listed on the 80 Level Talent profile.',
    },
    {
      outlet: '80 Level',
      title: 'Artist Imagined Most Famous Nokia Phone as Handheld',
      href: 'https://80.lv/articles/artist-imagined-most-famous-nokia-phone-as-handheld',
      note: 'Game-ready prop based on Iwse Zhang’s Nokia W3310 concept.',
    },
    {
      outlet: 'Games Artist UK',
      title: 'Hangar — Environment Breakdown',
      href: 'https://gamesartist.co.uk/hangar-environment-breakdown-leonardo-betancur/',
      note: 'Non-destructive modeling, sci-fi texturing, and dynamic lighting in Unreal Engine 4.26.',
    },
    {
      outlet: 'Renderout.es',
      title: 'Lady María 3D character breakdown',
      href: 'https://www.blendernation.com/headers/bloodborne-fan-art-lady-maria/',
      note: 'Blender sculpt, texture, and render of a Bloodborne fan-art character. Magazine issue: Renderout! #43, March 2025.',
    },
  ],
  zh: [
    {
      outlet: '80 Level',
      title: 'Space Complex Rest Room 场景专题',
      href: 'https://www.therookies.co/entries/14828',
      note: 'Unreal Engine 5 中的 Trimsheet、贴花与程序材质。作品亦收录于 80 Level Talent。',
    },
    {
      outlet: '80 Level',
      title: '把经典诺基亚做成掌机的三维道具',
      href: 'https://80.lv/articles/artist-imagined-most-famous-nokia-phone-as-handheld',
      note: '基于 Iwse Zhang 诺基亚 W3310 概念的可进游戏道具。',
    },
    {
      outlet: 'Games Artist UK',
      title: '机库场景分解',
      href: 'https://gamesartist.co.uk/hangar-environment-breakdown-leonardo-betancur/',
      note: '非破坏建模、科幻贴图与 Unreal Engine 4.26 动态光照。',
    },
    {
      outlet: 'Renderout.es',
      title: 'Lady María 三维角色分解',
      href: 'https://www.blendernation.com/headers/bloodborne-fan-art-lady-maria/',
      note: '在 Blender 中完成《血源诅咒》同人角色的雕刻、贴图与渲染。刊于 Renderout! 2025 年 3 月第 43 期。',
    },
  ],
} as const;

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

export const pipeline = {
  en: [
    { group: 'Modeling & Sculpting', items: 'Blender, Plasticity, ZBrush, Marvelous Designer' },
    { group: 'UV Unwrapping', items: 'RizomUV, UVLayout' },
    { group: 'Texturing & Baking', items: 'Substance 3D Painter, Substance 3D Designer, Marmoset Toolbag' },
    { group: 'Rendering & Engines', items: 'Unreal Engine 4 / 5+, Marmoset Toolbag, EEVEE, Cycles' },
    { group: 'Version Control', items: 'Perforce, Git, TortoiseSVN' },
  ],
  zh: [
    { group: '建模与雕刻', items: 'Blender、Plasticity、ZBrush、Marvelous Designer' },
    { group: 'UV 展开', items: 'RizomUV、UVLayout' },
    { group: '贴图与烘焙', items: 'Substance 3D Painter、Substance 3D Designer、Marmoset Toolbag' },
    { group: '渲染与引擎', items: 'Unreal Engine 4 / 5+、Marmoset Toolbag、EEVEE、Cycles' },
    { group: '版本管理', items: 'Perforce、Git、TortoiseSVN' },
  ],
} as const;

// Visual cards for the Experience section, newest first.
// `image` is a photo (shown grayscale -> color on hover); when absent the studio
// `logo` is shown centered instead. `slug` points at its /experience/<slug> page.
export const experienceCards = [
  {
    slug: 'freelance', role: '3D Artist', studio: 'Freelance & Outsourcer',
    location: 'Bogotá, Colombia', dates: 'Feb 2025 – Present',
    image: '/images/work/freelance.webp',
    logos: ['/images/logos/studios/dekogon.svg', '/images/logos/studios/magicmedia.svg', '/images/logos/studios/whimsygames.svg'],
    summary: 'Optimized tactical gear for DayZ and ARMA Reforger, plus props and environments for Dekogon, Magic Media, Whimsy Games, and Orbifold.',
  },
  {
    slug: 'gamecan', role: 'Experienced 3D Artist', studio: 'Gamecan',
    location: 'Pärnu, Estonia', dates: 'Nov 2023 – Nov 2024',
    image: '/images/work/gamecan.webp', logo: '/images/logos/studios/gamecan.svg',
    summary: 'Modular sci-fi assets for Contenders Arena and Oh, Hel No!, and a hybrid Plasticity + Blender hard-surface workflow for the studio.',
  },
  {
    slug: 'streamline', role: 'Senior 3D Artist', studio: 'Streamline Studios',
    location: 'Bogotá, Colombia', dates: 'Feb 2023 – Nov 2023',
    image: '/images/work/streamline.webp', logo: '/images/logos/studios/streamline.svg',
    summary: 'Led the Colombian prop art team on game-ready assets and optimized 3D work for PICO VR and Beyond Games.',
  },
  {
    slug: 'globant', role: 'Mid 3D Artist', studio: 'Globant Artworks Hub',
    location: 'Buenos Aires, Argentina', dates: 'Jul 2022 – Feb 2023',
    image: '/images/work/globant.webp', logo: '/images/logos/studios/globant.svg',
    summary: 'Set dressing and prop assets as a contractor for TiMi (Tencent) and Virgin Games, helping bring Blender into the studio pipeline.',
  },
  {
    slug: 'wingfox', role: 'Course Author & 3D Art Instructor', studio: 'Wingfox',
    location: 'Guangzhou, China', dates: 'Feb 2022 – May 2022',
    image: '/images/work/wingfox.webp', logo: '/images/logos/studios/wingfox.svg',
    summary: 'Authored and taught a 39-hour sci-fi environment course covering decal and trimsheet workflows.',
  },
] as const;

export const studioLogos = [
  { name: 'Streamline Studios', src: '/images/logos/studios/streamline.svg' },
  { name: 'Gamecan', src: '/images/logos/studios/gamecan.svg' },
  { name: 'Globant', src: '/images/logos/studios/globant.svg' },
  { name: 'Dekogon', src: '/images/logos/studios/dekogon.svg' },
  { name: 'Magic Media', src: '/images/logos/studios/magicmedia.svg' },
  { name: 'Whimsy Games', src: '/images/logos/studios/whimsygames.svg' },
  { name: 'Wingfox', src: '/images/logos/studios/wingfox.svg' },
] as const;

export const toolLogos = [
  { name: 'Blender', src: '/images/logos/tools/blender.svg' },
  { name: 'Plasticity', src: '/images/logos/tools/plasticity.svg' },
  { name: 'ZBrush', src: '/images/logos/tools/zbrush.svg' },
  { name: 'Marvelous Designer', src: '/images/logos/tools/marvelous.svg' },
  { name: 'RizomUV', src: '/images/logos/tools/rizom.svg' },
  { name: 'Substance 3D Painter', src: '/images/logos/tools/painter.svg' },
  { name: 'Substance 3D Designer', src: '/images/logos/tools/designer.svg' },
  { name: 'Marmoset Toolbag', src: '/images/logos/tools/marmoset.svg' },
  { name: 'Unreal Engine', src: '/images/logos/tools/ue.svg' },
] as const;

export const addons = [
  {
    name: 'Scatter-BETA-Assets-Tool',
    href: 'https://github.com/BETAPANDERETA/Scatter-BETA-Assets-Tool',
    en: 'Blender Python add-on that simplifies particle scattering and ships with custom scatter assets.',
    zh: '用于简化 Blender 粒子散布的 Python 插件，并附带自制散布资产。',
  },
  {
    name: 'Wireframe-generator-effect-Blender-Addon-',
    href: 'https://github.com/BETAPANDERETA/Wireframe-generator-effect-Blender-Addon-',
    en: 'Blender add-on that generates a wireframe construction effect on any mesh.',
    zh: '可为任意网格生成线框构建效果的 Blender 插件。',
  },
] as const;
