import groq from 'groq';
import { unstable_rethrow } from 'next/navigation';
import type { Article, Edition, Section, SubSection, Topic, Video } from '@/types/content';
import {
  articles as mockArticles,
  editions as mockEditions,
  hindiArticles as mockHindiArticles,
  getArticlesBySection as getMockArticlesBySection,
  getRelatedArticles as getMockRelatedArticles,
  getSubSectionsBySection as getMockSubSectionsBySection,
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
  hindiName,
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

const articleListProjection = `{
  _id,
  _type,
  title,
  "slug": slug.current,
  "legacySlugs": legacySlugs,
  excerpt,
  "heroImage": heroImage${imageProjection},
  "author": author->${authorProjection},
  "section": section->${sectionProjection},
  "subSection": subSection->{
    _id, _type, name, hindiName,
    "slug": slug.current,
    "section": section->${sectionProjection},
    order
  },
  "topics": (topics[]->)[!(_id match "seed-*")]${topicProjection},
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
  views,
  language,
  hindiCategory,
  seoTitle,
  seoDescription,
  "ogImage": ogImage${imageProjection}
}`;

const articleProjection = articleListProjection.replace(/}$/, `, body, adMarkers }`);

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
  "topics": (topics[]->)[!(_id match "seed-*")]${topicProjection},
  publishedAt,
  description
}`;

const editionProjection = `{
  _id,
  _type,
  city,
  "slug": slug.current,
  isDefault
}`;

const sectionsQuery = groq`*[_type == "section"] | order(order asc, name asc) ${sectionProjection}`;
const editionsQuery = groq`*[_type == "edition"] | order(order asc, city asc) ${editionProjection}`;
const editionBySlugQuery = groq`*[_type == "edition" && slug.current == $slug][0] ${editionProjection}`;
const topicsQuery = groq`*[_type == "topic" && !(_id match "seed-*")] | order(name asc) ${topicProjection}`;
const trendingTopicsQuery = groq`*[_type == "topic" && !(_id match "seed-*") && isTrending == true] | order(name asc) ${topicProjection}`;
const homepageArticlesQuery = groq`*[_type == "article" && !(_id match "seed-*") && language != "hi"] | order(coalesce(publishedAt, _createdAt) desc)[0...24] ${articleListProjection}`;
const videosQuery = groq`*[_type == "video"] | order(coalesce(publishedAt, _createdAt) desc)[0...6] ${videoProjection}`;
const articleBySlugQuery = groq`*[_type == "article" && !(_id match "seed-*") && slug.current == $slug][0] ${articleProjection}`;
const articleByIdQuery = groq`*[_type == "article" && !(_id match "seed-*") && _id == $id][0] ${articleProjection}`;
const relatedArticlesQuery = groq`*[
  _type == "article" && !(_id match "seed-*") &&
  language != "hi" &&
  slug.current != $slug &&
  (
    section->slug.current == $sectionSlug ||
    count(((topics[]->)[!(_id match "seed-*")].slug.current)[@ in $topicSlugs]) > 0
  )
] | order(coalesce(publishedAt, _createdAt) desc)[0...$count] ${articleListProjection}`;
const sectionBySlugQuery = groq`*[_type == "section" && slug.current == $slug][0] ${sectionProjection}`;
const articlesBySectionQuery = groq`*[_type == "article" && !(_id match "seed-*") && language != "hi" && section->slug.current == $slug] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleListProjection}`;
const topicBySlugQuery = groq`*[_type == "topic" && !(_id match "seed-*") && slug.current == $slug][0] ${topicProjection}`;
const articlesByTopicQuery = groq`*[_type == "article" && !(_id match "seed-*") && language != "hi" && $slug in (topics[]->)[!(_id match "seed-*")].slug.current] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleListProjection}`;
const searchArticlesQuery = groq`*[
  _type == "article" && !(_id match "seed-*") && language != "hi" && (
    title match $term ||
    excerpt match $term ||
    section->name match $term ||
    count((topics[]->)[!(_id match "seed-*") && name match $term]) > 0
  )
] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleListProjection}`;
// $hindi: true → Hindi headlines, false → everything not tagged Hindi
const breakingNewsQuery = groq`*[_type == "article" && !(_id match "seed-*") && isBreaking == true && dateTime(publishedAt) >= dateTime(now()) - 86400 && dateTime(publishedAt) <= dateTime(now()) && (language == "hi") == $hindi] | order(coalesce(publishedAt, _createdAt) desc)[0...4] { title }`;
const videoBySlugQuery = groq`*[_type == "video" && slug.current == $slug][0] ${videoProjection}`;
const allVideosQuery = groq`*[_type == "video"] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${videoProjection}`;
const subSectionBySlugQuery = groq`*[_type == "subSection" && slug.current == $slug && section->slug.current == $sectionSlug][0] {
  _id, _type, name, hindiName, "slug": slug.current, "section": section->${sectionProjection}, order
}`;
const recentArticlesQuery = groq`*[_type == "article" && !(_id match "seed-*") && defined(slug.current) && defined(title) && defined(section->slug.current) && dateTime(publishedAt) >= dateTime($since) && dateTime(publishedAt) <= dateTime(now())] | order(publishedAt desc)[0...1000] {
  title,
  "slug": slug.current,
  "sectionSlug": section->slug.current,
  publishedAt,
  language
}`;

export function decodeRouteSegment(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

// Returns null when Sanity is off or unreachable. An empty list from Sanity is real and must stay empty.
async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!hasSanityConfig || !sanityClient) {
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { revalidate: 60, tags: ['content'] },
    });
  } catch (error) {
    unstable_rethrow(error);
    console.warn('Sanity fetch failed.', error);
    return null;
  }
}

// Mock content is only for local dev without Sanity env. When Sanity is configured, a missing or
// failed lookup must 404 / list nothing, never serve placeholder stories on the live site.
function devMock<T>(mock: () => T, empty: T): T {
  return hasSanityConfig || process.env.NODE_ENV === 'production' ? empty : mock();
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

function hasSections(value: Section[] | null): value is Section[] {
  return Array.isArray(value) && value.length > 0;
}

function hasEditions(value: Edition[] | null): value is Edition[] {
  return Array.isArray(value) && value.length > 0;
}

export async function getAllEditions() {
  const editions = await sanityFetch<Edition[]>(editionsQuery);
  return hasEditions(editions) ? editions : mockEditions;
}

export async function getEditionBySlug(slug: string) {
  const edition = await sanityFetch<Edition>(editionBySlugQuery, { slug });
  return edition ?? mockEditions.find((item) => item.slug === slug) ?? null;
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
    articles: normalizedArticles ?? devMock(() => mockArticles, []),
    sections: hasSections(sections) ? sections : mockSections,
    trendingTopics: topics ?? devMock(() => getMockTrendingTopics(), []),
    videos: videos ?? devMock(() => mockVideos, []),
  };
}

export async function getAllSections() {
  const sections = await sanityFetch<Section[]>(sectionsQuery);
  return hasSections(sections) ? sections : mockSections;
}

export async function getAllTopics() {
  const topics = await sanityFetch<Topic[]>(topicsQuery);
  return topics ?? devMock(() => mockTopics, []);
}

export async function getTrendingTopics() {
  const topics = await sanityFetch<Topic[]>(trendingTopicsQuery);
  return topics ?? devMock(() => getMockTrendingTopics(), []);
}

export async function getSectionBySlug(slug: string) {
  const section = await sanityFetch<Section>(sectionBySlugQuery, { slug });
  return section ?? mockSections.find((item) => item.slug === slug) ?? null;
}

export async function getArticlesBySection(slug: string, limit = 24) {
  const articles = await sanityFetch<SanityArticle[]>(articlesBySectionQuery, { slug, limit });
  return normalizeArticles(articles) ?? devMock(() => getMockArticlesBySection(slug), []);
}

export async function getArticleBySlug(slug: string) {
  const article = await sanityFetch<SanityArticle>(articleBySlugQuery, { slug });
  return normalizeArticle(article) ?? devMock(() => mockArticles.find((item) => item.slug === slug) ?? null, null);
}

export async function getArticleById(id: string) {
  const article = await sanityFetch<SanityArticle>(articleByIdQuery, { id });
  return normalizeArticle(article)
    ?? devMock(() => [...mockArticles, ...mockHindiArticles].find((item) => item._id === id) ?? null, null);
}

export async function getRelatedArticles(article: Article, count = 4) {
  const relatedArticles = await sanityFetch<SanityArticle[]>(relatedArticlesQuery, {
    slug: article.slug,
    sectionSlug: article.section.slug,
    topicSlugs: (article.topics ?? []).map((topic) => topic.slug),
    count,
  });
  const normalizedArticles = normalizeArticles(relatedArticles);

  return normalizedArticles ?? devMock(() => getMockRelatedArticles(article, count), []);
}

export async function getTopicBySlug(slug: string) {
  const topic = await sanityFetch<Topic>(topicBySlugQuery, { slug });
  return topic ?? devMock(() => mockTopics.find((item) => item.slug === slug) ?? null, null);
}

export async function getArticlesByTopic(slug: string, limit = 24) {
  const articles = await sanityFetch<SanityArticle[]>(articlesByTopicQuery, { slug, limit });
  const normalizedArticles = normalizeArticles(articles);

  if (normalizedArticles) {
    return normalizedArticles;
  }

  return devMock(() => mockArticles.filter((article) =>
    article.topics.some((topic) => topic.slug === slug)
  ), []);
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

  if (normalizedArticles) {
    return normalizedArticles;
  }

  if (hasSanityConfig || process.env.NODE_ENV === 'production') {
    return [];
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

export async function getHindiSearchArticles(query: string, limit = 30) {
  const term = query.trim();
  if (!term) return [];
  const articles = await sanityFetch<SanityArticle[]>(
    groq`*[_type == "article" && !(_id match "seed-*") && language == "hi" && (title match $term || excerpt match $term)] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit] ${articleListProjection}`,
    { term: `${term}*`, limit }
  );
  return normalizeArticles(articles) ?? devMock(() => mockHindiArticles.filter(article =>
    article.title.includes(term) || article.excerpt.includes(term)
  ).slice(0, limit), []);
}

export async function getVideos(limit = 6) {
  const videos = await sanityFetch<Video[]>(videosQuery);
  return (videos ?? devMock(() => mockVideos, [])).slice(0, limit);
}

export async function getAllVideos(limit = 24) {
  const videos = await sanityFetch<Video[]>(allVideosQuery, { limit });
  return videos ?? devMock(() => mockVideos.slice(0, limit), []);
}

export async function getVideoBySlug(slug: string) {
  const video = await sanityFetch<Video>(videoBySlugQuery, { slug });
  return video ?? devMock(() => mockVideos.find((v) => v.slug === slug) ?? null, null);
}

export async function getSubSectionBySlug(sectionSlug: string, subSectionSlug: string) {
  const decodedSubSectionSlug = decodeRouteSegment(subSectionSlug);
  if (/\s/.test(decodedSubSectionSlug)) return null;
  const subSection = await sanityFetch<SubSection>(subSectionBySlugQuery, {
    slug: decodedSubSectionSlug,
    sectionSlug,
  });
  if (subSection) return subSection;

  return getMockSubSectionsBySection(sectionSlug)
    .find((item) => item.slug === decodedSubSectionSlug) ?? null;
}

const FALLBACK_HEADLINES: string[] = [];

export async function getBreakingNewsHeadlines(hindi = false): Promise<string[]> {
  const articles = await sanityFetch<{ title: string }[]>(breakingNewsQuery, { hindi });
  if (!articles || articles.length === 0) return FALLBACK_HEADLINES;
  return articles.map((a) => a.title);
}

export async function getHindiArticles(limit = 24, category?: string): Promise<Article[]> {
  if (hasSanityConfig) {
    const categoryFilter = category && category !== 'all'
      ? ` && hindiCategory == "${category}"`
      : '';
    const sanityArticles = await sanityFetch<SanityArticle[]>(
      groq`*[_type == "article" && !(_id match "seed-*") && language == "hi"${categoryFilter}] | order(publishedAt desc) [0...$limit] ${articleListProjection}`,
      { limit }
    );
    const normalized = normalizeArticles(sanityArticles);
    return normalized ?? [];
  }
  let articles = devMock(() => mockHindiArticles, []);
  if (category && category !== 'all') {
    articles = articles.filter((a) => a.hindiCategory === category);
  }
  return articles.slice(0, limit);
}

export async function getHindiArticleBySlug(slug: string): Promise<Article | null> {
  const decodedSlug = decodeRouteSegment(slug);
  if (hasSanityConfig) {
    const article = await sanityFetch<SanityArticle>(
      groq`*[_type == "article" && !(_id match "seed-*") && language == "hi" && (slug.current == $slug || $slug in legacySlugs)][0] ${articleProjection}`,
      { slug: decodedSlug }
    );
    return normalizeArticle(article);
  }
  return devMock(() => mockHindiArticles.find((a) => a.slug === decodedSlug) ?? null, null);
}

export async function getSubSectionsBySection(sectionSlug: string): Promise<SubSection[]> {
  if (hasSanityConfig) {
    const result = await sanityFetch<SubSection[]>(
      groq`*[_type == "subSection" && section->slug.current == $sectionSlug] | order(order asc) {
        _id, _type, name, hindiName, "slug": slug.current, "section": section->${sectionProjection}, order
      }`,
      { sectionSlug }
    );
    if (result) return result.filter((item) => item.slug && !/\s/.test(item.slug));
    return [];
  }
  return devMock(() => getMockSubSectionsBySection(sectionSlug), []);
}

export async function getHindiArticlesBySection(
  sectionSlug: string,
  subSectionSlug?: string,
  limit = 24,
  offset = 0
): Promise<Article[]> {
  const subFilter = subSectionSlug
    ? ` && subSection->slug.current == "${subSectionSlug}"`
    : '';
  if (hasSanityConfig) {
    const articles = await sanityFetch<SanityArticle[]>(
      groq`*[_type == "article" && !(_id match "seed-*") && language == "hi" && section->slug.current == $sectionSlug${subFilter}]
           | order(publishedAt desc) [$offset...$end] ${articleListProjection}`,
      { sectionSlug, offset, end: offset + limit }
    );
    const normalized = normalizeArticles(articles);
    return normalized ?? [];
  }
  let result = devMock(() => mockHindiArticles.filter((a) => a.section?.slug === sectionSlug), []);
  if (subSectionSlug) {
    result = result.filter((a) => a.subSection?.slug === subSectionSlug);
  }
  return result.slice(offset, offset + limit);
}

export async function getArticlesBySubSection(
  sectionSlug: string,
  subSectionSlug: string,
  limit = 24
): Promise<Article[]> {
  if (hasSanityConfig) {
    const articles = await sanityFetch<SanityArticle[]>(
      groq`*[_type == "article" && !(_id match "seed-*") && language != "hi" && section->slug.current == $sectionSlug && subSection->slug.current == $subSectionSlug]
           | order(publishedAt desc) [0...$limit] ${articleListProjection}`,
      { sectionSlug, subSectionSlug, limit }
    );
    const normalized = normalizeArticles(articles);
    return normalized ?? [];
  }
  return devMock(() => mockArticles
    .filter((a) => a.section?.slug === sectionSlug && a.subSection?.slug === subSectionSlug)
    .slice(0, limit), []);
}

export async function getSectionBreakingNews(sectionSlug: string): Promise<Article[]> {
  if (hasSanityConfig) {
    const articles = await sanityFetch<SanityArticle[]>(
      groq`*[_type == "article" && !(_id match "seed-*") && language != "hi" && isBreaking == true && dateTime(publishedAt) >= dateTime(now()) - 86400 && dateTime(publishedAt) <= dateTime(now()) && section->slug.current == $sectionSlug]
           | order(publishedAt desc) [0...5] ${articleListProjection}`,
      { sectionSlug }
    );
    const normalized = normalizeArticles(articles);
    if (normalized) return normalized;
  }
  return [];
}

export type SitemapArticle = {
  slug: string;
  sectionSlug: string;
  publishedAt?: string;
  updatedAt?: string;
  language?: string;
};

/** Minimal projection keeps the sitemap inventory small enough for the data cache. */
export async function getSitemapArticles(): Promise<SitemapArticle[]> {
  const articles = await sanityFetch<SitemapArticle[]>(groq`*[_type == "article" && !(_id match "seed-*") && defined(slug.current) && defined(section->slug.current)] | order(publishedAt desc)[0...20000] {
    "slug": slug.current, "sectionSlug": section->slug.current, language, publishedAt, updatedAt
  }`);
  return articles ?? [];
}

export type NewsSitemapArticle = {
  title: string;
  slug: string;
  sectionSlug: string;
  publishedAt: string;
  language?: 'en' | 'hi';
};

/** Articles published within the last `hoursBack` hours, for the Google News sitemap. */
export async function getRecentArticlesForNewsSitemap(hoursBack = 48): Promise<NewsSitemapArticle[]> {
  const since = new Date(Date.now() - hoursBack * 60 * 60 * 1000).toISOString();

  const articles = await sanityFetch<NewsSitemapArticle[]>(recentArticlesQuery, { since });
  if (articles || hasSanityConfig || process.env.NODE_ENV === 'production') {
    return articles ?? [];
  }

  const sinceMs = Date.parse(since);
  return mockArticles
    .filter((a) => a.section?.slug && Date.parse(a.publishedAt) >= sinceMs)
    .map((a) => ({
      title: a.title,
      slug: a.slug,
      sectionSlug: a.section.slug,
      publishedAt: a.publishedAt,
      language: a.language,
    }));
}
