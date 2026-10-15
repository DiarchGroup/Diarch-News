import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  alternates: { canonical: '/about' },
  description:
    "Learn about Diarch News — India's trusted source for breaking news, in-depth analysis, and comprehensive coverage across politics, business, technology, sports, and entertainment.",
};

export default function AboutPage() {
  return (
    <div className="container-news py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black text-[var(--color-text-primary)] mb-2">About Us</h1>
        <div className="w-12 h-1 bg-[var(--color-brand-crimson)] mb-8" />

        <div className="prose-news space-y-6 text-[var(--color-text-secondary)] leading-relaxed">
          <p className="text-lg text-[var(--color-text-primary)] font-medium">
            Diarch News is India&apos;s trusted source for breaking news, in-depth analysis, and
            comprehensive coverage across politics, business, technology, sports, and entertainment.
          </p>

          <p>
            Founded with the mission of delivering accurate, timely, and unbiased journalism,
            Diarch News reaches millions of readers across India and the world. Our editorial team
            is committed to reporting stories that matter — from local developments in every state
            to major global events shaping our future.
          </p>

          <p>
            We believe in journalism that empowers citizens, holds power accountable, and fosters
            informed public discourse. Every story published on Diarch News goes through a rigorous
            fact-checking and editorial process to ensure accuracy and credibility.
          </p>

          <h2 className="text-xl font-bold text-[var(--color-text-primary)] pt-4">Our Coverage</h2>
          <ul className="space-y-2 list-none pl-0">
            {[
              'India — national politics, state affairs, and grassroots stories',
              'World — international news and geopolitics',
              'Business — markets, economy, and entrepreneurship',
              'Technology — innovation, startups, and digital trends',
              'Sports — cricket, football, and all major sporting events',
              'Entertainment — Bollywood, OTT, and culture',
              'Education — policy, exams, and student news',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[var(--color-brand-crimson)] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-bold text-[var(--color-text-primary)] pt-4">
            Our Commitment
          </h2>
          <p>
            At Diarch News, we are committed to editorial independence, reader privacy, and ethical
            journalism. We do not let advertisers, political affiliations, or commercial interests
            influence our reporting.
          </p>

          <div className="mt-10 p-6 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border)]">
            <p className="text-[var(--color-text-secondary)]">
              Have a news tip, feedback, or want to get in touch with our team?
            </p>
            <Link
              href="/contact"
              className="inline-block mt-3 px-5 py-2.5 rounded-lg bg-[var(--color-brand-crimson)] text-white text-sm font-semibold hover:bg-[var(--color-brand-crimson-dark)] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
