'use client';

import Link from 'next/link';
import { RefObject, useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import { editions } from '@/lib/mock-data';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  isHindi?: boolean;
}

const groupToHindiCat: Record<string, string> = {
  India: 'rashtriya',
  World: 'videsh',
  Business: 'vyapaar',
  Tech: 'taknik',
  Entertainment: 'manoranjan',
  Sports: 'khel',
  Lifestyle: 'rashtriya',
};

const groupHindiNames: Record<string, string> = {
  India: 'भारत',
  World: 'विश्व',
  Business: 'व्यापार',
  Tech: 'तकनीक',
  Entertainment: 'मनोरंजन',
  Sports: 'खेल',
  Lifestyle: 'जीवनशैली',
};

export default function MegaMenu({ isOpen, onClose, triggerRef, isHindi = false }: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as Node;
        const clickedInsideMenu = menuRef.current?.contains(target);
        const clickedTrigger = triggerRef?.current?.contains(target);

        if (!clickedInsideMenu && !clickedTrigger) {
          onClose();
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose, triggerRef]);

  // Focus trap
  useEffect(() => {
    if (isOpen && menuRef.current) {
      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a, button, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) focusable[0].focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const navGroups = [
    {
      title: 'India',
      links: ['Politics', 'Crime & Justice', 'Education', 'Health', 'Infrastructure', 'Elections 2026']
    },
    {
      title: 'World',
      links: ['Africa', 'Americas', 'Asia', 'Europe', 'Middle East', 'United Kingdom']
    },
    {
      title: 'Business',
      links: ['Markets', 'Tech', 'Media', 'Calculators', 'Startups']
    },
    {
      title: 'Tech',
      links: ['Gadgets', 'AI & Innovation', 'Cybersecurity', 'Startups', 'Reviews']
    },
    {
      title: 'Entertainment',
      links: ['Bollywood', 'Hollywood', 'Music', 'Reviews', 'Television']
    },
    {
      title: 'Sports',
      links: ['Cricket', 'Football', 'Tennis', 'Olympics', 'Esports']
    },
    {
      title: 'Lifestyle',
      links: ['Travel', 'Fitness', 'Food', 'Fashion', 'Relationships']
    }
  ];

  return (
    <div
      ref={menuRef}
      id="mega-menu"
      className="absolute left-0 right-0 bg-white shadow-xl border-b border-[var(--color-border)] z-40 mega-menu-active mt-3"
      role="menu"
      aria-label="Mega navigation menu"
    >
      {/* Close button — outside container so it never overlaps content */}
      <button
        onClick={onClose}
        className="absolute top-3 right-4 p-2 rounded-full hover:bg-[var(--color-surface-alt)] transition-colors z-10"
        aria-label="Close menu"
      >
        <FiX className="w-5 h-5 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors" />
      </button>

      <div className="container-news pt-4 pb-8 pr-12">
        {/* Top Edition Row */}
        <div className="pb-4 mb-5 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[11px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider shrink-0">Edition</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5">
            {editions.map((edition) => (
              <Link
                key={edition._id}
                href={`/edition/${edition.slug}`}
                className="text-[13px] text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] hover:underline transition-colors"
                onClick={onClose}
              >
                {edition.city}
              </Link>
            ))}
          </div>
        </div>

        {/* Multi-column Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {navGroups.map((group, i) => {
            const hindiCat = groupToHindiCat[group.title] ?? 'all';
            const groupHref = isHindi
              ? `/hindi?cat=${hindiCat}`
              : `/${group.title.toLowerCase()}`;
            const groupLabel = isHindi
              ? (groupHindiNames[group.title] ?? group.title)
              : group.title;
            return (
              <div key={i} className="flex flex-col gap-3">
                <Link
                  href={groupHref}
                  className="font-bold text-[15px] text-[var(--color-text-primary)] hover:underline mb-1"
                  onClick={onClose}
                >
                  {groupLabel}
                </Link>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={isHindi
                          ? `/hindi?cat=${hindiCat}`
                          : `/${group.title.toLowerCase()}/${link.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
                        }
                        className="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-crimson)] hover:underline transition-colors"
                        onClick={onClose}
                        role="menuitem"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
