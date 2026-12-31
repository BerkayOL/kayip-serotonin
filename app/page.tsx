import type { Metadata } from 'next';
import { AlbumHero } from '@/components/home/AlbumHero';
import { ReleaseFeature } from '@/components/releases/ReleaseFeature';
import { ReleaseNotes } from '@/components/releases/ReleaseNotes';
import { ReleaseThemeScope } from '@/components/releases/ReleaseThemeScope';
import { Tracklist } from '@/components/releases/Tracklist';
import { JsonLd } from '@/components/seo/JsonLd';
import { SocialFollow } from '@/components/social/SocialFollow';
import { ProjectStatement } from '@/components/story/ProjectStatement';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { featuredRelease, firstSingle, relatedReleases } from '@/data/releases';
import { generatePageMetadata } from '@/lib/metadata';
import { toPlayableQueue } from '@/lib/releases';
import { albumSchema, musicGroupSchema, webSiteSchema } from '@/lib/structured-data';

export const metadata: Metadata = generatePageMetadata();

export default function HomePage() {
  const release = featuredRelease;
  const previewSeconds = toPlayableQueue(release)[0]?.preview.playableSeconds;

  return (
    <>
      <JsonLd data={[webSiteSchema(), musicGroupSchema(), albumSchema(release)]} />
      <ReleaseThemeScope release={release}>
        <AlbumHero release={release} />
        <EditorialSection
          id="tracks"
          label="Parçalar"
          aside={
            previewSeconds && (
              <p className="m-0 text-sm leading-relaxed text-ks-muted">Her parçadan {previewSeconds} saniyelik bir önizleme.</p>
            )
          }
        >
          <Tracklist release={release} />
        </EditorialSection>
        <ReleaseNotes release={release} skipParagraphs={1} />
      </ReleaseThemeScope>
      {relatedReleases(release).map((related) => (
        <ReleaseFeature key={related.slug} id={`related-${related.slug}`} release={related} label="Başka bir hâl" />
      ))}
      <ReleaseFeature id="first-single" release={firstSingle} label="İlk single" />
      <ProjectStatement />
      <SocialFollow />
    </>
  );
}
