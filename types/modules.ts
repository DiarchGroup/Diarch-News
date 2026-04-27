// Homepage module block types for Diarch News

import { Article, PromoCard, Topic, Video, Section } from './content';

export interface HeroBlock {
  _type: 'heroBlock';
  _key: string;
  leadStory: Article;
  supportingStories: Article[];
}

export interface SectionModuleBlock {
  _type: 'sectionModule';
  _key: string;
  section: Section;
  featuredArticle: Article;
  articles: Article[];
  layout: 'standard' | 'compact' | 'wide';
}

export interface TrendingBlock {
  _type: 'trendingRail';
  _key: string;
  title: string;
  topics: Topic[];
}

export interface VideoRailBlock {
  _type: 'videoRail';
  _key: string;
  title: string;
  videos: Video[];
}

export interface AdBlock {
  _type: 'adBanner';
  _key: string;
  slotId: string;
  size: 'leaderboard' | 'billboard' | 'banner';
  position: 'inline' | 'sidebar';
}

export interface PromoBlock {
  _type: 'promoBlock';
  _key: string;
  cards: PromoCard[];
}

export interface LatestNewsBlock {
  _type: 'latestNews';
  _key: string;
  title: string;
  articles: Article[];
}

export type HomepageModule =
  | HeroBlock
  | SectionModuleBlock
  | TrendingBlock
  | VideoRailBlock
  | AdBlock
  | PromoBlock
  | LatestNewsBlock;
