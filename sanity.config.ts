import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { muxInput } from 'sanity-plugin-mux-input';
import { schemaTypes } from '@/sanity/schemaTypes';
import { helpTool } from '@/sanity/plugins/helpTool';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'xd9pnipe';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'default',
  title: 'Diarch News Studio',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool(), visionTool(), muxInput({ mp4_support: 'standard' }), helpTool()],
  schema: {
    types: schemaTypes,
  },
});
