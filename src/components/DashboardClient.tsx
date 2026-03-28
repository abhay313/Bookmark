'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { Bookmark } from '@/lib/bookmarksService';
import { useRealtimeBookmarks } from '@/lib/useRealtimeBookmarks';
import DashboardHeader from '@/components/DashboardHeader';
import BookmarkList from '@/components/BookmarkList';
import EmptyState from '@/components/EmptyState';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import AddBookmarkForm from '@/components/AddBookmarkForm';
import ConfirmModal from '@/components/ConfirmModal';

type User = { id: string; email?: string; name?: string };
type Props = { user: User };

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
}

export default function DashboardClient({ user }: Props) {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRealtimeInsert = useCallback((bm: Bookmark) => {
    setBookmarks((prev) => (prev.some((b) => b.id === bm.id) ? prev : [bm, ...prev]));
  }, []);

  const handleRealtimeDelete = useCallback((id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  useRealtimeBookmarks({
    userId: user.id,
    onInsert: handleRealtimeInsert,
    onDelete: handleRealtimeDelete,
  });

  const filteredBookmarks = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return bookmarks;
    return bookmarks.filter(
      (bm) => bm.title.toLowerCase().includes(q) || bm.url.toLowerCase().includes(q),
    );
  }, [bookmarks, searchTerm]);

  const totalBookmarks = bookmarks.length;
  const domainCount = useMemo(() => {
    return new Set(bookmarks.map((bookmark) => getDomain(bookmark.url))).size;
  }, [bookmarks]);
  const recentCount = useMemo(() => {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return bookmarks.filter((bookmark) => new Date(bookmark.created_at).getTime() >= sevenDaysAgo).length;
  }, [bookmarks]);
  const greetingName = user.name?.trim() || user.email?.split('@')[0] || 'there';

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/bookmarks');
        if (!res.ok) throw new Error('Failed to load bookmarks');
        setBookmarks((await res.json()) as Bookmark[]);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  async function handleLogout() {
    setLogoutLoading(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/login');
  }

  const confirmDelete = async () => {
    if (!pendingDeleteId) return;
    const before = bookmarks;
    setBookmarks(before.filter((b) => b.id !== pendingDeleteId));
    setIsDeleting(true);
    setDeletingId(pendingDeleteId);
    const idToDelete = pendingDeleteId;
    setPendingDeleteId(null);

    try {
      const res = await fetch(`/api/bookmarks/${idToDelete}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
    } catch (err) {
      setBookmarks(before);
      setError((err as Error).message);
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  };

  const isFiltered = searchTerm.trim().length > 0;

  return (
    <div className="min-h-screen page-bg">
      <DashboardHeader
        email={user.email ?? ''}
        name={user.name ?? ''}
        loading={logoutLoading}
        bookmarkCount={totalBookmarks}
        onLogout={handleLogout}
      />

      <main className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(129,140,248,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.12),transparent_26%),rgba(2,6,23,0.78)] shadow-[0_30px_120px_rgba(2,6,23,0.45)]">
          <div className="grid gap-8 px-6 py-7 sm:px-8 sm:py-8 xl:grid-cols-[minmax(0,1.35fr)_360px]">
            <div className="space-y-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/8 px-3 py-1 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Realtime sync is active
              </div>

              <div className="space-y-3">
                <h1 className="max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.8rem]">
                  Welcome back, {greetingName}. Your reading queue is finally usable.
                </h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Save links fast, surface what matters with search, and keep the collection tidy without
                  digging through clutter.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Saved links</p>
                  <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">{totalBookmarks}</p>
                  <p className="mt-2 text-sm text-slate-400">Everything in one place.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Sources</p>
                  <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">{domainCount}</p>
                  <p className="mt-2 text-sm text-slate-400">Unique sites across your stack.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Added this week</p>
                  <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">{recentCount}</p>
                  <p className="mt-2 text-sm text-slate-400">Fresh additions worth revisiting.</p>
                </div>
              </div>
            </div>

            <div className="flex h-full flex-col justify-between gap-4 rounded-[24px] border border-white/10 bg-slate-950/55 p-5">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Find faster</p>
                <h2 className="text-xl font-semibold tracking-[-0.03em] text-white">Search across titles and URLs</h2>
                <p className="text-sm leading-6 text-slate-400">
                  Filter the list instantly when you need one reference instead of the whole archive.
                </p>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <svg
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search bookmarks"
                    className="w-full rounded-2xl border border-white/10 bg-white/6 pl-10 pr-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-colors"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-slate-300">
                    {isFiltered ? `${filteredBookmarks.length} matches` : `${totalBookmarks} total bookmarks`}
                  </span>
                  {isFiltered && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 font-medium text-violet-200 hover:bg-violet-400/16"
                    >
                      Clear filter
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section className="overflow-hidden rounded-[26px] border border-white/10 bg-slate-950/62 shadow-[0_25px_80px_rgba(2,6,23,0.38)] xl:sticky xl:top-24">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
            <div className="space-y-6 px-6 pb-6 pt-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10">
                    <svg
                      className="h-[18px] w-[18px] text-violet-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold tracking-[-0.02em] text-white">Add a bookmark</h2>
                    <p className="text-sm text-slate-400">Drop in a URL and keep the title clean.</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-slate-500">
                  URLs without a protocol are normalized automatically, so pasting raw domains still works.
                </p>
              </div>
              <AddBookmarkForm onAdded={(bm) => setBookmarks((prev) => [bm, ...prev])} />
            </div>
          </section>

          <section className="overflow-hidden rounded-[26px] border border-white/10 bg-slate-950/62 shadow-[0_25px_80px_rgba(2,6,23,0.38)]">
            <div className="flex flex-col gap-4 border-b border-white/8 px-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-white">Library</h2>
                  {!loading && (
                    <span className="rounded-full border border-white/10 bg-white/6 px-2.5 py-0.5 text-xs font-medium tabular-nums text-slate-300">
                      {isFiltered ? `${filteredBookmarks.length} / ${bookmarks.length}` : bookmarks.length}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-400">
                  {isFiltered
                    ? `Filtered results for "${searchTerm.trim()}".`
                    : 'Your latest bookmarks, ready to open, copy, or remove.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
                  Sorted by newest
                </span>
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1">
                  {domainCount} unique domains
                </span>
              </div>
            </div>

          {error && (
            <div className="flex items-center gap-3 mx-6 sm:mx-8 mt-4 rounded-xl border border-rose-800/40 bg-rose-950/40 px-4 py-3">
              <p className="flex-1 text-sm text-rose-300">{error}</p>
              <button
                onClick={() => setError(null)}
                className="text-rose-500 hover:text-rose-300 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {loading ? (
            <LoadingSkeleton />
          ) : filteredBookmarks.length > 0 ? (
            <BookmarkList
              bookmarks={filteredBookmarks}
              deletingId={deletingId}
              onDelete={(id) => {
                setPendingDeleteId(id);
                setError(null);
              }}
            />
          ) : (
            <EmptyState isFiltered={isFiltered} />
          )}
          </section>
        </div>
      </main>

      <ConfirmModal
        isOpen={Boolean(pendingDeleteId)}
        title="Delete Bookmark"
        message="Are you sure you want to delete this bookmark? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        loading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
