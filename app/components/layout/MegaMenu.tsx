'use client';

import Link from 'next/link';
import Image from 'next/image';
import { RefObject, useEffect, useRef, useState } from 'react';
import { FiX, FiMapPin, FiTrendingUp, FiClock, FiArrowRight } from 'react-icons/fi';
import { editions, articles, getTrendingTopics, getMockImageUrl } from '@/lib/mock-data';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  headerRef?: RefObject<HTMLElement | null>;
  isHindi?: boolean;
}

interface NavLinkItem {
  name: string;
  hindiName: string;
  slug: string;
  section: string;
  isHot?: boolean;
}

interface NavGroupItem {
  title: string;
  hindiTitle: string;
  color: string;
  links: NavLinkItem[];
}

const navGroups: NavGroupItem[] = [
  {
    title: 'India',
    hindiTitle: 'भारत',
    color: 'var(--color-section-india)',
    links: [
      { name: 'Politics', hindiName: 'राजनीति', slug: 'politics', section: 'india' },
      { name: 'Crime & Justice', hindiName: 'अपराध', slug: 'crime-justice', section: 'india' },
      { name: 'Education', hindiName: 'शिक्षा', slug: 'education', section: 'india' },
      { name: 'Health', hindiName: 'स्वास्थ्य', slug: 'health', section: 'india' },
      { name: 'Infrastructure', hindiName: 'बुनियादी ढांचा', slug: 'infrastructure', section: 'india' },
      { name: 'Elections 2026', hindiName: 'चुनाव 2026', slug: 'elections-2026', section: 'india', isHot: true }
    ]
  },
  {
    title: 'World',
    hindiTitle: 'विश्व',
    color: 'var(--color-section-world)',
    links: [
      { name: 'Africa', hindiName: 'अफ्रीका', slug: 'africa', section: 'world' },
      { name: 'Americas', hindiName: 'अमेरिका', slug: 'americas', section: 'world' },
      { name: 'Asia', hindiName: 'एशिया', slug: 'asia', section: 'world' },
      { name: 'Europe', hindiName: 'यूरोप', slug: 'europe', section: 'world' },
      { name: 'Middle East', hindiName: 'मध्य पूर्व', slug: 'middle-east', section: 'world' },
      { name: 'United Kingdom', hindiName: 'यूके', slug: 'united-kingdom', section: 'world' }
    ]
  },
  {
    title: 'Business & Tech',
    hindiTitle: 'व्यापार और तकनीक',
    color: 'var(--color-section-technology)',
    links: [
      { name: 'Markets', hindiName: 'बाज़ार', slug: 'markets', section: 'business' },
      { name: 'Media', hindiName: 'मीडिया', slug: 'media', section: 'business' },
      { name: 'Calculators', hindiName: 'कैलकुलेटर', slug: 'calculators', section: 'business' },
      { name: 'Startups', hindiName: 'स्टार्टअप', slug: 'startups', section: 'business' },
      { name: 'Gadgets', hindiName: 'गैजेट्स', slug: 'gadgets', section: 'technology' },
      { name: 'AI & Innovation', hindiName: 'AI और इनोवेशन', slug: 'ai-innovation', section: 'technology', isHot: true },
      { name: 'Cybersecurity', hindiName: 'साइबर सुरक्षा', slug: 'cybersecurity', section: 'technology' }
    ]
  },
  {
    title: 'Entertainment & Sports',
    hindiTitle: 'मनोरंजन और खेल',
    color: 'var(--color-section-entertainment)',
    links: [
      { name: 'Bollywood', hindiName: 'बॉलीवुड', slug: 'bollywood', section: 'entertainment' },
      { name: 'Hollywood', hindiName: 'हॉलीवुड', slug: 'hollywood', section: 'entertainment' },
      { name: 'Music', hindiName: 'संगीत', slug: 'music', section: 'entertainment' },
      { name: 'Cricket', hindiName: 'क्रिकेट', slug: 'cricket', section: 'sports', isHot: true },
      { name: 'Football', hindiName: 'फुटबॉल', slug: 'football', section: 'sports' },
      { name: 'Tennis', hindiName: 'टेनिस', slug: 'tennis', section: 'sports' },
      { name: 'Esports', hindiName: 'ई-स्पोर्ट्स', slug: 'esports', section: 'sports' }
    ]
  },
  {
    title: 'Lifestyle & Science',
    hindiTitle: 'लाइफस्टाइल और विज्ञान',
    color: 'var(--color-section-lifestyle)',
    links: [
      { name: 'Travel', hindiName: 'यात्रा', slug: 'travel', section: 'lifestyle' },
      { name: 'Fitness', hindiName: 'फिटनेस', slug: 'fitness', section: 'lifestyle' },
      { name: 'Food', hindiName: 'खाना', slug: 'food', section: 'lifestyle' },
      { name: 'Fashion', hindiName: 'फैशन', slug: 'fashion', section: 'lifestyle' },
      { name: 'Relationships', hindiName: 'रिश्ते', slug: 'relationships', section: 'lifestyle' },
      { name: 'Science', hindiName: 'विज्ञान', slug: 'science', section: 'science' },
      { name: 'Space Missions', hindiName: 'अंतरिक्ष मिशन', slug: 'space-missions', section: 'science' }
    ]
  }
];

