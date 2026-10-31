/** @jest-environment node */
import { NextRequest } from 'next/server';
import { GET } from '../route';

afterEach(() => jest.restoreAllMocks());
it('caches only successful city responses', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce(new Response(JSON.stringify({ current: { temperature_2m: 25, relative_humidity_2m: 50, wind_speed_10m: 4, weather_code: 0 } }), { status: 200 }));
  const response = await GET(new NextRequest('http://localhost/api/weather?city=patna'));
  expect(response.status).toBe(200);
  expect(response.headers.get('cache-control')).toContain('s-maxage=300');
  expect((await response.json()).data.city).toBe('Patna');
});
it('does not cache unknown cities or upstream errors', async () => {
  const invalid = await GET(new NextRequest('http://localhost/api/weather?city=invalid'));
  expect(invalid.status).toBe(400);
  expect(invalid.headers.get('cache-control')).toBeNull();
  jest.spyOn(global, 'fetch').mockResolvedValueOnce(new Response('', { status: 503 }));
  const failed = await GET(new NextRequest('http://localhost/api/weather?city=patna'));
  expect(failed.status).toBe(502);
  expect(failed.headers.get('cache-control')).toBeNull();
});
