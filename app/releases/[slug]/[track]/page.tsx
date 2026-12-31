import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TrackView } from '@/components/releases/TrackView';
import { getRelease, getTrack, releases } from '@/data/releases';
import { generatePageMetadata } from '@/lib/metadata';
import { artist } from '@/data/artist';
import { hasTrackPages, releaseTypeLabel, trackPath, trackStaticParams } from '@/lib/releases';

interface TrackPageProps {
  params: Promise<{ slug: string; track: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return trackStaticParams(releases);
}

async function findTrack(params: TrackPageProps['params']) {
  const { slug, track: trackSlug } = await params;
  const release = getRelease(slug);
  const track = release ? getTrack(release, trackSlug) : undefined;
  return release && track && hasTrackPages(release) ? { release, track } : null;
}

export async function generateMetadata({ params }: TrackPageProps): Promise<Metadata> {
  const found = await findTrack(params);
  if (!found) return {};
  const { release, track } = found;
  return generatePageMetadata({
    // "Şarkı Sözleri" is what people type when they look a song up.
    title: track.lyrics ? `${track.title} Şarkı Sözleri` : `${track.title} · ${release.title}`,
    description: [
      track.signatureLine && `“${track.signatureLine}”`,
      `${track.title} — ${artist.name}, ${release.title} (${releaseTypeLabel(release.type)}).`,
      track.lyrics ? 'Şarkı sözleri, önizleme ve dinleme bağlantıları.' : 'Önizleme ve dinleme bağlantıları.',
    ]
      .filter(Boolean)
      .join(' '),
    path: trackPath(release, track),
    type: 'music.song',
    hasRouteImage: true,
  });
}

export default async function TrackPage({ params }: TrackPageProps) {
  const found = await findTrack(params);
  if (!found) notFound();
  return <TrackView release={found.release} track={found.track} />;
}
