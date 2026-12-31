import type { Metadata } from 'next';
import Link from 'next/link';
import { PressAssets } from '@/components/press/PressAssets';
import { ReleaseArtwork } from '@/components/releases/ReleaseArtwork';
import { JsonLd } from '@/components/seo/JsonLd';
import { BrandColorPalette } from '@/components/ui/BrandColorPalette';
import { CopyTextButton } from '@/components/ui/CopyTextButton';
import { Duration } from '@/components/ui/Duration';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { artist } from '@/data/artist';
import { featuredRelease, firstSingle, relatedReleases, releases } from '@/data/releases';
import { formatDuration, formatReleaseDate, formatTrackNumber } from '@/lib/format';
import { generatePageMetadata } from '@/lib/metadata';
import { releaseDurationSeconds, releasePath, releaseTypeLabel, releaseTypeNoun } from '@/lib/releases';
import { breadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = generatePageMetadata({
  title: 'Basın Kiti (EPK)',
  description: `Kayıp Serotonin basın kiti: biyografi, ${featuredRelease.title} bilgileri, logo ve kapak görselleri, basın iletişimi.`,
  path: '/press',
});

const album = featuredRelease;
const albumDate = album.releaseDate ? ` (${formatReleaseDate(album.releaseDate)})` : '';

const latest = releases[0];
// A later release made of other versions of the album's songs, if there is one.
const variations = relatedReleases(album).find((release) =>
  release.tracks.some((track) => track.versionOf?.releaseSlug === album.slug),
);
const variationsSentence = variations
  ? ` ve bu şarkıları başka hâllerde yeniden yorumlayan ${releaseTypeNoun(variations.type)} “${variations.title}”${variations.releaseDate ? ` (${formatReleaseDate(variations.releaseDate)})` : ''}`
  : '';

const pressBio = `${artist.description} Diskografimizde ilk single “${firstSingle.title}”, ${album.tracks.length} parçalık ${releaseTypeNoun(album.type)} “${album.title}”${albumDate}${variationsSentence} yer alıyor.`;

const facts = [
  { label: 'Kurucular', value: artist.members.join(' & ') },
  { label: 'Son yayın', value: `${latest.title} (${releaseTypeLabel(latest.type)})` },
  { label: 'Yayın tarihi', value: latest.releaseDate ? formatReleaseDate(latest.releaseDate) : '—' },
  { label: 'Süre', value: `${latest.tracks.length} parça · ${formatDuration(releaseDurationSeconds(latest))}` },
];

export default function PressPage() {
  return (
    <div className="pb-24">
      <JsonLd data={[breadcrumbSchema([{ name: 'Basın Kiti', path: '/press' }])]} />
      <PageHeader eyebrow="Electronic Press Kit" title="Basın Kiti">
        <p className="m-0 max-w-[60ch] text-base text-ks-muted">
          Biyografi, yayın bilgileri ve kullanıma hazır görseller.
        </p>
      </PageHeader>

      <EditorialSection id="bio" label="01 — Biyografi">
        <div className="flex flex-col gap-8">
          <p className="m-0 border-l-2 border-ks-accent pl-6 text-base leading-relaxed text-ks-fg md:text-lg">{pressBio}</p>
          <CopyTextButton text={pressBio} label="Biyografiyi kopyala" />
          <dl className="m-0 grid grid-cols-2 gap-6 pt-2 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-label text-ks-subtle">{fact.label}</dt>
                <dd className="m-0 text-sm font-medium text-ks-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </EditorialSection>

      <EditorialSection id="album" label={`02 — ${album.title}`}>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[12rem_1fr] sm:gap-10">
          <div className="w-48">
            <ReleaseArtwork artwork={album.artwork} sizes="192px" thumbnail />
          </div>
          <div className="flex flex-col gap-5">
            <ol className="m-0 list-none border-t border-ks-border p-0">
              {album.tracks.map((track) => (
                <li key={track.slug} className="flex items-baseline gap-4 border-b border-ks-border py-3 text-sm">
                  <span className="text-xs tabular-nums text-ks-subtle">{formatTrackNumber(track.number)}</span>
                  <span className="flex-1 text-ks-fg">{track.title}</span>
                  <Duration seconds={track.durationSeconds} className="text-xs text-ks-subtle" />
                </li>
              ))}
            </ol>
            <Link href={releasePath(album)} className="text-label inline-flex min-h-11 w-fit items-center gap-2 text-ks-muted hover:text-ks-fg">
              {releaseTypeLabel(album.type)} sayfası <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </EditorialSection>

      <EditorialSection id="assets" label="03 — Görseller">
        <PressAssets />
      </EditorialSection>

      <EditorialSection
        id="palette"
        label="04 — Renk paleti"
        aside={<p className="m-0 text-xs leading-relaxed text-ks-subtle">Tasarım ve yayın işleri için resmî HEX kodları.</p>}
      >
        <BrandColorPalette />
      </EditorialSection>

      <EditorialSection id="press-contact" label="05 — Basın iletişimi">
        <div className="flex flex-col gap-4">
          <p className="m-0 max-w-[52ch] text-base leading-relaxed text-ks-muted">Röportaj, basın ve playlist talepleri için:</p>
          <a href={`mailto:${artist.email}`} className="w-fit break-all font-display text-xl text-ks-fg underline-offset-4 hover:underline md:text-2xl">
            {artist.email}
          </a>
        </div>
      </EditorialSection>
    </div>
  );
}
