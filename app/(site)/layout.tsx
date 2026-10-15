import type { Metadata } from 'next';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';
import BackToTop from '@/app/components/ui/BackToTop';
import VideoLightbox from '@/app/components/ui/VideoLightbox';
import { getBreakingNewsHeadlines, getAllSections, getAllEditions } from '@/lib/content';
import { getAbsoluteUrl, getSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    default: "Diarch News — India's Trusted News Source",
    template: "%s | Diarch News",
  },
  description:
    "Diarch News brings you breaking news, in-depth analysis, and comprehensive coverage across India, business, technology, sports, entertainment, and more. Stay informed with Diarch News.",
  keywords: [
    "diarch news",
    "diarchnews",
    "India news",
    "breaking news",
    "Diarch News",
    "business news",
    "technology",
    "sports",
    "entertainment",
    "politics",
    "Indian news website",
  ],
  authors: [{ name: 'Diarch News' }],
  creator: 'Diarch News',
  publisher: 'Diarch News',
  alternates: {
    canonical: getSiteUrl(),
    languages: {
      'en-IN': getAbsoluteUrl('/english'),
      'hi-IN': getSiteUrl(),
      'x-default': getSiteUrl(),
    },
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: getSiteUrl(),
    siteName: 'Diarch News',
    title: "Diarch News — India's Trusted News Source",
    description:
      'Breaking news, in-depth analysis, and comprehensive coverage across India, business, technology, sports, entertainment, and more.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Diarch News' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@DiarchNews',
    creator: '@DiarchNews',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
};

/* JSON-LD structured data for Google rich results */
function OrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsMediaOrganization',
    name: 'Diarch News',
    alternateName: 'DiarchNews',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function WebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Diarch News',
    alternateName: 'DiarchNews',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [breakingNews, hindiBreakingNews, sections, editions] = await Promise.all([
    getBreakingNewsHeadlines(),
    getBreakingNewsHeadlines(true),
    getAllSections(),
    getAllEditions(),
  ]);

  return (
    <div className="min-h-full flex flex-col bg-[var(--color-surface)] text-[var(--color-text-primary)]">
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <Header breakingNews={breakingNews} hindiBreakingNews={hindiBreakingNews} sections={sections} editions={editions} />
      <main className="flex-1 pt-3 lg:pt-5 pb-6 lg:pb-8 animate-fade-in" id="main-content">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <VideoLightbox />
    </div>
  );
}
