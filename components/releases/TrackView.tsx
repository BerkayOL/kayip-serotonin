import Link from 'next/link';
import { PlayButton } from '@/components/music/PlayButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShareActions } from '@/components/share/ShareActions';
import { BackLink } from '@/components/ui/BackLink';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { formatDuration, formatDurationLong, formatReleaseDate, formatTrackNumber } from '@/lib/format';
import { listeningLinks, playableId, releasePath, toPlayableQueue, trackPath } from '@/lib/releases';
import { breadcrumbSchema, recordingSchema } from '@/lib/structured-data';
import type { Release, Track } from '@/types';
import { Lyrics } from './Lyrics';
import { PlatformLinks } from './PlatformLinks';
import { ReleaseArtwork } from './ReleaseArtwork';
import { ReleaseThemeScope } from './ReleaseThemeScope';
import { TrackPager } from './TrackPager';

/** Long single words (e.g. "Romantikleştirmeyin") get a smaller scale so they never break. */
function titleSizeClass(title: string): string {
  const longestWord = Math.max(...title.split(/\s+/).map((word) => word.length));
  return longestWord > 14 ? 'text-[clamp(1.75rem,6.4vw,4.5rem)]' : 'text-[clamp(2.25rem,7vw,5.25rem)]';
}

export function TrackView({ release, track }: { release: Release; track: Track }) {
  const queue = toPlayableQueue(release);
  const queueIndex = queue.findIndex((item) => item.id === playableId(release, track));

  return (
    <ReleaseThemeScope release={release}>
      <JsonLd
        data={[
          recordingSchema(release, track),
          breadcrumbSchema([
            { name: 'Müzik', path: '/music' },
            { name: release.title, path: releasePath(release) },
            { name: track.title, path: trackPath(release, track) },
          ]),
        ]}
      />

      <header className="ks-container pb-16 pt-24 sm:pt-28 md:pb-24">
        <div className="mb-8">
          <BackLink href={releasePath(release)} label={release.title} />
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12">
          <div className="flex min-w-0 flex-col gap-6 md:col-span-8">
            <p className="text-label-wide m-0 text-release-accent-text">
              <span aria-hidden="true">
                {formatTrackNumber(track.number)} / {formatTrackNumber(release.tracks.length)}
              </span>
              <span className="sr-only">
                {release.tracks.length} parçadan {track.number}.
              </span>
            </p>
            <h1 className={`m-0 font-display font-normal leading-[0.95] tracking-tight text-ks-fg ${titleSizeClass(track.title)}`}>
              {track.title}
            </h1>
            {track.signatureLine && (
              <p className="m-0 max-w-[34ch] font-display text-xl italic leading-snug text-ks-muted sm:text-2xl">
                “{track.signatureLine}”
              </p>
            )}
            <p className="m-0 flex flex-wrap gap-x-2 text-meta text-ks-muted">
              <span>
                <span aria-hidden="true" className="tabular-nums">{formatDuration(track.durationSeconds)}</span>
                <span className="sr-only">{formatDurationLong(track.durationSeconds)}</span>
              </span>
              <span aria-hidden="true">·</span>
              <Link href={releasePath(release)} className="inline-flex min-h-6 items-center underline-offset-4 hover:text-ks-fg hover:underline">
                {release.title}
              </Link>
              {release.releaseDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={release.releaseDate}>{formatReleaseDate(release.releaseDate)}</time>
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {queueIndex >= 0 && (
                <PlayButton queue={queue} startAt={queueIndex} subject={track.title} label="Önizle" variant="primary" />
              )}
              <ShareActions release={release} track={track} />
            </div>
          </div>

          <Link
            href={releasePath(release)}
            tabIndex={-1}
            aria-hidden="true"
            className="w-32 sm:w-40 md:col-span-3 md:col-start-10 md:w-auto"
          >
            <ReleaseArtwork artwork={release.artwork} sizes="(min-width: 768px) 25vw, 160px" thumbnail decorative />
          </Link>
        </div>
      </header>

      {track.lyrics && (
        <EditorialSection id="lyrics" label="Sözler">
          <Lyrics stanzas={track.lyrics} />
        </EditorialSection>
      )}

      <EditorialSection id="listen" label="Dinle">
        <PlatformLinks links={listeningLinks(release, track)} subject={track.title} showHeading={false} />
      </EditorialSection>

      <TrackPager release={release} track={track} />
    </ReleaseThemeScope>
  );
}
