import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { ReleaseTimeline } from '@/components/story/ReleaseTimeline';
import { PageHeader } from '@/components/ui/PageHeader';
import { artist } from '@/data/artist';
import { featuredRelease, firstSingle } from '@/data/releases';
import { releaseTypeLabel } from '@/lib/releases';
import { generatePageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, musicGroupSchema } from '@/lib/structured-data';

export const metadata: Metadata = generatePageMetadata({
  title: 'Hikâye',
  description:
    'Kayıp Serotonin — Berkay Ay ve Halim Parlak tarafından kurulan bağımsız müzik projesinin hikâyesi ve yayınları.',
  path: '/story',
});

const CHAPTERS = [
  {
    label: '01 — Arayış ve duygu',
    text: 'Hayatın koşturmacası ve dijitalleşen dünyada en çok unuttuğumuz şey derin duygularımız. Kayıp Serotonin, özellikle kalp kırıklıklarını, aşk acılarını ve içimizde çözülmemiş düğümleri melankolik ama güçlü bir müzikal dile döker. Amacımız sadece dinlenen değil, dinleyenin kendi hikâyesinden bir parça bulduğu samimi bir atmosfer yaratmaktır.',
  },
  {
    label: '02 — Teknoloji ile insan dokunuşunun kesişimi',
    text: 'Modern çağın sunduğu yeni nesil üretim olanaklarını ve dijital ses estetiğini, insanın en saf acısıyla harmanlıyoruz. Teknoloji bizim için bir amaç değil; göğsümüzdeki sıkışmayı, gece geç saatlerde zihnimize üşüşen hatıraları notalara ve frekanslara dönüştüren bir tuvaldir.',
  },
  {
    label: '03 — Yolculuk',
    text: `İlk single “${firstSingle.title}” ile başlayan yolculuk, ${featuredRelease.tracks.length} parçalık ${releaseTypeLabel(featuredRelease.type).toLocaleLowerCase('tr-TR')} “${featuredRelease.title}” ile devam ediyor.`,
  },
] as const;

export default function StoryPage() {
  return (
    <div className="pb-24">
      <JsonLd data={[musicGroupSchema(), breadcrumbSchema([{ name: 'Hikâye', path: '/story' }])]} />
      <PageHeader eyebrow="Manifesto ve kökenler" title="Hikâye" />

      <div className="ks-container grid grid-cols-1 gap-16 md:grid-cols-12">
        <aside className="md:col-span-3">
          <dl className="m-0 flex flex-col gap-8 md:sticky md:top-28">
            <div className="flex flex-col gap-2">
              <dt className="text-label text-ks-subtle">Oluşum</dt>
              <dd className="m-0 font-display text-lg text-ks-fg">{artist.name}</dd>
            </div>
            <div className="flex flex-col gap-2">
              <dt className="text-label text-ks-subtle">Kurucular</dt>
              {artist.members.map((member) => (
                <dd key={member} className="m-0 text-base font-medium text-ks-fg">
                  {member}
                </dd>
              ))}
            </div>
          </dl>
        </aside>

        <div className="flex flex-col gap-14 md:col-span-9 lg:col-span-8">
          <div className="flex flex-col gap-6">
            <p className="m-0 font-display text-display-md leading-tight text-ks-fg">
              “Duygusal bir iz bırakmak, aşkın ve ayrılığın bıraktığı boşluğu sesle doldurmak için buradayız.”
            </p>
            <p className="m-0 text-lg leading-relaxed text-ks-muted md:text-xl">{artist.description}</p>
          </div>

          <div className="ks-rule" aria-hidden="true" />

          {CHAPTERS.map((chapter) => (
            <section key={chapter.label} className="flex flex-col gap-3">
              <h2 className="text-label m-0 text-ks-subtle">{chapter.label}</h2>
              <p className="m-0 text-base leading-relaxed text-ks-muted md:text-lg">{chapter.text}</p>
            </section>
          ))}

          <section aria-labelledby="timeline-heading" className="flex flex-col gap-8 border-t border-ks-border pt-12">
            <h2 id="timeline-heading" className="text-label m-0 text-ks-subtle">
              Yayınlar
            </h2>
            <ReleaseTimeline />
          </section>
        </div>
      </div>
    </div>
  );
}
