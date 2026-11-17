'use client';

import { useEffect, useState } from 'react';

const DEFAULT_DURATION_MS = 2500;

/** A short status message (e.g. "Kopyalandı") that clears itself. */
export function useTransientMessage(durationMs = DEFAULT_DURATION_MS) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(''), durationMs);
    return () => window.clearTimeout(timeout);
  }, [message, durationMs]);

  return [message, setMessage] as const;
}
