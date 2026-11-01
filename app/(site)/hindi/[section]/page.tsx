import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllSections,
  getSectionBySlug,
  getHindiArticlesBySection,
  getSubSectionsBySection,
  getTrendingTopics,
} from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import ResponsiveAd from '@/app/components/modules/ResponsiveAd';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import SectionSubNav from '@/app/components/layout/SectionSubNav';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import TrendingRail from '@/app/components/modules/TrendingRail';

interface HindiSectionPageProps {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ page?: string }>;
}

const PAGE_SIZE = 24;
function pageNumber(value?: string): number {
  if (!value || !/^[1-9]\d*$/.test(value)) return 1;
  const page = Number(value);
  return Number.isSafeInteger(page) && page <= 10000 ? page : 1;
}

export async function generateStaticParams() {
  const sections = await getAllSections();
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params, searchParams }: HindiSectionPageProps): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = await getSectionBySlug(sectionSlug);
  const page = pageNumber((await searchParams).page);
  if (!section) return {};
  return {
    title: `${section.hindiName ?? section.name} — हिंदी समाचार`,
    alternates: { canonical: `/hindi/${section.slug}${page > 1 ? `?page=${page}` : ""}` },
    description: `${section.hindiName ?? section.name} की ताज़ा खबरें हिंदी में।`,
    openGraph: { title: `${section.hindiName ?? section.name} — हिंदी समाचार | Diarch News`, description: `${section.hindiName ?? section.name} की ताज़ा खबरें हिंदी में।`, url: `/hindi/${section.slug}`, locale: 'hi_IN', siteName: 'Diarch News', type: 'website' },
  };
}

export default async function HindiSectionPage({ params, searchParams }: HindiSectionPageProps) {
  const { section: sectionSlug } = await params;

  const page = pageNumber((await searchParams).page);
  const [section, results, subSections, trendingTopics] = await Promise.all([
    getSectionBySlug(sectionSlug),
    getHindiArticlesBySection(sectionSlug, undefined, PAGE_SIZE + 1, (page - 1) * PAGE_SIZE),
    getSubSectionsBySection(sectionSlug),
    getTrendingTopics(),
  ]);

  if (!section) notFound();

  const hasNext = results.length > PAGE_SIZE;
  const articles = results.slice(0, PAGE_SIZE);
  if (page > 1 && articles.length === 0) notFound();
  const leadArticle = articles[0];
  const gridArticles = articles.slice(1, 7);
  const listArticles = articles.slice(7);

  return (
    <div lang="hi">
      <div className="container-news pt-5 pb-2">
        <Breadcrumbs items={[{ label: 'हिंदी', href: '/hindi' }, { label: section.hindiName ?? section.name, href: `/hindi/${sectionSlug}` }]} />
        <div className="news-page-heading"><div><p className="news-eyebrow">हिंदी समाचार</p><h1>{section.hindiName ?? section.name}</h1></div></div>
      </div>

      {/* SubSection Filter Nav */}
      {subSections.length > 0 && (
        <SectionSubNav subSections={subSections} sectionSlug={sectionSlug} isHindi />
      )}

      <div className="container-news mt-2">
        <TrendingRail topics={trendingTopics} />
      </div>

      <div className="container-news mt-6">
        <div className="max-w-5xl">
          <div className="min-w-0 space-y-6">
            {articles.length === 0 ? (
              <div className="py-16 text-center text-[var(--color-text-tertiary)]">
                <p className="text-lg">इस श्रेणी में कोई समाचार उपलब्ध नहीं है।</p>
                <ResponsiveAd slotId="hindi-section-empty" />
              </div>
            ) : (
              <>
                {leadArticle && (
                  <StoryCard article={leadArticle} variant="featured" showExcerpt imageAspect="aspect-[16/9]" priority />
                )}


                <ResponsiveAd slotId="hindi-section-banner" />
                <div className="section-grid">
                  {gridArticles.map((article) => (
                    <StoryCard key={article._id} article={article} />
                  ))}
                </div>


                {listArticles.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                      और खबरें — {section.hindiName ?? section.name}
                    </h2>
                    <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                      {listArticles.map((article) => (
                        <HeadlineItem key={article._id} article={article} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
            {(page > 1 || hasNext) && (
              <nav aria-label="समाचार पृष्ठ" className="flex items-center justify-between gap-4 py-4">
                {page > 1 ? <Link href={`/hindi/${sectionSlug}${page === 2 ? '' : `?page=${page - 1}`}`} className="underline">← पिछला पृष्ठ</Link> : <span />}
                <span>पृष्ठ {page}</span>
                {hasNext && <Link href={`/hindi/${sectionSlug}?page=${page + 1}`} className="underline">अगला पृष्ठ →</Link>}
              </nav>
            )}
          </div>


        </div>
      </div>
    </div>
  );
}
