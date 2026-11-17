import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/components/seo/og-card';
import { getRelease, getTrack, releases } from '@/data/releases';
import { formatTrackNumber } from '@/lib/format';
import { accentTextFor, hasTrackPages } from '@/lib/releases';

export const alt = 'Kayıp Serotonin parçası';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return releases
    .filter(hasTrackPages)
    .flatMap((release) => release.tracks.map((track) => ({ slug: release.slug, track: track.slug })));
}

export default async function Image({ params }: { params: Promise<{ slug: string; track: string }> }) {
  const { slug, track: trackSlug } = await params;
  const release = getRelease(slug);
  const track = release ? getTrack(release, trackSlug) : undefined;
  if (!release || !track) throw new Error('Unknown track');
  return renderOgCard({
    eyebrow: 'KAYIP SEROTONİN',
    title: track.title,
    subtitle: `${release.title} · ${formatTrackNumber(track.number)}`,
    quote: track.signatureLine,
    artworkSrc: release.artwork.src,
    accent: accentTextFor(release),
  });
}
