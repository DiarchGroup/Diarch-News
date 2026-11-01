import { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  getHindiArticleBySlug,
  getHindiArticlesBySection,
  getHindiArticles,
  getSubSectionBySlug,
  getSubSectionsBySection,
  getSectionBreakingNews,
  getTrendingTopics,
  decodeRouteSegment,
} from '@/lib/content';
import { getArticleImageUrl, getOpenGraphImageUrl } from '@/lib/image';
import type { Article } from '@/types/content';
import { getAbsoluteUrl } from '@/lib/site';
import { newsArticleJsonLd } from '@/lib/structured-data';
import { encodeShortCode } from '@/lib/short-url';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import HindiSubNav from '@/app/components/layout/HindiSubNav';
import SectionSubNav from '@/app/components/layout/SectionSubNav';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import Badge from '@/app/components/ui/Badge';
import ShareBar from '@/app/components/ui/ShareBar';
import ViewCounter from '@/app/components/ui/ViewCounter';
import AdSlot from '@/app/components/modules/AdSlot';
import ResponsiveAd from '@/app/components/modules/ResponsiveAd';
import TrendingRail from '@/app/components/modules/TrendingRail';
import SkeletonCard from '@/app/components/ui/SkeletonCard';
import { PortableText } from '@portabletext/react';
import { portableTextComponents } from '@/app/components/article/portableTextComponents';
import { formatIST } from '@/lib/date';
import { FiCalendar, FiClock, FiUser } from 'react-icons/fi';

interface HindiSlugPageProps {
  params: Promise<{ section: string; slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getHindiArticles();
  return articles.map((a) => ({ section: a.section.slug, slug: a.slug }));
}

export async function generateMetadata({ params }: HindiSlugPageProps): Promise<Metadata> {
  const { section: rawSectionSlug, slug: rawSlug } = await params;
  const sectionSlug = decodeRouteSegment(rawSectionSlug);
  const slug = decodeRouteSegment(rawSlug);
  const article = await getHindiArticleBySlug(slug);
  if (!article || article.section.slug !== sectionSlug) return { alternates: { canonical: `/hindi/${sectionSlug}/${slug}` } };

  const imageUrl = getOpenGraphImageUrl(article, 1200, 630);
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    authors: [{ name: article.author.name }],
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      title: article.title,
      description: article.excerpt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.title }],
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      url: getAbsoluteUrl(`/hindi/${sectionSlug}/${article.slug}`),
    },
    alternates: { canonical: getAbsoluteUrl(`/hindi/${sectionSlug}/${article.slug}`) },
  };
}

// Lists stream in after the article shell. The article lookup, notFound() and redirects
// above them stay outside any Suspense boundary so crawlers get real 404/308s.
async function StreamedTrendingRail() {
  return <TrendingRail topics={await getTrendingTopics()} />;
}

async function HindiRelatedStories({ articles }: { articles: Promise<Article[]> }) {
  const relatedArticles = await articles;
  if (relatedArticles.length === 0) return null;

  return (
    <section className="mt-8 pt-6 border-t border-[var(--color-border)]">
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">और पढ़ें</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {relatedArticles.map((a) => (
          <StoryCard key={a._id} article={a} variant="compact" />
        ))}
      </div>
    </section>
  );
}

async function MoreHindiNews({ articles }: { articles: Promise<Article[]> }) {
  const relatedArticles = await articles;

  return (
    <div className="px-4">
      {relatedArticles.map((a) => (
        <div key={a._id} className="py-3 border-b border-[var(--color-border)] last:border-b-0">
          <Link
            href={`/hindi/${a.section.slug}/${a.slug}`}
            className="text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2"
          >
            {a.title}
          </Link>
        </div>
      ))}
    </div>
  );
}

function SidebarListSkeleton() {
  return (
    <div className="px-4 py-2">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="py-3 space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-2/3 rounded" />
        </div>
      ))}
    </div>
  );
}

