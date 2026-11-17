import { PlayButton } from '@/components/music/PlayButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShareActions } from '@/components/share/ShareActions';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { releasePath, toPlayableQueue } from '@/lib/releases';
import { albumSchema, breadcrumbSchema } from '@/lib/structured-data';
import type { Release } from '@/types';
import { PlatformLinks } from './PlatformLinks';
import { ReleaseHeader } from './ReleaseHeader';
import { ReleaseNotes } from './ReleaseNotes';
import { ReleaseThemeScope } from './ReleaseThemeScope';
import { Tracklist } from './Tracklist';

export function AlbumView({ release }: { release: Release }) {
  const queue = toPlayableQueue(release);

  return (
    <ReleaseThemeScope release={release}>
      <JsonLd
        data={[
          albumSchema(release),
          breadcrumbSchema([
            { name: 'Müzik', path: '/music' },
            { name: release.title, path: releasePath(release) },
          ]),
        ]}
      />
      <ReleaseHeader
        release={release}
        actions={
          <>
            {queue.length > 0 && (
              <PlayButton queue={queue} matchQueue subject={`${release.title} albümü`} label="Albümü önizle" variant="primary" />
            )}
            <ShareActions release={release} />
          </>
        }
      />
      <EditorialSection id="tracks" label="Parçalar">
        <Tracklist release={release} />
      </EditorialSection>
      <ReleaseNotes release={release} />
      <EditorialSection id="listen" label="Dinle">
        <PlatformLinks links={release.links} subject={release.title} showHeading={false} />
      </EditorialSection>
    </ReleaseThemeScope>
  );
}
