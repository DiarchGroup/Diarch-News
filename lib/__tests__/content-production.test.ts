import {
  getHomepageData, getArticleBySlug, getArticleById, getSearchArticles,
  getArticlesBySection, getArticlesByTopic, getArticlesBySubSection,
  getHindiArticles, getHindiArticleBySlug, getHindiArticlesBySection,
  getRecentArticlesForNewsSitemap,
} from '../content';

jest.mock('../sanity', () => ({ hasSanityConfig: false, sanityClient: null }));

test('a misconfigured production site never falls back to sample articles', async () => {
  const original = process.env.NODE_ENV;
  Object.defineProperty(process.env, 'NODE_ENV', { value: 'production', configurable: true, writable: true });
  try {
    expect((await getHomepageData()).articles).toEqual([]);
    expect(await getArticleBySlug('anything')).toBeNull();
    expect(await getArticleById('anything')).toBeNull();
    expect(await getSearchArticles('India')).toEqual([]);
    expect(await getArticlesBySection('india')).toEqual([]);
    expect(await getArticlesByTopic('news')).toEqual([]);
    expect(await getArticlesBySubSection('india', 'politics')).toEqual([]);
    expect(await getHindiArticles()).toEqual([]);
    expect(await getHindiArticleBySlug('anything')).toBeNull();
    expect(await getHindiArticlesBySection('india')).toEqual([]);
    expect(await getRecentArticlesForNewsSitemap()).toEqual([]);
  } finally {
    Object.defineProperty(process.env, 'NODE_ENV', { value: original, configurable: true, writable: true });
  }
});
