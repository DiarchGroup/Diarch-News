// Menu and navigation types

import { Section, Article } from './content';

export interface MenuGroup {
  _id: string;
  _type: 'menuGroup';
  title: string;
  sections: Section[];
  featuredStory?: Article;
  order: number;
}

export interface MenuItem {
  label: string;
  href: string;
  isActive?: boolean;
  children?: MenuItem[];
  badge?: string; // e.g. "NEW", "LIVE"
}

export interface MegaMenuData {
  groups: MenuGroup[];
  trendingTopics: { name: string; slug: string }[];
  featuredStory?: Article;
}
