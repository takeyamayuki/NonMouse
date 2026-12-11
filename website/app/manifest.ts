import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NonMouse - Webcam Hand Gesture Mouse Control',
    short_name: 'NonMouse',
    description: 'Control a Windows or macOS computer cursor with hand gestures detected by a webcam.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#111111',
  };
}