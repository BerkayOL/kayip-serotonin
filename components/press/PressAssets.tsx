import Image from 'next/image';
import { artist } from '@/data/artist';
import { releases } from '@/data/releases';
import { releaseTypeLabel } from '@/lib/releases';

interface PressAsset {
  name: string;
  spec: string;
  previewSrc: string;
  href: string;
  fileName: string;
  contain?: boolean;
}

function fileExtension(src: string): string {
  return src.slice(src.lastIndexOf('.') + 1).toUpperCase();
}

const assets: PressAsset[] = [
  {
    name: 'Resmî logo',
    spec: 'PNG · şeffaf zemin',
    previewSrc: artist.logo,
    href: artist.logo,
    fileName: 'Kayip-Serotonin-Logo.png',
    contain: true,
  },
  ...releases.map((release) => ({
    name: `${release.title} — ${releaseTypeLabel(release.type).toLocaleLowerCase('tr-TR')} kapağı`,
    spec: `${fileExtension(release.artwork.src)} · ${release.artwork.width}×${release.artwork.height} px`,
    previewSrc: release.artwork.thumbnailSrc ?? release.artwork.src,
    href: release.artwork.src,
    fileName: `Kayip-Serotonin-${release.slug}-kapak.${fileExtension(release.artwork.src).toLowerCase()}`,
  })),
];

export function PressAssets() {
  return (
    <ul className="m-0 list-none border-t border-ks-border p-0">
      {assets.map((asset) => (
        <li key={asset.href} className="grid grid-cols-[4rem_1fr] items-center gap-x-5 gap-y-3 border-b border-ks-border py-5 sm:grid-cols-[4rem_1fr_auto]">
          <div className="relative h-16 w-16 overflow-hidden border border-ks-border bg-ks-bg">
            <Image src={asset.previewSrc} alt="" fill sizes="64px" className={asset.contain ? 'object-contain p-2' : 'object-cover'} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-sm font-medium text-ks-fg">{asset.name}</span>
            <span className="text-xs text-ks-subtle">{asset.spec}</span>
          </div>
          <a href={asset.href} download={asset.fileName} className="ks-btn ks-btn-outline col-span-2 min-h-11 justify-center sm:col-span-1">
            İndir <span aria-hidden="true">↓</span>
            <span className="sr-only">: {asset.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
