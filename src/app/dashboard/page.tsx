import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabaseServerAuth';
import DashboardClient from '@/components/DashboardClient';

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  return (
    <DashboardClient
      user={{
        id: user.id,
        email: user.email ?? '',
        name: (user.user_metadata?.full_name as string) ?? '',
      }}
    />
  );
}
