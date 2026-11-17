import type { Metadata } from 'next';
import { DiscographyEntry } from '@/components/releases/DiscographyEntry';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHeader } from '@/components/ui/PageHeader';
import { releases } from '@/data/releases';
import { generatePageMetadata } from '@/lib/metadata';
import { hasTrackPages, releaseTypeLabel } from '@/lib/releases';
import { albumSchema, breadcrumbSchema, musicGroupSchema } from '@/lib/structured-data';
import type { ReleaseType } from '@/types';

export const metadata: Metadata = generatePageMetadata({
  title: 'Müzik',
  description: `Kayıp Serotonin diskografisi: ${releases
    .map((release) => `${release.title} (${releaseTypeLabel(release.type)})`)
    .join(', ')}.`,
  path: '/music',
});

const SECTIONS: { type: ReleaseType; heading: string }[] = [
  { type: 'album', heading: 'Albümler' },
  { type: 'ep', heading: "EP'ler" },
  { type: 'single', heading: "Single'lar" },
];

export default function MusicPage() {
  const sections = SECTIONS.map((section) => ({
    ...section,
    releases: releases.filter((release) => release.type === section.type),
  })).filter((section) => section.releases.length > 0);

  return (
    <div className="pb-24">
      <JsonLd
        data={[
          musicGroupSchema(),
          ...releases.filter(hasTrackPages).map(albumSchema),
          breadcrumbSchema([{ name: 'Müzik', path: '/music' }]),
        ]}
      />
      <PageHeader eyebrow="Diskografi" title="Müzik" />

      <div className="ks-container flex flex-col gap-20">
        {sections.map((section, sectionIndex) => (
          <section key={section.type} aria-labelledby={`${section.type}-heading`} className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-16">
            <h2 id={`${section.type}-heading`} className="text-label m-0 text-ks-subtle md:col-span-3">
              {section.heading}
            </h2>
            <div className="md:col-span-9">
              {section.releases.map((release, index) => (
                <DiscographyEntry key={release.slug} release={release} priority={sectionIndex === 0 && index === 0} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
