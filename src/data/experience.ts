// Experience section.
// `experience` holds the bilingual role/points text (used on detail pages).
// `experienceCards` holds the visual cards shown on the home grid:
//   image = photo (grayscale -> color on hover); logo/logos shown on hover;
//   slug points at /experience/<slug>. Add a card here to append an entry.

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
