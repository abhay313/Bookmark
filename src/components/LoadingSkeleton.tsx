const ROWS = [
  { tw: 'w-3/5', mw: 'w-1/4' },
  { tw: 'w-2/3', mw: 'w-1/3' },
  { tw: 'w-1/2', mw: 'w-1/4' },
  { tw: 'w-3/4', mw: 'w-2/5' },
  { tw: 'w-2/5', mw: 'w-1/3' },
  { tw: 'w-4/5', mw: 'w-1/3' },
];

export default function LoadingSkeleton() {
  return (
    <div className="p-4 sm:p-6">
      {ROWS.map((row, i) => (
        <div
          key={i}
          className="mb-4 flex items-center gap-4 rounded-2xl border border-white/8 bg-white/4 px-4 py-4 last:mb-0"
          style={{ opacity: 1 - i * 0.18 }}
        >
          <div className="h-12 w-12 rounded-2xl shrink-0 skeleton-shimmer" />
          <div className="flex-1 space-y-2">
            <div className={`h-3.5 rounded-lg skeleton-shimmer ${row.tw}`} />
            <div className={`h-3 rounded-md skeleton-shimmer ${row.mw}`} />
          </div>
          <div className="flex gap-1.5">
            <div className="h-9 w-16 rounded-xl skeleton-shimmer" />
            <div className="h-9 w-16 rounded-xl skeleton-shimmer" />
            <div className="h-9 w-16 rounded-xl skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
