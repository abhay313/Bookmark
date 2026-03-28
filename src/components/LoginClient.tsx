'use client';

import { useState } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';

type Props = { error?: string };

export default function LoginClient({ error: initialError }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712] bg-grid px-6 py-12 relative overflow-hidden">
      {/* Aurora blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] left-[-5%] w-175 h-175 rounded-full bg-violet-700/15 blur-[140px] animate-aurora" />
        <div
          className="absolute bottom-[-20%] right-[-8%] w-137.5 h-137.5 rounded-full bg-indigo-600/12 blur-[120px] animate-aurora"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="absolute top-[45%] left-[55%] w-87.5 h-87.5 rounded-full bg-purple-600/8 blur-[90px] animate-aurora"
          style={{ animationDelay: '-7s' }}
        />
      </div>

      <div className="relative w-full max-w-105 animate-fadeIn">
        {/* ── Main card ── */}
        <div className="glass-card rounded-3xl overflow-hidden glow-violet">
          {/* Gradient top bar */}
          <div className="h-px w-full bg-linear-to-r from-transparent via-violet-500/60 to-transparent" />

          <div className="px-8 pt-8 pb-6">
            {/* Logo + headline */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-linear-to-br from-violet-600 to-indigo-600 shadow-xl shadow-violet-500/30 mx-auto animate-float">
                <svg
                  className="h-8 w-8 text-white"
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
              <div className="space-y-1.5">
                <h1 className="text-3xl font-extrabold gradient-text tracking-tight">Markd</h1>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Your personal bookmark vault.
                  <br />
                  Save, organise, and access from anywhere.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-800/80" />
              <span className="text-[11px] text-slate-500 font-semibold tracking-widest uppercase">
                Get started
              </span>
              <div className="flex-1 h-px bg-slate-800/80" />
            </div>

            {/* Google sign-in */}
            <button
              onClick={signInWithGoogle}
              disabled={loading}
              className="mt-5 w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm h-12 px-5 rounded-xl border border-slate-600/60 hover:border-violet-500/50 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-55 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md transition-all duration-200"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-violet-400 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <span className="text-slate-200">Connecting…</span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center justify-center bg-white rounded-md p-0.5 shrink-0">
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </span>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Error */}
            {error && (
              <div
                className="mt-4 rounded-xl bg-rose-950/50 border border-rose-800/50 px-4 py-3 animate-fadeIn"
                role="alert"
              >
                <div className="flex items-center gap-2.5">
                  <svg
                    className="h-4 w-4 text-rose-500 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-sm text-rose-400">{error}</p>
                </div>
              </div>
            )}

            {/* Terms */}
            <p className="mt-8 text-center text-[11px] text-slate-500 leading-relaxed">
              By continuing you agree to our{' '}
              <span className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                Terms
              </span>{' '}
              and{' '}
              <span className="text-slate-400 hover:text-white cursor-pointer transition-colors">
                Privacy Policy
              </span>
            </p>
          </div>

          {/* Card footer */}
          <div className="px-8 py-3.5 border-t border-slate-800/50 bg-slate-900/30">
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <svg
                className="h-3.5 w-3.5 text-emerald-500 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>End-to-end encrypted · Your data stays private</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
