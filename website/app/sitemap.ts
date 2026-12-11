import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-11');
  return [
    { url: 'https://nonmouse.com/', lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: 'https://nonmouse.com/privacy', lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/terms', lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/legal', lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/contact', lastModified, changeFrequency: 'yearly', priority: 0.5 },
  ];
}