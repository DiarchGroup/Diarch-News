import { evaluate, parse } from 'groq-js';
import { sanityClient } from '../sanity';
import {
  getHomepageData, getArticleBySlug, getArticleById, getArticlesBySection,
  getArticlesByTopic, getSearchArticles, getBreakingNewsHeadlines,
  getRecentArticlesForNewsSitemap, getHindiArticles, getHindiArticleBySlug,
  getHindiArticlesBySection, getArticlesBySubSection, getSectionBreakingNews,
  getRelatedArticles, getTrendingTopics, getTopicBySlug, getHindiSearchArticles, getSubSectionBySlug, getSubSectionsBySection,
} from '../content';

jest.mock('../sanity', () => ({ hasSanityConfig: true, sanityClient: { fetch: jest.fn() } }));

const now = new Date();
const recent = new Date(now.getTime() - 60_000).toISOString();
const old = new Date(now.getTime() - 48 * 3600_000).toISOString();
const section = { _id: 'section', _type: 'section', slug: { current: 'india' } };
const topic = { _id: 'topic', _type: 'topic', name: 'News', isTrending: true, slug: { current: 'news' } };
const seedTopic = { _id: 'seed-topic-demo', _type: 'topic', name: 'Demo', isTrending: true, slug: { current: 'demo' } };
const article = (id: string, language: string | undefined, publishedAt = recent) => ({
  _id: id, _type: 'article', title: 'News', slug: { current: id }, language, publishedAt,
  isBreaking: true, section: { _ref: 'section', _type: 'reference' },
  topics: [{ _ref: 'topic', _type: 'reference' }, { _ref: 'seed-topic-demo', _type: 'reference' }],
});
const docs = [section, topic, seedTopic, article('real-en', 'en'), article('legacy', undefined),
  article('real-hi', 'hi'), article('old-en', 'en', old), article('seed-article-1', 'en')];
const fetchContent = sanityClient!.fetch as jest.Mock;

beforeEach(() => {
  fetchContent.mockReset().mockImplementation(async (query, params) =>
    (await evaluate(parse(query, { params }), { dataset: docs, params, timestamp: now })).get());
});

it('keeps real and untagged English articles while excluding seed and Hindi stories', async () => {
  const home = await getHomepageData();
  expect(home.articles.map(a => a._id)).toEqual(expect.arrayContaining(['real-en', 'legacy']));
  expect(home.articles.map(a => a._id)).not.toContain('seed-article-1');
  expect(home.articles.map(a => a._id)).not.toContain('real-hi');
  expect(await getArticleBySlug('seed-article-1')).toBeNull();
  expect(await getArticleById('seed-article-1')).toBeNull();
  expect((await getArticleBySlug('real-en'))?._id).toBe('real-en');
  expect((await getArticleBySlug('real-en'))?.topics.map(t => t._id)).toEqual(['topic']);
  expect((await getTrendingTopics()).map(t => t._id)).toEqual(['topic']);
  expect(await getTopicBySlug('demo')).toBeNull();
  for (const results of [await getArticlesBySection('india'), await getArticlesByTopic('news'),
    await getSearchArticles('News'), await getArticlesBySubSection('india', 'none'),
    await getRelatedArticles(home.articles[0])]) {
    expect(results.map(a => a._id)).not.toContain('seed-article-1');
  }
  expect((await getRecentArticlesForNewsSitemap()).map(a => a.slug)).toEqual(expect.arrayContaining(['real-en', 'legacy', 'real-hi']));
  expect((await getRecentArticlesForNewsSitemap()).find(a => a.slug === 'real-hi')?.language).toBe('hi');
  expect((await getRecentArticlesForNewsSitemap()).map(a => a.slug)).not.toContain('seed-article-1');
  expect((await getHindiArticles()).map(a => a._id)).toEqual(['real-hi']);
  expect((await getHindiSearchArticles('News')).map(a => a._id)).toEqual(['real-hi']);
  expect((await getHindiArticleBySlug('real-hi'))?._id).toBe('real-hi');
  expect((await getHindiArticlesBySection('india')).map(a => a._id)).toEqual(['real-hi']);
});

it('only shows recent explicitly breaking articles in the ticker and section', async () => {
  expect(await getBreakingNewsHeadlines()).toEqual(['News', 'News']);
  expect((await getSectionBreakingNews('india')).map(a => a._id).sort()).toEqual(['legacy', 'real-en']);
  expect(await getBreakingNewsHeadlines(true)).toEqual(['News']);
});

it('does not replace empty or failed CMS results with articles', async () => {
  fetchContent.mockResolvedValue([]);
  expect((await getHomepageData()).articles).toEqual([]);
  expect(await getBreakingNewsHeadlines()).toEqual([]);
  expect(fetchContent).toHaveBeenCalledTimes(5);
  fetchContent.mockRejectedValue(new Error('offline'));
  const warning = jest.spyOn(console, 'warn').mockImplementation(() => {});
  expect((await getHomepageData()).articles).toEqual([]);
  expect(await getSearchArticles('News')).toEqual([]);
  warning.mockRestore();
});


it('does not expose malformed subsection slugs as generic pages', async () => {
  expect(await getSubSectionBySlug('bihar', 'Biharsharif Land Investment Fraud Case')).toBeNull();
  fetchContent.mockResolvedValue([{ slug: 'valid-slug' }, { slug: 'Bad slug' }]);
  expect((await getSubSectionsBySection('bihar')).map(item => item.slug)).toEqual(['valid-slug']);
});

it('includes only dated, non-seed articles from the past 48 hours in the news sitemap', async () => {
  const future = article('future', 'hi', new Date(now.getTime() + 3600_000).toISOString());
  const missing = { ...article('missing-date', 'hi'), publishedAt: undefined };
  fetchContent.mockImplementation(async (query, params) =>
    (await evaluate(parse(query, { params }), { dataset: [...docs, future, missing], params, timestamp: now })).get());
  const ids = (await getRecentArticlesForNewsSitemap()).map(item => item.slug);
  expect(ids).toEqual(expect.arrayContaining(['real-en', 'legacy', 'real-hi']));
  expect(ids).not.toEqual(expect.arrayContaining(['future', 'missing-date', 'seed-article-1', 'old-en']));
  for (const id of ['future', 'missing-date', 'seed-article-1', 'old-en']) expect(ids).not.toContain(id);
});

it('paginates Hindi section articles without repeating earlier pages', async () => {
  const extra = [article('hi-first', 'hi', new Date(now.getTime() - 1000).toISOString()),
    article('hi-second', 'hi', new Date(now.getTime() - 2000).toISOString())];
  fetchContent.mockImplementation(async (query, params) =>
    (await evaluate(parse(query, { params }), { dataset: [...docs, ...extra], params, timestamp: now })).get());
  expect((await getHindiArticlesBySection('india', undefined, 1, 0)).map(a => a._id)).toEqual(['hi-first']);
  expect((await getHindiArticlesBySection('india', undefined, 1, 1)).map(a => a._id)).toEqual(['hi-second']);
});

it('includes real Hindi, English and untagged articles in the sitemap inventory', async () => {
  const { getSitemapArticles } = await import('../content');
  const items = await getSitemapArticles();
  expect(items.map(item => item.slug)).toEqual(expect.arrayContaining(['real-hi', 'real-en', 'legacy']));
  expect(items.map(item => item.slug)).not.toContain('seed-article-1');
  expect(items.find(item => item.slug === 'real-hi')?.sectionSlug).toBe('india');
});
