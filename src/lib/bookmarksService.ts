import { createServerSupabaseClient } from '@/lib/supabaseServerAuth';

export type Bookmark = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  created_at: string;
};

export async function getBookmarks(): Promise<Bookmark[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { data, error } = await supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as Bookmark[]) ?? [];
}

export async function addBookmark(title: string, url: string): Promise<Bookmark> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { data, error } = await supabase
    .from('bookmarks')
    .insert({ title, url, user_id: user.id })
    .select()
    .single();

  if (error || !data) throw new Error(error?.message ?? 'Failed to add bookmark');
  return data as Bookmark;
}

export async function deleteBookmark(id: string): Promise<void> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { error } = await supabase.from('bookmarks').delete().eq('id', id).eq('user_id', user.id);

  if (error) throw new Error(error.message);
}
