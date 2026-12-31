import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { releases } from '@/data/releases';
import { artist } from '@/data/artist';
import { lyricsToPlainText } from '@/lib/lyrics';

const projectRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const publicDir = path.join(projectRoot, 'public');

/** Short previews are ~0.5 MB; a full-length master would be several MB. */
const MAX_PREVIEW_BYTES = 1_000_000;
const AUDIO_EXTENSIONS = new Set(['.mp3', '.m4a', '.aac', '.wav', '.flac', '.ogg', '.opus']);
const KNOWN_PLATFORM_HOSTS = new Set([
  'open.spotify.com',
  'music.apple.com',
  'music.youtube.com',
  'www.youtube.com',
  'www.instagram.com',
  'www.tiktok.com',
]);

function publicFile(urlPath: string): string {
  return path.join(publicDir, ...urlPath.split('/').filter(Boolean));
}

function listFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

describe('release data', () => {
  it('uses unique release and track slugs', () => {
    const releaseSlugs = releases.map((release) => release.slug);
    assert.equal(new Set(releaseSlugs).size, releaseSlugs.length);
    for (const release of releases) {
      const trackSlugs = release.tracks.map((track) => track.slug);
      assert.equal(new Set(trackSlugs).size, trackSlugs.length, release.slug);
    }
  });

  it('numbers tracks 1..n in order', () => {
    for (const release of releases) {
      assert.deepEqual(
        release.tracks.map((track) => track.number),
        release.tracks.map((_, index) => index + 1),
        release.slug,
      );
    }
  });

  it('keeps the confirmed Yan Etkiler track order', () => {
    const album = releases.find((release) => release.slug === 'yan-etkiler');
    assert.ok(album);
    assert.deepEqual(
      album.tracks.map((track) => track.title),
      ['Birbirimize Denk Geldik', 'Yıldızları Romantikleştirmeyin', 'Ateşte Piştik', 'Cennet Sana'],
    );
    assert.equal(album.releaseDate, '2026-12-04');
  });

  it('takes every signature line verbatim from the track lyrics', () => {
    for (const release of releases) {
      for (const track of release.tracks) {
        if (!track.signatureLine || !track.lyrics) continue;
        assert.ok(
          lyricsToPlainText(track.lyrics).includes(track.signatureLine),
          `${track.title}: signature line not found in lyrics`,
        );
      }
    }
  });

  it('quotes every epigraph verbatim from its track', () => {
    for (const release of releases) {
      if (!release.epigraph) continue;
      const { text, trackSlug } = release.epigraph;
      const track = release.tracks.find((candidate) => candidate.slug === trackSlug);
      assert.ok(track?.lyrics, `${release.slug}: epigraph track "${trackSlug}" has no lyrics`);
      assert.ok(lyricsToPlainText(track.lyrics).includes(text), `${release.slug}: epigraph not found in lyrics`);
    }
  });

  it('never uses an epigraph that already appears as a signature line', () => {
    for (const release of releases) {
      if (!release.epigraph) continue;
      for (const track of release.tracks) {
        if (track.signatureLine) assert.ok(!release.epigraph.text.includes(track.signatureLine), track.title);
      }
    }
  });

  it('shows only the official track titles, never the master file names', () => {
    const userFacing = ['app', 'components', 'data', 'lib'].map((dir) => path.join(projectRoot, dir));
    const offenders = userFacing
      .flatMap(listFiles)
      .filter((file) => /\.(ts|tsx)$/.test(file))
      .filter((file) => readFileSync(file, 'utf8').includes('Yanlış Zamana Denk Geldik'));
    assert.deepEqual(offenders, []);
  });

  it('only references artwork and audio that exist', () => {
    for (const release of releases) {
      assert.ok(existsSync(publicFile(release.artwork.src)), release.artwork.src);
      if (release.artwork.thumbnailSrc) {
        assert.ok(existsSync(publicFile(release.artwork.thumbnailSrc)), release.artwork.thumbnailSrc);
      }
      for (const track of release.tracks) {
        if (!track.preview) continue;
        assert.ok(existsSync(publicFile(track.preview.src)), track.preview.src);
        assert.ok(track.preview.playableSeconds <= track.durationSeconds, track.title);
      }
    }
  });

  it('only links to known platforms over https', () => {
    const urls = [
      ...releases.flatMap((release) => [
        ...Object.values(release.links),
        ...release.tracks.flatMap((track) => Object.values(track.links)),
      ]),
      ...Object.values(artist.social),
    ].filter((url): url is string => typeof url === 'string');

    for (const url of urls) {
      const parsed = new URL(url);
      assert.equal(parsed.protocol, 'https:', url);
      assert.ok(KNOWN_PLATFORM_HOSTS.has(parsed.hostname), `unexpected host: ${url}`);
    }
  });
});

describe('release safety', () => {
  const referencedAudio = new Set(
    releases.flatMap((release) =>
      release.tracks.flatMap((track) => (track.preview ? [publicFile(track.preview.src)] : [])),
    ),
  );
  const publicAudio = listFiles(publicDir).filter((file) =>
    AUDIO_EXTENSIONS.has(path.extname(file).toLowerCase()),
  );

  it('ships no audio file that the data does not reference', () => {
    const orphans = publicAudio.filter((file) => !referencedAudio.has(file));
    assert.deepEqual(orphans, []);
  });

  it('ships album audio only as short previews', () => {
    for (const release of releases.filter((r) => r.tracks.length > 1)) {
      const albumAudio = publicAudio.filter((file) => file.includes(`${path.sep}${release.slug}${path.sep}`));
      assert.equal(albumAudio.length, release.tracks.length, `${release.slug} should ship one preview per track`);
      for (const file of albumAudio) {
        assert.ok(statSync(file).size < MAX_PREVIEW_BYTES, `${file} is too large for a preview`);
      }
    }
  });

  it('keeps the retired donation page out of the site', () => {
    const sourceDirs = ['app', 'components', 'data', 'lib'].map((dir) => path.join(projectRoot, dir));
    const offenders = sourceDirs
      .flatMap(listFiles)
      .filter((file) => /\.(ts|tsx)$/.test(file))
      .filter((file) => /social-impact|bağış/i.test(readFileSync(file, 'utf8')));
    assert.deepEqual(offenders, []);
  });
});
