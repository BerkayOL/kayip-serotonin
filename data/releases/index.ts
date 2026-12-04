import type { Release, Track } from '@/types';
import { sinirlariAstin } from './sinirlariastin';
import { yanEtkiler } from './yan-etkiler';

/** All releases, newest first. */
export const releases: readonly Release[] = [yanEtkiler, sinirlariAstin];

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
