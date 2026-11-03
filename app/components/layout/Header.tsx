'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FiSearch, FiMenu, FiX, FiChevronDown, FiClock, FiSun, FiMoon } from 'react-icons/fi';
import type { Section, Edition } from '@/types/content';
import { sections as mockSections, editions as mockEditions } from '@/lib/mock-data';
import MegaMenu from './MegaMenu';
import EditionSelector from './EditionSelector';
import SearchOverlay from '../ui/SearchOverlay';
import { useTheme } from '../ui/ThemeContext';
import MarketTicker from '../ui/MarketTicker';
import WeatherWidget from '../ui/WeatherWidget';

interface HeaderProps {
  breakingNews?: string[];
  hindiBreakingNews?: string[];
  sections?: Section[];
  editions?: Edition[];
}



export default function Header({ breakingNews = [], hindiBreakingNews = [], sections = mockSections, editions = mockEditions }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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
  const isHindi = pathname === '/' || pathname.startsWith('/hindi');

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
            <div className="flex items-center gap-4 shrink-0">
              <span className="flex items-center gap-1 text-[var(--color-brand-silver)]">
                <FiClock className="w-3 h-3" />
                {currentTime}
              </span>
            </div>
            
            {/* Stock Market Index Scrolling Ticker */}
            <MarketTicker />
            
            <div className="flex items-center gap-4 shrink-0">
              <Link
                href={isHindi ? '/english' : '/'}
                className="lg:hidden text-[10px] font-bold tracking-wide text-white bg-[var(--color-brand-crimson)] px-2 py-0.5 rounded hover:bg-[var(--color-brand-crimson-dark)] transition-colors"
              >
                {isHindi ? 'ENG' : 'हिंदी'}
              </Link>
              
              {/* Dynamic weather component mapped to edition */}
              <WeatherWidget />
              
              <EditionSelector editions={editions} />
              <span className="hidden sm:inline text-[var(--color-brand-silver)] hover:text-white cursor-pointer transition-colors">
                E-Paper
              </span>
            </div>
          </div>
        </div>

        {/* ── Main Header: Logo, Nav, Search ─────────────────────── */}
        <div className={`site-main-nav transition-all duration-300 ${
          scrolled 
            ? 'bg-white/80 dark:bg-[#101010]/90 backdrop-blur-md border-b border-black/5 dark:border-white/5 shadow-sm'
            : 'bg-white dark:bg-[var(--color-surface-raised)] border-b border-[var(--color-border)]'
        }`}>
          <div className="container-news flex items-center justify-between h-14 lg:h-16">
            {/* Logo */}
            <Link href={isHindi ? '/' : '/english'} className="flex items-center gap-2 shrink-0" aria-label="Diarch News Home">
              <Image
                src="/wide-logo.jpg"
                alt="Diarch News"
                height={48}
                width={120}
                className="h-10 lg:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center" aria-label="Main navigation">
              {primarySections.map((section) => {
                const href = isHindi
                  ? `/hindi/${section.slug}`
                  : `/${section.slug}`;
                const label = isHindi
                  ? (section.hindiName ?? section.name)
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
                href={isHindi ? '/english' : '/'}
                className="px-3 py-1.5 text-sm font-bold text-white bg-[var(--color-brand-crimson)] hover:bg-[var(--color-brand-crimson-dark)] rounded transition-colors ml-1"
              >
                {isHindi ? 'English' : 'हिंदी'}
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-[var(--color-surface-alt)] text-[var(--color-text-primary)] transition-all"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? (
                  <FiSun className="w-5 h-5 text-amber-400 rotate-0 transition-transform duration-500 hover:rotate-45" />
                ) : (
                  <FiMoon className="w-5 h-5 text-[var(--color-brand-navy)] transition-transform duration-500 hover:-rotate-12" />
                )}
              </button>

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
        {(isHindi ? hindiBreakingNews : breakingNews).length > 0 && <div className="bg-[var(--color-brand-crimson)] text-white overflow-hidden h-7 flex items-center">
          <span className="bg-[var(--color-brand-crimson-dark)] px-3 py-1 text-xs font-bold tracking-wider shrink-0 flex items-center gap-1.5 h-full z-10">
            <span className="w-2 h-2 bg-white rounded-full badge-breaking" />
            {isHindi ? 'ब्रेकिंग' : 'BREAKING'}
          </span>
          <div className="overflow-hidden flex-1 relative">
            <div className="ticker-animate whitespace-nowrap flex items-center gap-8 pl-4">
              {/* Render twice for seamless loop */}
              {(isHindi ? [...hindiBreakingNews, ...hindiBreakingNews] : [...breakingNews, ...breakingNews]).map((headline, i) => (
                <span key={i} className="text-xs font-medium">
                  {headline}
                  <span className="text-white/40 mx-4">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>}


        {/* ── Mobile Menu ─────────────────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[var(--color-border)] shadow-lg max-h-[80vh] overflow-y-auto">
            <nav className="container-news py-4" aria-label="Mobile navigation">
              {/* Sections */}
              <div className="grid grid-cols-2 gap-1">
                {sections.map((section) => (
                  <Link
                    key={section._id}
                    href={isHindi ? `/hindi/${section.slug}` : `/${section.slug}`}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: section.color }}
                    />
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {isHindi ? (section.hindiName ?? section.name) : section.name}
                    </span>
                  </Link>
                ))}
              </div>
              {/* Editions */}
              <div className="pt-4 mt-4 border-t border-[var(--color-border)]">
                <p className="text-[11px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-3">{isHindi ? 'संस्करण' : 'Edition'}</p>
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

            </nav>
          </div>
        )}
      </header>

      {/* Mega Menu Dropdown */}
      <MegaMenu
        isOpen={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        triggerRef={moreButtonRef}
        headerRef={headerRef}
        isHindi={isHindi}
      />

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
