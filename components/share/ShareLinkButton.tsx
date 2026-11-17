'use client';

import { useEffect, useState } from 'react';

const FEEDBACK_MS = 2500;

/** Opens the native share sheet, or copies the link where that is unavailable. */
export function ShareLinkButton({ title, path }: { title: string; path: string }) {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(''), FEEDBACK_MS);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const share = async () => {
    const url = new URL(path, window.location.origin).toString();
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
      } catch {
        // Closing the share sheet is not an error.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setFeedback('Bağlantı kopyalandı');
    } catch {
      setFeedback('Bağlantı kopyalanamadı');
    }
  };

  return (
    <span className="inline-flex items-center gap-3">
      <button type="button" onClick={share} className="ks-btn ks-btn-outline min-h-11">
        Paylaş
      </button>
      <span className="text-xs text-ks-muted" role="status">
        {feedback}
      </span>
    </span>
  );
}
