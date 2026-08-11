import type { Audience } from '@/content/curriculum';

/**
 * Which concepts you have opened, and which path you picked.
 *
 * localStorage on purpose: no account, no backend, nothing to sign up for.
 * Every read is guarded because this module is imported by components that
 * also render on the server.
 */

const VISITED_KEY = 'trace:visited';
const LEVEL_KEY = 'trace:level';

export function readVisited(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(VISITED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function markVisited(conceptId: string): void {
  if (typeof window === 'undefined') return;
  const seen = readVisited();
  if (seen.includes(conceptId)) return;
  try {
    window.localStorage.setItem(VISITED_KEY, JSON.stringify([...seen, conceptId]));
  } catch {
    // Private mode, quota, whatever — progress ticks are not worth throwing over.
  }
}

export function readLevel(): Audience | null {
  if (typeof window === 'undefined') return null;
  const v = window.localStorage.getItem(LEVEL_KEY);
  return v === 'fresher' || v === 'experienced' ? v : null;
}

export function writeLevel(level: Audience): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEVEL_KEY, level);
  } catch {
    // Ignored: the level also lives in the URL, which is the source of truth.
  }
}
