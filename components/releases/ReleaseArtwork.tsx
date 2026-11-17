import Image from 'next/image';
import type { ReleaseArtwork as Artwork } from '@/types';

interface ReleaseArtworkProps {
  artwork: Artwork;
  /** `sizes` attribute describing the rendered width. */
  sizes: string;
  priority?: boolean;
  /** Use the small file; for thumbnails up to ~240 CSS px. */
  thumbnail?: boolean;
  /** Decorative when the title is printed right next to it. */
  decorative?: boolean;
  className?: string;
}

export function ReleaseArtwork({
  artwork,
  sizes,
  priority = false,
  thumbnail = false,
  decorative = false,
  className = '',
}: ReleaseArtworkProps) {
  const src = thumbnail ? (artwork.thumbnailSrc ?? artwork.src) : artwork.src;

  return (
    <div className={`relative aspect-square w-full overflow-hidden border border-ks-border bg-ks-surface ${className}`}>
      <Image
        src={src}
        alt={decorative ? '' : artwork.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
