'use client';

import { useEffect, useState } from 'react';
import { FiEye } from 'react-icons/fi';

interface ViewCounterProps {
  slug: string;
  initial?: number;
  label?: string;
}

export default function ViewCounter({ slug, initial = 0, label = 'views' }: ViewCounterProps) {
  const [views, setViews] = useState(initial);

  useEffect(() => {
    const key = `viewed:${slug}`;
    const alreadyCounted = sessionStorage.getItem(key);

    // Count once per browser session per article; other sessions just read.
    // Mark as counted only AFTER a successful POST, so a failed request retries.
    const req = alreadyCounted
      ? fetch(`/api/views?slug=${encodeURIComponent(slug)}`)
      : fetch('/api/views', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug }),
        });

    req
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.views === 'number') {
          setViews(d.views);
          if (!alreadyCounted) sessionStorage.setItem(key, '1');
        }
      })
      .catch(() => {});
  }, [slug]);

  const formatted = new Intl.NumberFormat('en-IN', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(views);

  return (
    <span className="flex items-center gap-1">
      <FiEye className="w-3 h-3" />
      {formatted} {label}
    </span>
  );
}
