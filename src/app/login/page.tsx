import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabaseServerAuth';
import LoginClient from '@/components/LoginClient';

export default async function LoginPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect('/dashboard');
  return <LoginClient />;
}
