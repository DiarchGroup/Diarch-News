import { metadata as studioMetadata, viewport as studioViewport } from 'next-sanity/studio';
import StudioClient from '@/app/studio/[[...tool]]/StudioClient';

export const metadata = {
  ...studioMetadata,
  title: 'Sanity Studio | Diarch News',
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = studioViewport;

export default function StudioPage() {
  return <StudioClient />;
}
