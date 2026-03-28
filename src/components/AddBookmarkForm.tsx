'use client';

import { useState, useTransition } from 'react';
import type { Bookmark } from '@/lib/bookmarksService';
import { Spinner } from '@/components/ui/Spinner';

type Props = { onAdded: (bookmark: Bookmark) => void };

function normalizeUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const prefixed = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return new URL(prefixed).toString();
  } catch {
    return null;
  }
}

export default function AddBookmarkForm({ onAdded }: Props) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFeedback({ type: 'error', text: 'Title is required' });
      return;
    }
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setFeedback({ type: 'error', text: 'Valid URL is required' });
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch('/api/bookmarks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: trimmedTitle, url: normalized }),
        });
        if (!res.ok) {
          const p = (await res.json().catch(() => ({}))) as { message?: string };
          throw new Error(p.message ?? 'Failed to save');
        }
        onAdded((await res.json()) as Bookmark);
        setTitle('');
        setUrl('');
        setFeedback({ type: 'success', text: 'Bookmark saved!' });
        setTimeout(() => setFeedback(null), 3000);
      } catch (err) {
        setFeedback({ type: 'error', text: (err as Error).message });
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
            Title
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h8m-8 4h6" />
            </svg>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. React documentation"
              disabled={isPending}
              maxLength={255}
              required
              className="block w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-50 transition-colors"
            />
            {title.trim() && (
              <button
                type="button"
                onClick={() => setTitle('')}
                aria-label="Clear title"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="url" className="block text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
            URL
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.828 10.172a4 4 0 010 5.656l-2 2a4 4 0 01-5.656-5.656l1-1m10.656 2.828a4 4 0 010-5.656l-2-2a4 4 0 00-5.656 5.656l1 1"
              />
            </svg>
            <input
              id="url"
              type="url"
              inputMode="url"
              autoComplete="off"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://react.dev"
              disabled={isPending}
              maxLength={2048}
              required
              className="block w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-50 transition-colors"
            />
            {url.trim() && (
              <button
                type="button"
                onClick={() => setUrl('')}
                aria-label="Clear URL"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={!title.trim() || !url.trim() || isPending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-violet-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 shadow-lg shadow-violet-900/30"
        >
          {isPending ? (
            <>
              <Spinner size="sm" />
              Saving…
            </>
          ) : (
            'Add Bookmark'
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs text-slate-400">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
          Auto-adds `https://`
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
          Instant sync after save
        </span>
      </div>

      {feedback && (
        <p
          className={`rounded-2xl border px-3.5 py-2.5 text-sm animate-slide-in-up ${
            feedback.type === 'success'
              ? 'border-emerald-800/50 bg-emerald-950/40 text-emerald-400'
              : 'border-rose-800/50 bg-rose-950/40 text-rose-400'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </form>
  );
}
