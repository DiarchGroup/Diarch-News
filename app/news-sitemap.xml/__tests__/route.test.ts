/** @jest-environment node */
import { GET } from '../route';
import { getRecentArticlesForNewsSitemap } from '@/lib/content';
jest.mock('@/lib/content', () => ({ getRecentArticlesForNewsSitemap: jest.fn() }));

test('emits Hindi and English article URLs with the matching language and escaped titles', async () => {
  (getRecentArticlesForNewsSitemap as jest.Mock).mockResolvedValue([
    { title: 'खबर & तथ्य', slug: 'hindi-story', sectionSlug: 'bihar', language: 'hi', publishedAt: '2026-10-31T12:00:00Z' },
    { title: 'English', slug: 'english-story', sectionSlug: 'india', publishedAt: '2026-10-31T11:00:00Z' },
  ]);
  const xml = await (await GET()).text();
  expect(xml).toContain('<loc>https://www.diarchnews.com/hindi/bihar/hindi-story</loc>');
  expect(xml).toContain('<news:language>hi</news:language>');
  expect(xml).toContain('<news:title>खबर &amp; तथ्य</news:title>');
  expect(xml).toContain('<loc>https://www.diarchnews.com/india/english-story</loc>');
  expect(xml).toContain('<news:language>en</news:language>');
});
