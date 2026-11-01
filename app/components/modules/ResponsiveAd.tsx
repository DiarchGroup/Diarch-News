import AdSlot from './AdSlot';

/** Keeps the existing creatives readable on phones and desktop. */
export default function ResponsiveAd({ slotId }: { slotId: string }) {
  return (
    <div className="news-ad-placement">
      <div className="md:hidden"><AdSlot slotId={`${slotId}-mobile`} width={300} height={100} /></div>
      <div className="hidden md:block"><AdSlot slotId={slotId} width={728} height={90} /></div>
    </div>
  );
}
