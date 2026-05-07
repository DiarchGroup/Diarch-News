import groq from 'groq';
import type { Article, Section, SubSection, Topic, Video } from '@/types/content';
import {
  articles as mockArticles,
  hindiArticles as mockHindiArticles,
  getArticlesBySection as getMockArticlesBySection,
  getRelatedArticles as getMockRelatedArticles,
  getTrendingTopics as getMockTrendingTopics,
  sections as mockSections,
  topics as mockTopics,
  videos as mockVideos,
} from '@/lib/mock-data';
import { hasSanityConfig, sanityClient } from '@/lib/sanity';

type SanityArticle = Article & {
  body?: unknown[];
  topics?: Topic[] | null;
};

const sectionProjection = `{
  _id,
  _type,
  name,
  "slug": slug.current,
  description,
  color,
  icon,
  order,
  seoTitle,
  seoDescription
}`;

const topicProjection = `{
  _id,
  _type,
  name,
  "slug": slug.current,
  description,
  isTrending
}`;

const authorProjection = `{
  _id,
  _type,
  name,
  "slug": slug.current,
  bio,
  role,
  socialLinks,
  "avatar": avatar{
    ...,
    asset->
  }
}`;

const imageProjection = `{
  ...,
  asset
}`;

const articleProjection = `{
  _id,
  _type,
  title,
  "slug": slug.current,
  excerpt,
  body,
  "heroImage": heroImage${imageProjection},
  "author": author->${authorProjection},
  "section": section->${sectionProjection},
  "topics": topics[]->${topicProjection},
  "edition": edition->{
    _id,
    _type,
    city,
    "slug": slug.current,
    isDefault
  },
  publishedAt,
  updatedAt,
  scheduledAt,
  isFeatured,
  isBreaking,
  readingTime,
  language,
  hindiCategory,
  seoTitle,
  seoDescription,
  "ogImage": ogImage${imageProjection},
  adMarkers
}`;

const videoProjection = `{
  _id,
  _type,
  title,
  "slug": slug.current,
  "thumbnail": thumbnail${imageProjection},
  "muxVideo": muxVideo.asset->{
    playbackId,
    assetId,
    status
  },
  embedUrl,
  duration,
  "section": section->${sectionProjection},
  "topics": topics[]->${topicProjection},
  publishedAt,
  description
}`;

