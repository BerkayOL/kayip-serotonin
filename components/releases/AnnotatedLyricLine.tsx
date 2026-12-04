'use client';

import { useId, useState } from 'react';

/** A lyric line whose "behind the line" note opens on click, tap or keyboard. */
export function AnnotatedLyricLine({ text, note }: { text: string; note: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const noteId = useId();

  return (
    <span className="block">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={noteId}
        onClick={() => setIsOpen((open) => !open)}
        className="group -mx-2 flex w-[calc(100%+1rem)] items-baseline justify-between gap-4 px-2 py-1.5 text-left transition-colors duration-200 hover:bg-ks-surface aria-expanded:bg-ks-surface"
      >
        <span className="text-ks-fg transition-colors duration-200 group-hover:text-release-accent-text group-aria-expanded:text-release-accent-text">
          {text}
        </span>
        <span
          className="shrink-0 font-ui text-sm text-ks-subtle transition-transform duration-200 group-aria-expanded:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <span id={noteId} hidden={!isOpen} className="block px-0 pb-2 pt-1 font-ui text-sm italic leading-relaxed text-ks-muted">
        {note}
      </span>
    </span>
  );
}
