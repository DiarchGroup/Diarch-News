import type { Metadata } from 'next';
import Link from 'next/link';
import { FiSearch } from 'react-icons/fi';
import { getAllSections, getSearchArticles, getHindiSearchArticles } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';

export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim().slice(0, 120) : '';
  const [english, hindi, sections] = await Promise.all([
    getSearchArticles(query), getHindiSearchArticles(query), getAllSections(),
  ]);
  const results = [...english, ...hindi].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  return <div className="container-news py-8">
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Search Diarch News</h1>
      <form action="/search" className="flex gap-2">
        <label className="relative min-w-0 flex-1"><span className="sr-only">Search news</span><FiSearch className="absolute left-4 top-1/2 -translate-y-1/2" /><input type="search" name="q" defaultValue={query} placeholder="Search news in English or हिंदी" className="w-full pl-11 pr-3 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-raised)]" /></label>
        <button className="px-4 rounded-lg bg-[var(--color-brand-crimson)] text-white font-semibold">Search</button>
      </form>
    </div>
    {query ? <section className="mt-8"><h2 className="news-section-title">{results.length} result{results.length === 1 ? '' : 's'} for “{query}”</h2>{results.length ? <div className="section-grid mt-4">{results.map(article => <StoryCard key={article._id} article={article} showExcerpt />)}</div> : <p className="py-6 text-[var(--color-text-secondary)]">No stories found. Try different words or browse a section.</p>}</section> : <section className="mt-8"><h2 className="news-section-title">Browse sections</h2><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">{sections.map(section => <Link key={section._id} href={`/${section.slug}`} className="rounded-lg border border-[var(--color-border)] p-4 font-medium hover:text-[var(--color-brand-crimson)]">{section.name} →</Link>)}</div></section>}
  </div>;
}
