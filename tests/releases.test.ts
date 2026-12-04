import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getRelease, getTrack } from '@/data/releases';
import { lyricsToPlainText, toStanzas } from '@/lib/lyrics';
import { LONG_WORD_THRESHOLD, longestWordLength } from '@/lib/format';
import {
  adjacentTracks,
  hasTrackPages,
  listeningLinks,
  releaseDurationSeconds,
  releaseSummary,
  releaseTypeLabel,
  releaseTypeNoun,
  toPlayableQueue,
  toPlayableTrack,
  trackPath,
} from '@/lib/releases';
import type { Release } from '@/types';

function requireRelease(slug: string): Release {
  const release = getRelease(slug);
  assert.ok(release, `release "${slug}" should exist`);
  return release;
}

const album = requireRelease('yan-etkiler');
const single = requireRelease('sinirlariastin');

describe('release helpers', () => {
  it('labels release types', () => {
    assert.equal(releaseTypeLabel('album'), 'Albüm');
    assert.equal(releaseTypeNoun('ep'), 'EP');
    assert.equal(releaseTypeNoun('single'), 'single');
    assert.equal(releaseTypeLabel('single'), 'Single');
    assert.equal(releaseTypeLabel('ep'), 'EP');
  });

  it('gives album tracks their own pages and keeps the single on its release page', () => {
    assert.equal(hasTrackPages(album), true);
    assert.equal(hasTrackPages(single), false);
    assert.equal(trackPath(album, album.tracks[0]), '/releases/yan-etkiler/birbirimize-denk-geldik');
    assert.equal(trackPath(single, single.tracks[0]), '/releases/sinirlariastin');
  });

  it('sums the album running time', () => {
    assert.equal(releaseDurationSeconds(album), 805);
  });

  it('finds neighbouring tracks', () => {
    const second = getTrack(album, 'yildizlari-romantiklestirmeyin');
    assert.ok(second);
    const { previous, next } = adjacentTracks(album, second);
    assert.equal(previous?.slug, 'birbirimize-denk-geldik');
    assert.equal(next?.slug, 'ateste-pistik');
    assert.equal(adjacentTracks(album, album.tracks[3]).next, undefined);
  });

  it('falls back to release links when a track has none', () => {
    assert.deepEqual(listeningLinks(single, single.tracks[0]), single.links);
  });

  it('builds the player queue in album order', () => {
    const queue = toPlayableQueue(album);
    assert.deepEqual(
      queue.map((item) => item.id),
      [
        'yan-etkiler/birbirimize-denk-geldik',
        'yan-etkiler/yildizlari-romantiklestirmeyin',
        'yan-etkiler/ateste-pistik',
        'yan-etkiler/cennet-sana',
      ],
    );
    assert.equal(queue[0].artworkSrc, '/artwork/yan-etkiler-480.jpg');
  });

  it('cannot play a track without a preview', () => {
    const silent = { ...album.tracks[0], preview: undefined };
    assert.equal(toPlayableTrack(album, silent), null);
  });
});

describe('release summaries and titles', () => {
  it('appends the track list to an album summary', () => {
    assert.equal(
      releaseSummary(album),
      "Kayıp Serotonin'in dört parçalık EP'si Yan Etkiler. Parçalar: Birbirimize Denk Geldik, Yıldızları Romantikleştirmeyin, Ateşte Piştik ve Cennet Sana.",
    );
    assert.equal(releaseSummary(single), single.description);
  });

  it('flags titles whose longest word needs a smaller display size', () => {
    assert.equal(longestWordLength('Yıldızları Romantikleştirmeyin'), 19);
    assert.ok(longestWordLength('Yıldızları Romantikleştirmeyin') > LONG_WORD_THRESHOLD);
    assert.ok(longestWordLength('Cennet Sana') <= LONG_WORD_THRESHOLD);
    assert.equal(longestWordLength(''), 0);
  });
});

describe('lyrics helpers', () => {
  it('converts plain stanzas and back to text', () => {
    const stanzas = toStanzas([['a', 'b'], ['c']]);
    assert.deepEqual(stanzas, [[{ text: 'a' }, { text: 'b' }], [{ text: 'c' }]]);
    assert.equal(lyricsToPlainText(stanzas), 'a\nb\n\nc');
  });
});
