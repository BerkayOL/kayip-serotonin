import Link from 'next/link';
import { releases } from '@/data/releases';
import { formatReleaseDate } from '@/lib/format';
import { releasePath, releaseTypeLabel } from '@/lib/releases';
import { ReleaseArtwork } from '@/components/releases/ReleaseArtwork';

/** The project's releases, oldest first. Dates appear only when confirmed. */
export function ReleaseTimeline() {
  const chronological = [...releases].reverse();

  return (
    <ol className="m-0 list-none border-l border-ks-border p-0">
      {chronological.map((release, index) => (
        <li key={release.slug} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-ks-accent" aria-hidden="true" />
          <div className="grid grid-cols-[4.5rem_1fr] items-center gap-5">
            <ReleaseArtwork artwork={release.artwork} sizes="72px" thumbnail decorative />
            <div className="flex flex-col gap-1">
              <span className="text-label text-ks-subtle">
                {release.releaseDate
                  ? `${releaseTypeLabel(release.type)} · ${formatReleaseDate(release.releaseDate)}`
                  : index === 0
                    ? `İlk ${releaseTypeLabel(release.type).toLocaleLowerCase('tr-TR')}`
                    : releaseTypeLabel(release.type)}
              </span>
              <Link
                href={releasePath(release)}
                className="font-display text-xl text-ks-fg transition-colors duration-200 hover:text-ks-accent-text sm:text-2xl"
              >
                {release.title}
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