export default async function HindiSlugPage({ params }: HindiSlugPageProps) {
  const { section: rawSectionSlug, slug: rawSlug } = await params;
  const sectionSlug = decodeRouteSegment(rawSectionSlug);
  const slug = decodeRouteSegment(rawSlug);

  const article = await getHindiArticleBySlug(slug);

  if (article && article.section.slug === sectionSlug && slug !== article.slug) {
    permanentRedirect(`/hindi/${sectionSlug}/${article.slug}`);
  }

  // Try subsection if no article matches
  if (!article || article.section.slug !== sectionSlug) {
    const [subSection, subSections, sectionBreakingNews, trendingTopics] = await Promise.all([
      getSubSectionBySlug(sectionSlug, slug),
      getSubSectionsBySection(sectionSlug),
      getSectionBreakingNews(sectionSlug),
      getTrendingTopics(),
    ]);

    if (!subSection) notFound();

    const articles = await getHindiArticlesBySection(sectionSlug, slug);
    const leadArticle = articles[0];
    const gridArticles = articles.slice(1, 7);
    const listArticles = articles.slice(7);

    return (
      <div lang="hi" className="min-h-screen -mt-3 lg:-mt-5">
        <div className="bg-[var(--color-brand-crimson)] text-white">
          <div className="container-news py-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-10 bg-white rounded-full opacity-60" />
              <div>
                <p className="text-sm text-white/80">{subSection.section.name}</p>
                <h1 className="text-2xl lg:text-3xl font-black tracking-tight">{subSection.name}</h1>
              </div>
            </div>
          </div>
        </div>

        <HindiSubNav activeSection={sectionSlug} />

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

        <SectionSubNav subSections={subSections} activeSlug={slug} sectionSlug={sectionSlug} isHindi />

        <div className="container-news mt-4">
          <Breadcrumbs items={[
            { label: 'हिंदी', href: '/hindi' },
            { label: subSection.section.hindiName ?? subSection.section.name, href: `/hindi/${sectionSlug}` },
            { label: subSection.hindiName ?? subSection.name, href: `/hindi/${sectionSlug}/${slug}` },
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
                  <div className="section-grid">
                    {gridArticles.map((a) => <StoryCard key={a._id} article={a} />)}
                  </div>
                  {listArticles.length > 0 && (
                    <div>
                      <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                        और खबरें — {subSection.name}
                      </h2>
                      <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                        {listArticles.map((a) => <HeadlineItem key={a._id} article={a} />)}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="lg:hidden"><ResponsiveAd slotId="subsection-inline" /></div>
            <aside className="hidden lg:block space-y-6" aria-label="Hindi subsection sidebar">
              <AdSlot slotId="hindi-subsection-sidebar" width={300} height={250} />
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // Article page
  const imageUrl = getArticleImageUrl(article, 1200, 675);
  const shareUrl = getAbsoluteUrl(`/s/${encodeShortCode(article._id)}`);
  const formattedDate = formatIST(article.publishedAt, 'dd MMMM yyyy, h:mm a');

  const bodyBlocks = Array.isArray(article.body) && article.body.length > 0 ? article.body : null;

  // Not awaited: shared by both streamed lists below.
  const relatedArticles = getHindiArticles(6).then((all) =>
    all.filter((a) => a._id !== article._id).slice(0, 4)
  );

  return (
    <div lang="hi" className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: newsArticleJsonLd(article, `/hindi/${sectionSlug}/${article.slug}`) }} />
      <div className="container-news">
        <Breadcrumbs items={[
          { label: 'हिंदी', href: '/hindi' },
          { label: article.section.hindiName ?? article.section.name, href: `/hindi/${sectionSlug}` },
          { label: article.title, href: `/hindi/${sectionSlug}/${slug}` },
        ]} />
      </div>

      <div className="container-news">
        <Suspense fallback={<div className="py-4"><div className="skeleton h-8 w-full rounded" /></div>}>
          <StreamedTrendingRail />
        </Suspense>
      </div>

      <div className="container-news mt-4">
        <div className="homepage-grid">
          <article className="min-w-0">
            <header className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge label={article.section.hindiName ?? article.section.name} color={article.section.color} variant="filled" />
                {article.subSection && (
                  <Link
                    href={`/hindi/${sectionSlug}/${article.subSection.slug}`}
                    className="text-xs font-semibold text-[var(--color-text-tertiary)] hover:text-[var(--color-brand-crimson)] transition-colors"
                  >
                    {article.subSection.name}
                  </Link>
                )}
                {article.isBreaking && (
                  <Badge label="ब्रेकिंग" color="var(--color-breaking)" variant="filled" pulse />
                )}
              </div>

              <h1 className="headline-hero text-[var(--color-text-primary)] mb-4 font-black leading-tight">
                {article.title}
              </h1>

              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
                {article.excerpt}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[var(--color-border)]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-surface-alt)] flex items-center justify-center">
                    <FiUser className="w-5 h-5 text-[var(--color-text-tertiary)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {article.author.name}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-[var(--color-text-tertiary)]">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        <time dateTime={article.publishedAt}>{formattedDate}</time>
                      </span>
                      {article.readingTime && (
                        <span className="flex items-center gap-1">
                          <FiClock className="w-3 h-3" />
                          {article.readingTime} मिनट
                        </span>
                      )}
                      <ViewCounter slug={article.slug} initial={article.views ?? 0} label="व्यू" />
                    </div>
                  </div>
                </div>
                <ShareBar title={article.title} url={shareUrl} />
              </div>
            </header>

            <figure className="mb-8 -mx-4 sm:mx-0">
              <div className="relative aspect-[16/9] rounded-none sm:rounded-xl overflow-hidden bg-[var(--color-surface-alt)]">
                <Image
                  src={imageUrl}
                  alt={article.heroImage?.alt || article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            </figure>

            <div className="article-body max-w-prose">
              {bodyBlocks ? (
                <PortableText value={bodyBlocks} components={portableTextComponents} />
              ) : (
                <p>{article.excerpt}</p>
              )}
            </div>

            {article.topics.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
                <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">विषय</h3>
                <div className="flex flex-wrap gap-2">
                  {article.topics.map((topic) => (
                    <Link key={topic._id} href={`/topic/${topic.slug}`} className="chip">
                      {topic.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 py-4 border-t border-[var(--color-border)]">
              <ShareBar title={article.title} url={shareUrl} />
            </div>

            <Suspense
              fallback={
                <div className="mt-8 pt-6 border-t border-[var(--color-border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              }
            >
              <HindiRelatedStories articles={relatedArticles} />
            </Suspense>
          <ResponsiveAd slotId="article-inline" />
          </article>

          <aside className="hidden lg:block space-y-6" aria-label="Hindi article sidebar">
            <div className="sticky top-32 space-y-6">
              <AdSlot slotId="hindi-article-sidebar-top" width={300} height={250} />
              <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="px-4 py-3 bg-[var(--color-brand-crimson)]">
                  <h3 className="text-sm font-bold text-white tracking-wider uppercase">और हिंदी खबरें</h3>
                </div>
                <Suspense fallback={<SidebarListSkeleton />}>
                  <MoreHindiNews articles={relatedArticles} />
                </Suspense>
              </div>

            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
