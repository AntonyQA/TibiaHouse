// YouTube helpers + optional Data API search.
// - Embeds and thumbnails are PUBLIC (no API key needed).
// - Dynamic search requires YOUTUBE_API_KEY (YouTube Data API v3).
// We never download videos — only official embeds / links (spec compliance).

export interface YtVideo {
  id: string;
  title: string;
  channel: string;
  url: string;
  thumbnail: string;
  publishedAt?: string;
}

/** Extract the 11-char video id from common YouTube URL forms. */
export function youtubeId(urlOrId: string): string | null {
  if (!urlOrId) return null;
  // Already an id?
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) return urlOrId;
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = urlOrId.match(re);
    if (m) return m[1];
  }
  return null;
}

export function youtubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function youtubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function isYoutubeApiConfigured(): boolean {
  return Boolean(process.env.YOUTUBE_API_KEY);
}

interface YtApiItem {
  id: { videoId: string };
  snippet: {
    title: string;
    channelTitle: string;
    publishedAt: string;
    thumbnails?: { medium?: { url: string }; high?: { url: string } };
  };
}

/**
 * Search YouTube via Data API v3. Returns [] when no API key is configured so
 * callers can degrade gracefully to a "search on YouTube" link.
 */
export async function searchYouTube(
  query: string,
  maxResults = 6,
): Promise<YtVideo[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];

  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");
  url.searchParams.set("maxResults", String(maxResults));
  url.searchParams.set("q", query);
  url.searchParams.set("key", key);

  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    throw new Error(`YouTube API status ${res.status}`);
  }
  const json = (await res.json()) as { items?: YtApiItem[] };
  return (json.items ?? [])
    .filter((it) => it.id?.videoId)
    .map((it) => ({
      id: it.id.videoId,
      title: it.snippet.title,
      channel: it.snippet.channelTitle,
      url: `https://www.youtube.com/watch?v=${it.id.videoId}`,
      thumbnail:
        it.snippet.thumbnails?.medium?.url ?? youtubeThumb(it.id.videoId),
      publishedAt: it.snippet.publishedAt,
    }));
}
