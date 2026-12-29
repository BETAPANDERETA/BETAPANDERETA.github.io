// Speaking and Teaching section.
// Each talk: kicker (event), image (card), title, body, and links.
// Link icons are resolved by label in the section component (YouTube/Bilibili/Course/web).
// `month`/`year` are kept for data completeness but no longer rendered.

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
        { label: 'YouTube', href: 'https://www.youtube.com/watch?v=hp7OTiaRjR0' },
        { label: 'Course', href: 'https://www.wingfox.com/c/8879_1528_23593' },
        { label: '80 Level', href: 'https://80.lv/articles/creating-a-realistic-sci-fi-environment-with-substance-painter-and-ue5' },
      ],
    },
    {
      kicker: 'Open Lecture',
      image: '/images/talks/new-talk.webp',
      month: '',
      year: '',
      title: 'Complex Character Concepting with Blender',
      body: 'A deep dive into building a high-poly production character entirely in Blender, no external sculpting or texturing tools. Covers multires for extreme detail, custom brushes and masking, displacement-based detailing, and texture weight paint to drive procedural displacement. Aimed at intermediate and advanced artists.',
      links: [
        { label: 'YouTube', href: 'https://youtu.be/EpZqjlXzGIQ' },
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
        { label: 'YouTube', href: 'https://www.youtube.com/watch?v=hp7OTiaRjR0' },
        { label: '课程', href: 'https://www.wingfox.com/c/8879_1528_23593' },
        { label: '80 Level', href: 'https://80.lv/articles/creating-a-realistic-sci-fi-environment-with-substance-painter-and-ue5' },
      ],
    },
    {
      kicker: '公开讲座',
      image: '/images/talks/new-talk.webp',
      month: '',
      year: '',
      title: '使用 Blender 进行复杂角色概念设计',
      body: '深入讲解如何完全在 Blender 中制作高模生产级角色，不依赖外部雕刻或贴图软件。涵盖 Multires 极致细节、自定义笔刷与遮罩、基于置换的细节处理，以及用贴图权重绘制驱动程序化置换。面向中高级美术。',
      links: [
        { label: 'YouTube', href: 'https://youtu.be/EpZqjlXzGIQ' },
      ],
    },
  ],
} as const;
