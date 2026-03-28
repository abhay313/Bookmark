import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Bookmark } from '@/lib/bookmarksService';

type FetchState = {
  data: Bookmark[];
  loading: boolean;
  error: string | null;
};

const ttl = 1000 * 60; // 1 min
let cache: { value: Bookmark[]; time: number } | null = null;

async function fetchBookmarks() {
  const res = await fetch('/api/bookmarks', { cache: 'no-store' });
  if (!res.ok) throw new Error('Unable to fetch bookmarks');
  return (await res.json()) as Bookmark[];
}

export function useBookmarks() {
  const [state, setState] = useState<FetchState>(() => ({
    data: cache?.value ?? [],
    loading: !cache,
    error: null,
  }));

  useEffect(() => {
    let mounted = true;
    if (cache && Date.now() - cache.time < ttl) {
      setState((prev) => ({ ...prev, loading: false, data: cache!.value }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true }));

    fetchBookmarks()
      .then((list) => {
        if (!mounted) return;
        cache = { value: list, time: Date.now() };
        setState({ data: list, loading: false, error: null });
      })
      .catch((err) => {
        if (!mounted) return;
        setState((prev) => ({ ...prev, loading: false, error: err.message }));
      });

    return () => {
      mounted = false;
    };
  }, []);

  const setBookmarks = useCallback((updater: Bookmark[] | ((prev: Bookmark[]) => Bookmark[])) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev.data) : updater;
      cache = { value: next, time: Date.now() };
      return { ...prev, data: next };
    });
  }, []);

  const filteredData = useMemo(() => state.data, [state.data]);

  return { ...state, data: filteredData, setBookmarks };
}
