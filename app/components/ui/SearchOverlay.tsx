'use client';

import { useEffect, useRef } from 'react';
import { FiSearch, FiX, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import { getTrendingTopics } from '@/lib/mock-data';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const trendingTopics = getTrendingTopics();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
    >
      <div
        className="w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-[var(--shadow-overlay)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--color-border)]">
          <FiSearch className="w-5 h-5 text-[var(--color-text-tertiary)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search news, topics, sections..."
            className="flex-1 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] outline-none bg-transparent"
            id="search-input"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[var(--color-surface-alt)] transition-colors"
            aria-label="Close search"
          >
            <FiX className="w-5 h-5 text-[var(--color-text-tertiary)]" />
          </button>
        </div>

        {/* Trending topics */}
        <div className="px-5 py-4">
          <h3 id="search-dialog-title" className="headline-section text-[var(--color-text-tertiary)] mb-3">
            Trending Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingTopics.map((topic) => (
              <Link
                key={topic._id}
                href={`/topic/${topic.slug}`}
                className="chip flex items-center gap-1.5"
                onClick={onClose}
              >
                {topic.name}
                <FiArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="px-5 pb-4">
          <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">
            Quick Links
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            {['India', 'Technology', 'Sports', 'Entertainment'].map((section) => (
              <Link
                key={section}
                href={`/${section.toLowerCase()}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors text-sm text-[var(--color-text-secondary)]"
                onClick={onClose}
              >
                <FiArrowRight className="w-3 h-3" />
                {section}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
