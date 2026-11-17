import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  clampToPreview,
  currentTrack,
  hasNextTrack,
  hasPreviousTrack,
  initialPlayerState,
  playerReducer,
  type PlayerEvent,
  type PlayerState,
} from '@/components/music/player-state';
import type { PlayableTrack } from '@/types';

function track(id: string, playableSeconds = 30): PlayableTrack {
  return {
    id,
    title: id,
    releaseTitle: 'Test',
    artworkSrc: '/artwork/test.jpg',
    href: `/releases/test/${id}`,
    preview: { src: `/audio/${id}.m4a`, playableSeconds },
    links: {},
  };
}

const queue = [track('a'), track('b'), track('c')];

function run(...events: PlayerEvent[]): PlayerState {
  return events.reduce(playerReducer, initialPlayerState);
}

describe('playerReducer', () => {
  it('loads a queue at the requested track', () => {
    const state = run({ type: 'load', queue, index: 1 });
    assert.equal(currentTrack(state)?.id, 'b');
    assert.equal(state.status, 'loading');
    assert.equal(hasPreviousTrack(state), true);
    assert.equal(hasNextTrack(state), true);
  });

  it('ignores a load pointing outside the queue', () => {
    assert.equal(run({ type: 'load', queue, index: 9 }), initialPlayerState);
  });

  it('moves through loading, playing and paused', () => {
    const state = run({ type: 'load', queue, index: 0 }, { type: 'playing' });
    assert.equal(state.status, 'playing');
    assert.equal(playerReducer(state, { type: 'paused' }).status, 'paused');
    assert.equal(playerReducer(state, { type: 'waiting' }).status, 'loading');
  });

  it('keeps time inside the preview window', () => {
    const state = run({ type: 'load', queue, index: 0 }, { type: 'time', seconds: 95 });
    assert.equal(state.currentTime, 30);
    assert.equal(clampToPreview(state, -4), 0);
  });

  it('keeps the ended state when the cut-off pause arrives', () => {
    const state = run(
      { type: 'load', queue, index: 2 },
      { type: 'playing' },
      { type: 'previewEnded' },
      { type: 'paused' },
    );
    assert.equal(state.status, 'ended');
    assert.equal(state.currentTime, 30);
  });

  it('makes an ended preview resumable after scrubbing back', () => {
    const ended = run({ type: 'load', queue, index: 0 }, { type: 'previewEnded' });
    assert.equal(playerReducer(ended, { type: 'time', seconds: 30 }).status, 'ended');
    const rewound = playerReducer(ended, { type: 'time', seconds: 12 });
    assert.equal(rewound.status, 'paused');
    assert.equal(rewound.currentTime, 12);
  });

  it('reports errors and resets on close', () => {
    const failed = run({ type: 'load', queue, index: 0 }, { type: 'failed' });
    assert.equal(failed.status, 'error');
    assert.equal(playerReducer(failed, { type: 'paused' }).status, 'error');
    assert.deepEqual(playerReducer(failed, { type: 'close' }), initialPlayerState);
  });

  it('ignores media events while idle', () => {
    for (const event of [{ type: 'playing' }, { type: 'time', seconds: 3 }, { type: 'failed' }] as const) {
      assert.equal(playerReducer(initialPlayerState, event), initialPlayerState);
    }
  });
});
