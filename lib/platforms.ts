import type { ReleaseLinks } from '@/types';

export type PlatformKey = keyof ReleaseLinks;

/** Display order of listening platforms. */
const PLATFORM_ORDER: readonly PlatformKey[] = ['spotify', 'appleMusic', 'youtubeMusic', 'youtube', 'tidal'];

const PLATFORM_LABELS: Record<PlatformKey, string> = {
  spotify: 'Spotify',
  appleMusic: 'Apple Music',
  youtubeMusic: 'YouTube Music',
  youtube: 'YouTube',
  tidal: 'TIDAL',
};

interface PlatformLink {
  key: PlatformKey;
  label: string;
  href: string;
}

/** Only the platforms that actually have a link, in display order. */
export function availablePlatformLinks(links: ReleaseLinks): PlatformLink[] {
  return PLATFORM_ORDER.flatMap((key) => {
    const href = links[key];
    return href ? [{ key, label: PLATFORM_LABELS[key], href }] : [];
  });
}
