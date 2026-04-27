export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse">
      <div className="container-news py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Breadcrumb */}
          <div className="h-3 w-48 rounded bg-[var(--color-surface-alt)]" />
          {/* Category + title */}
          <div className="h-4 w-20 rounded bg-[var(--color-surface-alt)]" />
          <div className="space-y-2">
            <div className="h-9 w-full rounded bg-[var(--color-surface-alt)]" />
            <div className="h-9 w-4/5 rounded bg-[var(--color-surface-alt)]" />
          </div>
          {/* Excerpt */}
          <div className="space-y-2">
            <div className="h-5 w-full rounded bg-[var(--color-surface-alt)]" />
            <div className="h-5 w-3/4 rounded bg-[var(--color-surface-alt)]" />
          </div>
          {/* Meta */}
          <div className="flex gap-4">
            <div className="h-3 w-24 rounded bg-[var(--color-surface-alt)]" />
            <div className="h-3 w-20 rounded bg-[var(--color-surface-alt)]" />
          </div>
          {/* Hero image */}
          <div className="aspect-video w-full rounded-xl bg-[var(--color-surface-alt)]" />
          {/* Body paragraphs */}
          <div className="space-y-3 pt-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 rounded bg-[var(--color-surface-alt)]" style={{ width: i % 3 === 2 ? '70%' : '100%' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
