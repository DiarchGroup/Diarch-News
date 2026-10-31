'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiMapPin, FiChevronDown } from 'react-icons/fi';
import { Edition } from '@/types/content';

interface EditionSelectorProps {
  editions: Edition[];
}

export default function EditionSelector({ editions }: EditionSelectorProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(editions.find(e => e.isDefault) || editions[0]);

  const handleSelect = (edition: Edition) => {
    setSelected(edition);
    setIsOpen(false);
    window.localStorage.setItem('preferred-edition', edition.slug);
    window.dispatchEvent(new Event('editionchange'));
    router.push(`/edition/${edition.slug}`);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-[var(--color-brand-silver)] hover:text-white transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        id="edition-selector"
      >
        <FiMapPin className="w-3 h-3" />
        <span className="font-medium">{selected.city}</span>
        <FiChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-lg border border-[var(--color-border)] py-1 min-w-[140px] z-50"
          role="listbox"
          aria-label="Select city edition"
        >
          {editions.map((edition) => (
            <button
              key={edition._id}
              onClick={() => handleSelect(edition)}
              className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                edition._id === selected._id
                  ? 'bg-[var(--color-brand-crimson)]/10 text-[var(--color-brand-crimson)] font-semibold'
                  : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]'
              }`}
              role="option"
              aria-selected={edition._id === selected._id}
            >
              {edition.city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
