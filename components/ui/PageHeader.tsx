import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

/** Standard header for secondary pages (music, story, press, contact). */
export function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <header className="ks-container mb-16 pt-28 md:mb-24 md:pt-32">
      <div className="flex flex-col gap-4 border-b border-ks-border pb-10">
        <p className="text-label m-0 text-ks-subtle">{eyebrow}</p>
        <h1 className="m-0 text-display-lg font-normal text-ks-fg">{title}</h1>
        {children}
      </div>
    </header>
  );
}
