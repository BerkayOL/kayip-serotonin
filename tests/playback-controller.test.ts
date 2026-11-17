import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createPlaybackController, type AudioLike } from '@/components/music/playback-controller';
import type { PlayerState } from '@/components/music/player-state';
import type { PlayableTrack } from '@/types';

/** Minimal stand-in for HTMLAudioElement; the test fires media events itself. */
class FakeAudio implements AudioLike {
  paused = true;
  currentTime = 0;
  duration = Number.NaN;
  volume = 1;
  playCalls = 0;
  private srcAttribute: string | null = null;
  private pending: { resolve: () => void; reject: (error: unknown) => void }[] = [];

  get src() {
    return this.srcAttribute ?? '';
  }
  set src(value: string) {
    // Loading a new source aborts pending play() promises, like the real element.
    this.abortPending();
    this.srcAttribute = value;
    this.currentTime = 0;
    this.paused = true;
  }
  play() {
    this.playCalls += 1;
    this.paused = false;
    return new Promise<void>((resolve, reject) => this.pending.push({ resolve, reject }));
  }
  pause() {
    this.paused = true;
  }
  load() {}
  getAttribute() {
    return this.srcAttribute;
  }
  removeAttribute() {
    this.abortPending();
    this.srcAttribute = null;
  }
  rejectPlay(name: string) {
    this.paused = true;
    this.pending.shift()?.reject(new DOMException(name, name));
  }
  private abortPending() {
    this.pending.splice(0).forEach((p) => p.reject(new DOMException('aborted', 'AbortError')));
  }
}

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
const flush = () => new Promise((resolve) => setImmediate(resolve));

function setup() {
  const audio = new FakeAudio();
  const states: PlayerState[] = [];
  const controller = createPlaybackController(audio, { onStateChange: (state) => states.push(state) });
  return { audio, controller, states };
}

