import { getHomepageData, getArticleBySlug } from '../content';
import { sanityClient } from '../sanity';

jest.mock('../sanity', () => ({
  hasSanityConfig: true,
  sanityClient: { fetch: jest.fn() },
}));

const fetchContent = sanityClient!.fetch as jest.Mock;

describe('published content queries', () => {
  beforeEach(() => fetchContent.mockReset().mockResolvedValue([]));

  it('caches homepage queries and omits article bodies from the list', async () => {
    await getHomepageData();
    expect(fetchContent).toHaveBeenCalledTimes(4);
    const [query, , options] = fetchContent.mock.calls[0];
    expect(query).not.toMatch(/\bbody\b/);
    expect(options).toEqual({ next: { revalidate: 60, tags: ['content'] } });
  });

  it('recovers on the next request after a failed fetch', async () => {
    const warning = jest.spyOn(console, 'warn').mockImplementation(() => {});
    fetchContent.mockRejectedValueOnce(new Error('unavailable')).mockResolvedValueOnce({ title: 'Recovered', slug: 'example' });
    expect(await getArticleBySlug('example')).toBeNull();
    expect((await getArticleBySlug('example'))?.title).toBe('Recovered');
    warning.mockRestore();
  });

  it('retains the article body for detail pages', async () => {
    fetchContent.mockResolvedValue(null);
    await getArticleBySlug('example');
    expect(fetchContent.mock.calls[0][0]).toMatch(/\bbody\b/);
  });
});
