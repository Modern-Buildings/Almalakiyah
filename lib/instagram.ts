import { FALLBACK_POSTS } from "@/data/instagram-fallback";

export type IgPost = {
  id: string;
  permalink: string;
  image: string;
  caption?: string;
  type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
};
export type IgFeed = { posts: IgPost[]; live: boolean };

const API = "https://graph.instagram.com";

type ApiMedia = {
  id: string;
  caption?: string;
  media_type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
};

/**
 * Latest posts from the company's Instagram account (server-side, cached 1h).
 * Uses the official "Instagram API with Instagram Login" (works for Business / Creator accounts).
 * Without INSTAGRAM_ACCESS_TOKEN — or if the request fails for any reason — a bundled fallback is returned,
 * so the section never breaks the page.
 */
export async function getInstagramFeed(limit = 6): Promise<IgFeed> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return { posts: FALLBACK_POSTS.slice(0, limit), live: false };

  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink";
    const res = await fetch(`${API}/me/media?fields=${fields}&limit=18&access_token=${token}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`Instagram API ${res.status}`);
    const json = (await res.json()) as { data?: ApiMedia[] };

    // media_url can be omitted by the API (e.g. some videos) → fall back to thumbnail_url
    const posts: IgPost[] = (json.data ?? [])
      .map((m) => ({
        id: m.id,
        permalink: m.permalink ?? "",
        image: m.media_type === "VIDEO" ? m.thumbnail_url ?? "" : m.media_url ?? m.thumbnail_url ?? "",
        caption: m.caption?.split("\n")[0]?.slice(0, 120),
        type: m.media_type,
      }))
      .filter((p) => p.image && p.permalink)
      .slice(0, limit);

    if (posts.length === 0) throw new Error("No media returned");

    void refreshToken(token); // keep the 60-day token alive (cached for 24h)
    return { posts, live: true };
  } catch {
    return { posts: FALLBACK_POSTS.slice(0, limit), live: false };
  }
}

/** Long-lived tokens last 60 days and can be refreshed once they are >24h old. Best-effort, never throws. */
async function refreshToken(token: string) {
  try {
    await fetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`, {
      next: { revalidate: 60 * 60 * 24 },
      signal: AbortSignal.timeout(6000),
    });
  } catch {
    /* ignore */
  }
}
