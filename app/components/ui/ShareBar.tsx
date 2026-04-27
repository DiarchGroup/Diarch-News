'use client';

import { FiShare2 } from 'react-icons/fi';
import { FaWhatsapp, FaXTwitter, FaFacebookF, FaLink } from 'react-icons/fa6';
import { useState } from 'react';

interface ShareBarProps {
  title: string;
  url: string;
  vertical?: boolean;
}

export default function ShareBar({ title, url, vertical = false }: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const shareLinks = [
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      color: '#25D366',
    },
    {
      icon: FaXTwitter,
      label: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      color: '#000000',
    },
    {
      icon: FaFacebookF,
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: '#1877F2',
    },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className={`flex items-center gap-2 ${vertical ? 'flex-col' : ''}`}>
      <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider flex items-center gap-1">
        <FiShare2 className="w-3 h-3" />
        Share
      </span>
      <div className={`flex gap-1.5 ${vertical ? 'flex-col' : ''}`}>
        {shareLinks.map(({ icon: Icon, label, href, color }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-transparent transition-all"
            style={hoveredLabel === label ? { backgroundColor: color, color: 'white', borderColor: 'transparent' } : undefined}
            onMouseEnter={() => setHoveredLabel(label)}
            onMouseLeave={() => setHoveredLabel(null)}
            aria-label={`Share on ${label}`}
          >
            <Icon className="w-3.5 h-3.5" />
          </a>
        ))}
        <button
          onClick={handleCopyLink}
          className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-surface-alt)] transition-all"
          aria-label={copied ? 'Link copied!' : 'Copy link'}
        >
          {copied ? (
            <span className="text-[0.6rem] font-bold text-green-600">✓</span>
          ) : (
            <FaLink className="w-3 h-3 text-[var(--color-text-tertiary)]" />
          )}
        </button>
      </div>
    </div>
  );
}
