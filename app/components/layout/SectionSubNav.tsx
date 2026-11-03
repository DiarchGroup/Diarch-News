'use client';

import Link from 'next/link';
import type { SubSection } from '@/types/content';

interface SectionSubNavProps {
  subSections: SubSection[];
  activeSlug?: string;
  sectionSlug: string;
  isHindi?: boolean;
}

export default function SectionSubNav({
  subSections,
  activeSlug,
  sectionSlug,
  isHindi = false,
}: SectionSubNavProps) {
  if (subSections.length === 0) return null;

  const base = isHindi ? `/hindi/${sectionSlug}` : `/${sectionSlug}`;

  return (
    <div className="section-navigation bg-white border-b border-[var(--color-border)]">
      <div className="container-news">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <Link
            href={base}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
              !activeSlug
                ? 'bg-[var(--color-brand-crimson)] text-white'
                : 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-crimson)]/10 hover:text-[var(--color-brand-crimson)]'
            }`}
          >
            {isHindi ? 'सभी' : 'All'}
          </Link>
          {subSections.map((sub) => {
            const isActive = activeSlug === sub.slug;
            return (
              <Link
                key={sub._id}
                href={`${base}/${sub.slug}`}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[var(--color-brand-crimson)] text-white'
                    : 'bg-[var(--color-surface-alt)] text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-crimson)]/10 hover:text-[var(--color-brand-crimson)]'
                }`}
              >
                {isHindi ? (sub.hindiName ?? sub.name) : sub.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
