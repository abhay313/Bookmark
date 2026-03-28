'use client';

import { memo, useState } from 'react';
import type { Bookmark } from '@/lib/bookmarksService';

type Props = { bookmarks: Bookmark[]; deletingId: string | null; onDelete: (id: string) => void };

function getDomain(url: string) {
  try {
    return decodeURIComponent(new URL(url).hostname.replace('www.', ''));
  } catch {
    return url;
  }
}

function formatDate(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function BookmarkItem({
  bm,
  index,
  deletingId,
  onDelete,
}: {
  bm: Bookmark;
  index: number;
  deletingId: string | null;
  onDelete: (id: string) => void;
}) {
  const domain = getDomain(bm.url);
  const isDeleting = deletingId === bm.id;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(bm.url).then(() => {
      setCopiedId(bm.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <div className="px-4 py-4 sm:px-6">
      <article
        className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.78),rgba(2,6,23,0.9))] p-4 transition-all duration-200 animate-fadeIn ${
          isDeleting
            ? 'pointer-events-none opacity-25'
            : 'hover:-translate-y-0.5 hover:border-violet-400/25 hover:shadow-[0_20px_40px_rgba(2,6,23,0.35)]'
        }`}
        style={{ animationDelay: `${Math.min(index * 0.04, 0.4)}s` }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/45 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/6 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=32`}
                alt=""
                width={20}
                height={20}
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.display = 'none';
                  const parent = img.parentElement;
                  if (parent && !parent.querySelector('.favicon-fallback')) {
                    const fallback = document.createElement('span');
                    fallback.className = 'favicon-fallback text-xs font-bold text-slate-300';
                    fallback.textContent = domain.charAt(0).toUpperCase();
                    parent.appendChild(fallback);
                  }
                }}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/6 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                  {domain}
                </span>
                <span className="text-[11px] text-slate-500">{formatDate(bm.created_at)}</span>
                {copiedId === bm.id && (
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                    Copied
                  </span>
                )}
              </div>

              <a
                href={bm.url}
                target="_blank"
                rel="noreferrer noopener"
                title={bm.url}
                className="mt-3 block truncate text-base font-semibold tracking-[-0.02em] text-slate-50 transition-colors hover:text-violet-300"
              >
                {bm.title}
              </a>
              <p className="mt-2 truncate text-sm text-slate-400">{bm.url}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <a
              href={bm.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open ${bm.title}`}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-3.5 py-2 text-sm font-medium text-violet-200 transition-all hover:border-violet-400/35 hover:bg-violet-500/18"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Open
            </a>
            <button
              onClick={handleCopyUrl}
              type="button"
              aria-label={`Copy URL for ${bm.title}`}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-2 text-sm font-medium text-cyan-200 transition-all hover:border-cyan-400/35 hover:bg-cyan-500/18"
            >
              {copiedId === bm.id ? (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
              Copy
            </button>
            <button
              onClick={() => onDelete(bm.id)}
              disabled={isDeleting}
              type="button"
              aria-label={`Delete ${bm.title}`}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/10 px-3.5 py-2 text-sm font-medium text-rose-200 transition-all hover:border-rose-400/35 hover:bg-rose-500/18 disabled:opacity-30"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Delete
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

function BookmarkListComp({ bookmarks, deletingId, onDelete }: Props) {
  return (
    <div>
      {bookmarks.map((bm, i) => (
        <BookmarkItem key={bm.id} bm={bm} index={i} deletingId={deletingId} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default memo(BookmarkListComp);
