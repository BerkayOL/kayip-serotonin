import type { MetadataRoute } from 'next';
import { BRAND_COLORS } from '@/lib/brand';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kayıp Serotonin — Resmi Web Sitesi',
    short_name: 'Kayıp Serotonin',
    description: 'Berkay Ay ve Halim Parlak tarafından kurulan bağımsız müzik projesi.',
    start_url: '/',
    display: 'standalone',
    background_color: BRAND_COLORS.background,
    theme_color: BRAND_COLORS.background,
    icons: [
      {
        src: '/images/logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
