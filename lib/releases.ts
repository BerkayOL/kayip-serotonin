import type { PlayableTrack, Release, ReleaseLinks, ReleaseType, Track } from '@/types';

const RELEASE_TYPE_LABELS: Record<ReleaseType, string> = {
  single: 'Single',
  ep: 'EP',
  album: 'Albüm',
};

export function releaseTypeLabel(type: ReleaseType): string {
  return RELEASE_TYPE_LABELS[type];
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

/** Mirrors --ks-accent-text in app/globals.css, for canvas and OG images. */
const BRAND_ACCENT_TEXT = '#c47a70';

/** Text accent for images drawn outside CSS (story cards, social previews). */
export function accentTextFor(release: Release): string {
  return release.theme?.accentText ?? BRAND_ACCENT_TEXT;
}
