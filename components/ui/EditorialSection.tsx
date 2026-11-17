import type { ReactNode } from 'react';

interface EditorialSectionProps {
  id: string;
  /** Short section label, rendered as the section heading. */
  label: string;
  /** Optional supporting content under the label (sticky on desktop). */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** The site's editorial rhythm: a narrow label column beside the content. */
export function EditorialSection({ id, label, aside, children, className = '' }: EditorialSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`ks-section border-t border-ks-border ${className}`}>
      <div className="ks-container grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-3">
          <div className="flex flex-col gap-4 md:sticky md:top-28">
            <h2 id={headingId} className="text-label m-0 text-ks-subtle">
              {label}
            </h2>
            {aside}
          </div>
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
