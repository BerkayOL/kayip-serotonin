import { BRAND_COLORS } from '@/lib/brand';
import type { PlayableTrack, Release, ReleaseLinks, ReleaseType, Track } from '@/types';

const RELEASE_TYPE_LABELS: Record<ReleaseType, string> = {
  single: 'Single',
  ep: 'EP',
  album: 'Albüm',
};

export function releaseTypeLabel(type: ReleaseType): string {
  return RELEASE_TYPE_LABELS[type];
}

const RELEASE_TYPE_NOUNS: Record<ReleaseType, string> = {
  single: 'single',
  ep: 'EP',
  album: 'albüm',
};

/** The type as written mid-sentence ("4 parçalık EP", "ilk single"). */
export function releaseTypeNoun(type: ReleaseType): string {
  return RELEASE_TYPE_NOUNS[type];
}

/** A release with more than one track gets its own page per track. */
export function hasTrackPages(release: Release): boolean {
  return release.tracks.length > 1;
}

export function releasePath(release: Release): string {
  return `/releases/${release.slug}`;
}

export function trackPath(release: Release, track: Track): string {
  return hasTrackPages(release) ? `${releasePath(release)}/${track.slug}` : releasePath(release);
}

/** Description plus the track titles, for meta descriptions and summaries. */
export function releaseSummary(release: Release): string {
  if (!hasTrackPages(release)) return release.description;
  const titles = release.tracks.map((track) => track.title);
  const list = `${titles.slice(0, -1).join(', ')} ve ${titles[titles.length - 1]}`;
  return `${release.description} Parçalar: ${list}.`;
}

export function releaseDurationSeconds(release: Release): number {
  return release.tracks.reduce((total, track) => total + track.durationSeconds, 0);
}

function hasAnyLink(links: ReleaseLinks): boolean {
  return Object.values(links).some(Boolean);
}

/** Track-level links when the platforms list the track, else the release's. */
export function listeningLinks(release: Release, track: Track): ReleaseLinks {
  return hasAnyLink(track.links) ? track.links : release.links;
}

export function adjacentTracks(
  release: Release,
  track: Track,
): { previous: Track | undefined; next: Track | undefined } {
  const index = release.tracks.findIndex((candidate) => candidate.slug === track.slug);
  return {
    previous: index > 0 ? release.tracks[index - 1] : undefined,
    next: index >= 0 ? release.tracks[index + 1] : undefined,
  };
}

export function playableId(release: Release, track: Track): string {
  return `${release.slug}/${track.slug}`;
}

export function toPlayableTrack(release: Release, track: Track): PlayableTrack | null {
  if (!track.preview) return null;
  return {
    id: playableId(release, track),
    title: track.title,
    releaseTitle: release.title,
    artworkSrc: release.artwork.thumbnailSrc ?? release.artwork.src,
    href: trackPath(release, track),
    preview: track.preview,
    links: listeningLinks(release, track),
  };
}

/** Every track of the release that has a preview, in album order. */
export function toPlayableQueue(release: Release): PlayableTrack[] {
  return release.tracks
    .map((track) => toPlayableTrack(release, track))
    .filter((playable): playable is PlayableTrack => playable !== null);
}

/** Text accent for images drawn outside CSS (story cards, social previews). */
export function accentTextFor(release: Release): string {
  return release.theme?.accentText ?? BRAND_COLORS.accentText;
}

/** Static params for every track page (multi-track releases only). */
export function trackStaticParams(all: readonly Release[]): { slug: string; track: string }[] {
  return all.filter(hasTrackPages).flatMap((release) => release.tracks.map((track) => ({ slug: release.slug, track: track.slug })));
}
