import type { CSSProperties, ReactNode } from 'react';
import type { Release } from '@/types';

type ThemeVariables = CSSProperties & Record<'--release-accent' | '--release-accent-text', string>;

/** Applies a release's artwork-derived accent to everything inside it. */
export function ReleaseThemeScope({
  release,
  className,
  children,
}: {
  release: Release;
  className?: string;
  children: ReactNode;
}) {
  const style: ThemeVariables | undefined = release.theme
    ? { '--release-accent': release.theme.accent, '--release-accent-text': release.theme.accentText }
    : undefined;

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
}
