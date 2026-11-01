import { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { portableTextComponents } from '@/app/components/article/portableTextComponents';
import {
  getArticleBySlug,
  getArticlesBySection,
  getArticlesBySubSection,
  getAllSections,
  getRelatedArticles,
  getSubSectionBySlug,
  getSubSectionsBySection,
  getTrendingTopics,
} from '@/lib/content';
import { getArticleImageUrl, getOpenGraphImageUrl } from '@/lib/image';
import { getAbsoluteUrl } from '@/lib/site';
import { encodeShortCode } from '@/lib/short-url';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import SectionSubNav from '@/app/components/layout/SectionSubNav';
import Badge from '@/app/components/ui/Badge';
import ShareBar from '@/app/components/ui/ShareBar';
import ViewCounter from '@/app/components/ui/ViewCounter';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import AdSlot from '@/app/components/modules/AdSlot';
import ResponsiveAd from '@/app/components/modules/ResponsiveAd';
import SkeletonCard from '@/app/components/ui/SkeletonCard';
import TrendingRail from '@/app/components/modules/TrendingRail';
import { formatIST } from '@/lib/date';
import { FiClock, FiUser, FiCalendar } from 'react-icons/fi';
import type { Article } from '@/types/content';

interface ArticlePageProps {
  params: Promise<{ section: string; slug: string }>;
}

export async function generateStaticParams() {
  const sections = await getAllSections();
  const sectionArticles = await Promise.all(
    sections.map((section) => getArticleUrlsBySection(section.slug))
  );

  return sectionArticles.flat();
}

async function getArticleUrlsBySection(sectionSlug: string) {
  const articles = await getArticlesBySection(sectionSlug);

  return articles.map((article) => ({
    section: article.section.slug,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { section, slug } = await params;
  const article = await getArticleBySlug(slug);
  // Subsection listing pages share this route.
  if (!article || article.section.slug !== section) return { alternates: { canonical: `/${section}/${slug}` } };

  const imageUrl = getOpenGraphImageUrl(article, 1200, 630);

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    authors: [{ name: article.author.name }],
    alternates: { canonical: `/${section}/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.title }],
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.section.name,
      tags: article.topics.map((t) => t.name),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [imageUrl],
    },
  };
}

// Related lists stream in after the article shell. The article lookup, notFound() and
// redirects above them stay outside any Suspense boundary so crawlers get real 404/308s.
async function RelatedStories({ articles }: { articles: Promise<Article[]> }) {
  const relatedArticles = await articles;
  if (relatedArticles.length === 0) return null;

  return (
    <section className="mt-8 pt-6 border-t border-[var(--color-border)]" aria-label="Related stories">
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
        Related Stories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {relatedArticles.map((relatedArticle) => (
          <StoryCard key={relatedArticle._id} article={relatedArticle} variant="compact" />
        ))}
      </div>
    </section>
  );
}

async function MoreInSection({ articles }: { articles: Promise<Article[]> }) {
  const relatedArticles = await articles;

  return (
    <div className="px-4">
      {relatedArticles.slice(0, 4).map((a) => (
        <div key={a._id} className="py-3 border-b border-[var(--color-border)] last:border-b-0">
          <Link
            href={`/${a.section.slug}/${a.slug}`}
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

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { section: sectionSlug, slug } = await params;
  const article = await getArticleBySlug(slug);

  // Hindi articles also match this route; send them to their real URL instead of serving a duplicate.
  if (article?.language === 'hi') {
    permanentRedirect(`/hindi/${article.section.slug}/${article.slug}`);
  }

  if (!article || article.section.slug !== sectionSlug) {
    const subSection = await getSubSectionBySlug(sectionSlug, slug);
    if (!subSection) notFound();

    const [subSectionArticles, subSections, trendingTopics] = await Promise.all([
      getArticlesBySubSection(sectionSlug, slug),
      getSubSectionsBySection(sectionSlug),
      getTrendingTopics(),
    ]);

    const leadArticle = subSectionArticles[0];
    const gridArticles = subSectionArticles.slice(1, 7);
    const listArticles = subSectionArticles.slice(7);

    return (
      <div className="min-h-screen">
        <div className="container-news">
          <Breadcrumbs items={[
            { label: subSection.section.name, href: `/${sectionSlug}` },
            { label: subSection.name, href: `/${sectionSlug}/${slug}` },
          ]} />
        </div>

        <div className="container-news mb-6">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-10 rounded-full" style={{ backgroundColor: subSection.section.color }} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-0.5">
                {subSection.section.name}
              </p>
              <h1 className="text-2xl lg:text-3xl font-bold text-[var(--color-text-primary)]">
                {subSection.name}
              </h1>
            </div>
          </div>
        </div>

        {subSections.length > 0 && (
          <SectionSubNav subSections={subSections} activeSlug={slug} sectionSlug={sectionSlug} />
        )}

        <div className="container-news">
          <TrendingRail topics={trendingTopics} />
        </div>

        <div className="container-news">
          <div className="homepage-grid">
            <div className="min-w-0 space-y-6">
              {leadArticle ? (
                <StoryCard article={leadArticle} variant="featured" showExcerpt imageAspect="aspect-[16/9]" priority />
              ) : (
                <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 text-sm text-[var(--color-text-secondary)]">
                  No stories published in this section yet.
                </div>
              )}
              <div className="section-grid">
                {gridArticles.map((a) => (
                  <StoryCard key={a._id} article={a} />
                ))}
              </div>
              {listArticles.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                    More in {subSection.name}
                  </h2>
                  <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                    {listArticles.map((a) => (
                      <HeadlineItem key={a._id} article={a} />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="lg:hidden"><ResponsiveAd slotId="subsection-inline" /></div>
            <aside className="hidden lg:block space-y-6" aria-label="Sidebar">
              <AdSlot slotId="subsection-sidebar" width={300} height={250} />
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // Not awaited: shared by both streamed lists below.
  const relatedArticles = getRelatedArticles(article, 4);
  const imageUrl = getArticleImageUrl(article, 1200, 675);
  const formattedDate = formatIST(article.publishedAt, 'MMMM d, yyyy, h:mm a');
  const articleUrl = getAbsoluteUrl(`/${sectionSlug}/${slug}`);
  const shareUrl = getAbsoluteUrl(`/s/${encodeShortCode(article._id)}`);

  const bodyBlocks = Array.isArray(article.body) && article.body.length > 0 ? article.body : null;
  const fallbackParagraphs = [article.excerpt];

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: imageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Diarch News',
      logo: {
        '@type': 'ImageObject',
        url: getAbsoluteUrl('/logo.png'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen">
        {/* Breadcrumbs */}
        <div className="container-news">
          <Breadcrumbs
            items={[
              { label: article.section.name, href: `/${article.section.slug}` },
              { label: article.title, href: `/${sectionSlug}/${slug}` },
            ]}
          />
        </div>

        <div className="container-news">
          <div className="homepage-grid">
            {/* ── Article Content ────────────────────────────────── */}
            <article className="min-w-0">
              {/* Header */}
              <header className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    label={article.section.name}
                    color={article.section.color}
                    variant="filled"
                  />
                  {article.isBreaking && (
                    <Badge label="BREAKING" color="var(--color-breaking)" variant="filled" pulse />
                  )}
                </div>

                <h1 className="headline-hero text-[var(--color-text-primary)] mb-4">
                  {article.title}
                </h1>

                <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {article.excerpt}
                </p>

                {/* Byline */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[var(--color-border)]">
                  <div className="flex items-center gap-4">
                    {/* Author avatar */}
                    <div className="w-10 h-10 rounded-full bg-[var(--color-surface-alt)] flex items-center justify-center overflow-hidden">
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
                            {article.readingTime} min read
                          </span>
                        )}
                        <ViewCounter slug={article.slug} initial={article.views ?? 0} />
                      </div>
                    </div>
                  </div>

                  <ShareBar title={article.title} url={shareUrl} />
                </div>
              </header>

              {/* Hero Image */}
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
                {article.heroImage?.caption && (
                  <figcaption className="text-xs text-[var(--color-text-tertiary)] mt-2 text-center px-4 sm:px-0">
                    {article.heroImage.caption}
                  </figcaption>
                )}
              </figure>

              {/* Article Body */}
              <div className="article-body max-w-prose">
                {bodyBlocks ? (
                  <PortableText value={bodyBlocks} components={portableTextComponents} />
                ) : (
                  fallbackParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                )}
              </div>

              {/* Topics/Tags */}
              {article.topics.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
                  <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">
                    Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {article.topics.map((topic) => (
                      <Link
                        key={topic._id}
                        href={`/topic/${topic.slug}`}
                        className="chip"
                      >
                        {topic.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share (bottom) */}
              <div className="mt-6 py-4 border-t border-[var(--color-border)]">
                <ShareBar title={article.title} url={shareUrl} />
              </div>

              {/* Related Stories */}
              <Suspense
                fallback={
                  <div className="mt-8 pt-6 border-t border-[var(--color-border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SkeletonCard />
                    <SkeletonCard />
                  </div>
                }
              >
                <RelatedStories articles={relatedArticles} />
              </Suspense>
            <ResponsiveAd slotId="article-inline" />
          </article>

            {/* ── Sidebar ────────────────────────────────────────── */}
            <aside className="hidden lg:block space-y-6" aria-label="Article sidebar">
              <div className="sticky top-32 space-y-6">
                <AdSlot slotId="article-sidebar-top" width={300} height={250} />

                {/* More from section */}
                <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                  <div
                    className="px-4 py-3"
                    style={{ backgroundColor: article.section.color }}
                  >
                    <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                      More in {article.section.name}
                    </h3>
                  </div>
                  <Suspense fallback={<SidebarListSkeleton />}>
                    <MoreInSection articles={relatedArticles} />
                  </Suspense>
                </div>


              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
