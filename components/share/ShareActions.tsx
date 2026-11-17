import { formatReleaseDate, formatTrackNumber } from '@/lib/format';
import { artist } from '@/data/artist';
import { siteHost } from '@/lib/metadata';
import { accentTextFor, hasTrackPages, releasePath, releaseTypeLabel, trackPath } from '@/lib/releases';
import type { Release, Track } from '@/types';
import { ShareLinkButton } from './ShareLinkButton';
import { StoryCardDialog } from './StoryCardDialog';

function releaseKicker(release: Release): string {
  const type = releaseTypeLabel(release.type);
  return release.releaseDate ? `${type} · ${formatReleaseDate(release.releaseDate)}` : type;
}

interface ShareActionsProps {
  release: Release;
  /** Share a single track of a multi-track release. */
  track?: Track;
}

export function ShareActions({ release, track }: ShareActionsProps) {
  const isTrackPage = track !== undefined && hasTrackPages(release);
  const title = isTrackPage ? track.title : release.title;
  const path = isTrackPage ? trackPath(release, track) : releasePath(release);
  const quote = isTrackPage ? track.signatureLine : hasTrackPages(release) ? undefined : release.tracks[0].signatureLine;
  const slug = isTrackPage ? `${release.slug}-${track.slug}` : release.slug;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ShareLinkButton title={`${title} — Kayıp Serotonin`} path={path} />
      <StoryCardDialog
        fileName={`Kayip-Serotonin-${slug}-story.png`}
        content={{
          kicker: isTrackPage ? `${release.title} · ${formatTrackNumber(track.number)}` : releaseKicker(release),
          title,
          quote,
          artworkSrc: release.artwork.src,
          accent: accentTextFor(release),
          byline: artist.members.join(' & '),
          site: siteHost(),
        }}
      />
    </div>
  );
}
