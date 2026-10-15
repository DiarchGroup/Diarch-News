import type { MetadataRoute } from 'next';
import { getAllSections, getArticlesBySection } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const sections = await getAllSections();

  const articleEntries: MetadataRoute.Sitemap = [];
  for (const section of sections) {
    const articles = await getArticlesBySection(section.slug, 100);
    for (const article of articles) {
      articleEntries.push({
        url: `${baseUrl}/${section.slug}/${article.slug}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  }

  const sectionEntries: MetadataRoute.Sitemap = sections.map((section) => ({
    url: `${baseUrl}/${section.slug}`,
    lastModified: new Date(),
    changeFrequency: 'hourly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${baseUrl}/english`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    ...sectionEntries,
    ...articleEntries,
  ];
}
