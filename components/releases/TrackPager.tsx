import Link from 'next/link';
import { formatTrackNumber } from '@/lib/format';
import { adjacentTracks, releasePath, releaseTypeLabel, trackPath } from '@/lib/releases';
import type { Release, Track } from '@/types';

function PagerLink({ href, direction, eyebrow, title }: { href: string; direction: 'previous' | 'next'; eyebrow: string; title: string }) {
  const isNext = direction === 'next';
  return (
    <Link
      href={href}
      rel={isNext ? 'next' : 'prev'}
      className={`group flex min-h-24 flex-col justify-center gap-2 py-6 ${isNext ? 'items-end text-right' : 'items-start'}`}
    >
      <span className="text-label text-ks-subtle">
        {isNext ? `${eyebrow} →` : `← ${eyebrow}`}
      </span>
      <span className="font-display text-xl text-ks-fg transition-colors duration-200 group-hover:text-release-accent-text sm:text-2xl">
        {title}
      </span>
    </Link>
  );
}

/** Previous / next track, falling back to the album at either end. */
export function TrackPager({ release, track }: { release: Release; track: Track }) {
  const { previous, next } = adjacentTracks(release, track);

  return (
    <nav aria-label="Parçalar arasında gezin" className="border-t border-ks-border">
      <div className="ks-container grid grid-cols-1 sm:grid-cols-2 sm:gap-10">
        {previous ? (
          <PagerLink href={trackPath(release, previous)} direction="previous" eyebrow={`Önceki · ${formatTrackNumber(previous.number)}`} title={previous.title} />
        ) : (
          <PagerLink href={releasePath(release)} direction="previous" eyebrow={releaseTypeLabel(release.type)} title={release.title} />
        )}
        {next ? (
          <PagerLink href={trackPath(release, next)} direction="next" eyebrow={`Sonraki · ${formatTrackNumber(next.number)}`} title={next.title} />
        ) : (
          <PagerLink href={releasePath(release)} direction="next" eyebrow={releaseTypeLabel(release.type)} title={release.title} />
        )}
      </div>
    </nav>
  );
}
