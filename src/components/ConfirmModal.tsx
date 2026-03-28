'use client';

import { useEffect, useId, useRef } from 'react';
import { Spinner } from '@/components/ui/Spinner';

type Props = {
  isOpen: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  isOpen,
  title = 'Confirm',
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  const titleId = useId();
  const descId = useId();
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const confirmBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => cancelBtnRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onCancel();
      if (e.key === 'Enter' && !loading) onConfirm();
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === cancelBtnRef.current) {
          e.preventDefault();
          confirmBtnRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === confirmBtnRef.current) {
          e.preventDefault();
          cancelBtnRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [isOpen, loading, onCancel, onConfirm]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Card */}
      <div className="relative w-full max-w-sm glass-card rounded-2xl overflow-hidden animate-scaleIn shadow-2xl">
        {/* Rose gradient top bar */}
        <div className="h-px w-full bg-linear-to-r from-transparent via-rose-500/70 to-transparent" />

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="shrink-0 h-11 w-11 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <svg
                className="h-5 w-5 text-rose-400"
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
            </div>
            <div className="flex-1 min-w-0">
              <h3
                id={titleId}
                className="text-[15px] font-bold text-slate-100 tracking-[-0.01em]"
              >
                {title}
              </h3>
              <p id={descId} className="mt-2 text-[13px] text-slate-400 leading-relaxed">{message}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              ref={cancelBtnRef}
              onClick={onCancel}
              disabled={loading}
              className="flex-1 h-10 rounded-xl border border-slate-700/60 bg-slate-800/50 text-sm font-semibold text-slate-300 hover:bg-slate-700/60 hover:text-slate-100 active:scale-95 disabled:opacity-50 transition-all focus-visible:ring-2 focus-visible:ring-violet-500/50"
            >
              {cancelLabel}
            </button>
            <button
              ref={confirmBtnRef}
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 h-10 rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-semibold text-white active:scale-95 disabled:opacity-50 transition-all shadow-lg shadow-rose-600/25 hover:shadow-rose-500/35 focus-visible:ring-2 focus-visible:ring-rose-500/50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Spinner size="sm" />
                  Deleting…
                </span>
              ) : (
                confirmLabel
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
