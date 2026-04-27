import type { Metadata } from 'next';
import Header from '@/app/components/layout/Header';
import Footer from '@/app/components/layout/Footer';
import BackToTop from '@/app/components/ui/BackToTop';
import { getBreakingNewsHeadlines } from '@/lib/content';

export const metadata: Metadata = {
  title: {
    default: "Diarch News — India's Trusted News Source",
    template: "%s | Diarch News",
  },
  description:
    "Breaking news, in-depth analysis, and comprehensive coverage across India, business, technology, sports, entertainment, and more. Stay informed with Diarch News.",
  keywords: [
    "India news",
    "breaking news",
    "Diarch News",
    "business news",
    "technology",
    "sports",
    "entertainment",
    "politics",
  ],
  authors: [{ name: 'Diarch News' }],
  creator: 'Diarch News',
  publisher: 'Diarch News',
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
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
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const breakingNews = await getBreakingNewsHeadlines();

  return (
    <div className="min-h-full flex flex-col">
      <Header breakingNews={breakingNews} />
      <main className="flex-1 pt-4 lg:pt-10 pb-6 lg:pb-8" id="main-content">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