export default function MegaMenu({ isOpen, onClose, triggerRef, headerRef, isHindi = false }: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuTop, setMenuTop] = useState(0);

  useEffect(() => {
    if (isOpen && headerRef?.current) {
      setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    }
  }, [isOpen, headerRef]);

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

  // Find language-specific spotlight article
  const spotlightArticle = articles.find(a => 
    isHindi 
      ? a.language === 'hi' && a.isFeatured 
      : a.language !== 'hi' && a.isFeatured
  ) || articles[0];

  const spotlightImgUrl = getMockImageUrl(spotlightArticle._id, 400, 250);
  const trendingTopics = getTrendingTopics().slice(0, 4);

  return (
    <>
      {/* Dimming and blurring page overlay */}
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-sm z-[45] transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={menuRef}
        id="mega-menu"
        className="fixed left-0 right-0 bg-white/95 dark:bg-[#121824]/95 backdrop-blur-md shadow-[var(--shadow-mega-menu)] border-b border-[var(--color-border)] z-[46] overflow-y-auto animate-scale-in"
        style={{ top: menuTop, maxHeight: `calc(100vh - ${menuTop}px)` }}
        role="menu"
        aria-label="Mega navigation menu"
      >
        {/* Close button inside container layout */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--color-surface-alt)] dark:hover:bg-slate-800 transition-colors z-10"
          aria-label="Close menu"
        >
          <FiX className="w-5 h-5 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors" />
        </button>

        <div className="container-news pt-5 pb-8 pr-12">
          {/* ── Top Edition Selector Row ── */}
          <div className="pb-4 mb-6 border-b border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 text-[var(--color-brand-crimson)] font-bold text-xs uppercase tracking-wider shrink-0">
              <FiMapPin className="w-3.5 h-3.5" />
              <span>{isHindi ? 'संस्करण' : 'Edition'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {editions.map((edition) => (
                <Link
                  key={edition._id}
                  href={isHindi ? `/hindi/${edition.slug}` : `/edition/${edition.slug}`}
                  className="text-[12px] px-3 py-1 bg-[var(--color-surface-alt)] hover:bg-[var(--color-brand-crimson)] hover:text-white dark:bg-slate-800 dark:hover:bg-[var(--color-brand-crimson)] rounded-full text-[var(--color-text-primary)] hover:shadow-sm transition-all duration-200"
                  onClick={onClose}
                >
                  {edition.city}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Multi-column Navigation Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8">
            {/* Category columns (Span 5 columns on Large Screens) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {navGroups.map((group, i) => {
                const groupHref = isHindi
                  ? `/hindi/${group.links[0]?.section ?? 'india'}`
                  : `/${group.links[0]?.section ?? 'india'}`;
                const groupLabel = isHindi ? group.hindiTitle : group.title;

                return (
                  <div 
                    key={i} 
                    className="flex flex-col gap-3 pl-3.5 border-l-2"
                    style={{ borderColor: group.color }}
                  >
                    <Link
                      href={groupHref}
                      className="font-bold text-[15px] text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] transition-colors mb-1 uppercase tracking-wide"
                      onClick={onClose}
                    >
                      {groupLabel}
                    </Link>
                    <ul className="flex flex-col gap-2.5">
                      {group.links.map((linkItem, j) => {
                        const itemHref = isHindi
                          ? `/hindi/${linkItem.section}/${linkItem.slug}`
                          : `/${linkItem.section}/${linkItem.slug}`;
                        const itemLabel = isHindi ? linkItem.hindiName : linkItem.name;

                        return (
                          <li key={j}>
                            <Link
                              href={itemHref}
                              className="text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-crimson)] flex items-center gap-1 group/item transition-all duration-200 hover:translate-x-1"
                              onClick={onClose}
                              role="menuitem"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-crimson)] opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
                              <span>{itemLabel}</span>
                              {linkItem.isHot && (
                                <span className="text-[9px] font-bold text-white bg-[var(--color-breaking)] px-1 py-0.25 rounded uppercase tracking-wider ml-1">
                                  {isHindi ? 'ताजा' : 'HOT'}
                                </span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Spotlight & Trending Sidebar (Span 2 columns on Large Screens) */}
            <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-[var(--color-border)] pt-6 lg:pt-0 lg:pl-6 flex flex-col justify-between">
              {/* Spotlight Article Card */}
              <div className="group flex flex-col gap-2">
                <div className="flex items-center gap-1.5 mb-1 text-[var(--color-brand-crimson)] font-bold text-xs uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-brand-crimson)] animate-pulse" />
                  <span>{isHindi ? 'स्पॉटलाइट' : 'Spotlight'}</span>
                </div>
                
                <Link 
                  href={isHindi ? `/hindi/${spotlightArticle.section.slug}/${spotlightArticle.slug}` : `/${spotlightArticle.section.slug}/${spotlightArticle.slug}`}
                  onClick={onClose}
                  className="flex flex-col gap-2 group/card"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={spotlightImgUrl}
                      alt={spotlightArticle.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                      priority
                    />
                    <span className="absolute top-2 left-2 bg-[var(--color-breaking)] text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm uppercase tracking-wider">
                      <span className="w-1 h-1 bg-white rounded-full badge-breaking animate-pulse" />
                      {isHindi ? 'लाइव' : 'Spotlight'}
                    </span>
                  </div>

                  <h4 className="font-bold text-[14px] leading-snug text-[var(--color-text-primary)] group-hover/card:text-[var(--color-brand-crimson)] transition-colors line-clamp-2 mt-1">
                    {spotlightArticle.title}
                  </h4>
                  
                  <div className="flex items-center gap-3 text-[11px] text-[var(--color-text-tertiary)]">
                    <span className="flex items-center gap-1">
                      <FiClock className="w-3 h-3" />
                      {spotlightArticle.readingTime} {isHindi ? 'मिनट' : 'min read'}
                    </span>
                    <span className="text-[var(--color-brand-crimson)] font-semibold flex items-center gap-0.5 group-hover/card:translate-x-0.5 transition-transform">
                      {isHindi ? 'पढ़ें' : 'Read Article'}
                      <FiArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </div>

              {/* Trending Topics badge cloud */}
              <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
                <div className="flex items-center gap-1.5 mb-3 text-[var(--color-brand-gold)] font-bold text-xs uppercase tracking-wider">
                  <FiTrendingUp className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'ट्रेंडिंग टॉपिक्स' : 'Trending Now'}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {trendingTopics.map((topic) => (
                    <Link
                      key={topic._id}
                      href={isHindi ? `/hindi/topic/${topic.slug}` : `/topic/${topic.slug}`}
                      className="text-[11px] px-2.5 py-1 bg-[var(--color-surface-alt)] dark:bg-slate-800 hover:bg-[var(--color-brand-gold)] hover:text-slate-900 dark:hover:text-slate-900 rounded-md font-semibold text-[var(--color-text-secondary)] transition-all duration-200"
                      onClick={onClose}
                    >
                      #{isHindi ? (topic.name === 'Union Budget 2026' ? 'बजट 2026' : topic.name === 'IPL 2026' ? 'आईपीएल 2026' : topic.name === 'AI Revolution' ? 'एआई क्रांति' : topic.name) : topic.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
