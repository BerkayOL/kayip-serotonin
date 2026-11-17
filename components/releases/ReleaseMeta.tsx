import { formatDuration, formatDurationLong, formatReleaseDate } from '@/lib/format';
import { hasTrackPages, releaseDurationSeconds, releaseTypeLabel } from '@/lib/releases';
import type { Release } from '@/types';

/** "Albüm · 4 parça · 13:25 · 4 Aralık 2026" */
export function ReleaseMeta({ release, className = '' }: { release: Release; className?: string }) {
  const totalSeconds = releaseDurationSeconds(release);
  const isMultiTrack = hasTrackPages(release);

  return (
    <p className={`m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-ks-muted ${className}`}>
      <span>{releaseTypeLabel(release.type)}</span>
      {isMultiTrack && (
        <>
          <span aria-hidden="true">·</span>
          <span>{release.tracks.length} parça</span>
        </>
      )}
      <span aria-hidden="true">·</span>
      <span>
        <span aria-hidden="true" className="tabular-nums">{formatDuration(totalSeconds)}</span>
        <span className="sr-only">{formatDurationLong(totalSeconds)}</span>
      </span>
      {release.releaseDate && (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={release.releaseDate}>{formatReleaseDate(release.releaseDate)}</time>
        </>
      )}
    </p>
  );
}
