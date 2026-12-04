import { getRelease, getTrack, releases } from '@/data/releases';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard, trackOgContent } from '@/lib/og-card';
import { trackStaticParams } from '@/lib/releases';

export const alt = 'Kayıp Serotonin parçası';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return trackStaticParams(releases);
}

export default async function Image({ params }: { params: Promise<{ slug: string; track: string }> }) {
  const { slug, track: trackSlug } = await params;
  const release = getRelease(slug);
  const track = release ? getTrack(release, trackSlug) : undefined;
  if (!release || !track) throw new Error('Unknown track');
  return renderOgCard(trackOgContent(release, track));
}
