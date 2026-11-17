import { formatDuration, formatDurationLong } from '@/lib/format';

/** "2:36" on screen, "2 dakika 36 saniye" for screen readers. */
export function Duration({ seconds, className = '' }: { seconds: number; className?: string }) {
  return (
    <span className={className}>
      <span aria-hidden="true" className="tabular-nums">
        {formatDuration(seconds)}
      </span>
      <span className="sr-only">{formatDurationLong(seconds)}</span>
    </span>
  );
}
