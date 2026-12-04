'use client';

import { useTransientMessage } from '@/components/ui/useTransientMessage';

/** Opens the native share sheet, or copies the link where that is unavailable. */
export function ShareLinkButton({ title, path }: { title: string; path: string }) {
  const [feedback, setFeedback] = useTransientMessage();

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

  // Feedback replaces the label briefly and is announced through the status region.
  return (
    <>
      <button type="button" onClick={share} className="ks-btn ks-btn-outline min-h-11 justify-center">
        {feedback || 'Paylaş'}
      </button>
      <span className="sr-only" role="status">
        {feedback}
      </span>
    </>
  );
}
