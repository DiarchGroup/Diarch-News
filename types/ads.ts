// Ad slot configuration types

export type AdSize = [number, number];

export interface AdSlotConfig {
  slotId: string;
  position: AdPosition;
  sizes: AdSize[];
  targeting?: Record<string, string>;
  lazyLoad?: boolean;
  refreshInterval?: number; // seconds
}

export type AdPosition =
  | 'header-leaderboard'
  | 'sidebar-top'
  | 'sidebar-mid'
  | 'sidebar-bottom'
  | 'inline-1'
  | 'inline-2'
  | 'inline-3'
  | 'footer-leaderboard'
  | 'article-inline'
  | 'section-banner';

export const AD_SIZES = {
  leaderboard: [728, 90] as AdSize,
  billboard: [970, 250] as AdSize,
  mediumRectangle: [300, 250] as AdSize,
  halfPage: [300, 600] as AdSize,
  mobileBanner: [320, 50] as AdSize,
  mobileLeaderboard: [320, 100] as AdSize,
  largeMobileBanner: [320, 250] as AdSize,
} as const;
