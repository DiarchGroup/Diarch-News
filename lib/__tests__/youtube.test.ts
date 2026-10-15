import { parseYouTubeFeed } from '@/lib/youtube';

describe('parseYouTubeFeed', () => {
  it('extracts id, decoded title and date from each entry', () => {
    const xml = `<feed><title>Diarch News</title>
      <entry><yt:videoId>abc123</yt:videoId><title>बिहार &amp; &quot;NDA&quot;</title><published>2026-10-15T12:33:51+00:00</published></entry>
      <entry><yt:videoId>def456</yt:videoId><title>Second</title><published>2026-10-14T10:00:00+00:00</published></entry>
    </feed>`;

    expect(parseYouTubeFeed(xml)).toEqual([
      { id: 'abc123', title: 'बिहार & "NDA"', publishedAt: '2026-10-15T12:33:51+00:00' },
      { id: 'def456', title: 'Second', publishedAt: '2026-10-14T10:00:00+00:00' },
    ]);
  });
});
