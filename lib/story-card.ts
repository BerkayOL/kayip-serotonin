// Draws a 9:16 story card (Instagram / TikTok) on a canvas. Browser-only.
import { BRAND_COLORS } from '@/lib/brand';

export interface StoryCardContent {
  artistName: string;
  kicker: string;
  title: string;
  quote?: string;
  artworkSrc: string;
  accent: string;
  /** Artist credit line, e.g. member names. */
  byline: string;
  /** Site host printed at the bottom. */
  site: string;
}

interface StoryCardFonts {
  display: string;
  ui: string;
}

const WIDTH = 1080;
const HEIGHT = 1920;
const MARGIN = 110;
const ARTWORK_SIZE = 860;
const ARTWORK_TOP = 330;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Artwork could not be loaded: ${src}`));
    image.src = src;
  });
}

/** Splits text into lines that fit `maxWidth` with the context's current font. */
function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Same number of lines as greedy wrapping, but as even as possible. */
function balancedLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const greedy = wrapLines(ctx, text, maxWidth);
  if (greedy.length < 2) return greedy;
  let low = maxWidth / 2;
  let high = maxWidth;
  for (let step = 0; step < 12; step++) {
    const mid = (low + high) / 2;
    if (wrapLines(ctx, text, mid).length > greedy.length) low = mid;
    else high = mid;
  }
  return wrapLines(ctx, text, high);
}

function drawLines(ctx: CanvasRenderingContext2D, lines: string[], top: number, lineHeight: number): number {
  lines.forEach((line, index) => ctx.fillText(line, WIDTH / 2, top + index * lineHeight));
  return top + lines.length * lineHeight;
}

export async function renderStoryCard(content: StoryCardContent, fonts: StoryCardFonts): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported.');

  const artwork = await loadImage(content.artworkSrc);
  const textWidth = WIDTH - MARGIN * 2;

  ctx.fillStyle = BRAND_COLORS.background;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = BRAND_COLORS.muted;
  ctx.font = `500 30px ${fonts.ui}`;
  ctx.letterSpacing = '9px';
  ctx.fillText(content.artistName.toLocaleUpperCase('tr-TR'), WIDTH / 2, 200);
  ctx.fillStyle = BRAND_COLORS.subtle;
  ctx.font = `400 22px ${fonts.ui}`;
  ctx.letterSpacing = '4px';
  ctx.fillText(content.byline.toLocaleUpperCase('tr-TR'), WIDTH / 2, 250);

  const artworkLeft = (WIDTH - ARTWORK_SIZE) / 2;
  ctx.drawImage(artwork, artworkLeft, ARTWORK_TOP, ARTWORK_SIZE, ARTWORK_SIZE);
  ctx.strokeStyle = BRAND_COLORS.hairline;
  ctx.lineWidth = 2;
  ctx.strokeRect(artworkLeft, ARTWORK_TOP, ARTWORK_SIZE, ARTWORK_SIZE);

  let cursor = ARTWORK_TOP + ARTWORK_SIZE + 110;
  ctx.fillStyle = content.accent;
  ctx.font = `500 24px ${fonts.ui}`;
  ctx.letterSpacing = '7px';
  ctx.fillText(content.kicker.toLocaleUpperCase('tr-TR'), WIDTH / 2, cursor);

  ctx.fillStyle = BRAND_COLORS.foreground;
  ctx.font = `400 76px ${fonts.display}`;
  ctx.letterSpacing = '0px';
  cursor = drawLines(ctx, balancedLines(ctx, content.title, textWidth), cursor + 100, 86);

  if (content.quote) {
    ctx.fillStyle = BRAND_COLORS.muted;
    ctx.font = `italic 400 36px ${fonts.display}`;
    drawLines(ctx, balancedLines(ctx, `“${content.quote}”`, textWidth), cursor + 30, 50);
  }

  ctx.fillStyle = content.accent;
  ctx.font = `500 26px ${fonts.ui}`;
  ctx.letterSpacing = '3px';
  ctx.fillText(content.site, WIDTH / 2, HEIGHT - 110);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Image export failed.'))), 'image/png');
  });
}
