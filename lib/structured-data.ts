// schema.org builders. Each returns a graph node; <JsonLd> adds the @context.
import { artist } from '@/data/artist';
import { versionOrigin } from '@/data/releases';
import { toIsoDuration } from '@/lib/format';
import { lyricsToPlainText } from '@/lib/lyrics';
import { siteMetadata } from '@/lib/metadata';
import { availablePlatformLinks } from '@/lib/platforms';
import { hasTrackPages, listeningLinks, releasePath, releaseSummary, trackPath } from '@/lib/releases';
import type { Release, Track } from '@/types';

export type SchemaNode = Record<string, unknown>;

const ARTIST_ID = `${siteMetadata.url}/#artist`;
const WEBSITE_ID = `${siteMetadata.url}/#website`;

function absolute(path: string): string {
  return `${siteMetadata.url}${path}`;
}

function artistReference(): SchemaNode {
  return { '@type': 'MusicGroup', '@id': ARTIST_ID, name: artist.name };
}

function sameAsLinks(release: Release, track?: Track): string[] {
  const links = track ? listeningLinks(release, track) : release.links;
  return availablePlatformLinks(links).map((link) => link.href);
}

export function webSiteSchema(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: siteMetadata.url,
    name: siteMetadata.name,
    description: siteMetadata.description,
    inLanguage: 'tr-TR',
    publisher: { '@id': ARTIST_ID },
  };
}

export function musicGroupSchema(): SchemaNode {
  return {
    '@type': 'MusicGroup',
    '@id': ARTIST_ID,
    name: artist.name,
    description: artist.description,
    url: siteMetadata.url,
    logo: absolute(artist.logo),
    member: artist.members.map((name) => ({ '@type': 'Person', name })),
    sameAs: Object.values(artist.social).filter((url): url is string => Boolean(url)),
  };
}

/** What the recording is a performance of: the original song for versions, else its own lyrics. */
function recordingOf(track: Track): SchemaNode | undefined {
  const origin = versionOrigin(track);
  if (origin) {
    return { '@type': 'MusicComposition', name: origin.track.title, url: absolute(trackPath(origin.release, origin.track)) };
  }
  if (track.lyrics) {
    return {
      '@type': 'MusicComposition',
      name: track.title,
      lyrics: { '@type': 'CreativeWork', text: lyricsToPlainText(track.lyrics) },
    };
  }
  return undefined;
}

export function recordingSchema(release: Release, track: Track): SchemaNode {
  const composition = recordingOf(track);
  return {
    '@type': 'MusicRecording',
    name: track.title,
    url: absolute(trackPath(release, track)),
    duration: toIsoDuration(track.durationSeconds),
    image: absolute(release.artwork.src),
    inLanguage: 'tr',
    byArtist: artistReference(),
    ...(hasTrackPages(release) && {
      position: track.number,
      inAlbum: { '@type': 'MusicAlbum', name: release.title, url: absolute(releasePath(release)) },
    }),
    ...(release.releaseDate && { datePublished: release.releaseDate }),
    ...(sameAsLinks(release, track).length > 0 && { sameAs: sameAsLinks(release, track) }),
    ...(composition && { recordingOf: composition }),
  };
}

export function albumSchema(release: Release): SchemaNode {
  return {
    '@type': 'MusicAlbum',
    name: release.title,
    url: absolute(releasePath(release)),
    image: absolute(release.artwork.src),
    description: releaseSummary(release),
    albumReleaseType: release.type === 'single' ? 'SingleRelease' : release.type === 'ep' ? 'EPRelease' : 'AlbumRelease',
    numTracks: release.tracks.length,
    byArtist: artistReference(),
    ...(release.releaseDate && { datePublished: release.releaseDate }),
    ...(sameAsLinks(release).length > 0 && { sameAs: sameAsLinks(release) }),
    track: {
      '@type': 'ItemList',
      numberOfItems: release.tracks.length,
      itemListElement: release.tracks.map((track) => ({
        '@type': 'ListItem',
        position: track.number,
        item: {
          '@type': 'MusicRecording',
          name: track.title,
          url: absolute(trackPath(release, track)),
          duration: toIsoDuration(track.durationSeconds),
        },
      })),
    },
  };
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: readonly BreadcrumbItem[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Ana Sayfa', path: '' }, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/** Home › Müzik › release (› track). */
export function releaseBreadcrumbs(release: Release, track?: Track): SchemaNode {
  return breadcrumbSchema([
    { name: 'Müzik', path: '/music' },
    { name: release.title, path: releasePath(release) },
    ...(track ? [{ name: track.title, path: trackPath(release, track) }] : []),
  ]);
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export function serializeJsonLd(nodes: readonly SchemaNode[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
