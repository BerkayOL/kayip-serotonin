import type { Release, Track, TrackRef } from '@/types';
import { sinirlariAstin } from './sinirlariastin';
import { yanEtkiler } from './yan-etkiler';
import { yanEtkilerBaskaBirHal } from './yan-etkiler-baska-bir-hal';

/** All releases, newest first. */
export const releases: readonly Release[] = [yanEtkilerBaskaBirHal, yanEtkiler, sinirlariAstin];

/** The release the home page is built around. */
export const featuredRelease: Release = yanEtkiler;

/** The project's first release. */
export const firstSingle: Release = sinirlariAstin;

export function getRelease(slug: string): Release | undefined {
  return releases.find((release) => release.slug === slug);
}

export function getTrack(release: Release, trackSlug: string): Track | undefined {
  return release.tracks.find((track) => track.slug === trackSlug);
}

export interface TrackLocation {
  release: Release;
  track: Track;
}

export function resolveTrackRef(ref: TrackRef): TrackLocation | undefined {
  const release = getRelease(ref.releaseSlug);
  const track = release && getTrack(release, ref.trackSlug);
  return release && track ? { release, track } : undefined;
}

/** The original a track is another version of, if it is one. */
export function versionOrigin(track: Track): TrackLocation | undefined {
  return track.versionOf ? resolveTrackRef(track.versionOf) : undefined;
}

/** Every other version of the given original, in catalogue order. */
export function versionsOf(release: Release, track: Track): TrackLocation[] {
  return releases.flatMap((candidate) =>
    candidate.tracks
      .filter((t) => t.versionOf?.releaseSlug === release.slug && t.versionOf.trackSlug === track.slug)
      .map((t) => ({ release: candidate, track: t })),
  );
}

/** Releases connected to this one through track versions, in either direction. */
export function relatedReleases(release: Release): Release[] {
  const slugs = new Set<string>();
  for (const track of release.tracks) {
    if (track.versionOf) slugs.add(track.versionOf.releaseSlug);
  }
  for (const candidate of releases) {
    if (candidate.tracks.some((t) => t.versionOf?.releaseSlug === release.slug)) slugs.add(candidate.slug);
  }
  slugs.delete(release.slug);
  return releases.filter((candidate) => slugs.has(candidate.slug));
}
