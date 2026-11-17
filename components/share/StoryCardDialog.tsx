'use client';

import { useEffect, useRef, useState } from 'react';
import { renderStoryCard, type StoryCardContent } from '@/lib/story-card';

type CardState = { kind: 'idle' } | { kind: 'rendering' } | { kind: 'ready'; url: string; file: File } | { kind: 'failed' };

interface StoryCardDialogProps {
  content: StoryCardContent;
  fileName: string;
}

function documentFonts() {
  const styles = getComputedStyle(document.documentElement);
  return {
    display: styles.getPropertyValue('--font-dm-serif').trim() || 'Georgia, serif',
    ui: styles.getPropertyValue('--font-dm-sans').trim() || 'system-ui, sans-serif',
  };
}

export function StoryCardDialog({ content, fileName }: StoryCardDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [card, setCard] = useState<CardState>({ kind: 'idle' });

  // Release the preview's object URL when it is replaced or unmounted.
  useEffect(() => {
    if (card.kind !== 'ready') return;
    return () => URL.revokeObjectURL(card.url);
  }, [card]);

  const open = async () => {
    dialogRef.current?.showModal();
    if (card.kind === 'ready' || card.kind === 'rendering') return;
    setCard({ kind: 'rendering' });
    try {
      await document.fonts.ready;
      const blob = await renderStoryCard(content, documentFonts());
      const file = new File([blob], fileName, { type: 'image/png' });
      setCard({ kind: 'ready', url: URL.createObjectURL(blob), file });
    } catch {
      setCard({ kind: 'failed' });
    }
  };

  const canShareFile =
    card.kind === 'ready' && typeof navigator.canShare === 'function' && navigator.canShare({ files: [card.file] });

  const share = async () => {
    if (card.kind !== 'ready') return;
    try {
      await navigator.share({ files: [card.file], title: content.title });
    } catch {
      // The visitor closed the share sheet; the download link remains.
    }
  };

  return (
    <>
      <button type="button" onClick={open} className="ks-btn ks-btn-outline min-h-11 justify-center">
        Story kartı
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="story-card-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        className="m-auto w-[min(26rem,calc(100%-2rem))] border border-ks-border-strong bg-ks-surface p-0 text-ks-fg backdrop:bg-black/80"
      >
        <div className="flex flex-col gap-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="story-card-title" className="m-0 font-display text-2xl">
                Story kartı
              </h2>
              <p className="m-0 text-sm text-ks-muted">Instagram ve TikTok hikâyeleri için 9:16 görsel.</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Kapat"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-ks-subtle hover:text-ks-fg"
            >
              ✕
            </button>
          </div>

          <div className="relative mx-auto aspect-[9/16] w-40 border border-ks-border bg-ks-bg sm:w-48">
            {card.kind === 'ready' && (
              // eslint-disable-next-line @next/next/no-img-element -- local blob preview, not an optimisable asset
              <img src={card.url} alt={`${content.title} story kartı önizlemesi`} className="h-full w-full object-cover" />
            )}
            {card.kind === 'rendering' && (
              <p className="absolute inset-0 m-0 flex items-center justify-center text-xs text-ks-subtle">Hazırlanıyor…</p>
            )}
          </div>

          <p className="sr-only" aria-live="polite">
            {card.kind === 'ready' ? 'Story kartı hazır.' : card.kind === 'failed' ? 'Story kartı oluşturulamadı.' : ''}
          </p>

          {card.kind === 'failed' && (
            <p className="m-0 text-sm text-ks-muted">Kart oluşturulamadı. Sayfayı yenileyip tekrar deneyebilirsin.</p>
          )}

          {card.kind === 'ready' && (
            <div className="flex flex-wrap justify-end gap-3">
              {canShareFile && (
                <button type="button" onClick={share} className="ks-btn ks-btn-outline min-h-11">
                  Paylaş
                </button>
              )}
              <a href={card.url} download={fileName} className="ks-btn ks-btn-primary min-h-11">
                İndir (PNG)
              </a>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
