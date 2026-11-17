'use client';

import type { PlayableTrack } from '@/types';
import { PauseIcon, PlayIcon } from './PlayerIcons';
import { usePlayback, usePlayerActions } from './PlayerProvider';

type PlayButtonVariant = 'icon' | 'primary' | 'outline';

interface PlayButtonProps {
  queue: readonly PlayableTrack[];
  startAt?: number;
  /** What is played, for assistive technology, e.g. a track title. */
  subject: string;
  /** Visible text. Required for the text variants. */
  label?: string;
  /** Treat the whole queue as one unit, e.g. an album button. */
  matchQueue?: boolean;
  variant?: PlayButtonVariant;
  className?: string;
}

const variantClasses: Record<PlayButtonVariant, string> = {
  icon: 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ks-border-strong text-ks-fg transition-colors duration-200 hover:border-ks-fg hover:bg-ks-fg hover:text-ks-bg data-[playing=true]:border-ks-fg data-[playing=true]:bg-ks-fg data-[playing=true]:text-ks-bg',
  primary: 'ks-btn ks-btn-primary min-h-11 justify-center',
  outline: 'ks-btn ks-btn-outline min-h-11 justify-center',
};

export function PlayButton({
  queue,
  startAt = 0,
  subject,
  label,
  matchQueue = false,
  variant = 'icon',
  className = '',
}: PlayButtonProps) {
  const { track, status, hasNext } = usePlayback();
  const actions = usePlayerActions();
  const target = queue[startAt];
  if (!target) return null;

  const isActive =
    track !== undefined && (matchQueue ? queue.some((item) => item.id === track.id) : track.id === target.id);
  const isPlaying = isActive && (status === 'playing' || status === 'loading');
  // An album button whose queue has finished starts the album again.
  const queueFinished = matchQueue && status === 'ended' && !hasNext;
  const handleClick = () =>
    isActive && !queueFinished ? actions.toggle() : actions.playQueue(queue, startAt);
  const Icon = isPlaying ? PauseIcon : PlayIcon;

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={`${isPlaying ? 'Duraklat' : 'Önizlemeyi çal'}: ${subject}`}
        data-playing={isPlaying}
        className={`${variantClasses.icon} ${className}`}
      >
        <Icon size={14} className={isPlaying ? '' : 'translate-x-px'} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      data-playing={isPlaying}
      className={`${variantClasses[variant]} ${className}`}
    >
      <Icon size={12} />
      <span>{isPlaying ? 'Duraklat' : label}</span>
      <span className="sr-only">: {subject}</span>
    </button>
  );
}
