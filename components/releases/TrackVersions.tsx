import Link from 'next/link';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { Duration } from '@/components/ui/Duration';
import { versionOrigin, versionsOf, type TrackLocation } from '@/data/releases';
import { trackPath } from '@/lib/releases';
import type { Release, Track } from '@/types';

/** The original of a song and its other versions, minus the one being viewed. */
export function TrackVersions({ release, track }: { release: Release; track: Track }) {
  const origin: TrackLocation = versionOrigin(track) ?? { release, track };
  const isCurrent = (item: TrackLocation) => item.release.slug === release.slug && item.track.slug === track.slug;
  const entries = [
    { ...origin, eyebrow: `Orijinal · ${origin.release.title}` },
    ...versionsOf(origin.release, origin.track).map((item) => ({ ...item, eyebrow: item.release.title })),
  ].filter((item) => !isCurrent(item));

  if (entries.length === 0) return null;

  return (
    <EditorialSection id="versions" label={track.versionOf ? 'Bu şarkının hâlleri' : 'Başka hâlleri'}>
      <ul className="m-0 list-none border-t border-ks-border p-0">
        {entries.map((item) => (
          <li key={`${item.release.slug}/${item.track.slug}`} className="border-b border-ks-border">
            <Link
              href={trackPath(item.release, item.track)}
              className="group flex min-h-20 items-center justify-between gap-6 py-5"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-label text-ks-subtle">{item.eyebrow}</span>
                <span className="font-display text-2xl text-ks-fg transition-colors duration-200 group-hover:text-release-accent-text sm:text-3xl">
                  {item.track.title}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-4 text-meta text-ks-subtle">
                <Duration seconds={item.track.durationSeconds} />
                <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </EditorialSection>
  );
}
