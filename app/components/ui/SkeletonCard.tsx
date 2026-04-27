export default function SkeletonCard({ variant = 'standard' }: { variant?: 'standard' | 'horizontal' | 'hero' }) {
  if (variant === 'hero') {
    return (
      <div className="rounded-xl overflow-hidden">
        <div className="skeleton aspect-[16/9] lg:aspect-[2/1] w-full" />
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="flex gap-3 py-3">
        <div className="skeleton w-28 sm:w-36 shrink-0 aspect-[4/3] rounded-lg" />
        <div className="flex-1 space-y-2 py-1">
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3 w-20 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg overflow-hidden">
      <div className="skeleton aspect-[16/10] w-full" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-24 rounded" />
      </div>
    </div>
  );
}
