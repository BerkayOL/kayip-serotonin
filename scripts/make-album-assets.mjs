// Builds the web assets for the "Yan Etkiler" album from the local masters.
//
//   node scripts/make-album-assets.mjs
//
// Requires ffmpeg on PATH. The masters (album MP3s and "KAPAK BU.png") stay in
// the repository root, are excluded from git via .git/info/exclude and are
// never copied into public/. Only short previews and resized artwork are
// written to public/.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const AUDIO_OUT = path.join(ROOT, 'public', 'audio', 'yan-etkiler');
const ARTWORK_OUT = path.join(ROOT, 'public', 'artwork');
const COVER_MASTER = 'Kayip_Serotonin_Yan_Etkiler_3000x3000.jpg';

const PREVIEW_SECONDS = 30;
const FADE_IN_SECONDS = 0.6;
const FADE_OUT_SECONDS = 2.5;

// Preview windows were chosen from short-term loudness (EBU R128) so that each
// clip lands on a chorus. Confirm by ear before release (RELEASE_CHECKLIST.md).
const PREVIEWS = [
  { master: 'Yanlış Zamana Denk Geldik (1).mp3', output: '01-birbirimize-denk-geldik.m4a', startSeconds: 49 },
  { master: 'Yıldızları Romantikleştirmeyin (1).mp3', output: '02-yildizlari-romantiklestirmeyin.m4a', startSeconds: 268 },
  { master: 'Ateşte Piştik (2).mp3', output: '03-ateste-pistik.m4a', startSeconds: 51 },
  { master: 'Cennet Sana.mp3', output: '04-cennet-sana.m4a', startSeconds: 103 },
];

const ARTWORK = [
  { output: 'yan-etkiler.jpg', size: 1600 },
  { output: 'yan-etkiler-480.jpg', size: 480 },
];

function ffmpeg(args) {
  const result = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed: ${args.join(' ')}`);
  }
}

function requireMaster(fileName) {
  const fullPath = path.join(ROOT, fileName);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing master file: ${fileName}`);
  }
  return fullPath;
}

mkdirSync(AUDIO_OUT, { recursive: true });
mkdirSync(ARTWORK_OUT, { recursive: true });

for (const preview of PREVIEWS) {
  const fadeOutStart = PREVIEW_SECONDS - FADE_OUT_SECONDS;
  ffmpeg([
    '-ss', String(preview.startSeconds),
    '-t', String(PREVIEW_SECONDS),
    '-i', requireMaster(preview.master),
    '-map', '0:a:0',
    '-map_metadata', '-1',
    '-af', `afade=t=in:d=${FADE_IN_SECONDS},afade=t=out:st=${fadeOutStart}:d=${FADE_OUT_SECONDS}`,
    '-c:a', 'aac',
    '-b:a', '128k',
    '-ar', '44100',
    '-movflags', '+faststart',
    path.join(AUDIO_OUT, preview.output),
  ]);
  console.log(`preview  ${preview.output}`);
}

for (const artwork of ARTWORK) {
  ffmpeg([
    '-i', requireMaster(COVER_MASTER),
    '-vf', `scale=${artwork.size}:${artwork.size}:flags=lanczos`,
    '-q:v', '3',
    path.join(ARTWORK_OUT, artwork.output),
  ]);
  console.log(`artwork  ${artwork.output}`);
}
