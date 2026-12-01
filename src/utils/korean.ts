/**
 * Checks whether the final character of a Korean/English name has a Hangul batchim (final consonant).
 * Falls back gracefully to treating English letters or punctuation cleanly.
 */
export function hasBatchim(word: string): boolean {
  const trimmed = word.trim();
  if (!trimmed) return false;
  const lastChar = trimmed[trimmed.length - 1];
  const code = lastChar.charCodeAt(0);

  // Hangul Syllables block: AC00–D7A3
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0;
  }

  // Digits (0, 1, 3, 6, 7, 8 have batchim in Korean reading)
  if (/[013678]/.test(lastChar)) return true;
  if (/[2459]/.test(lastChar)) return false;

  // Common English consonants at end often read with batchim (l, m, n, r, k, p, t)
  if (/[lmnrLMNR]/.test(lastChar)) return true;

  return false;
}

export type ParticlePair = '이/가' | '은/는' | '을/를' | '과/와' | '아/야';

export function withParticle(name: string, pair: ParticlePair): string {
  const trimmed = name.trim();
  if (!trimmed) return '';
  const batchim = hasBatchim(trimmed);
  const [withBatchim, withoutBatchim] = pair.split('/');
  return `${trimmed}${batchim ? withBatchim : withoutBatchim}`;
}

export function sanitizePlayerName(raw: string): string {
  return raw.trim().slice(0, 15);
}
