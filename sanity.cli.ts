import { defineCliConfig } from 'sanity/cli';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
if (!projectId) throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID explicitly before using the Sanity CLI');

export default defineCliConfig({
  api: {
    projectId: projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
});
