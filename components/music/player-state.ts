import type { PlayableTrack } from '@/types';

export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error';

export interface PlayerState {
  queue: readonly PlayableTrack[];
  index: number;
  status: PlayerStatus;
  currentTime: number;
}

export type PlayerEvent =
  | { type: 'load'; queue: readonly PlayableTrack[]; index: number }
  | { type: 'waiting' }
  | { type: 'playing' }
  | { type: 'paused' }
  | { type: 'time'; seconds: number }
  | { type: 'previewEnded' }
  | { type: 'failed' }
  | { type: 'close' };

export const initialPlayerState: PlayerState = {
  queue: [],
  index: 0,
  status: 'idle',
  currentTime: 0,
};

export function currentTrack(state: PlayerState): PlayableTrack | undefined {
  return state.queue[state.index];
}

export function hasNextTrack(state: PlayerState): boolean {
  return state.index < state.queue.length - 1;
}

export function hasPreviousTrack(state: PlayerState): boolean {
  return state.index > 0;
}

/** Clamps a position to the part of the track visitors are allowed to hear. */
export function clampToPreview(state: PlayerState, seconds: number): number {
  const limit = currentTrack(state)?.preview.playableSeconds ?? 0;
  return Math.min(Math.max(seconds, 0), limit);
}

export function playerReducer(state: PlayerState, event: PlayerEvent): PlayerState {
  switch (event.type) {
    case 'load': {
      if (!event.queue[event.index]) return state;
      return { queue: event.queue, index: event.index, status: 'loading', currentTime: 0 };
    }
    case 'waiting':
      return state.status === 'idle' ? state : { ...state, status: 'loading' };
    case 'playing':
      return state.status === 'idle' ? state : { ...state, status: 'playing' };
    case 'paused':
      // A pause fired by the preview cut-off must not hide the "ended" state.
      return state.status === 'idle' || state.status === 'ended' || state.status === 'error'
        ? state
        : { ...state, status: 'paused' };
    case 'time': {
      if (state.status === 'idle') return state;
      const currentTime = clampToPreview(state, event.seconds);
      // Scrubbing back into an ended preview makes it resumable again.
      const rewound = state.status === 'ended' && currentTime < clampToPreview(state, Infinity);
      return { ...state, currentTime, status: rewound ? 'paused' : state.status };
    }
    case 'previewEnded':
      return state.status === 'idle' ? state : { ...state, status: 'ended', currentTime: clampToPreview(state, Infinity) };
    case 'failed':
      return state.status === 'idle' ? state : { ...state, status: 'error' };
    case 'close':
      return initialPlayerState;
  }
}
