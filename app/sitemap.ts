import type { MetadataRoute } from 'next';
import { getAllSections, getSitemapArticles } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const sections = await getAllSections();

  const articles = await getSitemapArticles();
  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => {
    const modified = article.updatedAt || article.publishedAt;
    const modifiedTime = modified ? Date.parse(modified) : NaN;
    return {
      url: `${baseUrl}${article.language === 'hi' ? '/hindi' : ''}/${article.sectionSlug}/${article.slug}`,
      ...(Number.isFinite(modifiedTime) ? { lastModified: new Date(modifiedTime) } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    };
  });

  const sectionEntries: MetadataRoute.Sitemap = sections.flatMap((section) =>
    [`/${section.slug}`, `/hindi/${section.slug}`].map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: 'hourly' as const,
      priority: 0.8,
    }))
  );

  const staticEntries: MetadataRoute.Sitemap = ['/english', '/about', '/contact'].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === '/english' ? 'hourly' : 'monthly',
    priority: path === '/english' ? 0.9 : 0.5,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: 'hourly',
      priority: 1,
    },
    ...staticEntries,
    ...sectionEntries,
    ...articleEntries,
  ];
}
