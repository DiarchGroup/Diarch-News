This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Data Source

Local development uses mock data when Sanity is not configured. Production defaults to Sanity project `t0lc5p3t` and dataset `production`; it shows no sample articles if Sanity is disabled, misconfigured, empty, or unavailable.

To explicitly enable Sanity-backed content, set:

```bash
NEXT_PUBLIC_USE_SANITY=true
```

Optional `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` overrides must match the intended Studio dataset. Setting `NEXT_PUBLIC_USE_SANITY=false` explicitly disables site content. The Sanity CLI requires an explicit project ID; seed scripts retain separate legacy defaults and must not be run against production. The site reads the published perspective from the Sanity API with a 60-second cache. Articles whose IDs start with `seed-` are excluded, and breaking articles must be published within the past 24 hours.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Content freshness and public data caching

Published Sanity content uses Next.js's 60-second data revalidation, with the
Sanity API (not its CDN) as the source. Stale content can be served during
background revalidation. The existing secret-protected `/api/revalidate`
endpoint also invalidates the shared content tag when a configured Sanity
webhook calls it; webhook configuration is optional and is not included here.
Referenced section, topic, author, edition, and video changes should also call
that endpoint. No preview or write-token data is included in this cache.

Successful weather responses are shared for five minutes per request URL;
complete market responses are shared for three minutes. Errors and incomplete
market results are not publicly cached. View-count writes remain uncached.
