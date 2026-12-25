export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Future locales such as `es` can be added here without changing page structure. */
export const localeMeta: Record<
  Locale,
  { htmlLang: string; hreflang: string; ogLocale: string; label: string; nativeLabel: string }
> = {
  en: {
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    label: 'EN',
    nativeLabel: 'English',
  },
  zh: {
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: '中文',
    nativeLabel: '简体中文',
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? '' : `/${locale}`;
}

export function localeHref(locale: Locale, path = '/'): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const rawPath = hashIndex >= 0 ? path.slice(0, hashIndex) || '/' : path;
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const prefix = localePrefix(locale);
  const href =
    normalized === '/'
      ? prefix
        ? `${prefix}/`
        : '/'
      : `${prefix}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
  return `${href}${hash}`;
}

export function switchLocalePath(current: Locale, target: Locale, route: string): string {
  const stripped = current === defaultLocale ? route : route.replace(new RegExp(`^/${current}`), '') || '/';
  const clean = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return localeHref(target, clean === '' ? '/' : clean);
}

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    language: 'Language',
    home: 'Home',
    work: 'Work',
    experience: 'Experience',
    talks: 'Talks',
    pipeline: 'Pipeline',
    contact: 'Contact',
    resume: 'Resume',
    selectedWork: 'Portfolio',
    viewAllArtStation: 'View all 19 projects on ArtStation',
    filterAll: 'All (19)',
    filterHelmets: 'Helmets',
    filterEnvironments: 'Environments',
    filterProps: 'Props',
    filterLabel: 'Filter portfolio',
    helmetBadge: 'HELMET / TACTICAL',
    engine: 'Engine',
    polycount: 'Polycount',
    textures: 'Texture sets',
    software: 'Software',
    yearClient: 'Year / Client',
    artstation: 'ArtStation breakdown',
    backToWork: 'Back to portfolio',
    specs: 'Technical specs',
    shipped: 'Shipped & launched titles',
    studioExperience: 'Studio experience',
    speakingTeaching: 'Speaking, teaching, press & awards',
    technicalPipeline: 'Technical pipeline',
    openSource: 'Open-source tools',
    downloadCv: 'Download CV (PDF)',
    email: 'Email',
    availability: 'Open to remote, contract, and relocation',
    location: 'Bogotá, Colombia',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The page you requested is not on this site.',
    notFoundHome: 'Return home',
    footerNote: '3D Environment & Prop Artist for AAA games.',
    rights: 'All artwork © Leonardo Betancur Díaz.',
    present: 'Present',
    watchTalk: 'Watch talk',
    officialPage: 'Official page',
    bilibili: 'Bilibili',
    youtube: 'YouTube',
    course: 'Course',
    readArticle: 'Read article',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    rookies: 'The Rookies',
    talent: '80 Level Talent',
    heroEyebrow: '3D Environment, Prop & Helmet Artist',
    heroRole: 'AAA game art · tactical helmets, hard-surface props, modular environments',
    ctaWork: 'Portfolio',
    helmetsStat: 'Tactical helmets',
    ctaArtStation: 'ArtStation',
    ctaEmail: 'Email',
    ctaResume: 'Resume / CV',
    yearsStat: 'Years in games',
    studiosStat: 'Studio credits',
    talksStat: 'Conference talks',
    projectsStat: 'Public projects',
    featured: 'Featured',
    relatedPress: 'Related coverage',
    fabListing: 'Fab listing',
  },
  zh: {
    skip: '跳到正文',
    nav: '主导航',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    menu: '菜单',
    language: '语言',
    home: '首页',
    work: '作品',
    experience: '经历',
    talks: '演讲',
    pipeline: '流程',
    contact: '联系',
    resume: '简历',
    selectedWork: '作品集',
    viewAllArtStation: '在 ArtStation 查看全部 19 个项目',
    filterAll: '全部 (19)',
    filterHelmets: '头盔',
    filterEnvironments: '场景',
    filterProps: '道具',
    filterLabel: '筛选作品集',
    helmetBadge: 'HELMET / TACTICAL',
    engine: '引擎',
    polycount: '面数',
    textures: '贴图套数',
    software: '软件',
    yearClient: '年份 / 客户',
    artstation: 'ArtStation 分解',
    backToWork: '返回作品集',
    specs: '技术规格',
    shipped: '已上线与已发布项目',
    studioExperience: '工作室经历',
    speakingTeaching: '演讲、教学、媒体与奖项',
    technicalPipeline: '技术流程',
    openSource: '开源工具',
    downloadCv: '下载简历（PDF）',
    email: '邮箱',
    availability: '可远程、合约合作，也可考虑迁至工作室所在地',
    location: '哥伦比亚 · 波哥大',
    notFoundTitle: '页面不存在',
    notFoundBody: '你访问的页面不在本站。',
    notFoundHome: '返回首页',
    footerNote: '面向 3A 游戏的三维场景与道具美术。',
    rights: '全部作品版权归 Leonardo Betancur Díaz 所有。',
    present: '至今',
    watchTalk: '观看演讲',
    officialPage: '官方页面',
    bilibili: '哔哩哔哩',
    youtube: 'YouTube',
    course: '课程',
    readArticle: '阅读文章',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    rookies: 'The Rookies',
    talent: '80 Level Talent',
    heroEyebrow: '三维场景、道具与头盔美术',
    heroRole: '3A 游戏美术 · 战术头盔、硬表面道具、模块化场景',
    ctaWork: '作品集',
    helmetsStat: '战术头盔',
    ctaArtStation: 'ArtStation',
    ctaEmail: '邮件联系',
    ctaResume: '简历 / CV',
    yearsStat: '游戏行业年限',
    studiosStat: '工作室项目',
    talksStat: '大会演讲',
    projectsStat: '公开作品',
    featured: '代表作',
    relatedPress: '相关报道',
    fabListing: 'Fab 商店页面',
  },
} as const;

export type UI = (typeof ui)[Locale];
