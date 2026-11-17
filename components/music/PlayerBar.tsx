'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ListeningLinksInline } from '@/components/releases/ListeningLinksInline';
import { AudioVisualizer } from './AudioVisualizer';
import {
  CloseIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from './PlayerIcons';
import type { PlayerStatus } from './player-state';
import { PlayerProgress } from './PlayerProgress';
import { usePlayback, usePlayerActions } from './PlayerProvider';

const SKIP_SECONDS = 10;

const STATUS_ANNOUNCEMENTS: Record<PlayerStatus, string> = {
  idle: '',
  loading: 'Yükleniyor',
  playing: 'Çalıyor',
  paused: 'Duraklatıldı',
  ended: 'Önizleme bitti',
  error: 'Önizleme yüklenemedi',
};

function ControlButton({
  label,
  onClick,
  className = '',
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center text-ks-muted transition-colors duration-200 hover:text-ks-fg ${className}`}
    >
      {children}
    </button>
  );
}

export function PlayerBar() {
  const { track, status, hasNext, hasPrevious } = usePlayback();
  const actions = usePlayerActions();
  if (!track) return null;

  const isPlaying = status === 'playing' || status === 'loading';
  const isFinished = status === 'ended' && !hasNext;

  return (
    <section
      id="audio-player"
      aria-label="Önizleme oynatıcısı"
      className="animate-fade-up fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 sm:bottom-6"
    >
      <div className="flex flex-col gap-2 rounded-sm border border-ks-border-strong bg-ks-bg/95 p-3 shadow-lg sm:p-4">
        <div className="flex items-center gap-3">
          <Link href={track.href} className="relative h-11 w-11 shrink-0 overflow-hidden border border-ks-border" tabIndex={-1} aria-hidden="true">
            <Image src={track.artworkSrc} alt="" fill sizes="44px" className="object-cover" />
          </Link>

          <div className="flex min-w-0 flex-1 flex-col">
            <Link href={track.href} className="truncate text-sm font-medium text-ks-fg hover:underline">
              {track.title}
            </Link>
            <span className="truncate text-xs text-ks-subtle">
              {track.releaseTitle} · {status === 'loading' ? 'Yükleniyor…' : 'Önizleme'}
            </span>
          </div>

          <AudioVisualizer isPlaying={status === 'playing'} barCount={10} className="hidden md:flex" />

          <div className="flex shrink-0 items-center">
            {hasPrevious && (
              <ControlButton label="Önceki parça" onClick={actions.previous} className="hidden sm:inline-flex">
                <PreviousIcon size={14} />
              </ControlButton>
            )}
            <ControlButton label={`${SKIP_SECONDS} saniye geri`} onClick={() => actions.skipBy(-SKIP_SECONDS)} className="hidden sm:inline-flex">
              <SkipBackIcon size={18} />
            </ControlButton>
            <button
              type="button"
              onClick={actions.toggle}
              aria-label={isPlaying ? `Duraklat: ${track.title}` : `Çal: ${track.title}`}
              className="mx-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ks-fg text-ks-bg transition-transform duration-200 hover:scale-105"
            >
              {isPlaying ? <PauseIcon size={14} /> : <PlayIcon size={14} className="translate-x-px" />}
            </button>
            <ControlButton label={`${SKIP_SECONDS} saniye ileri`} onClick={() => actions.skipBy(SKIP_SECONDS)} className="hidden sm:inline-flex">
              <SkipForwardIcon size={18} />
            </ControlButton>
            {hasNext && (
              <ControlButton label="Sonraki parça" onClick={actions.next}>
                <NextIcon size={14} />
              </ControlButton>
            )}
            <ControlButton label="Oynatıcıyı kapat" onClick={actions.close}>
              <CloseIcon size={14} />
            </ControlButton>
          </div>
        </div>

        <PlayerProgress playableSeconds={track.preview.playableSeconds} trackTitle={track.title} />

        {status === 'error' && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ks-border pt-2 text-xs text-ks-muted">
            Önizleme yüklenemedi. Bağlantını kontrol edip yeniden dene.
            <button type="button" onClick={actions.retry} className="font-medium text-ks-fg underline underline-offset-4">
              Yeniden dene
            </button>
          </p>
        )}

        {isFinished && <ListeningLinksInline links={track.links} />}

        <p className="sr-only" aria-live="polite">
          {STATUS_ANNOUNCEMENTS[status]}
          {status === 'playing' ? `: ${track.title}` : ''}
        </p>
      </div>
    </section>
  );
}
