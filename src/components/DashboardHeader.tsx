'use client';

import { Spinner } from '@/components/ui/Spinner';

type Props = {
  email: string;
  name: string;
  loading: boolean;
  bookmarkCount: number;
  onLogout: () => Promise<void>;
};

export default function DashboardHeader({
  email,
  name,
  loading,
  bookmarkCount,
  onLogout,
}: Props) {
  const displayName = name || email;

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#020617]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/18 via-indigo-500/12 to-sky-400/10 shadow-[0_10px_30px_rgba(76,29,149,0.25)] shrink-0">
            <svg
              className="h-[18px] w-[18px] text-violet-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold tracking-[-0.02em] text-white">Bookmark Vault</p>
            <p className="hidden text-xs text-slate-500 sm:block">
              Keep your research, tools, and references within reach.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 md:inline-flex">
            {bookmarkCount} saved
          </div>
          <div className="hidden min-w-0 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-2 py-2 pr-4 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/30 bg-gradient-to-br from-violet-500/22 to-sky-400/14 shrink-0">
              <span className="text-[12px] font-bold leading-none text-violet-200 select-none">
                {displayName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-100">{displayName}</p>
              <p className="truncate text-xs text-slate-500">{email}</p>
            </div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-500/30 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 shrink-0 sm:hidden">
            <span className="text-[12px] font-bold text-violet-300 leading-none select-none">
              {displayName.charAt(0).toUpperCase()}
            </span>
          </div>
          <button
            onClick={onLogout}
            disabled={loading}
            aria-label="Sign out"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-95 disabled:opacity-50"
          >
            {loading ? (
              <Spinner size="sm" />
            ) : (
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            )}
            <span className="hidden md:inline">{loading ? 'Signing out…' : 'Sign out'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
