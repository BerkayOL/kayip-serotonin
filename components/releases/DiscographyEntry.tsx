import Link from 'next/link';
import { formatTrackNumber } from '@/lib/format';
import { hasTrackPages, releasePath, trackPath } from '@/lib/releases';
import type { Release } from '@/types';
import { ReleaseArtwork } from './ReleaseArtwork';
import { ReleaseMeta } from './ReleaseMeta';
import { ReleaseThemeScope } from './ReleaseThemeScope';

export function DiscographyEntry({ release, priority = false }: { release: Release; priority?: boolean }) {
  return (
    <ReleaseThemeScope release={release} className="border-b border-ks-border py-10 first:pt-0 last:border-b-0 md:py-14">
      <article className="grid grid-cols-1 gap-6 sm:grid-cols-[12rem_1fr] sm:gap-10 lg:grid-cols-[16rem_1fr]">
        <Link href={releasePath(release)} tabIndex={-1} aria-hidden="true" className="w-full max-w-sm sm:w-auto">
          <ReleaseArtwork artwork={release.artwork} sizes="(min-width: 1024px) 256px, (min-width: 640px) 192px, 384px" decorative priority={priority} />
        </Link>

        <div className="flex min-w-0 flex-col gap-4">
          <h3 className="m-0 font-display text-display-md font-normal">
            <Link href={releasePath(release)} className="text-ks-fg transition-colors duration-200 hover:text-release-accent-text">
              {release.title}
            </Link>
          </h3>
          <ReleaseMeta release={release} />
          <p className="m-0 max-w-[60ch] leading-relaxed text-ks-muted">{release.description}</p>

          {hasTrackPages(release) && (
            <ol aria-label={`${release.title} parçaları`} className="m-0 mt-2 grid list-none gap-x-8 p-0 lg:grid-cols-2">
              {release.tracks.map((track) => (
                <li key={track.slug} className="border-t border-ks-border">
                  <Link
                    href={trackPath(release, track)}
                    className="flex min-h-11 items-baseline gap-3 py-2 text-sm text-ks-muted transition-colors duration-200 hover:text-ks-fg"
                  >
                    <span className="text-xs tabular-nums text-ks-subtle" aria-hidden="true">
                      {formatTrackNumber(track.number)}
                    </span>
                    {track.title}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </article>
    </ReleaseThemeScope>
  );
}