describe('playback controller', () => {
  it('starts only from an explicit action and plays a single source', () => {
    const { audio, controller } = setup();
    assert.equal(audio.playCalls, 0);
    controller.playQueue(queue, 0);
    assert.equal(audio.src, '/audio/a.m4a');
    assert.equal(audio.playCalls, 1);
    assert.equal(controller.getState().status, 'loading');
  });

  it('pauses when toggled before the `playing` event arrives (slow network)', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.toggle(); // second click during buffering
    assert.equal(audio.paused, true);
    assert.equal(audio.playCalls, 1);
    controller.onPause();
    assert.equal(controller.getState().status, 'paused');
  });

  it('never stays stuck in loading when paused', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.onPlaying();
    controller.pause();
    controller.onPause();
    controller.onWaiting(); // some browsers fire this while paused (e.g. after a seek)
    assert.equal(controller.getState().status, 'paused');
    controller.play();
    assert.equal(controller.getState().status, 'loading');
    controller.pause(); // the element may already be paused again
    audio.pause();
    controller.pause();
    assert.equal(controller.getState().status, 'paused');
  });

  it('maps OS play/pause keys without toggling', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.onPlaying();
    controller.pause();
    controller.onPause();
    controller.pause(); // a repeated "pause" (e.g. Bluetooth reconnect) must not resume
    assert.equal(audio.paused, true);
    assert.equal(audio.playCalls, 1);
    controller.play();
    controller.play(); // a repeated "play" must not call play() twice
    assert.equal(audio.playCalls, 2);
  });

  it('skips twice for two quick "next" presses', () => {
    const { controller } = setup();
    controller.playQueue(queue, 0);
    controller.next();
    controller.next();
    assert.equal(controller.getState().index, 2);
    controller.next(); // no track after the last one
    assert.equal(controller.getState().index, 2);
  });

  it('ignores the AbortError of a play() replaced by a newer track', async () => {
    const { controller } = setup();
    controller.playQueue(queue, 0);
    controller.playQueue(queue, 1);
    await flush();
    assert.equal(controller.getState().status, 'loading');
    assert.equal(controller.getState().index, 1);
  });

  it('reports a blocked autoplay as paused and a broken source as an error', async () => {
    const blocked = setup();
    blocked.controller.playQueue(queue, 0);
    blocked.audio.rejectPlay('NotAllowedError');
    await flush();
    assert.equal(blocked.controller.getState().status, 'paused');

    const broken = setup();
    broken.controller.playQueue(queue, 0);
    broken.controller.onError();
    assert.equal(broken.controller.getState().status, 'error');
    broken.controller.retry();
    assert.equal(broken.controller.getState().status, 'loading');
    assert.equal(broken.audio.playCalls, 2);
  });

  it('advances after a finished preview and stops after the last track', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 1);
    controller.onPlaying();
    controller.onEnded();
    assert.equal(controller.getState().index, 2);
    assert.equal(audio.playCalls, 2);
    controller.onPlaying();
    controller.onEnded();
    assert.equal(controller.getState().status, 'ended');
    assert.equal(audio.playCalls, 2);
  });

  it('does not advance when the visitor scrubs to the end while paused', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.onPlaying();
    controller.pause();
    controller.onPause();
    controller.seek(30);
    controller.onEnded();
    assert.equal(controller.getState().index, 0);
    assert.equal(controller.getState().status, 'ended');
    assert.equal(audio.playCalls, 1);
  });

  it('cuts a capped file once even if `ended` also arrives', () => {
    const { audio, controller } = setup();
    audio.duration = 154;
    controller.playQueue([track('single', 45), track('next')], 0);
    controller.onPlaying();
    controller.pause();
    controller.onPause();
    audio.currentTime = 45.2;
    controller.onTimeUpdate();
    controller.onEnded();
    assert.equal(controller.getState().status, 'ended');
    assert.equal(controller.getState().index, 0);
    assert.equal(audio.playCalls, 1);
  });

  it('clamps seeking to the preview window and resumes after scrubbing back', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.pause();
    controller.onPause();
    controller.seek(-5);
    assert.equal(audio.currentTime, 0);
    controller.seek(500);
    assert.equal(audio.currentTime, 30);
    controller.onEnded();
    controller.seek(12);
    assert.equal(controller.getState().status, 'paused');
    controller.play();
    assert.equal(audio.currentTime, 12); // resumes, does not restart
  });

  it('caps a full-length file with a fade but lets clips end on their own', () => {
    const single = setup();
    single.audio.duration = 154;
    single.controller.playQueue([track('single', 45)], 0);
    single.controller.onPlaying();
    single.audio.currentTime = 43.75;
    single.controller.onTimeUpdate();
    assert.equal(single.audio.volume, 0.5);
    single.audio.currentTime = 10; // scrubbing back restores full volume
    single.controller.onTimeUpdate();
    assert.equal(single.audio.volume, 1);
    single.audio.currentTime = 45.1;
    single.controller.onTimeUpdate();
    assert.equal(single.controller.getState().status, 'ended');

    const clip = setup();
    clip.audio.duration = 30.023; // AAC priming can make containers report a little more
    clip.controller.playQueue(queue, 0);
    clip.controller.onPlaying();
    clip.audio.currentTime = 29;
    clip.controller.onTimeUpdate();
    assert.equal(clip.audio.volume, 1);
    assert.equal(clip.controller.getState().status, 'playing');
  });

  it('releases the source on close and ignores the resulting error event', () => {
    const { audio, controller } = setup();
    controller.playQueue(queue, 0);
    controller.close();
    controller.onError();
    assert.equal(audio.getAttribute(), null);
    assert.equal(controller.getState().status, 'idle');
    controller.toggle(); // nothing to play
    assert.equal(audio.playCalls, 1);
  });

  it('ignores an invalid queue index', () => {
    const { audio, controller, states } = setup();
    controller.playQueue(queue, 7);
    assert.equal(audio.playCalls, 0);
    assert.equal(states.length, 0);
  });
});
