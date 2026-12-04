import type { Metadata } from 'next';
import Link from 'next/link';
import { featuredRelease } from '@/data/releases';
import { releasePath } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Serotonin Bulunamadı',
  description: 'Aradığın sayfa bulunamadı. Kayıp Serotonin ana sayfasına dön.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-32">
      <div className="ks-container max-w-xl flex flex-col items-center gap-6">
        <span className="text-label font-mono text-ks-accent-text">
          HATA 404
        </span>

        <h1 className="text-display-lg text-ks-fg">
          Serotonin Bulunamadı
        </h1>

        <p className="text-base md:text-lg leading-relaxed text-ks-muted">
          Aradığın sayfa veya aradığın hisler bu adreste bulunamadı.
          Ama müzik hala burada, seni bekliyor.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/" className="ks-btn ks-btn-primary">
            Ana Sayfaya Dön
          </Link>
          <Link href={releasePath(featuredRelease)} className="ks-btn ks-btn-outline">
            {featuredRelease.title}
          </Link>
        </div>
      </div>
    </div>
  );
}
