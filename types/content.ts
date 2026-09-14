import type { PortableTextBlock } from '@portabletext/types';

// Core content types for Diarch News

export interface Article {
  _id: string;
  _type: 'article';
  language?: 'en' | 'hi';
  title: string;
  slug: string;
  legacySlugs?: string[];
  excerpt: string;
  body: PortableTextBlock[];
  heroImage: SanityImage;
  author: Author;
  section: Section;
  topics: Topic[];
  edition?: Edition;
  publishedAt: string;
  updatedAt?: string;
  scheduledAt?: string;
  isFeatured: boolean;
  isBreaking?: boolean;
  readingTime?: number;
  views?: number;
  subSection?: SubSection;
  hindiCategory?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: SanityImage;
  adMarkers?: AdMarker[];
}

export interface Section {
  _id: string;
  _type: 'section';
  name: string;
  hindiName?: string;
  slug: string;
  description?: string;
  color: string;
  icon?: string;
  order: number;
  parentSection?: Section;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Topic {
  _id: string;
  _type: 'topic';
  name: string;
  slug: string;
  description?: string;
  isTrending: boolean;
  articleCount?: number;
}

export interface Author {
  _id: string;
  _type: 'author';
  name: string;
  slug: string;
  bio?: string;
  avatar?: SanityImage;
  role?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
}

export interface Edition {
  _id: string;
  _type: 'edition';
  city: string;
  slug: string;
  isDefault: boolean;
}

export interface SubSection {
  _id: string;
  _type: 'subSection';
  name: string;
  hindiName?: string;
  slug: string;
  section: Section;
  order?: number;
}

export interface MuxVideoAsset {
  playbackId?: string;
  assetId?: string;
  status?: string;
}

export interface Video {
  _id: string;
  _type: 'video';
  title: string;
  slug: string;
  thumbnail: SanityImage;
  muxVideo?: MuxVideoAsset;
  embedUrl?: string;
  duration: number; // seconds
  section?: Section;
  topics?: Topic[];
  publishedAt: string;
  description?: string;
}

export interface PromoCard {
  _id: string;
  _type: 'promoCard';
  title: string;
  image: SanityImage;
  url: string;
  sponsor: string;
  placement: 'homepage' | 'section' | 'article' | 'sidebar';
  startDate: string;
  endDate: string;
}

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface AdMarker {
  position: number; // paragraph index after which to insert ad
  slotId: string;
}
