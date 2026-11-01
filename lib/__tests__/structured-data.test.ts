import type { Article } from '@/types/content';
import { newsArticleJsonLd } from '../structured-data';

jest.mock('../image', () => ({ getArticleImageUrl: () => '/diarch-news-logo.png' }));

test('serializes real Hindi article details safely without claiming a placeholder is a news image', () => {
  const article = { title: '</script><script>alert(1)</script>', excerpt: 'खबर', language: 'hi', publishedAt: '2026-10-31T10:00:00Z', author: { name: 'Reporter' } } as Article;
  const json = newsArticleJsonLd(article, '/hindi/bihar/story');
  expect(json).not.toContain('</script>');
  expect(JSON.parse(json)).toMatchObject({ '@type': 'NewsArticle', headline: article.title, inLanguage: 'hi', author: { name: 'Reporter' }, mainEntityOfPage: { '@id': 'https://www.diarchnews.com/hindi/bihar/story' } });
  expect(JSON.parse(json)).not.toHaveProperty('image');
});
