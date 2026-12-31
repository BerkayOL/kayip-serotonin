import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getRelease } from '@/data/releases';
import { albumSchema, breadcrumbSchema, recordingSchema, serializeJsonLd } from '@/lib/structured-data';

const album = getRelease('yan-etkiler');
const single = getRelease('sinirlariastin');

describe('structured data', () => {
  it('describes the album with its four tracks in order', () => {
    assert.ok(album);
    const schema = albumSchema(album) as {
      '@type': string;
      numTracks: number;
      datePublished: string;
      track: { itemListElement: { position: number; item: { name: string; duration: string } }[] };
    };
    assert.equal(schema['@type'], 'MusicAlbum');
    assert.equal(schema.numTracks, 4);
    assert.equal(schema.datePublished, '2026-12-04');
    assert.deepEqual(
      schema.track.itemListElement.map((entry) => [entry.position, entry.item.name, entry.item.duration]),
      [
        [1, 'Birbirimize Denk Geldik', 'PT2M36S'],
        [2, 'Yıldızları Romantikleştirmeyin', 'PT5M12S'],
        [3, 'Ateşte Piştik', 'PT3M7S'],
        [4, 'Cennet Sana', 'PT2M30S'],
      ],
    );
  });

  it('links album tracks to the album and leaves the single standalone', () => {
    assert.ok(album && single);
    const track = recordingSchema(album, album.tracks[2]);
    assert.equal(track.position, 3);
    assert.deepEqual((track.inAlbum as { name: string }).name, 'Yan Etkiler');
    const singleRecording = recordingSchema(single, single.tracks[0]);
    assert.equal(singleRecording.inAlbum, undefined);
    assert.equal(singleRecording.duration, 'PT2M34S');
    assert.ok(Array.isArray(singleRecording.sameAs));
  });

  it('records a version as a performance of the original song', () => {
    const variations = getRelease('yan-etkiler-baska-bir-hal');
    assert.ok(variations);
    const recording = recordingSchema(variations, variations.tracks[1]);
    const composition = recording.recordingOf as { name: string; url: string };
    assert.equal(composition.name, 'Cennet Sana');
    assert.match(composition.url, /\/releases\/yan-etkiler\/cennet-sana$/);
  });

  it('starts breadcrumbs at the home page', () => {
    const crumbs = breadcrumbSchema([{ name: 'Müzik', path: '/music' }]) as { itemListElement: { position: number; name: string }[] };
    assert.deepEqual(crumbs.itemListElement.map((item) => [item.position, item.name]), [[1, 'Ana Sayfa'], [2, 'Müzik']]);
  });

  it('cannot close the surrounding script element', () => {
    const json = serializeJsonLd([{ '@type': 'Thing', name: '</script><script>alert(1)</script>' }]);
    assert.ok(!json.includes('</script'));
    assert.equal(JSON.parse(json)['@graph'][0].name, '</script><script>alert(1)</script>');
  });
});
