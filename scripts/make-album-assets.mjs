// Builds the web assets (30 s previews + resized artwork) for each release
// from the local masters.
//
//   node scripts/make-album-assets.mjs                 # every release
//   node scripts/make-album-assets.mjs <release-slug>  # one release
//
// Requires ffmpeg on PATH. Masters stay in the repository root (or a folder
// there), are excluded from git via .git/info/exclude and are never copied
// into public/. Only short previews and resized artwork are written there.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTWORK_OUT = path.join(ROOT, 'public', 'artwork');

const PREVIEW_SECONDS = 30;
const FADE_IN_SECONDS = 0.6;
const FADE_OUT_SECONDS = 2.5;
const ARTWORK_SIZES = [{ suffix: '', size: 1600 }, { suffix: '-480', size: 480 }];

// Preview windows were chosen from short-term loudness (EBU R128) so that each
// clip lands on a chorus or a strong section. Confirm by ear.
const RELEASES = [
  {
    slug: 'yan-etkiler',
    masterDir: '.',
    cover: 'Kayip_Serotonin_Yan_Etkiler_3000x3000.jpg',
    previews: [
      { master: 'Yanlış Zamana Denk Geldik (1).mp3', output: '01-birbirimize-denk-geldik.m4a', startSeconds: 49 },
      { master: 'Yıldızları Romantikleştirmeyin (1).mp3', output: '02-yildizlari-romantiklestirmeyin.m4a', startSeconds: 268 },
      { master: 'Ateşte Piştik (2).mp3', output: '03-ateste-pistik.m4a', startSeconds: 51 },
      { master: 'Cennet Sana.mp3', output: '04-cennet-sana.m4a', startSeconds: 103 },
    ],
  },
  {
    slug: 'yan-etkiler-baska-bir-hal',
    masterDir: 'yan etkiler başka bir hal',
    cover: 'Yan Etkiler.jpg',
    previews: [
      { master: 'Birbirimize Denk Geldik Gece.wav', output: '01-birbirimize-denk-geldik-gece.m4a', startSeconds: 41 },
      { master: 'Cennet Sana Son Bir Zafer.wav', output: '02-cennet-sana-son-bir-zafer.m4a', startSeconds: 130 },
      { master: 'Ateşte Piştik Nabız.wav', output: '03-ateste-pistik-nabiz.m4a', startSeconds: 54 },
      { master: 'Ateşte Piştik Kül.wav', output: '04-ateste-pistik-kul.m4a', startSeconds: 74 },
    ],
  },
];

function ffmpeg(args) {
  const result = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed: ${args.join(' ')}`);
  }
}

function requireMaster(release, fileName) {
  const fullPath = path.join(ROOT, release.masterDir, fileName);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing master file: ${path.join(release.masterDir, fileName)}`);
  }
  return fullPath;
}

const only = process.argv[2];
const selected = only ? RELEASES.filter((release) => release.slug === only) : RELEASES;
if (selected.length === 0) {
  throw new Error(`Unknown release "${only}". Known: ${RELEASES.map((r) => r.slug).join(', ')}`);
}

mkdirSync(ARTWORK_OUT, { recursive: true });

for (const release of selected) {
  const audioOut = path.join(ROOT, 'public', 'audio', release.slug);
  mkdirSync(audioOut, { recursive: true });

  for (const preview of release.previews) {
    ffmpeg([
      '-ss', String(preview.startSeconds),
      '-t', String(PREVIEW_SECONDS),
      '-i', requireMaster(release, preview.master),
      '-map', '0:a:0',
      '-map_metadata', '-1',
      '-af', `afade=t=in:d=${FADE_IN_SECONDS},afade=t=out:st=${PREVIEW_SECONDS - FADE_OUT_SECONDS}:d=${FADE_OUT_SECONDS}`,
      '-c:a', 'aac',
      '-b:a', '128k',
      '-ar', '44100',
      '-movflags', '+faststart',
      path.join(audioOut, preview.output),
    ]);
    console.log(`preview  ${release.slug}/${preview.output}`);
  }

  for (const { suffix, size } of ARTWORK_SIZES) {
    const output = `${release.slug}${suffix}.jpg`;
    ffmpeg([
      '-i', requireMaster(release, release.cover),
      '-vf', `scale=${size}:${size}:flags=lanczos`,
      '-q:v', '3',
      path.join(ARTWORK_OUT, output),
    ]);
    console.log(`artwork  ${output}`);
  }
}
