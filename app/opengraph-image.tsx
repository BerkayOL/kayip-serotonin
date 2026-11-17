import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '@/components/seo/og-card';
import { featuredRelease } from '@/data/releases';
import { formatReleaseDate } from '@/lib/format';
import { accentTextFor, releaseTypeLabel } from '@/lib/releases';

export const dynamic = 'force-static';
export const alt = `Kayıp Serotonin — ${featuredRelease.title}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  const release = featuredRelease;
  const date = release.releaseDate ? ` · ${formatReleaseDate(release.releaseDate)}` : '';
  return renderOgCard({
    eyebrow: 'KAYIP SEROTONİN',
    title: release.title,
    subtitle: `${releaseTypeLabel(release.type)} · ${release.tracks.length} parça${date}`,
    artworkSrc: release.artwork.src,
    accent: accentTextFor(release),
  });
}
