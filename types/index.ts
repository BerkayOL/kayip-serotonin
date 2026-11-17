// Domain types for Kayıp Serotonin

export type ReleaseType = 'single' | 'ep' | 'album';

/** Calendar date in ISO 8601 form, e.g. "2026-12-04". */
export type IsoDate = `${number}-${number}-${number}`;

export interface ReleaseLinks {
  spotify?: string;
  appleMusic?: string;
  youtubeMusic?: string;
  youtube?: string;
  tidal?: string;
}

export interface LyricLine {
  text: string;
  /** Optional "behind the line" note, shown on request. */
  note?: string;
}

export type LyricStanza = readonly LyricLine[];

export interface AudioPreview {
  src: string;
  /** Seconds the site lets visitors hear; playback stops here. */
  playableSeconds: number;
}

export interface Track {
  slug: string;
  number: number;
  title: string;
  durationSeconds: number;
  /** A line from the lyrics that carries the track's identity. */
  signatureLine?: string;
  preview?: AudioPreview;
  lyrics?: readonly LyricStanza[];
  links: ReleaseLinks;
}

export interface ReleaseArtwork {
  src: string;
  /** Small version for thumbnails and the player. Falls back to `src`. */
  thumbnailSrc?: string;
  alt: string;
  width: number;
  height: number;
}

/** Per-release accent, derived from the release artwork. */
export interface ReleaseTheme {
  /** Lines, fills and other non-text marks (≥ 3:1 on the background). */
  accent: string;
  /** Accent used as text (≥ 4.5:1 on the background). */
  accentText: string;
}

export interface ReleaseCredits {
  production?: string;
  lyrics?: string;
  vocals?: string;
  mixMaster?: string;
}

export interface Release {
  slug: string;
  title: string;
  type: ReleaseType;
  releaseDate: IsoDate | null; // null = unconfirmed
  artwork: ReleaseArtwork;
  description: string;
  /** Longer editorial text, one entry per paragraph. */
  about?: readonly string[];
  /** Pull quote for editorial layouts; must appear verbatim in the track's lyrics. */
  epigraph?: { text: string; trackSlug: string };
  credits?: ReleaseCredits;
  links: ReleaseLinks;
  theme?: ReleaseTheme;
  tracks: readonly Track[];
}

/** Everything the audio player needs to present and play one track. */
export interface PlayableTrack {
  /** Stable id: "<release slug>/<track slug>". */
  id: string;
  title: string;
  releaseTitle: string;
  artworkSrc: string;
  href: string;
  preview: AudioPreview;
  links: ReleaseLinks;
}

export interface SocialLinks {
  spotify?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  x?: string;
}

export interface ArtistInfo {
  name: string;
  tagline: string;
  description: string;
  philosophy?: string;
  members: string[];
  email: string;
  logo: string;
  logoAlt: string;
  social: SocialLinks;
}
