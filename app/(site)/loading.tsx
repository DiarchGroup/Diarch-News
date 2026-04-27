export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse">
      <section className="container-news mt-8 pt-4 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Hero skeleton */}
          <div className="lg:col-span-8">
            <div className="aspect-[2/1] rounded-xl bg-[var(--color-surface-alt)]" />
            <div className="mt-4 space-y-2">
              <div className="h-4 w-24 rounded bg-[var(--color-surface-alt)]" />
              <div className="h-8 w-3/4 rounded bg-[var(--color-surface-alt)]" />
              <div className="h-4 w-full rounded bg-[var(--color-surface-alt)]" />
              <div className="h-4 w-2/3 rounded bg-[var(--color-surface-alt)]" />
            </div>
          </div>
          {/* Supporting stories skeleton */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3">
                <div className="w-24 h-20 rounded-lg bg-[var(--color-surface-alt)] flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-16 rounded bg-[var(--color-surface-alt)]" />
                  <div className="h-4 w-full rounded bg-[var(--color-surface-alt)]" />
                  <div className="h-4 w-4/5 rounded bg-[var(--color-surface-alt)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-news mt-8">
        <div className="homepage-grid">
          <div className="min-w-0 space-y-12">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-6 w-32 rounded bg-[var(--color-surface-alt)]" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[0, 1, 2].map((j) => (
                    <div key={j} className="space-y-2">
                      <div className="aspect-video rounded-lg bg-[var(--color-surface-alt)]" />
                      <div className="h-4 w-full rounded bg-[var(--color-surface-alt)]" />
                      <div className="h-4 w-3/4 rounded bg-[var(--color-surface-alt)]" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <aside className="hidden lg:block space-y-4">
            <div className="h-6 w-28 rounded bg-[var(--color-surface-alt)]" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-2 items-center">
                <div className="h-3 w-full rounded bg-[var(--color-surface-alt)]" />
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
}
