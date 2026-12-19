import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const policyUpdated = new Date('2026-12-11');
  const guideUpdated = new Date('2026-12-20');
  return [
    { url: 'https://nonmouse.com/', lastModified: guideUpdated, changeFrequency: 'weekly', priority: 1 },
    { url: 'https://nonmouse.com/hands-on-desk-webcam-mouse', lastModified: guideUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://nonmouse.com/privacy', lastModified: policyUpdated, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/terms', lastModified: policyUpdated, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/legal', lastModified: policyUpdated, changeFrequency: 'yearly', priority: 0.4 },
    { url: 'https://nonmouse.com/contact', lastModified: policyUpdated, changeFrequency: 'yearly', priority: 0.5 },
  ];
}