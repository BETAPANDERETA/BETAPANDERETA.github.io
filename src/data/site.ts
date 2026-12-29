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
  en: '3D Environment & Prop Artist for AAA games. Modular environments, hard-surface props, and real-time scenes in Unreal Engine 5, Blender, Plasticity, and Substance. Production credits include Streamline Studios, Gamecan, Globant (contractor for TiMi / Tencent), and Dekogon.',
  zh: '面向 3A 游戏的三维场景与道具美术。擅长模块化场景、硬表面道具与实时画面，使用 Unreal Engine 5、Blender、Plasticity 与 Substance。曾任职或外包合作于 Streamline Studios、Gamecan、Globant（TiMi / 腾讯外包项目）及 Dekogon 等团队。',
} as const;

export function pageTitle(locale: Locale, page?: string): string {
  return page ? `${page} · ${SITE.mark}` : titles[locale];
}
