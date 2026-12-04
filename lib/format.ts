import type { IsoDate } from '@/types';

const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

/** "2:34" style duration. Invalid or negative input renders as "0:00". */
export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const whole = Math.floor(totalSeconds);
  const minutes = Math.floor(whole / SECONDS_PER_MINUTE);
  const seconds = whole % SECONDS_PER_MINUTE;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Spoken-style duration for screen readers, e.g. "2 dakika 34 saniye". */
export function formatDurationLong(totalSeconds: number): string {
  const whole = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0;
  const minutes = Math.floor(whole / SECONDS_PER_MINUTE);
  const seconds = whole % SECONDS_PER_MINUTE;
  if (minutes === 0) return `${seconds} saniye`;
  if (seconds === 0) return `${minutes} dakika`;
  return `${minutes} dakika ${seconds} saniye`;
}

/** ISO 8601 duration for structured data, e.g. "PT2M34S". */
export function toIsoDuration(totalSeconds: number): string {
  const whole = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(whole / SECONDS_PER_HOUR);
  const minutes = Math.floor((whole % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const seconds = whole % SECONDS_PER_MINUTE;
  return `PT${hours > 0 ? `${hours}H` : ''}${minutes}M${seconds}S`;
}

const turkishDate = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "4 Aralık 2026". Dates are calendar dates, so they are formatted in UTC. */
export function formatReleaseDate(date: IsoDate): string {
  return turkishDate.format(new Date(`${date}T00:00:00Z`));
}

/** Titles whose longest word exceeds this get a smaller display size. */
export const LONG_WORD_THRESHOLD = 14;

/** Length of the longest word, for sizing titles that must not break mid-word. */
export function longestWordLength(text: string): number {
  return Math.max(0, ...text.split(/\s+/).map((word) => word.length));
}

/** Two-digit track number, e.g. 1 → "01". */
export function formatTrackNumber(trackNumber: number): string {
  return String(trackNumber).padStart(2, '0');
}
