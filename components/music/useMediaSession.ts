'use client';

import { useEffect } from 'react';
import { artist } from '@/data/artist';
import type { PlayableTrack } from '@/types';
import type { PlaybackInfo, PlayerActions } from './PlayerProvider';

const SKIP_SECONDS = 10;

/** Updates the lock-screen scrubber, e.g. right after a seek. */
export function updatePositionState(track: PlayableTrack, position: number) {
  if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
  const duration = track.preview.playableSeconds;
  try {
    navigator.mediaSession.setPositionState({ duration, position: Math.min(position, duration), playbackRate: 1 });
  } catch {
    // Some browsers reject transient states during track changes.
  }
}

/**
 * Connects the player to the operating system's media controls (lock screen,
 * notification shade, hardware media keys). No-op where unsupported.
 */
export function useMediaSession(playback: PlaybackInfo, currentTime: number, actions: PlayerActions) {
  const { track, status, hasNext, hasPrevious } = playback;

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const session = navigator.mediaSession;

    if (!track) {
      session.metadata = null;
      session.playbackState = 'none';
      return;
    }

    session.metadata = new MediaMetadata({
      title: track.title,
      artist: artist.name,
      album: track.releaseTitle,
      artwork: [{ src: track.artworkSrc }],
    });

    const inQueue = hasNext || hasPrevious;
    const handlers: [MediaSessionAction, MediaSessionActionHandler | null][] = [
      ['play', actions.play],
      ['pause', actions.pause],
      // With a queue, iOS shows ±10 s instead of previous/next when seek
      // handlers exist; keep track navigation on the lock screen.
      ['seekbackward', inQueue ? null : () => actions.skipBy(-SKIP_SECONDS)],
      ['seekforward', inQueue ? null : () => actions.skipBy(SKIP_SECONDS)],
      ['seekto', (details) => actions.seek(details.seekTime ?? 0)],
      ['previoustrack', hasPrevious ? actions.previous : null],
      ['nexttrack', hasNext ? actions.next : null],
    ];

    for (const [action, handler] of handlers) {
      try {
        session.setActionHandler(action, handler);
      } catch {
        // The browser does not support this action; the others still work.
      }
    }

    return () => {
      for (const [action] of handlers) {
        try {
          session.setActionHandler(action, null);
        } catch {
          // Unsupported action, nothing to clear.
        }
      }
    };
  }, [track, hasNext, hasPrevious, actions]);

  useEffect(() => {
    if (!('mediaSession' in navigator) || !track) return;
    navigator.mediaSession.playbackState = status === 'playing' || status === 'loading' ? 'playing' : 'paused';
  }, [track, status]);

  // Position is refreshed on state changes, not on every time update.
  const positionKey = `${track?.id}:${status}`;
  useEffect(() => {
    if (track) updatePositionState(track, currentTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- see positionKey
  }, [positionKey]);
}
