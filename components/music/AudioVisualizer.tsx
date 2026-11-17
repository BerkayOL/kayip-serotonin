interface AudioVisualizerProps {
  isPlaying: boolean;
  barCount?: number;
  className?: string;
}

const STAGGER_RANGE_MS = 700;
const BASE_DURATION_MS = 600;
const DURATION_STEP_MS = 80;

/**
 * Decorative level bars driven purely by CSS (`.ks-viz-bar` in globals.css):
 * no JS work during playback, transform/opacity only. Bars pause via
 * animation-play-state and stop entirely under prefers-reduced-motion.
 */
export function AudioVisualizer({ isPlaying, barCount = 16, className = '' }: AudioVisualizerProps) {
  return (
    <div className={`flex h-5 select-none items-end gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: barCount }, (_, i) => (
        <div
          key={i}
          className="ks-viz-bar w-[3px] rounded-full"
          style={{
            backgroundColor: i % 3 === 0 ? 'var(--ks-accent)' : 'var(--ks-fg)',
            animationDelay: `${Math.round((i / Math.max(barCount - 1, 1)) * STAGGER_RANGE_MS)}ms`,
            animationDuration: `${BASE_DURATION_MS + (i % 4) * DURATION_STEP_MS}ms`,
            animationPlayState: isPlaying ? 'running' : 'paused',
          }}
        />
      ))}
    </div>
  );
}