const sectionsQuery = groq`*[_type == "section"] | order(order asc, name asc) ${sectionProjection}`;
const topicsQuery = groq`*[_type == "topic"] | order(name asc) ${topicProjection}`;
const trendingTopicsQuery = groq`*[_type == "topic" && isTrending == true] | order(name asc) ${topicProjection}`;
const homepageArticlesQuery = groq`*[_type == "article" && language != "hi"] | order(coalesce(publishedAt, _createdAt) desc)[0...24] ${articleProjection}`;
const videosQuery = groq`*[_type == "video"] | order(coalesce(publishedAt, _createdAt) desc)[0...6] ${videoProjection}`;
const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug][0] ${articleProjection}`;
const relatedArticlesQuery = groq`*[
  _type == "article" &&
  slug.current != $slug &&
  (
    section->slug.current == $sectionSlug ||
    count((topics[]->slug.current)[@ in $topicSlugs]) > 0
  )
] | order(coalesce(publishedAt, _createdAt) desc)[0...$count] ${articleProjection}`;
const sectionBySlugQuery = groq`*[_type == "section" && slug.current == $slug][0] ${sectionProjection}`;
const articlesBySectionQuery = groq`*[_type == "article" && section->slug.current == $slug] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleProjection}`;
const topicBySlugQuery = groq`*[_type == "topic" && slug.current == $slug][0] ${topicProjection}`;
const articlesByTopicQuery = groq`*[_type == "article" && $slug in topics[]->slug.current] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleProjection}`;
const searchArticlesQuery = groq`*[
  _type == "article" && (
    title match $term ||
    excerpt match $term ||
    section->name match $term ||
    count(topics[]->[name match $term]) > 0
  )
] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleProjection}`;
const breakingNewsQuery = groq`*[_type == "article" && isBreaking == true && language != "hi"] | order(coalesce(publishedAt, _createdAt) desc)[0...4] { title }`;
const latestHeadlinesQuery = groq`*[_type == "article" && language != "hi"] | order(coalesce(publishedAt, _createdAt) desc)[0...4] { title }`;
const videoBySlugQuery = groq`*[_type == "video" && slug.current == $slug][0] ${videoProjection}`;
const allVideosQuery = groq`*[_type == "video"] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${videoProjection}`;
const subSectionBySlugQuery = groq`*[_type == "subSection" && slug.current == $slug && section->slug.current == $sectionSlug][0] {
  _id, _type, name, "slug": slug.current, "section": section->${sectionProjection}, order
}`;

async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!hasSanityConfig || !sanityClient) {
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
  } catch (error) {
    console.warn('Sanity fetch failed, falling back to mock data.', error);
    return null;
  }
}

function normalizeArticle(article: SanityArticle | null | undefined): Article | null {
  if (!article) {
    return null;
  }

  return {
    ...article,
    body: Array.isArray(article.body) ? article.body : [],
    topics: Array.isArray(article.topics) ? article.topics : [],
  };
}

function normalizeArticles(articles: SanityArticle[] | null | undefined): Article[] | null {
  if (!Array.isArray(articles)) {
    return null;
  }

  return articles
    .map((article) => normalizeArticle(article))
    .filter((article): article is Article => Boolean(article));
}

function hasArticles(value: Article[] | null): value is Article[] {
  return Array.isArray(value) && value.length > 0;
}

function hasTopics(value: Topic[] | null): value is Topic[] {
  return Array.isArray(value) && value.length > 0;
}

function hasSections(value: Section[] | null): value is Section[] {
  return Array.isArray(value) && value.length > 0;
}

function hasVideos(value: Video[] | null): value is Video[] {
  return Array.isArray(value) && value.length > 0;
}

export async function getHomepageData() {
  const [articles, sections, topics, videos] = await Promise.all([
    sanityFetch<SanityArticle[]>(homepageArticlesQuery),
    sanityFetch<Section[]>(sectionsQuery),
    sanityFetch<Topic[]>(trendingTopicsQuery),
    sanityFetch<Video[]>(videosQuery),
  ]);

  const normalizedArticles = normalizeArticles(articles);

  return {
    articles: hasArticles(normalizedArticles) ? normalizedArticles : mockArticles,
    sections: hasSections(sections) ? sections : mockSections,
    trendingTopics: hasTopics(topics) ? topics : getMockTrendingTopics(),
    videos: hasVideos(videos) ? videos : mockVideos,
  };
}

export async function getAllSections() {
  const sections = await sanityFetch<Section[]>(sectionsQuery);
  return hasSections(sections) ? sections : mockSections;
}

export async function getAllTopics() {
  const topics = await sanityFetch<Topic[]>(topicsQuery);
  return hasTopics(topics) ? topics : mockTopics;
}

export async function getTrendingTopics() {
  const topics = await sanityFetch<Topic[]>(trendingTopicsQuery);
  return hasTopics(topics) ? topics : getMockTrendingTopics();
}

export async function getSectionBySlug(slug: string) {
  const section = await sanityFetch<Section>(sectionBySlugQuery, { slug });
  return section ?? mockSections.find((item) => item.slug === slug) ?? null;
}

export async function getArticlesBySection(slug: string, limit = 24) {
  const articles = await sanityFetch<SanityArticle[]>(articlesBySectionQuery, { slug, limit });
  const normalizedArticles = normalizeArticles(articles);
  return hasArticles(normalizedArticles) ? normalizedArticles : getMockArticlesBySection(slug);
}

export async function getArticleBySlug(slug: string) {
  const article = await sanityFetch<SanityArticle>(articleBySlugQuery, { slug });
  return normalizeArticle(article) ?? mockArticles.find((item) => item.slug === slug) ?? null;
}

export async function getRelatedArticles(article: Article, count = 4) {
  const relatedArticles = await sanityFetch<SanityArticle[]>(relatedArticlesQuery, {
    slug: article.slug,
    sectionSlug: article.section.slug,
    topicSlugs: (article.topics ?? []).map((topic) => topic.slug),
    count,
  });
  const normalizedArticles = normalizeArticles(relatedArticles);

  return hasArticles(normalizedArticles)
    ? normalizedArticles
    : getMockRelatedArticles(article, count);
}

export async function getTopicBySlug(slug: string) {
  const topic = await sanityFetch<Topic>(topicBySlugQuery, { slug });
  return topic ?? mockTopics.find((item) => item.slug === slug) ?? null;
}

export async function getArticlesByTopic(slug: string, limit = 24) {
  const articles = await sanityFetch<SanityArticle[]>(articlesByTopicQuery, { slug, limit });
  const normalizedArticles = normalizeArticles(articles);

  if (hasArticles(normalizedArticles)) {
    return normalizedArticles;
  }

  return mockArticles.filter((article) =>
    article.topics.some((topic) => topic.slug === slug)
  );
}

export async function getSearchArticles(query: string, limit = 30) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const searchTerm = `${trimmedQuery}*`;
  const articles = await sanityFetch<SanityArticle[]>(searchArticlesQuery, {
    term: searchTerm,
    limit,
  });
  const normalizedArticles = normalizeArticles(articles);

  if (hasArticles(normalizedArticles)) {
    return normalizedArticles;
  }

  const lowerQuery = trimmedQuery.toLowerCase();
  return mockArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.excerpt.toLowerCase().includes(lowerQuery) ||
      article.section.name.toLowerCase().includes(lowerQuery) ||
      article.topics.some((topic) => topic.name.toLowerCase().includes(lowerQuery))
  );
}

export async function getVideos(limit = 6) {
  const videos = await sanityFetch<Video[]>(videosQuery);
  return hasVideos(videos) ? videos.slice(0, limit) : mockVideos.slice(0, limit);
}

export async function getAllVideos(limit = 24) {
  const videos = await sanityFetch<Video[]>(allVideosQuery, { limit });
  return hasVideos(videos) ? videos : mockVideos.slice(0, limit);
}

export async function getVideoBySlug(slug: string) {
  const video = await sanityFetch<Video>(videoBySlugQuery, { slug });
  return video ?? mockVideos.find((v) => v.slug === slug) ?? null;
}

export async function getSubSectionBySlug(sectionSlug: string, subSectionSlug: string) {
  const subSection = await sanityFetch<SubSection>(subSectionBySlugQuery, {
    slug: subSectionSlug,
    sectionSlug,
  });
  if (subSection) return subSection;

  const section = mockSections.find((s) => s.slug === sectionSlug);
  if (!section) return null;

  const name = subSectionSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    _id: `mock-${sectionSlug}-${subSectionSlug}`,
    _type: 'subSection' as const,
    name,
    slug: subSectionSlug,
    section,
  };
}

const FALLBACK_HEADLINES: string[] = [];

export async function getBreakingNewsHeadlines(): Promise<string[]> {
  let articles = await sanityFetch<{ title: string }[]>(breakingNewsQuery);
  if (!articles || articles.length === 0) {
    articles = await sanityFetch<{ title: string }[]>(latestHeadlinesQuery);
  }
  if (!articles || articles.length === 0) return FALLBACK_HEADLINES;
  return articles.map((a) => a.title);
}

export async function getHindiArticles(limit = 24, category?: string): Promise<Article[]> {
  if (hasSanityConfig) {
    const categoryFilter = category && category !== 'all'
      ? ` && hindiCategory == "${category}"`
      : '';
    const sanityArticles = await sanityFetch<SanityArticle[]>(
      groq`*[_type == "article" && language == "hi"${categoryFilter}] | order(publishedAt desc) [0...$limit] ${articleProjection}`,
      { limit }
    );
    const normalized = normalizeArticles(sanityArticles);
    if (hasArticles(normalized)) return normalized;
  }
  let articles = mockHindiArticles;
  if (category && category !== 'all') {
    articles = articles.filter((a) => a.hindiCategory === category);
  }
  return articles.slice(0, limit);
}

export async function getHindiArticleBySlug(slug: string): Promise<Article | null> {
  if (hasSanityConfig) {
    const article = await sanityFetch<SanityArticle>(
      groq`*[_type == "article" && language == "hi" && slug.current == $slug][0] ${articleProjection}`,
      { slug }
    );
    const normalized = normalizeArticle(article);
    if (normalized) return normalized;
  }
  return mockHindiArticles.find((a) => a.slug === slug) ?? null;
}
