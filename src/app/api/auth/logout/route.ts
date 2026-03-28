import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabaseServerAuth';

export async function POST() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  return NextResponse.json({ success: true });
}
