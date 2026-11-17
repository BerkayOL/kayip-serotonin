import type { LyricStanza } from '@/types';
import { AnnotatedLyricLine } from './AnnotatedLyricLine';

interface LyricsProps {
  stanzas: readonly LyricStanza[];
}

export function Lyrics({ stanzas }: LyricsProps) {
  const isAnnotated = stanzas.some((stanza) => stanza.some((line) => line.note));

  if (isAnnotated) {
    return (
      <div className="flex flex-col gap-8">
        <p className="m-0 text-sm text-ks-muted">Bir dizeyi seç: ardındaki not açılır.</p>
        {stanzas.map((stanza, stanzaIndex) => (
          <p key={stanzaIndex} className="m-0 font-display text-lg leading-snug sm:text-2xl md:text-[1.75rem]">
            {stanza.map((line, lineIndex) =>
              line.note ? (
                <AnnotatedLyricLine key={lineIndex} text={line.text} note={line.note} />
              ) : (
                <span key={lineIndex} className="block py-1.5">
                  {line.text}
                </span>
              ),
            )}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="gap-x-16 md:columns-2">
      {stanzas.map((stanza, stanzaIndex) => (
        <p
          key={stanzaIndex}
          className="m-0 mb-8 break-inside-avoid font-display text-base leading-[1.6] text-ks-fg sm:text-lg lg:text-xl"
        >
          {stanza.map((line, lineIndex) => (
            // Hanging indent: a wrapped line reads as a continuation, not a new line.
            <span key={lineIndex} className="block pl-3 -indent-3">
              {line.text}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
