'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { PlayableTrack } from '@/types';
import { createPlaybackController, type PlaybackController } from './playback-controller';
import { initialPlayerState, type PlayerStatus } from './player-state';
import { updatePositionState, useMediaSession } from './useMediaSession';

export interface PlayerActions {
  playQueue: (queue: readonly PlayableTrack[], index: number) => void;
  toggle: () => void;
  /** Explicit play/pause, for OS media keys that must not toggle. */
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  skipBy: (seconds: number) => void;
  next: () => void;
  previous: () => void;
  retry: () => void;
  close: () => void;
}

export interface PlaybackInfo {
  track: PlayableTrack | undefined;
  status: PlayerStatus;
  hasNext: boolean;
  hasPrevious: boolean;
}

const ActionsContext = createContext<PlayerActions | null>(null);
const PlaybackContext = createContext<PlaybackInfo>({
  track: undefined,
  status: 'idle',
  hasNext: false,
  hasPrevious: false,
});
const ProgressContext = createContext(0);

/**
 * React shell around the playback controller (playback-controller.ts): owns
 * the single <audio> element and exposes state through three contexts, so
 * frequent time updates only re-render consumers of usePlaybackProgress().
 */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialPlayerState);
  const audioRef = useRef<HTMLAudioElement>(null);
  const controllerRef = useRef<PlaybackController | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    const controller = createPlaybackController(audioRef.current, {
      onStateChange: setState,
      onSeek: updatePositionState,
    });
    controllerRef.current = controller;
    return () => {
      controller.close();
      controllerRef.current = null;
    };
  }, []);

  // Stable callbacks; the controller always holds the current state.
  const actions = useMemo<PlayerActions>(
    () => ({
      playQueue: (queue, index) => controllerRef.current?.playQueue(queue, index),
      toggle: () => controllerRef.current?.toggle(),
      play: () => controllerRef.current?.play(),
      pause: () => controllerRef.current?.pause(),
      seek: (seconds) => controllerRef.current?.seek(seconds),
      skipBy: (seconds) => controllerRef.current?.skipBy(seconds),
      next: () => controllerRef.current?.next(),
      previous: () => controllerRef.current?.previous(),
      retry: () => controllerRef.current?.retry(),
      close: () => controllerRef.current?.close(),
    }),
    [],
  );

  // Lets CSS keep focused content clear of the fixed player bar.
  const isOpen = state.queue.length > 0;
  useEffect(() => {
    const root = document.documentElement;
    if (isOpen) root.dataset.player = 'open';
    else delete root.dataset.player;
  }, [isOpen]);

  // Rebuilt only when the track or status changes, not on every time update.
  const { queue, index, status } = state;
  const playback = useMemo<PlaybackInfo>(
    () => ({ track: queue[index], status, hasNext: index < queue.length - 1, hasPrevious: index > 0 }),
    [queue, index, status],
  );

  useMediaSession(playback, state.currentTime, actions);

  return (
    <ActionsContext.Provider value={actions}>
      <PlaybackContext.Provider value={playback}>
        <ProgressContext.Provider value={state.currentTime}>
          {children}
          <audio
            ref={audioRef}
            preload="none"
            onPlaying={() => controllerRef.current?.onPlaying()}
            onPause={() => controllerRef.current?.onPause()}
            onWaiting={() => controllerRef.current?.onWaiting()}
            onTimeUpdate={() => controllerRef.current?.onTimeUpdate()}
            onEnded={() => controllerRef.current?.onEnded()}
            onError={() => controllerRef.current?.onError()}
          />
        </ProgressContext.Provider>
      </PlaybackContext.Provider>
    </ActionsContext.Provider>
  );
}

export function usePlayerActions(): PlayerActions {
  const actions = useContext(ActionsContext);
  if (!actions) throw new Error('usePlayerActions must be used inside <PlayerProvider>.');
  return actions;
}

export function usePlayback(): PlaybackInfo {
  return useContext(PlaybackContext);
}

/** Current position in seconds. Updates several times a second while playing. */
export function usePlaybackProgress(): number {
  return useContext(ProgressContext);
}
