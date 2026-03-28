import { NextResponse } from 'next/server';
import { getBookmarks, addBookmark } from '@/lib/bookmarksService';

export async function GET() {
  try {
    const bookmarks = await getBookmarks();
    return NextResponse.json(bookmarks);
  } catch (err) {
    return NextResponse.json({ message: (err as Error).message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { title?: string; url?: string };
  const title = String(body.title ?? '').trim();
  const url = String(body.url ?? '').trim();

  if (!title || !url) {
    return NextResponse.json({ message: 'Title and URL are required.' }, { status: 400 });
  }

  try {
    const bookmark = await addBookmark(title, url);
    return NextResponse.json(bookmark, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: (err as Error).message }, { status: 500 });
  }
}
