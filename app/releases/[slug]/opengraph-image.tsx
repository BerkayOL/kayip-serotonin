import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/components/seo/og-card';
import { getRelease, releases } from '@/data/releases';
import { formatReleaseDate } from '@/lib/format';
import { accentTextFor, hasTrackPages, releaseTypeLabel } from '@/lib/releases';

export const alt = 'Kayıp Serotonin yayını';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const release = getRelease((await params).slug);
  if (!release) throw new Error('Unknown release');
  const date = release.releaseDate ? ` · ${formatReleaseDate(release.releaseDate)}` : '';
  const isSingle = !hasTrackPages(release);
  return renderOgCard({
    eyebrow: 'KAYIP SEROTONİN',
    title: release.title,
    subtitle: isSingle ? `${releaseTypeLabel(release.type)}${date}` : `${releaseTypeLabel(release.type)} · ${release.tracks.length} parça${date}`,
    quote: isSingle ? release.tracks[0].signatureLine : undefined,
    artworkSrc: release.artwork.src,
    accent: accentTextFor(release),
  });
}
