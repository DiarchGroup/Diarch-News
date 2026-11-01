jest.mock('next-sanity', () => ({ createClient: jest.fn(config => ({ config })) }));
jest.mock('@sanity/image-url', () => ({ createImageUrlBuilder: jest.fn(() => ({})) }));

const keys = ['NODE_ENV', 'NEXT_PUBLIC_USE_SANITY', 'NEXT_PUBLIC_SANITY_PROJECT_ID', 'NEXT_PUBLIC_SANITY_DATASET'] as const;
const original = Object.fromEntries(keys.map(key => [key, process.env[key]]));
afterEach(() => {
  for (const key of keys) {
    if (original[key] === undefined) delete process.env[key];
    else Object.defineProperty(process.env, key, { value: original[key], configurable: true, writable: true });
  }
  jest.resetModules();
});

it('uses the confirmed project in production while respecting explicit configuration', async () => {
  Object.defineProperty(process.env, 'NODE_ENV', { value: 'production', configurable: true, writable: true });
  delete process.env.NEXT_PUBLIC_USE_SANITY;
  delete process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  delete process.env.NEXT_PUBLIC_SANITY_DATASET;
  let sanity = await import('../sanity');
  expect(sanity.hasSanityConfig).toBe(true);
  expect(sanity.sanityConfig).toMatchObject({ projectId: 't0lc5p3t', dataset: 'production', useCdn: false, perspective: 'published' });
  jest.resetModules();
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = 'other-project';
  process.env.NEXT_PUBLIC_SANITY_DATASET = 'staging';
  sanity = await import('../sanity');
  expect(sanity.sanityConfig).toMatchObject({ projectId: 'other-project', dataset: 'staging' });
  jest.resetModules();
  process.env.NEXT_PUBLIC_USE_SANITY = 'false';
  sanity = await import('../sanity');
  expect(sanity.hasSanityConfig).toBe(false);
});
