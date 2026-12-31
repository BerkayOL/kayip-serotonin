import Link from 'next/link';
import { PlayButton } from '@/components/music/PlayButton';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { releasePath, toPlayableQueue } from '@/lib/releases';
import type { Release } from '@/types';
import { ReleaseArtwork } from './ReleaseArtwork';
import { ReleaseMeta } from './ReleaseMeta';

/** Compact presentation of another release, e.g. the earlier single. */
export function ReleaseFeature({ release, label, id }: { release: Release; label: string; id: string }) {
  const queue = toPlayableQueue(release);

  return (
    <EditorialSection id={id} label={label}>
      <div className="grid grid-cols-[6rem_1fr] items-start gap-6 sm:grid-cols-[10rem_1fr] sm:gap-10">
        <Link href={releasePath(release)} tabIndex={-1} aria-hidden="true">
          <ReleaseArtwork artwork={release.artwork} sizes="160px" thumbnail decorative />
        </Link>
        <div className="flex min-w-0 flex-col gap-4">
          <h3 className="m-0 font-display text-display-md">
            <Link href={releasePath(release)} className="text-ks-fg transition-colors duration-200 hover:text-release-accent-text">
              {release.title}
            </Link>
          </h3>
          <ReleaseMeta release={release} />
          <p className="m-0 hidden max-w-[56ch] leading-relaxed text-ks-muted sm:block">{release.description}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {queue.length > 0 && <PlayButton queue={queue} subject={release.title} label="Önizle" variant="outline" />}
            <Link href={releasePath(release)} className="text-label inline-flex min-h-11 items-center gap-2 text-ks-muted hover:text-ks-fg">
              {release.tracks.some((track) => track.lyrics) ? 'Sözler ve platformlar' : 'Parçalar ve platformlar'}{' '}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </EditorialSection>
  );
}
