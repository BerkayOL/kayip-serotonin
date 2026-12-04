import { getRelease, releases } from '@/data/releases';
import { OG_CONTENT_TYPE, OG_SIZE, releaseOgContent, renderOgCard } from '@/lib/og-card';

export const alt = 'Kayıp Serotonin yayını';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return releases.map((release) => ({ slug: release.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const release = getRelease((await params).slug);
  if (!release) throw new Error('Unknown release');
  return renderOgCard(releaseOgContent(release));
}
