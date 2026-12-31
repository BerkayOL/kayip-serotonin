import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlbumView } from '@/components/releases/AlbumView';
import { SingleView } from '@/components/releases/SingleView';
import { getRelease, releases } from '@/data/releases';
import { generatePageMetadata } from '@/lib/metadata';
import { hasTrackPages, releasePath, releaseSummary } from '@/lib/releases';

interface ReleasePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({ params }: ReleasePageProps): Promise<Metadata> {
  const release = getRelease((await params).slug);
  if (!release) return {};
  return generatePageMetadata({
    title: release.type === 'single' && release.tracks[0]?.lyrics ? `${release.title} Şarkı Sözleri` : release.title,
    description: releaseSummary(release),
    path: releasePath(release),
    type: release.type === 'single' ? 'music.song' : 'music.album',
    hasRouteImage: true,
  });
}

export default async function ReleasePage({ params }: ReleasePageProps) {
  const release = getRelease((await params).slug);
  if (!release) notFound();
  return hasTrackPages(release) ? <AlbumView release={release} /> : <SingleView release={release} />;
}
