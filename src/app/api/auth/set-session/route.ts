import { NextResponse } from 'next/server';

// No longer needed — @supabase/ssr handles session cookies automatically
export async function POST() {
  return NextResponse.json({ success: true });
}
