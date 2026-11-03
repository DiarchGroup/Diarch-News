'use client';

import Link from 'next/link';
import { hindiSections } from '@/lib/mock-data';

const catToSectionSlug: Record<string, string> = {
  rashtriya: 'india',
  videsh: 'world',
  vyapaar: 'business',
  taknik: 'technology',
  manoranjan: 'entertainment',
  khel: 'sports',
  rajya: 'city',
};

interface HindiSubNavProps {
  activeSection?: string;
}

export default function HindiSubNav({ activeSection }: HindiSubNavProps) {
  return (
    <div className="section-navigation bg-white border-b border-[var(--color-border)]">
      <div className="container-news">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <Link href="/hindi/bihar" className="shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)]">बिहार</Link>
          {hindiSections.map((section) => {
            const sectionSlug = catToSectionSlug[section.slug] ?? section.slug;
            const href = section.slug === 'all' ? '/hindi' : `/hindi/${sectionSlug}`;
            const isActive = section.slug === 'all' ? !activeSection : activeSection === sectionSlug;
            return (
              <Link
                key={section.slug}
                href={href}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--color-brand-crimson)] text-white'
                    : 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-crimson)]/10 hover:text-[var(--color-brand-crimson)]'
                }`}
              >
                {section.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
