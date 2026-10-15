import type { Metadata } from 'next';
import SearchPageClient from '@/app/(site)/search/SearchPageClient';
import { getAllSections, getHomepageData } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Search',
  robots: { index: false, follow: true },
};

export default async function SearchPage() {
  const [{ articles, trendingTopics }, sections] = await Promise.all([
    getHomepageData(),
    getAllSections(),
  ]);

  return (
    <SearchPageClient
      articles={articles}
      sections={sections}
      trendingTopics={trendingTopics}
    />
  );
}
