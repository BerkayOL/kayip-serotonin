import type { LyricLine, LyricStanza } from '@/types';

/** Builds stanzas from plain lines, for lyrics without per-line notes. */
export function toStanzas(stanzas: readonly (readonly string[])[]): LyricStanza[] {
  return stanzas.map((lines) => lines.map((text): LyricLine => ({ text })));
}

/** Plain text of the lyrics, one line per row and a blank row between stanzas. */
export function lyricsToPlainText(stanzas: readonly LyricStanza[]): string {
  return stanzas.map((stanza) => stanza.map((line) => line.text).join('\n')).join('\n\n');
}
