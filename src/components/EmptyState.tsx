type Props = { isFiltered?: boolean };

export default function EmptyState({ isFiltered = false }: Props) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-24 text-center animate-fadeIn">
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-3xl bg-violet-500/20 blur-2xl" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-violet-500/20 bg-linear-to-br from-violet-500/15 to-indigo-500/15 animate-pulse-ring">
          <svg
            className="h-7 w-7 text-violet-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            {isFiltered ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            )}
          </svg>
        </div>
      </div>

      <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
        {isFiltered ? 'No bookmarks match that search' : 'Your library is empty'}
      </h3>
      <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
        {isFiltered
          ? 'Try a shorter term, search by domain, or clear the filter to see everything again.'
          : 'Start by saving a useful link on the left. New bookmarks appear here immediately.'}
      </p>

      {!isFiltered && (
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3.5 py-2 text-xs text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Syncs instantly across all your devices
        </div>
      )}
    </div>
  );
}
