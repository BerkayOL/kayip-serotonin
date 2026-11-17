import Link from 'next/link';
import { PlayButton } from '@/components/music/PlayButton';
import { formatDuration, formatDurationLong, formatTrackNumber } from '@/lib/format';
import { playableId, toPlayableQueue, trackPath } from '@/lib/releases';
import type { Release } from '@/types';

interface TracklistProps {
  release: Release;
  /** Show each track's signature lyric line under its title. */
  showSignatureLines?: boolean;
}

export function Tracklist({ release, showSignatureLines = true }: TracklistProps) {
  const queue = toPlayableQueue(release);

  return (
    <ol aria-label={`${release.title} parça listesi`} className="m-0 list-none border-t border-ks-border p-0">
      {release.tracks.map((track) => {
        const queueIndex = queue.findIndex((item) => item.id === playableId(release, track));
        return (
          <li
            key={track.slug}
            className="group/track grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 border-b border-ks-border py-5 transition-colors duration-300 has-[[data-playing=true]]:bg-ks-surface sm:grid-cols-[3rem_1fr_auto_auto] sm:gap-x-6 sm:px-2 md:py-6"
          >
            <span
              className="self-start pt-1 font-mono text-xs tabular-nums text-ks-subtle transition-colors duration-300 group-has-[[data-playing=true]]/track:text-release-accent-text sm:pt-2"
              aria-hidden="true"
            >
              {formatTrackNumber(track.number)}
            </span>

            <div className="flex min-w-0 flex-col gap-1.5">
              <Link
                href={trackPath(release, track)}
                className="font-display text-[clamp(1.375rem,3.2vw,2.25rem)] leading-tight text-ks-fg transition-colors duration-200 hover:text-release-accent-text"
              >
                <span className="sr-only">{track.number}. parça: </span>
                {track.title}
              </Link>
              {showSignatureLines && track.signatureLine && (
                <p className="m-0 text-sm italic leading-snug text-ks-muted">“{track.signatureLine}”</p>
              )}
            </div>

            <span className="hidden font-mono text-xs tabular-nums text-ks-subtle sm:block">
              <span aria-hidden="true">{formatDuration(track.durationSeconds)}</span>
              <span className="sr-only">{formatDurationLong(track.durationSeconds)}</span>
            </span>

            {queueIndex >= 0 ? (
              <PlayButton queue={queue} startAt={queueIndex} subject={track.title} />
            ) : (
              <span aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
