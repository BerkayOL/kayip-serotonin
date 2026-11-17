'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import type { PlayableTrack } from '@/types';
import {
  clampToPreview,
  currentTrack,
  hasNextTrack,
  hasPreviousTrack,
  initialPlayerState,
  playerReducer,
  type PlayerStatus,
} from './player-state';
import { updatePositionState, useMediaSession } from './useMediaSession';

/** Last seconds of a capped full-length file fade out instead of cutting. */
const CAP_FADE_SECONDS = 2.5;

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

function playbackErrorEvent(error: unknown) {
  // AbortError: a newer src replaced this one. NotAllowedError: the browser
  // blocked playback; the visitor can press play again.
  if (error instanceof DOMException && error.name === 'AbortError') return null;
  if (error instanceof DOMException && error.name === 'NotAllowedError') return { type: 'paused' } as const;
  return { type: 'failed' } as const;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(playerReducer, initialPlayerState);
  const audioRef = useRef<HTMLAudioElement>(null);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const startPlayback = useCallback((audio: HTMLAudioElement) => {
    audio.play().catch((error: unknown) => {
      const event = playbackErrorEvent(error);
      if (event) dispatch(event);
    });
  }, []);

  // Playback starts inside the click handler (not an effect) so mobile
  // browsers treat it as user-initiated. Nothing ever autoplays.
  const playQueue = useCallback(
    (queue: readonly PlayableTrack[], index: number) => {
      const audio = audioRef.current;
      const track = queue[index];
      if (!audio || !track) return;
      dispatch({ type: 'load', queue, index });
      audio.src = track.preview.src;
      audio.volume = 1;
      startPlayback(audio);
    },
    [startPlayback],
  );

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const target = clampToPreview(stateRef.current, seconds);
    audio.currentTime = target;
    dispatch({ type: 'time', seconds: target });
    const track = currentTrack(stateRef.current);
    if (track) updatePositionState(track, target);
  }, []);

  const actions = useMemo<PlayerActions>(() => {
    const restartCurrent = () => playQueue(stateRef.current.queue, stateRef.current.index);
    const isPlaying = () => stateRef.current.status === 'playing' || stateRef.current.status === 'loading';
    const play = () => {
      const audio = audioRef.current;
      const { status } = stateRef.current;
      if (!audio || status === 'idle' || isPlaying()) return;
      if (status === 'ended' || status === 'error') restartCurrent();
      else startPlayback(audio);
    };
    const pause = () => {
      if (isPlaying()) audioRef.current?.pause();
    };
    return {
      playQueue,
      seek,
      play,
      pause,
      toggle: () => (isPlaying() ? pause() : play()),
      skipBy: (seconds) => seek((audioRef.current?.currentTime ?? 0) + seconds),
      next: () => {
        if (hasNextTrack(stateRef.current)) playQueue(stateRef.current.queue, stateRef.current.index + 1);
      },
      previous: () => {
        if (hasPreviousTrack(stateRef.current)) playQueue(stateRef.current.queue, stateRef.current.index - 1);
        else seek(0);
      },
      retry: restartCurrent,
      close: () => {
        const audio = audioRef.current;
        if (audio) {
          audio.pause();
          audio.removeAttribute('src');
          audio.load(); // releases the network connection and decoded buffers
        }
        dispatch({ type: 'close' });
      },
    };
  }, [playQueue, seek, startPlayback]);

  useEffect(() => actions.close, [actions]);

  // Lets CSS keep focused content clear of the fixed player bar.
  const isOpen = state.queue.length > 0;
  useEffect(() => {
    const root = document.documentElement;
    if (isOpen) root.dataset.player = 'open';
    else delete root.dataset.player;
  }, [isOpen]);

  const finishPreview = () => {
    audioRef.current?.pause();
    dispatch({ type: 'previewEnded' });
    actions.next();
  };

  // Preview clips end through the `ended` event. Only a full-length file
  // (the released single) is cut here, so a preview never finishes twice.
  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    const track = currentTrack(state);
    if (!audio || !track) return;
    const limit = track.preview.playableSeconds;
    const isCapped = limit < audio.duration;
    const remaining = limit - audio.currentTime;
    if (isCapped && remaining <= 0) {
      finishPreview();
      return;
    }
    // Fade out the last seconds before the cap; full volume everywhere else
    // (so scrubbing back after the fade restores it). iOS ignores volume and
    // cuts without the fade.
    const volume = isCapped && remaining < CAP_FADE_SECONDS ? Math.max(0, remaining / CAP_FADE_SECONDS) : 1;
    if (audio.volume !== volume) audio.volume = volume;
    dispatch({ type: 'time', seconds: audio.currentTime });
  };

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
            onPlaying={() => dispatch({ type: 'playing' })}
            onPause={() => dispatch({ type: 'paused' })}
            onWaiting={() => dispatch({ type: 'waiting' })}
            onTimeUpdate={handleTimeUpdate}
            onEnded={finishPreview}
            onError={(event) => {
              // Clearing the src on close fires an error for the empty source.
              if (event.currentTarget.getAttribute('src')) dispatch({ type: 'failed' });
            }}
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
