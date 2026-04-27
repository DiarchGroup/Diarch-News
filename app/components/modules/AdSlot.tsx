interface AdSlotProps {
  slotId: string;
  width?: number;
  height?: number;
  className?: string;
  label?: string;
}

export default function AdSlot({
  slotId,
  width = 300,
  height = 250,
  className = '',
  label = 'Advertisement',
}: AdSlotProps) {
  return (
    <div
      className={`ad-slot ${className}`}
      style={{
        width: '100%',
        maxWidth: `${width}px`,
        aspectRatio: `${width} / ${height}`,
        margin: '0 auto',
      }}
      id={`ad-${slotId}`}
      data-ad-slot={slotId}
      role="complementary"
      aria-label={label}
    >
      <div className="flex flex-col items-center justify-center gap-1 text-[var(--color-text-tertiary)]">
        <span className="text-[0.625rem] font-semibold tracking-wider uppercase">{label}</span>
        <span className="text-[0.5rem]">{width} × {height}</span>
      </div>
    </div>
  );
}
