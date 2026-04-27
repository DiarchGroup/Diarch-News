'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="container-news py-12 text-center">
        <div className="rounded-xl border border-[var(--color-border)] bg-white p-8 max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
            Article unavailable
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-6">
            {error.message || 'This article could not be loaded. Please try again.'}
          </p>
          <button
            onClick={reset}
            className="px-6 py-2 bg-[var(--color-brand-crimson)] text-white font-semibold rounded hover:opacity-90 transition-opacity"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
