import { Metadata } from 'next';
import { getAbsoluteUrl } from '@/lib/site';
import { notFound } from 'next/navigation';
import { getAllSections, getArticlesBySection, getSectionBySlug, getSubSectionsBySection, getSectionBreakingNews, getTrendingTopics } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import SectionSubNav from '@/app/components/layout/SectionSubNav';
import AdSlot from '@/app/components/modules/AdSlot';
import TrendingRail from '@/app/components/modules/TrendingRail';

interface SectionPageProps {
  params: Promise<{ section: string }>;
}

export async function generateStaticParams() {
  const sections = await getAllSections();
  return sections.map((section) => ({
    section: section.slug,
  }));
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = await getSectionBySlug(sectionSlug);
  if (!section) return {};

  return {
    title: `${section.name} News`,
    alternates: { canonical: `/${section.slug}` },
    description: `Latest ${section.name.toLowerCase()} news, analysis, and updates from Diarch News. Stay informed with breaking stories and in-depth coverage.`,
    openGraph: {
      title: `${section.name} News | Diarch News`,
      description: `Latest ${section.name.toLowerCase()} news, analysis, and updates from Diarch News.`,
      url: getAbsoluteUrl(`/${section.slug}`),
    },
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section: sectionSlug } = await params;
  const [section, sectionArticles, trendingTopics, sections, subSections, sectionBreakingNews] = await Promise.all([
    getSectionBySlug(sectionSlug),
    getArticlesBySection(sectionSlug),
    getTrendingTopics(),
    getAllSections(),
    getSubSectionsBySection(sectionSlug),
    getSectionBreakingNews(sectionSlug),
  ]);

  if (!section) {
    notFound();
  }

  const displayArticles = sectionArticles;

  const leadArticle = displayArticles[0];
  const gridArticles = displayArticles.slice(1, 7);
  const listArticles = displayArticles.slice(7);

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <div className="container-news">
        <Breadcrumbs items={[{ label: section.name, href: `/${section.slug}` }]} />
      </div>

      {/* Section Header */}
      <div className="container-news mb-6">
        <div className="flex items-center gap-4">
          <div
            className="w-1.5 h-10 rounded-full"
            style={{ backgroundColor: section.color }}
          />
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[var(--color-text-primary)]">
              {section.name}
            </h1>
            {section.description && (
              <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">
                {section.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Section Breaking News */}
      {sectionBreakingNews.length > 0 && (
        <div className="bg-[var(--color-breaking)] text-white">
          <div className="container-news py-2">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
              <span className="shrink-0 whitespace-nowrap text-xs font-black uppercase tracking-wider bg-white text-[var(--color-breaking)] px-2 py-0.5 rounded">
                Breaking
              </span>
              <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
                {sectionBreakingNews.map((a) => (
                  <a
                    key={a._id}
                    href={`/${sectionSlug}/${a.slug}`}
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
        <SectionSubNav subSections={subSections} sectionSlug={sectionSlug} />
      )}

      {/* Trending */}
      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
      </div>

      {/* Main Content */}
      <div className="container-news">
        <div className="homepage-grid">
          {/* Main column */}
          <div className="min-w-0 space-y-6">
            {/* Lead Story */}
            {leadArticle ? (
              <StoryCard
                article={leadArticle}
                variant="featured"
                showExcerpt
                imageAspect="aspect-[16/9]"
                priority
              />
            ) : (
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 text-sm text-[var(--color-text-secondary)]">
                No stories published in this section yet.
              </div>
            )}

            {/* Banner Ad */}
            <AdSlot slotId="section-banner" width={728} height={90} />

            {/* Article Grid */}
            <div className="section-grid">
              {gridArticles.map((article) => (
                <StoryCard key={article._id} article={article} />
              ))}
            </div>

            {/* In-feed Ad */}
            <AdSlot slotId="section-inline" width={728} height={90} />

            {/* More Headlines */}
            {listArticles.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                  More in {section.name}
                </h2>
                <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                  {listArticles.map((article) => (
                    <HeadlineItem key={article._id} article={article} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block space-y-6" aria-label="Section sidebar">
            <AdSlot slotId="section-sidebar-top" width={300} height={250} />

            {/* Related sections */}
            <div className="bg-white rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">
                Explore Sections
              </h3>
              <div className="space-y-1">
                {sections
                  .filter((s) => s._id !== section._id)
                  .slice(0, 8)
                  .map((s) => (
                    <a
                      key={s._id}
                      href={`/${s.slug}`}
                      className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors text-sm"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      {s.name}
                    </a>
                  ))}
              </div>
            </div>

            <div className="sticky top-32">
              <AdSlot slotId="section-sidebar-sticky" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
