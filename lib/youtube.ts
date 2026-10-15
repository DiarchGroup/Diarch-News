export const YOUTUBE_CHANNEL_ID = 'UCZpQa5wXYZhZ4a2oDg3g6Og';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@DiarchNews';

export type YouTubeVideo = {
  id: string;
  title: string;
  publishedAt: string;
};

const decode = (text: string) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

export function parseYouTubeFeed(xml: string): YouTubeVideo[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
    const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    return id && title && publishedAt ? [{ id, title: decode(title), publishedAt }] : [];
  });
}

/** Latest uploads from the channel's public RSS feed (newest first, max 15). No API key needed. */
export async function getLatestYouTubeVideos(limit = 9): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    return parseYouTubeFeed(await res.text()).slice(0, limit);
  } catch (error) {
    console.warn('YouTube feed fetch failed.', error);
    return [];
  }
}
