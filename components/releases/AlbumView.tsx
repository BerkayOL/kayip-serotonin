import { PlayButton } from '@/components/music/PlayButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShareActions } from '@/components/share/ShareActions';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { relatedReleases } from '@/data/releases';
import { releaseTypeLabel, toPlayableQueue } from '@/lib/releases';
import { albumSchema, releaseBreadcrumbs } from '@/lib/structured-data';
import type { Release } from '@/types';
import { PlatformLinksSection } from './PlatformLinks';
import { ReleaseFeature } from './ReleaseFeature';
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
          releaseBreadcrumbs(release),
        ]}
      />
      <ReleaseHeader
        release={release}
        lede={release.about?.[0]}
        actions={
          <>
            {queue.length > 0 && (
              <PlayButton
                queue={queue}
                matchQueue
                subject={`${release.title} ${releaseTypeLabel(release.type)}`}
                label="Tümünü önizle"
                variant="primary"
                className="col-span-2"
              />
            )}
            <ShareActions release={release} />
          </>
        }
      />
      <EditorialSection id="tracks" label="Parçalar">
        <Tracklist release={release} />
      </EditorialSection>
      <ReleaseNotes release={release} skipParagraphs={release.about?.[0] ? 1 : 0} />
      <PlatformLinksSection links={release.links} subject={release.title} />
      {relatedReleases(release).map((related) => (
        <ReleaseFeature
          key={related.slug}
          id={`related-${related.slug}`}
          release={related}
          label={release.tracks.some((track) => track.versionOf?.releaseSlug === related.slug) ? 'Orijinal sürümler' : 'Başka hâlleri'}
        />
      ))}
    </ReleaseThemeScope>
  );
}
