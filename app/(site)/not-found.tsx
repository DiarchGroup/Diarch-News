import Link from 'next/link';
import { FiHome, FiSearch } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl font-black text-[var(--color-brand-crimson)]/10 mb-4">404</div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Page Not Found
        </h1>
        <p className="text-[var(--color-text-secondary)] mb-6 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Try searching for the story or browse our sections.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-brand-crimson)] text-white text-sm font-semibold hover:bg-[var(--color-brand-crimson-dark)] transition-colors"
          >
            <FiHome className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--color-border)] text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)] transition-colors"
          >
            <FiSearch className="w-4 h-4" />
            Search
          </Link>
        </div>
      </div>
    </div>
  );
}
