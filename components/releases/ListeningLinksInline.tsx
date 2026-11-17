import { ExternalLink } from '@/components/ui/ExternalLink';
import { availablePlatformLinks } from '@/lib/platforms';
import type { ReleaseLinks } from '@/types';

/** Compact "listen to the full track" row shown when a preview has ended. */
export function ListeningLinksInline({ links }: { links: ReleaseLinks }) {
  const platforms = availablePlatformLinks(links).slice(0, 3);

  return (
    <div className="flex flex-col gap-2 border-t border-ks-border pt-2 text-xs text-ks-muted sm:flex-row sm:items-center sm:justify-between">
      <span>{platforms.length > 0 ? 'Önizleme bitti. Tamamı için:' : 'Önizleme bitti.'}</span>
      {platforms.length > 0 && (
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
          {platforms.map(({ key, label, href }) => (
            <li key={key}>
              <ExternalLink href={href} showIndicator className="font-medium text-ks-fg underline-offset-4 hover:underline">
                {label} ↗
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
