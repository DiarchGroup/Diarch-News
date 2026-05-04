'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { FiSearch, FiMenu, FiX, FiChevronDown, FiClock } from 'react-icons/fi';
import { sections, editions } from '@/lib/mock-data';
import MegaMenu from './MegaMenu';
import EditionSelector from './EditionSelector';
import SearchOverlay from '../ui/SearchOverlay';

interface HeaderProps {
  breakingNews?: string[];
}

const navGroups = [
  { title: 'India', links: ['Politics', 'Crime & Justice', 'Education', 'Health', 'Infrastructure', 'Elections 2026'] },
  { title: 'World', links: ['Africa', 'Americas', 'Asia', 'Europe', 'Middle East', 'United Kingdom'] },
  { title: 'Business', links: ['Markets', 'Tech', 'Media', 'Calculators', 'Startups'] },
  { title: 'Tech', links: ['Gadgets', 'AI & Innovation', 'Cybersecurity', 'Startups', 'Reviews'] },
  { title: 'Entertainment', links: ['Bollywood', 'Hollywood', 'Music', 'Reviews', 'Television'] },
  { title: 'Sports', links: ['Cricket', 'Football', 'Tennis', 'Olympics', 'Esports'] },
  { title: 'Lifestyle', links: ['Travel', 'Fitness', 'Food', 'Fashion', 'Relationships'] },
];

const hindiSectionNames: Record<string, string> = {
  india: 'भारत',
  world: 'विश्व',
  business: 'व्यापार',
  technology: 'तकनीक',
  entertainment: 'मनोरंजन',
  sports: 'खेल',
  education: 'शिक्षा',
  science: 'विज्ञान',
  lifestyle: 'जीवनशैली',
  opinion: 'विचार',
  videos: 'वीडियो',
  city: 'शहर',
};

const sectionToHindiCat: Record<string, string> = {
  india: 'rashtriya',
  world: 'videsh',
  business: 'vyapaar',
  technology: 'taknik',
  entertainment: 'manoranjan',
  sports: 'khel',
  education: 'rashtriya',
  science: 'rashtriya',
  lifestyle: 'rashtriya',
  opinion: 'rashtriya',
  videos: 'all',
  city: 'rajya',
};

