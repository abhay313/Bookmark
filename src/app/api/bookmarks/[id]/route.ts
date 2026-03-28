import { NextResponse } from 'next/server';
import { deleteBookmark } from '@/lib/bookmarksService';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!id) return NextResponse.json({ message: 'Missing id' }, { status: 400 });
  try {
    await deleteBookmark(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ message: (err as Error).message }, { status: 500 });
  }
}
