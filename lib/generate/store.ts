import type { Lesson } from '@/lib/lesson/types';
import type { Syllabus } from './generate';

/**
 * Generated subjects live in the reader's browser.
 *
 * There is no server and no account: what you generate is yours, on this
 * device, and the API key never leaves it either. Lessons are stored per topic
 * as they are generated, so a track can be built up over several sittings.
 */

const KEY_API = 'trace:apiKey';
const KEY_TRACKS = 'trace:tracks';
const KEY_LESSON = (trackId: string, topicId: string) => `trace:lesson:${trackId}:${topicId}`;

export interface GeneratedTrack {
  id: string;
  syllabus: Syllabus;
  createdAt: string;
}

/** Stable, readable, and safe in a storage key or a URL. */
export function slug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'track'
  );
}

export function topicId(level: string, title: string): string {
  return `${slug(level)}--${slug(title)}`;
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota or private mode. Generation still worked; it just is not kept.
  }
}

// ---- API key ----

export function readApiKey(): string {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(KEY_API) ?? '';
}

export function writeApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  if (key) window.localStorage.setItem(KEY_API, key);
  else window.localStorage.removeItem(KEY_API);
}

// ---- tracks ----

export function readTracks(): GeneratedTrack[] {
  return read<GeneratedTrack[]>(KEY_TRACKS, []);
}

export function saveTrack(syllabus: Syllabus): GeneratedTrack {
  const track: GeneratedTrack = {
    id: slug(syllabus.subject),
    syllabus,
    createdAt: new Date().toISOString(),
  };
  const others = readTracks().filter((t) => t.id !== track.id);
  write(KEY_TRACKS, [track, ...others]);
  return track;
}

export function readTrack(id: string): GeneratedTrack | undefined {
  return readTracks().find((t) => t.id === id);
}

export function deleteTrack(id: string): void {
  write(
    KEY_TRACKS,
    readTracks().filter((t) => t.id !== id),
  );
  if (typeof window === 'undefined') return;
  // Drop its lessons too, or they linger invisibly and eat the quota.
  for (let i = window.localStorage.length - 1; i >= 0; i--) {
    const k = window.localStorage.key(i);
    if (k?.startsWith(`trace:lesson:${id}:`)) window.localStorage.removeItem(k);
  }
}

// ---- lessons ----

export function readLesson(trackId: string, topic: string): Lesson | undefined {
  return read<Lesson | undefined>(KEY_LESSON(trackId, topic), undefined);
}

export function saveLesson(trackId: string, topic: string, lesson: Lesson): void {
  write(KEY_LESSON(trackId, topic), lesson);
}
