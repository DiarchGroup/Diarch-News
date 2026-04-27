export default function Loading() {
  return (
    <div className="container-news py-8 animate-pulse">
      <div className="h-4 w-24 rounded bg-[var(--color-surface-alt)] mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          <div className="aspect-video w-full rounded-xl bg-[var(--color-surface-alt)]" />
          <div className="h-3 w-16 rounded bg-[var(--color-surface-alt)]" />
          <div className="h-8 w-3/4 rounded bg-[var(--color-surface-alt)]" />
          <div className="h-8 w-1/2 rounded bg-[var(--color-surface-alt)]" />
          <div className="h-4 w-40 rounded bg-[var(--color-surface-alt)]" />
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded bg-[var(--color-surface-alt)]" />
            <div className="h-4 w-4/5 rounded bg-[var(--color-surface-alt)]" />
          </div>
        </div>
        <div className="lg:col-span-4 space-y-4">
          <div className="h-4 w-24 rounded bg-[var(--color-surface-alt)]" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2">
              <div className="aspect-video rounded-lg bg-[var(--color-surface-alt)]" />
              <div className="h-4 w-full rounded bg-[var(--color-surface-alt)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
