import type { Lesson } from '@/lib/lesson/types';
import { BEGINNER_LESSONS } from './beginner';
import { INTERMEDIATE_LESSONS } from './intermediate';
import { ADVANCED_LESSONS } from './advanced';
import { ENTERPRISE_LESSONS } from './enterprise';
import { REMAINING_LESSONS } from './remaining';

/**
 * Hand-written lessons, for topics whose animation has not been drawn.
 *
 * A topic with an animation gets its lesson derived from it automatically (see
 * lib/lesson/derive), so this file only holds the ones written directly. That
 * split is deliberate: a written lesson is cheap, an animation is not, and
 * every topic deserves the readable version immediately.
 */
const ALL: Lesson[] = [
  ...BEGINNER_LESSONS,
  ...INTERMEDIATE_LESSONS,
  ...ADVANCED_LESSONS,
  ...ENTERPRISE_LESSONS,
  ...REMAINING_LESSONS,
];

const BY_CONCEPT = new Map(ALL.map((l) => [l.conceptId, l] as const));

export const ALL_LESSONS = ALL;

export function writtenLesson(conceptId: string): Lesson | undefined {
  return BY_CONCEPT.get(conceptId);
}

export function hasWrittenLesson(conceptId: string): boolean {
  return BY_CONCEPT.has(conceptId);
}
