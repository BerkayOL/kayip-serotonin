import type { PlayableTrack } from '@/types';
import {
  clampToPreview,
  currentTrack,
  hasNextTrack,
  hasPreviousTrack,
  initialPlayerState,
  playerReducer,
  type PlayerEvent,
  type PlayerState,
} from './player-state';

/** The parts of HTMLAudioElement the controller uses (a fake in tests). */
export interface AudioLike {
  readonly paused: boolean;
  currentTime: number;
  readonly duration: number;
  volume: number;
  src: string;
  play(): Promise<void>;
  pause(): void;
  load(): void;
  getAttribute(name: 'src'): string | null;
  removeAttribute(name: 'src'): void;
}

/** Last seconds of a capped full-length file fade out instead of cutting. */
const CAP_FADE_SECONDS = 2.5;
/** Containers may report a few ms more than the clip (AAC priming). */
const DURATION_TOLERANCE_SECONDS = 0.5;

export interface PlaybackController {
  getState(): PlayerState;
  // Visitor actions
  playQueue(queue: readonly PlayableTrack[], index: number): void;
  play(): void;
  pause(): void;
  toggle(): void;
  seek(seconds: number): void;
  skipBy(seconds: number): void;
  next(): void;
  previous(): void;
  retry(): void;
  close(): void;
  // Media element events
  onPlaying(): void;
  onPause(): void;
  onWaiting(): void;
  onTimeUpdate(): void;
  onEnded(): void;
  onError(): void;
}

interface ControllerOptions {
  onStateChange: (state: PlayerState) => void;
  onSeek?: (track: PlayableTrack, seconds: number) => void;
}

/**
 * Deterministic playback logic for one audio element. State is updated
 * synchronously, so rapid clicks and OS media keys always see the latest
 * state. Playback only ever starts from a visitor action or from
 * auto-advancing a queue the visitor started.
 */
export function createPlaybackController(audio: AudioLike, options: ControllerOptions): PlaybackController {
  let state = initialPlayerState;
  /** Increments per loaded source; stale play() results are ignored. */
  let loadId = 0;
  /** Load whose preview already finished (guards double end events). */
  let finishedLoadId = -1;
  /** The visitor wants sound: only then does a finished preview advance. */
  let wantsPlayback = false;

  const send = (event: PlayerEvent) => {
    const next = playerReducer(state, event);
    if (next !== state) {
      state = next;
      options.onStateChange(state);
    }
  };

  const startPlayback = () => {
    const id = loadId;
    audio.play().catch((error: unknown) => {
      if (id !== loadId) return; // superseded by a newer source
      if (error instanceof DOMException && error.name === 'AbortError') return;
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        wantsPlayback = false;
        send({ type: 'paused' });
        return;
      }
      send({ type: 'failed' });
    });
  };

  const playQueue = (queue: readonly PlayableTrack[], index: number) => {
    const track = queue[index];
    if (!track) return;
    loadId += 1;
    wantsPlayback = true;
    send({ type: 'load', queue, index });
    audio.src = track.preview.src;
    audio.volume = 1;
    startPlayback();
  };

  const isCapped = (track: PlayableTrack) =>
    track.preview.playableSeconds < audio.duration - DURATION_TOLERANCE_SECONDS;

  const finishPreview = () => {
    if (finishedLoadId === loadId) return;
    finishedLoadId = loadId;
    audio.pause();
    send({ type: 'previewEnded' });
    if (wantsPlayback && hasNextTrack(state)) playQueue(state.queue, state.index + 1);
    else wantsPlayback = false;
  };

  const seek = (seconds: number) => {
    const track = currentTrack(state);
    if (!track) return;
    const target = clampToPreview(state, seconds);
    audio.currentTime = target;
    if (target < track.preview.playableSeconds) finishedLoadId = -1;
    send({ type: 'time', seconds: target });
    options.onSeek?.(track, target);
  };

  const play = () => {
    if (state.status === 'idle') return;
    if (state.status === 'ended' || state.status === 'error') {
      playQueue(state.queue, state.index);
      return;
    }
    if (!audio.paused) return;
    wantsPlayback = true;
    send({ type: 'waiting' }); // immediate feedback until `playing` arrives
    startPlayback();
  };

  const pause = () => {
    wantsPlayback = false;
    const wasPaused = audio.paused;
    audio.pause();
    // A paused element fires no `pause` event; leave `loading` explicitly.
    if (wasPaused) send({ type: 'paused' });
  };

  return {
    getState: () => state,
    playQueue,
    play,
    pause,
    toggle: () => {
      const restartable = state.status === 'ended' || state.status === 'error';
      if (audio.paused || restartable) play();
      else pause();
    },
    seek,
    skipBy: (seconds) => seek(audio.currentTime + seconds),
    next: () => {
      if (hasNextTrack(state)) playQueue(state.queue, state.index + 1);
    },
    previous: () => {
      if (hasPreviousTrack(state)) playQueue(state.queue, state.index - 1);
      else seek(0);
    },
    retry: () => playQueue(state.queue, state.index),
    close: () => {
      loadId += 1;
      wantsPlayback = false;
      audio.pause();
      audio.removeAttribute('src');
      audio.load(); // releases the connection and decoded buffers
      send({ type: 'close' });
    },

    onPlaying: () => send({ type: 'playing' }),
    onPause: () => send({ type: 'paused' }),
    onWaiting: () => {
      if (!audio.paused) send({ type: 'waiting' });
    },
    onTimeUpdate: () => {
      const track = currentTrack(state);
      if (!track) return;
      const capped = isCapped(track);
      const remaining = track.preview.playableSeconds - audio.currentTime;
      // Clips end through `ended`; only a capped full-length file is cut here.
      if (capped && remaining <= 0) {
        finishPreview();
        return;
      }
      // Fade before the cap, full volume elsewhere (also after scrubbing back).
      // iOS ignores `volume`, so there the cap cuts without the fade.
      const volume = capped && remaining < CAP_FADE_SECONDS ? Math.max(0, remaining / CAP_FADE_SECONDS) : 1;
      if (audio.volume !== volume) audio.volume = volume;
      send({ type: 'time', seconds: audio.currentTime });
    },
    onEnded: finishPreview,
    onError: () => {
      // Clearing the source on close reports an error for the empty src.
      if (audio.getAttribute('src')) send({ type: 'failed' });
    },
  };
}
