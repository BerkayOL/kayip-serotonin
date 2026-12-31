import { EditorialSection } from '@/components/ui/EditorialSection';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { artist } from '@/data/artist';

interface SocialPlatform {
  key: keyof typeof artist.social;
  label: string;
  /** What the link actually opens. */
  description: string;
}

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  { key: 'spotify', label: 'Spotify', description: 'Sanatçı profili — takip et' },
  { key: 'appleMusic', label: 'Apple Music', description: 'Sanatçı profili' },
  { key: 'youtube', label: 'YouTube', description: 'Kanal — videolar ve lyric videolar' },
  { key: 'instagram', label: 'Instagram', description: 'Görseller ve hikâyeler' },
  { key: 'tiktok', label: 'TikTok', description: 'Kısa videolar' },
  { key: 'x', label: 'X', description: 'Güncellemeler' },
];

export function SocialFollow() {
  const platforms = SOCIAL_PLATFORMS.flatMap((platform) => {
    const href = artist.social[platform.key];
    return href ? [{ ...platform, href }] : [];
  });
  if (platforms.length === 0) return null;

  return (
    <EditorialSection id="social" label="Takip et">
      <ul className="m-0 grid list-none grid-cols-1 border-t border-ks-border p-0 sm:grid-cols-2 sm:gap-x-10">
        {platforms.map(({ key, label, description, href }) => (
          <li key={key} className="border-b border-ks-border">
            <ExternalLink
              href={href}
              showIndicator
              className="group flex min-h-20 items-center justify-between gap-6 py-5"
            >
              <span className="flex flex-col gap-1">
                <span className="font-display text-2xl text-ks-fg transition-colors duration-200 group-hover:text-ks-accent-text sm:text-3xl">
                  {label}
                </span>
                <span className="text-meta text-ks-subtle">{description}</span>
              </span>
              <span className="text-ks-subtle transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                ↗
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </EditorialSection>
  );
}
