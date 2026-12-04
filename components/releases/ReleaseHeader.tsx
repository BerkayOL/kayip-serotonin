import type { ReactNode } from 'react';
import { BackLink } from '@/components/ui/BackLink';
import { artist } from '@/data/artist';
import type { Release } from '@/types';
import { PlatformLinksPending } from './PlatformLinks';
import { ReleaseArtwork } from './ReleaseArtwork';
import { ReleaseMeta } from './ReleaseMeta';

/** Action row: two columns on phones (primary action spans both), a row from sm. */
export const RELEASE_ACTIONS_CLASS = 'grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap sm:items-center';

interface ReleaseHeaderProps {
  release: Release;
  actions: ReactNode;
  /** Opening paragraph; defaults to the release description. */
  lede?: string;
}

/** Top of a release page: cover beside title, metadata and actions. */
export function ReleaseHeader({ release, actions, lede = release.description }: ReleaseHeaderProps) {
  return (
    <header className="ks-container pb-16 pt-24 sm:pt-28 md:pb-24">
      <div className="mb-8">
        <BackLink href="/music" label="Diskografi" />
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12 lg:gap-16">
        <div className="animate-reveal md:col-span-6 lg:col-span-5">
          <ReleaseArtwork artwork={release.artwork} sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" priority />
        </div>
        <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-7">
          <h1 className="m-0 flex flex-col gap-5 font-normal">
            <span className="text-label-wide text-ks-subtle">{artist.name}</span>
            <span className="text-display-lg text-ks-fg">{release.title}</span>
          </h1>
          <span className="block h-px w-16 bg-release-accent" aria-hidden="true" />
          <ReleaseMeta release={release} />
          <p className="m-0 max-w-[52ch] leading-relaxed text-ks-muted">{lede}</p>
          <div className={RELEASE_ACTIONS_CLASS}>{actions}</div>
          <PlatformLinksPending links={release.links} />
        </div>
      </div>
    </header>
  );
}
