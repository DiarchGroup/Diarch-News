'use client';

import Link from 'next/link';
import { hindiSections } from '@/lib/mock-data';

interface HindiSubNavProps {
  activeCategory: string;
}

export default function HindiSubNav({ activeCategory }: HindiSubNavProps) {
  return (
    <div className="bg-white border-b border-[var(--color-border)]">
      <div className="container-news">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {hindiSections.map((section) => {
            const isActive = activeCategory === section.slug;
            return (
              <Link
                key={section.slug}
                href={section.slug === 'all' ? '/hindi' : `/hindi?cat=${section.slug}`}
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
