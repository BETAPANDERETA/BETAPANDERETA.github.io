import type { Locale } from '../i18n';

// Site identity, social links and SEO metadata.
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
  en: "5+ years crafting game-ready assets for studios like Magic Media, Dekogon, Gamecan, and Streamline Studios. I've shipped work with teams across Asia, Europe, and the Americas.",
  zh: '五年以上为游戏制作可进引擎资产的经验，曾与 Magic Media、Dekogon、Gamecan、Streamline Studios 等工作室合作，并与亚洲、欧洲及美洲的团队交付项目。',
} as const;

export function pageTitle(locale: Locale, page?: string): string {
  return page ? `${page} · ${SITE.mark}` : titles[locale];
}
