import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { artist } from '@/data/artist';
import { BRAND_COLORS } from '@/lib/brand';
import { formatReleaseDate, formatTrackNumber, LONG_WORD_THRESHOLD, longestWordLength } from '@/lib/format';
import { siteHost } from '@/lib/metadata';
import { accentTextFor, hasTrackPages, releaseTypeLabel } from '@/lib/releases';
import type { Release, Track } from '@/types';

// Social preview cards (1200×630) rendered at build time by opengraph-image routes.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

interface OgCardContent {
  title: string;
  subtitle: string;
  quote?: string;
  /** Public path of the artwork, e.g. "/artwork/yan-etkiler.jpg". */
  artworkSrc: string;
  accent: string;
}

const IMAGE_TYPES: Record<string, string> = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

async function artworkDataUrl(publicPath: string): Promise<string> {
  const file = await readFile(path.join(process.cwd(), 'public', ...publicPath.split('/').filter(Boolean)));
  const type = IMAGE_TYPES[path.extname(publicPath).toLowerCase()] ?? 'image/jpeg';
  return `data:${type};base64,${file.toString('base64')}`;
}

/** "Albüm · 4 parça · 4 Aralık 2026" or "Single". */
function releaseCaption(release: Release): string {
  const parts = [releaseTypeLabel(release.type)];
  if (hasTrackPages(release)) parts.push(`${release.tracks.length} parça`);
  if (release.releaseDate) parts.push(formatReleaseDate(release.releaseDate));
  return parts.join(' · ');
}

export function releaseOgContent(release: Release): OgCardContent {
  return {
    title: release.title,
    subtitle: releaseCaption(release),
    quote: hasTrackPages(release) ? undefined : release.tracks[0]?.signatureLine,
    artworkSrc: release.artwork.src,
    accent: accentTextFor(release),
  };
}

export function trackOgContent(release: Release, track: Track): OgCardContent {
  return {
    title: track.title,
    subtitle: `${release.title} · ${formatTrackNumber(track.number)}`,
    quote: track.signatureLine,
    artworkSrc: release.artwork.src,
    accent: accentTextFor(release),
  };
}

/** Artwork left, release typography right. */
export async function renderOgCard(content: OgCardContent): Promise<ImageResponse> {
  const artwork = await artworkDataUrl(content.artworkSrc);
  // The longest word must fit the ~450px text column on one line.
  const longWord = longestWordLength(content.title) > LONG_WORD_THRESHOLD;
  const titleSize = longWord ? 46 : content.title.length > 22 ? 56 : 76;

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: BRAND_COLORS.background, color: BRAND_COLORS.foreground }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={artwork} width={630} height={630} alt="" style={{ objectFit: 'cover' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '64px 60px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 20, letterSpacing: 8, color: BRAND_COLORS.muted }}>
              {artist.name.toLocaleUpperCase('tr-TR')}
            </span>
            <span style={{ fontSize: titleSize, lineHeight: 1.02, marginTop: 36, letterSpacing: -1 }}>{content.title}</span>
            <span style={{ width: 64, height: 2, background: content.accent, marginTop: 32 }} />
            <span style={{ fontSize: 24, marginTop: 28, color: BRAND_COLORS.muted }}>{content.subtitle}</span>
            {content.quote && (
              <span style={{ fontSize: 24, marginTop: 20, fontStyle: 'italic', color: BRAND_COLORS.subtle }}>
                “{content.quote}”
              </span>
            )}
          </div>
          <span style={{ fontSize: 20, letterSpacing: 2, color: content.accent }}>{siteHost()}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
