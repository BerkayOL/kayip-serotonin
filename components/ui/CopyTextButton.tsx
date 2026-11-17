'use client';

import { useTransientMessage } from './useTransientMessage';

export function CopyTextButton({ text, label }: { text: string; label: string }) {
  const [feedback, setFeedback] = useTransientMessage();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('Kopyalandı');
    } catch {
      setFeedback('Kopyalanamadı — metni seçip kopyalayabilirsin');
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="ks-btn ks-btn-outline min-h-11">
        {label}
      </button>
      <span className="text-xs text-ks-muted" role="status">
        {feedback}
      </span>
    </span>
  );
}
