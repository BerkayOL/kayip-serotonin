import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { artist } from '@/data/artist';
import { generatePageMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = generatePageMetadata({
  title: 'İletişim',
  description: 'Kayıp Serotonin ile basın, iş birliği ve lisans talepleri için iletişim.',
  path: '/contact',
});

const TOPICS = ['Basın ve röportaj talepleri', 'Playlist ve yayın önerileri', 'İş birliği ve lisans soruları'] as const;

const COLLABORATION_SUBJECT = encodeURIComponent('İş birliği talebi');

export default function ContactPage() {
  return (
    <div className="pb-24">
      <JsonLd data={[breadcrumbSchema([{ name: 'İletişim', path: '/contact' }])]} />
      <PageHeader eyebrow="Bağlantı" title="İletişim">
        <p className="m-0 max-w-[60ch] text-base text-ks-muted">Bize en kolay e-postayla ulaşabilirsin.</p>
      </PageHeader>

      <EditorialSection id="email" label="E-posta">
        <div className="flex flex-col gap-6">
          <a
            href={`mailto:${artist.email}`}
            className="w-fit break-all font-display text-[clamp(1.5rem,4vw,3rem)] leading-tight text-ks-fg underline-offset-8 hover:underline"
          >
            {artist.email}
          </a>
          <a href={`mailto:${artist.email}?subject=${COLLABORATION_SUBJECT}`} className="ks-btn ks-btn-primary min-h-11 w-fit">
            İş birliği için yaz
          </a>
        </div>
      </EditorialSection>

      <EditorialSection id="topics" label="Yazabileceğin konular">
        <ul className="m-0 list-none border-t border-ks-border p-0">
          {TOPICS.map((topic) => (
            <li key={topic} className="border-b border-ks-border py-4 text-base text-ks-muted">
              {topic}
            </li>
          ))}
        </ul>
      </EditorialSection>
    </div>
  );
}
