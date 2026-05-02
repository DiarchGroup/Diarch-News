'use client';

import Link from 'next/link';
import { RefObject, useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import { editions } from '@/lib/mock-data';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
}

export default function MegaMenu({ isOpen, onClose, triggerRef }: MegaMenuProps) {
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
      className="absolute left-0 right-0 bg-white shadow-xl border-b border-[var(--color-border)] z-40 mega-menu-active mt-3 pb-4"
      role="menu"
      aria-label="Mega navigation menu"
    >
      <div className="container-news pt-4 pb-12 relative">
        {/* Top Edition Row */}
        <div className="flex items-center gap-8 pb-4 mb-6 border-b border-[var(--color-border)] text-[13px]">
          <span className="font-bold text-[var(--color-text-primary)]">Edition</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {editions.map((edition) => (
              <Link
                key={edition._id}
                href={`/edition/${edition.slug}`}
                className="text-[var(--color-text-primary)] hover:underline"
                onClick={onClose}
              >
                {edition.city}
              </Link>
            ))}
          </div>
          <Link
            href="/hindi"
            className="ml-auto px-3 py-1 rounded bg-[var(--color-brand-crimson)] text-white font-bold text-[13px] hover:bg-[var(--color-brand-crimson-dark)] transition-colors"
            onClick={onClose}
          >
            हिंदी
          </Link>
        </div>

        {/* Multi-column Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {navGroups.map((group, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Link 
                href={`/${group.title.toLowerCase()}`}
                className="font-bold text-[15px] text-[var(--color-text-primary)] hover:underline mb-1"
                onClick={onClose}
              >
                {group.title}
              </Link>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={`/${group.title.toLowerCase()}/${link.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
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
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--color-surface-alt)] transition-colors"
          aria-label="Close menu"
        >
          <FiX className="w-5 h-5 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors" />
        </button>
      </div>
    </div>
  );
}
