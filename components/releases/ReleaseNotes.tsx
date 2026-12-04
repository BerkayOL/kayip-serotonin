import Link from 'next/link';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { getTrack } from '@/data/releases';
import { releaseTypeLabel, trackPath } from '@/lib/releases';
import type { Release } from '@/types';

interface ReleaseNotesProps {
  release: Release;
  /** Paragraphs already shown elsewhere on the page (e.g. in the hero). */
  skipParagraphs?: number;
}

/** Editorial block: the release's pull quote and its "about" text. */
export function ReleaseNotes({ release, skipParagraphs = 0 }: ReleaseNotesProps) {
  const paragraphs = release.about?.slice(skipParagraphs) ?? [];
  const epigraphTrack = release.epigraph ? getTrack(release, release.epigraph.trackSlug) : undefined;
  if (!release.epigraph && paragraphs.length === 0) return null;

  return (
    <EditorialSection id="notes" label={`${releaseTypeLabel(release.type)} hakkında`}>
      <div className="flex flex-col gap-10">
        {release.epigraph && (
          <figure className="m-0 flex flex-col gap-5">
            <blockquote className="m-0 font-display text-[clamp(1.875rem,4.6vw,3.75rem)] leading-[1.08] text-ks-fg">
              {release.epigraph.text.split('\n').map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </blockquote>
            {epigraphTrack && (
              <figcaption className="text-meta text-ks-subtle">
                —{' '}
                <Link href={trackPath(release, epigraphTrack)} className="inline-flex min-h-6 items-center text-release-accent-text underline-offset-4 hover:underline">
                  {epigraphTrack.title}
                </Link>
              </figcaption>
            )}
          </figure>
        )}
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="m-0 max-w-[60ch] text-base leading-relaxed text-ks-muted md:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
    </EditorialSection>
  );
}
