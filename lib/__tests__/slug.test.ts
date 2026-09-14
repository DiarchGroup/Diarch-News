// Jest's jsdom resolver selects transliteration's browser ESM bundle; use its
// CommonJS node entry for this server-side helper test.
// eslint-disable-next-line @typescript-eslint/no-require-imports
jest.mock('transliteration', () => require('transliteration/dist/node/src/node/index.js'));

import { slugifyArticleTitle } from '@/lib/slug';

describe('slugifyArticleTitle', () => {
  it('creates a compact ASCII slug from Hindi text', () => {
    const slug = slugifyArticleTitle('बिहार में किसानों ने किया कमाल, गेहूं में पहली बार 20 बीघे में काला नमक चावल');

    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(slug).toContain('bihaar-men-kisaanon-ne');
    expect(slug.length).toBeLessThanOrEqual(90);
    expect(slug).not.toMatch(/-$/);
  });
});
