import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatDuration,
  formatDurationLong,
  formatReleaseDate,
  formatTrackNumber,
  toIsoDuration,
} from '@/lib/format';

describe('formatDuration', () => {
  it('formats minutes and zero-padded seconds', () => {
    assert.equal(formatDuration(154), '2:34');
    assert.equal(formatDuration(65.9), '1:05');
    assert.equal(formatDuration(0), '0:00');
  });

  it('renders invalid input as 0:00', () => {
    assert.equal(formatDuration(Number.NaN), '0:00');
    assert.equal(formatDuration(-3), '0:00');
    assert.equal(formatDuration(Number.POSITIVE_INFINITY), '0:00');
  });
});

describe('formatDurationLong', () => {
  it('spells out minutes and seconds in Turkish', () => {
    assert.equal(formatDurationLong(154), '2 dakika 34 saniye');
    assert.equal(formatDurationLong(120), '2 dakika');
    assert.equal(formatDurationLong(30), '30 saniye');
  });
});

describe('toIsoDuration', () => {
  it('produces ISO 8601 durations', () => {
    assert.equal(toIsoDuration(154), 'PT2M34S');
    assert.equal(toIsoDuration(805), 'PT13M25S');
    assert.equal(toIsoDuration(3725), 'PT1H2M5S');
  });
});

describe('formatReleaseDate', () => {
  it('formats calendar dates in Turkish without timezone drift', () => {
    assert.equal(formatReleaseDate('2026-12-04'), '4 Aralık 2026');
    assert.equal(formatReleaseDate('2027-01-01'), '1 Ocak 2027');
  });
});

describe('formatTrackNumber', () => {
  it('pads to two digits', () => {
    assert.equal(formatTrackNumber(1), '01');
    assert.equal(formatTrackNumber(12), '12');
  });
});