export default function Header({ breakingNews = [] }: HeaderProps) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setMegaMenuOpen(false);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  }, []);

  const pathname = usePathname();
  const isHindi = pathname.startsWith('/hindi');

  const primarySections = sections.slice(0, 8);
  const moreSections = sections.slice(8);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-shadow duration-300 ${
          scrolled ? 'shadow-[var(--shadow-header)]' : ''
        }`}
        onKeyDown={handleKeyDown}
      >
        {/* ── Top Bar: Date, Edition, Social ─────────────────────── */}
        <div className="bg-[var(--color-surface-dark)] text-white">
          <div className="container-news flex items-center justify-between h-8 text-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[var(--color-brand-silver)]">
                <FiClock className="w-3 h-3" />
                {currentTime}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <EditionSelector editions={editions} />
              <span className="hidden sm:inline text-[var(--color-brand-silver)] hover:text-white cursor-pointer transition-colors">
                E-Paper
              </span>
            </div>
          </div>
        </div>

        {/* ── Main Header: Logo, Nav, Search ─────────────────────── */}
        <div className="bg-white border-b border-[var(--color-border)]">
          <div className="container-news flex items-center justify-between h-14 lg:h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Diarch News Home">
              <div className="flex items-center">
                <div className="flex flex-col items-center leading-none">
                  <span className="text-[0.5rem] font-bold tracking-[0.15em] text-[var(--color-brand-gold)] bg-[var(--color-brand-gold)]/10 px-2 py-0.5 rounded-t-sm">
                    DIARCH
                  </span>
                  <span className="text-2xl lg:text-3xl font-black text-[var(--color-brand-crimson)] -mt-0.5 font-display">
                    D
                  </span>
                  <span className="text-[0.5rem] font-bold tracking-[0.2em] text-white bg-[var(--color-brand-navy)] px-2 py-0.5 rounded-b-sm -mt-0.5">
                    NEWS
                  </span>
                </div>
                <div className="ml-1.5 hidden sm:block">
                  <span className="text-lg lg:text-xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
                    Diarch
                  </span>
                  <span className="text-lg lg:text-xl font-extrabold text-[var(--color-brand-crimson)] tracking-tight ml-0.5">
                    News
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center" aria-label="Main navigation">
              {primarySections.map((section) => {
                const href = isHindi
                  ? `/hindi?cat=${sectionToHindiCat[section.slug] ?? 'all'}`
                  : `/${section.slug}`;
                const label = isHindi
                  ? (hindiSectionNames[section.slug] ?? section.name)
                  : section.name;
                return (
                  <Link
                    key={section._id}
                    href={href}
                    className="px-3 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] transition-colors relative group"
                  >
                    {label}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--color-brand-crimson)] transition-all duration-200 group-hover:w-full" />
                  </Link>
                );
              })}
              {moreSections.length > 0 && (
                <button
                  ref={moreButtonRef}
                  onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                  className="px-3 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] transition-colors flex items-center gap-1"
                  aria-expanded={megaMenuOpen}
                  aria-controls="mega-menu"
                >
                  {isHindi ? 'और' : 'More'}
                  <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              )}
              <Link
                href={isHindi ? '/' : '/hindi'}
                className="px-3 py-1.5 text-sm font-bold text-white bg-[var(--color-brand-crimson)] hover:bg-[var(--color-brand-crimson-dark)] rounded transition-colors ml-1"
              >
                {isHindi ? 'English' : 'हिंदी'}
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-full hover:bg-[var(--color-surface-alt)] transition-colors"
                aria-label="Open search"
                id="search-trigger"
              >
                <FiSearch className="w-5 h-5 text-[var(--color-text-primary)]" />
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-[var(--color-surface-alt)] transition-colors"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <FiX className="w-5 h-5" />
                ) : (
                  <FiMenu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ── Breaking News Ticker ────────────────────────────────── */}
        <div className="bg-[var(--color-brand-crimson)] text-white overflow-hidden h-7 flex items-center">
          <span className="bg-[var(--color-brand-crimson-dark)] px-3 py-1 text-xs font-bold tracking-wider shrink-0 flex items-center gap-1.5 h-full z-10">
            <span className="w-2 h-2 bg-white rounded-full badge-breaking" />
            BREAKING
          </span>
          <div className="overflow-hidden flex-1 relative">
            <div className="ticker-animate whitespace-nowrap flex items-center gap-8 pl-4">
              {/* Render twice for seamless loop */}
              {[...breakingNews, ...breakingNews].map((headline, i) => (
                <span key={i} className="text-xs font-medium">
                  {headline}
                  <span className="text-white/40 mx-4">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Mega Menu Dropdown ──────────────────────────────────── */}
        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
          triggerRef={moreButtonRef}
          isHindi={isHindi}
        />

        {/* ── Mobile Menu ─────────────────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[var(--color-border)] shadow-lg max-h-[80vh] overflow-y-auto">
            <nav className="container-news py-4" aria-label="Mobile navigation">
              {/* Editions */}
              <div className="pb-4 mb-4 border-b border-[var(--color-border)]">
                <p className="text-[11px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-3">Edition</p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {editions.map((edition) => (
                    <Link
                      key={edition._id}
                      href={`/edition/${edition.slug}`}
                      className="text-sm text-[var(--color-text-primary)] hover:underline"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {edition.city}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Nav groups — accordion */}
              <div className="flex flex-col divide-y divide-[var(--color-border)]">
                {navGroups.map((group) => (
                  <div key={group.title}>
                    <button
                      className="w-full flex items-center justify-between py-3 text-sm font-bold text-[var(--color-text-primary)]"
                      onClick={() => setExpandedGroup(expandedGroup === group.title ? null : group.title)}
                      aria-expanded={expandedGroup === group.title}
                    >
                      <Link
                        href={`/${group.title.toLowerCase()}`}
                        className="hover:text-[var(--color-brand-crimson)] transition-colors"
                        onClick={(e) => { e.stopPropagation(); setMobileMenuOpen(false); }}
                      >
                        {group.title}
                      </Link>
                      <FiChevronDown
                        className={`w-4 h-4 text-[var(--color-text-tertiary)] transition-transform duration-200 ${
                          expandedGroup === group.title ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedGroup === group.title && (
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-3 pl-2">
                        {group.links.map((link) => (
                          <Link
                            key={link}
                            href={`/${group.title.toLowerCase()}/${link.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-crimson)] py-1 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {link}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Hindi link */}
              <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                <Link
                  href={isHindi ? '/' : '/hindi'}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-brand-crimson)] text-white font-bold text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {isHindi ? 'English News' : 'हिंदी समाचार'}
                </Link>
              </div>

              {/* Remaining sections not in navGroups */}
              <div className="grid grid-cols-2 gap-1 mt-4 pt-4 border-t border-[var(--color-border)]">
                {sections.map((section) => (
                  <Link
                    key={section._id}
                    href={`/${section.slug}`}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: section.color }}
                    />
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {section.name}
                    </span>
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
