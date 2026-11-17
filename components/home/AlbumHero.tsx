import Link from 'next/link';
import { PlayButton } from '@/components/music/PlayButton';
import { ReleaseArtwork } from '@/components/releases/ReleaseArtwork';
import { ReleaseMeta } from '@/components/releases/ReleaseMeta';
import { artist } from '@/data/artist';
import { releasePath, toPlayableQueue } from '@/lib/releases';
import type { Release } from '@/types';

/**
 * Mobile order: title → cover → actions.
 * Desktop: text and actions on the left, the cover spanning both rows on the right.
 */
export function AlbumHero({ release }: { release: Release }) {
  const queue = toPlayableQueue(release);

  return (
    <section
      aria-labelledby="hero-heading"
      className="pb-16 pt-24 sm:pt-28 md:pb-24 lg:flex lg:min-h-[calc(100svh-1rem)] lg:items-center lg:pt-24"
    >
      <div className="ks-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:gap-y-10">
        <div className="flex flex-col lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 id="hero-heading" className="m-0 flex flex-col gap-6 font-normal">
            <span className="animate-fade-up delay-100 text-label-wide text-ks-subtle">{artist.name}</span>
            <span className="animate-fade-up delay-200 text-display-hero text-ks-fg">{release.title}</span>
          </h1>

          <span className="animate-fade-in delay-300 mt-8 block h-px w-16 bg-release-accent" aria-hidden="true" />

          <ReleaseMeta release={release} className="animate-fade-up delay-300 mt-6" />

          {release.about?.[0] && (
            <p className="animate-fade-up delay-400 mt-6 mb-0 max-w-[46ch] leading-relaxed text-ks-muted">
              {release.about[0]}
            </p>
          )}
        </div>

        <div className="animate-reveal lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
          <ReleaseArtwork
            artwork={release.artwork}
            sizes="(min-width: 1400px) 600px, (min-width: 1024px) 45vw, 100vw"
            priority
          />
        </div>

        <div className="animate-fade-up delay-500 flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-1 lg:row-start-2">
          {queue.length > 0 && (
            <PlayButton queue={queue} matchQueue subject={`${release.title} albümü`} label="Albümü önizle" variant="primary" />
          )}
          <Link href={releasePath(release)} className="ks-btn ks-btn-outline min-h-11 justify-center">
            Albüm sayfası
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
