// Brand colours for places CSS cannot reach (canvas, social images, manifest).
// Mirrors the tokens in app/globals.css; change both together.
export const BRAND_COLORS = {
  background: '#0d0b0b', // --ks-bg
  foreground: '#ede5db', // --ks-fg
  muted: 'rgba(232, 221, 208, 0.72)', // --ks-muted
  subtle: 'rgba(232, 221, 208, 0.58)', // --ks-subtle
  hairline: 'rgba(232, 221, 208, 0.25)',
  accentText: '#c47a70', // --ks-accent-text
} as const;
