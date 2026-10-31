/** @jest-environment node */
import { NextRequest } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { POST } from '../route';

jest.mock('next/cache', () => ({ revalidatePath: jest.fn(), revalidateTag: jest.fn() }));
const send = (secret: string, body: string) => POST(new NextRequest(`http://localhost/api/revalidate?secret=${secret}`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
}));

describe('revalidation endpoint', () => {
  beforeEach(() => { jest.clearAllMocks(); process.env.REVALIDATION_SECRET = 'fixture-secret'; });
  afterAll(() => { delete process.env.REVALIDATION_SECRET; });

  it('rejects unauthorized requests before invalidation', async () => {
    expect((await send('wrong', '{}')).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });
  it('rejects malformed JSON without invalidating', async () => {
    expect((await send('fixture-secret', '{')).status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  });
  it('invalidates shared content for authorized changes', async () => {
    const response = await send('fixture-secret', JSON.stringify({ _type: 'article', slug: { current: 'story' }, section: { slug: { current: 'india' } } }));
    expect(response.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith('content', { expire: 0 });
    expect(revalidatePath).toHaveBeenCalledWith('/india/story', 'page');
  });
  it('reports invalidation failures', async () => {
    (revalidateTag as jest.Mock).mockImplementationOnce(() => { throw new Error('fixture'); });
    expect((await send('fixture-secret', '{}')).status).toBe(500);
  });
});
