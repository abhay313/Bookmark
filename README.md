# Bookmark Manager

Save links, search them, have them sync across tabs. Google sign-in, built with Next.js + Supabase.

<img width="1512" height="982" alt="Screenshot 2026-03-28 at 1 59 21 PM" src="https://github.com/user-attachments/assets/4431401f-d60c-4b15-958d-19e892c9fda5" />

## Running it

```bash
npm install
npm run dev
```

Create `.env.local` with secrets mentioned in .env.example. Open [http://localhost:3000](http://localhost:3000).

## Auth and RLS

Google OAuth via Supabase. After the OAuth redirect, `/auth/callback` exchanges the code for a session stored in cookies. `@supabase/ssr` takes care of reading/writing those cookies in middleware and route handlers.

RLS has three policies (SELECT, INSERT, DELETE) all checking `auth.uid() = user_id`. So even if something slips past the server checks, Supabase blocks it at the DB level. Every mutation also filters by `user_id` explicitly, just to be safe.

## Real-time

`useRealtimeBookmarks` subscribes to `postgres_changes` for INSERT and DELETE on the `bookmarks` table, filtered to the current user's `user_id`. The `useEffect` cleanup calls `supabaseClient.removeChannel(channel)` on unmount. Inserts do a duplicate check before prepending since optimistic updates would otherwise double up when the realtime event arrives.

## Bonus feature

Three stat cards on the dashboard — **Saved links**, **Sources** (unique domains), and **Added this week**. Useful to see at a glance how much you've saved and where it's coming from without having to scroll through the list.

## Problems

- `setAll` in Supabase's cookie handler throws during Server Component renders — wrapped in try/catch
- Realtime INSERT was duplicating optimistically-added bookmarks — added an id check before prepending
- Middleware was creating a new response instead of reusing the one with updated cookies — fixed the response reference
- Stale closures in the realtime hook — moved handlers to `useCallback` so the channel doesn't capture old state

## If I had more time

Add pagination. Everything loads at once right now which is fine for small lists but would fall apart with a few hundred bookmarks.
