/** @jest-environment node */
afterEach(() => { jest.restoreAllMocks(); jest.resetModules(); });
it('shares complete data and fetches USD/INR only once', async () => {
  const fetcher = jest.spyOn(global, 'fetch').mockImplementation(async input => {
    const url = String(input);
    const data = url.includes('coingecko') ? { bitcoin: { usd: 100, usd_24h_change: 1 } } : { chart: { result: [{ meta: { regularMarketPrice: 100, chartPreviousClose: 99 } }] } };
    return new Response(JSON.stringify(data));
  });
  const { GET } = await import('../route');
  const response = await GET();
  expect(response.headers.get('cache-control')).toContain('s-maxage=180');
  expect(fetcher.mock.calls.filter(([url]) => String(url).includes('USDINR'))).toHaveLength(1);
  expect(fetcher).toHaveBeenCalledTimes(6);
});
it('does not publicly cache incomplete fallback data and recovers', async () => {
  const fetcher = jest.spyOn(global, 'fetch').mockResolvedValue(new Response('', { status: 503 }));
  const { GET } = await import('../route');
  const unavailable = await GET();
  expect(unavailable.headers.get('cache-control')).toBeNull();
  expect((await unavailable.json()).data).toEqual([]);
  fetcher.mockImplementation(async input => new Response(JSON.stringify(String(input).includes('coingecko') ? { bitcoin: { usd: 100 } } : { chart: { result: [{ meta: { regularMarketPrice: 100, chartPreviousClose: 99 } }] } })));
  expect((await GET()).headers.get('cache-control')).toContain('s-maxage=180');
});
