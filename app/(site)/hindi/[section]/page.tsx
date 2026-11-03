import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllSections,
  getSectionBySlug,
  getHindiArticlesBySection,
  getSubSectionsBySection,
  getSectionBreakingNews,
  getTrendingTopics,
} from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import HindiSubNav from '@/app/components/layout/HindiSubNav';
import SectionSubNav from '@/app/components/layout/SectionSubNav';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import AdSlot from '@/app/components/modules/AdSlot';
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
  const [section, results, subSections, sectionBreakingNews, trendingTopics] = await Promise.all([
    getSectionBySlug(sectionSlug),
    getHindiArticlesBySection(sectionSlug, undefined, PAGE_SIZE + 1, (page - 1) * PAGE_SIZE),
    getSubSectionsBySection(sectionSlug),
    getSectionBreakingNews(sectionSlug),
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
    <div lang="hi" className="min-h-screen -mt-3 lg:-mt-5">
      {/* Section Header */}
      <div className="bg-[var(--color-brand-crimson)] text-white">
        <div className="container-news py-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-10 bg-white rounded-full opacity-60" />
            <div>
              <h1 className="text-2xl lg:text-3xl font-black tracking-tight">{section.hindiName ?? section.name}</h1>
              <p className="text-sm text-white/80 mt-0.5">हिंदी समाचार</p>
            </div>
          </div>
        </div>
      </div>

      <HindiSubNav activeSection={sectionSlug} />

      {/* Section Breaking News */}
      {sectionBreakingNews.length > 0 && (
        <div className="bg-[var(--color-breaking)] text-white">
          <div className="container-news py-2">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
              <span className="shrink-0 text-xs font-black uppercase tracking-wider bg-white text-[var(--color-breaking)] px-2 py-0.5 rounded">
                ब्रेकिंग
              </span>
              <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
                {sectionBreakingNews.map((a) => (
                  <a
                    key={a._id}
                    href={`/hindi/${sectionSlug}/${a.slug}`}
                    className="shrink-0 text-sm font-medium hover:underline whitespace-nowrap"
                  >
                    {a.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SubSection Filter Nav */}
      {subSections.length > 0 && (
        <SectionSubNav subSections={subSections} sectionSlug={sectionSlug} isHindi />
      )}

      <div className="container-news">
        <Breadcrumbs items={[
          { label: 'हिंदी', href: '/hindi' },
          { label: section.hindiName ?? section.name, href: `/hindi/${sectionSlug}` },
        ]} />
      </div>

      <div className="container-news mt-2">
        <TrendingRail topics={trendingTopics} />
      </div>

      <div className="container-news mt-6">
        <div className="homepage-grid">
          <div className="min-w-0 space-y-6">
            {articles.length === 0 ? (
              <div className="py-16 text-center text-[var(--color-text-tertiary)]">
                <p className="text-lg">इस श्रेणी में कोई समाचार उपलब्ध नहीं है।</p>
              </div>
            ) : (
              <>
                {leadArticle && (
                  <StoryCard article={leadArticle} variant="featured" showExcerpt imageAspect="aspect-[16/9]" priority />
                )}

                <AdSlot slotId="hindi-section-banner" width={728} height={90} />

                <div className="section-grid">
                  {gridArticles.map((article) => (
                    <StoryCard key={article._id} article={article} />
                  ))}
                </div>

                <AdSlot slotId="hindi-section-inline" width={728} height={90} />

                {listArticles.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                      और खबरें — {section.name}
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

          <aside className="hidden lg:block space-y-6" aria-label="Hindi section sidebar">
            <AdSlot slotId="hindi-section-sidebar-top" width={300} height={250} />
            <div className="sticky top-32">
              <AdSlot slotId="hindi-section-sidebar-sticky" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
