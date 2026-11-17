import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { siteHost } from '@/lib/metadata';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

interface OgCardContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  quote?: string;
  /** Public path of the artwork, e.g. "/artwork/yan-etkiler.jpg". */
  artworkSrc: string;
  accent: string;
}

async function artworkDataUrl(publicPath: string): Promise<string> {
  const file = await readFile(path.join(process.cwd(), 'public', ...publicPath.split('/').filter(Boolean)));
  return `data:image/jpeg;base64,${file.toString('base64')}`;
}

/** Social preview card (1200×630): artwork left, release typography right. */
export async function renderOgCard(content: OgCardContent): Promise<ImageResponse> {
  const artwork = await artworkDataUrl(content.artworkSrc);
  // The longest word must fit the ~450px text column on one line.
  const longestWord = Math.max(...content.title.split(/\s+/).map((word) => word.length));
  const titleSize = longestWord > 14 ? 46 : content.title.length > 22 ? 56 : 76;

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#0d0b0b', color: '#ede5db' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={artwork} width={630} height={630} alt="" style={{ objectFit: 'cover' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '64px 60px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 20, letterSpacing: 8, color: 'rgba(232, 221, 208, 0.72)' }}>{content.eyebrow}</span>
            <span style={{ fontSize: titleSize, lineHeight: 1.02, marginTop: 36, letterSpacing: -1 }}>{content.title}</span>
            <span style={{ width: 64, height: 2, background: content.accent, marginTop: 32 }} />
            <span style={{ fontSize: 24, marginTop: 28, color: 'rgba(232, 221, 208, 0.72)' }}>{content.subtitle}</span>
            {content.quote && (
              <span style={{ fontSize: 24, marginTop: 20, fontStyle: 'italic', color: 'rgba(232, 221, 208, 0.6)' }}>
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
