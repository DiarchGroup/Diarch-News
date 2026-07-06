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
    // Count once per browser session per article (survives refresh).
    const key = `viewed:${slug}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');

    fetch('/api/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.views === 'number') setViews(d.views);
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
