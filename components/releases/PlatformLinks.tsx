import { EditorialSection } from '@/components/ui/EditorialSection';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { platformIcons } from '@/components/ui/PlatformIcon';
import { availablePlatformLinks } from '@/lib/platforms';
import type { ReleaseLinks } from '@/types';

interface PlatformLinksProps {
  links: ReleaseLinks;
  /** What is being listened to, for link names, e.g. "Yan Etkiler". */
  subject: string;
}

/** "Dinle" section with real platform links; renders nothing when there are none. */
export function PlatformLinksSection({ links, subject }: PlatformLinksProps) {
  const platforms = availablePlatformLinks(links);
  if (platforms.length === 0) return null;

  return (
    <EditorialSection id="listen" label="Dinle">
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
    </EditorialSection>
  );
}

/** One quiet line under the actions while no platform has published yet. */
export function PlatformLinksPending({ links }: { links: ReleaseLinks }) {
  if (availablePlatformLinks(links).length > 0) return null;
  return <p className="m-0 text-meta text-ks-subtle">Dinleme bağlantıları, platformlar yayını açtığında eklenecek.</p>;
}
