import { ExternalLink } from '@/components/ui/ExternalLink';
import { platformIcons } from '@/components/ui/PlatformIcon';
import { availablePlatformLinks } from '@/lib/platforms';
import type { ReleaseLinks } from '@/types';

interface PlatformLinksProps {
  links: ReleaseLinks;
  /** What is being listened to, for link names, e.g. "Yan Etkiler". */
  subject: string;
  /** Hide the built-in heading when the surrounding section provides one. */
  showHeading?: boolean;
}

export function PlatformLinks({ links, subject, showHeading = true }: PlatformLinksProps) {
  const platforms = availablePlatformLinks(links);

  return (
    <div className="flex flex-col">
      {showHeading && <h2 className="text-label mb-4 text-ks-subtle">Platformlar</h2>}

      {platforms.length === 0 ? (
        <p className="border-y border-ks-border py-4 text-sm leading-relaxed text-ks-muted">
          Dinleme bağlantıları, platformlar yayını açtığında burada olacak.
        </p>
      ) : (
        <ul className="m-0 flex list-none flex-col p-0">
          {platforms.map(({ key, label, href }) => {
            const Icon = platformIcons[key];
            return (
              <li key={key}>
                <ExternalLink
                  href={href}
                  aria-label={`${label} — ${subject} dinle (yeni sekmede açılır)`}
                  className="group flex min-h-14 items-center justify-between gap-4 border-b border-ks-border py-4"
                >
                  <span className="flex items-center gap-3 text-ks-muted transition-colors duration-200 group-hover:text-ks-fg">
                    <Icon />
                    <span className="text-sm font-medium tracking-wide">{label}</span>
                  </span>
                  <span className="flex items-center gap-2 text-ks-subtle">
                    <span className="text-label">Dinle</span>
                    <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </ExternalLink>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
