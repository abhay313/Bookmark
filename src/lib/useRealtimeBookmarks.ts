import { useEffect } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';
import type { Bookmark } from '@/lib/bookmarksService';

type Props = {
  userId: string;
  onInsert: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
};

export function useRealtimeBookmarks({ userId, onInsert, onDelete }: Props) {
  useEffect(() => {
    if (!userId) return;

    const channel = supabaseClient
      .channel(`bookmarks:${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => onInsert(payload.new as Bookmark),
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => onDelete((payload.old as Bookmark).id),
      )
      .subscribe();

    return () => {
      void supabaseClient.removeChannel(channel);
    };
  }, [userId, onInsert, onDelete]);
}
