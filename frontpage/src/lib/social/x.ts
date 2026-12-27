// Server-only: which posts from X the home page shows.
// X has no public feed: its own timeline widget comes back empty for this profile, so finding new
// posts by itself takes an API key. Without one, the list below is used.

export const X_HANDLE = "getanimecaos";

/** Newest first. */
const KNOWN_POSTS = [
  "2113003500531863716",
  "2112763834502926785",
  "2046959792153932043",
  "2045256971670970830",
  "2033694315550040305",
];

/** Reads are billed by X, so the list is only refreshed every six hours. */
const REVALIDATE_SECONDS = 6 * 60 * 60;

async function xJson<T>(path: string, token: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.x.com/2${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** Ids of the latest posts, newest first. Never fails: falls back to the known ones. */
export async function getLatestXPosts(): Promise<string[]> {
  const token = process.env.X_BEARER_TOKEN;
  if (!token) return KNOWN_POSTS;

  const user = await xJson<{ data?: { id: string } }>(`/users/by/username/${X_HANDLE}`, token);
  if (!user?.data) return KNOWN_POSTS;

  const posts = await xJson<{ data?: { id: string }[] }>(
    `/users/${user.data.id}/tweets?max_results=5&exclude=replies,retweets`,
    token,
  );
  const ids = posts?.data?.map(({ id }) => id).filter((id) => /^\d+$/.test(id)) ?? [];
  return ids.length ? ids : KNOWN_POSTS;
}
