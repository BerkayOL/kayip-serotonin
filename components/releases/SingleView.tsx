import { PlayButton } from '@/components/music/PlayButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShareActions } from '@/components/share/ShareActions';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { releasePath, toPlayableQueue } from '@/lib/releases';
import { breadcrumbSchema, recordingSchema } from '@/lib/structured-data';
import type { Release, ReleaseCredits } from '@/types';
import { Lyrics } from './Lyrics';
import { PlatformLinks } from './PlatformLinks';
import { ReleaseHeader } from './ReleaseHeader';
import { ReleaseThemeScope } from './ReleaseThemeScope';

const CREDIT_LABELS: Record<keyof ReleaseCredits, string> = {
  production: 'Prodüksiyon',
  lyrics: 'Söz & beste',
  vocals: 'Vokal',
  mixMaster: 'Mix & master',
};

function Credits({ credits }: { credits: ReleaseCredits }) {
  const entries = (Object.keys(CREDIT_LABELS) as (keyof ReleaseCredits)[]).flatMap((key) =>
    credits[key] ? [{ key, label: CREDIT_LABELS[key], value: credits[key] }] : [],
  );
  return (
    <dl className="m-0 mt-12 grid grid-cols-2 gap-6 border-t border-ks-border pt-6 sm:grid-cols-4">
      {entries.map(({ key, label, value }) => (
        <div key={key} className="flex flex-col gap-1">
          <dt className="text-label text-ks-subtle">{label}</dt>
          <dd className="m-0 text-sm text-ks-fg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Page for a one-track release; keeps the single's original URL. */
export function SingleView({ release }: { release: Release }) {
  const track = release.tracks[0];
  const queue = toPlayableQueue(release);

  return (
    <ReleaseThemeScope release={release}>
      <JsonLd
        data={[
          recordingSchema(release, track),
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
            {queue.length > 0 && <PlayButton queue={queue} subject={release.title} label="Önizle" variant="primary" />}
            <ShareActions release={release} />
          </>
        }
      />
      <EditorialSection id="listen" label="Dinle">
        <PlatformLinks links={release.links} subject={release.title} showHeading={false} />
      </EditorialSection>
      {track.lyrics && (
        <EditorialSection id="lyrics" label="Sözler ve notlar">
          <Lyrics stanzas={track.lyrics} />
          {release.credits && <Credits credits={release.credits} />}
        </EditorialSection>
      )}
    </ReleaseThemeScope>
  );
}
