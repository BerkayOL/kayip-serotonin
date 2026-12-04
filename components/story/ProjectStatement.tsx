import Link from 'next/link';
import { EditorialSection } from '@/components/ui/EditorialSection';
import { artist } from '@/data/artist';

export function ProjectStatement() {
  return (
    <EditorialSection id="statement" label="Proje hakkında">
      <div className="flex flex-col gap-8">
        <p className="m-0 font-display text-display-md leading-snug text-ks-fg">
          Teknoloji ve insan duygusu arasındaki çizgide;
          <br />
          yarım kalan aşkların, kaybolan hislerin sesi.
        </p>
        <p className="m-0 max-w-[62ch] text-base leading-relaxed text-ks-muted md:text-lg">{artist.description}</p>
        <Link href="/story" className="group inline-flex w-fit min-h-11 items-center gap-3">
          <span className="text-label text-ks-muted transition-colors duration-200 group-hover:text-ks-fg">Hikâye</span>
          <span className="text-ks-accent-text transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </EditorialSection>
  );
}
