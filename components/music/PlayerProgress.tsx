'use client';

import { formatDuration, formatDurationLong } from '@/lib/format';
import { usePlaybackProgress, usePlayerActions } from './PlayerProvider';

interface PlayerProgressProps {
  playableSeconds: number;
  trackTitle: string;
}

export function PlayerProgress({ playableSeconds, trackTitle }: PlayerProgressProps) {
  const currentTime = usePlaybackProgress();
  const { seek } = usePlayerActions();

  return (
    <div className="flex items-center gap-3">
      <span className="w-9 text-right font-mono text-[0.6875rem] tabular-nums text-ks-subtle" aria-hidden="true">
        {formatDuration(currentTime)}
      </span>
      <input
        type="range"
        min={0}
        max={playableSeconds}
        step={1}
        value={Math.floor(currentTime)}
        onChange={(event) => seek(Number(event.target.value))}
        aria-label={`Önizleme konumu: ${trackTitle}`}
        aria-valuetext={`${formatDurationLong(currentTime)} / ${formatDurationLong(playableSeconds)}`}
        className="ks-range flex-1"
      />
      <span className="w-9 font-mono text-[0.6875rem] tabular-nums text-ks-subtle" aria-hidden="true">
        {formatDuration(playableSeconds)}
      </span>
    </div>
  );
}
