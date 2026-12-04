import type { MetadataRoute } from 'next';
import { releases } from '@/data/releases';
import { siteMetadata } from '@/lib/metadata';
import { hasTrackPages, releasePath, trackPath } from '@/lib/releases';

export const dynamic = 'force-static';

const STATIC_ROUTES = ['', '/music', '/story', '/press', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteMetadata.url}${path}`;

  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: url(path),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));

  const releasePages: MetadataRoute.Sitemap = releases.flatMap((release) => [
    { url: url(releasePath(release)), changeFrequency: 'monthly', priority: 0.9 },
    ...(hasTrackPages(release)
      ? release.tracks.map((track) => ({
          url: url(trackPath(release, track)),
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        }))
      : []),
  ]);

  return [...pages, ...releasePages];
}
