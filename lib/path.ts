import { neighbours, pathFor, type Audience, type Concept } from '@/content/curriculum';
import { isTraced } from '@/content/registry';
import { hasStory } from '@/content/stories';

/**
 * Composes the catalogue with what has actually been built.
 *
 * The curriculum deliberately knows nothing about which concepts have content —
 * it is the map. This is the layer that says which parts of the map you can
 * walk today, so "Next" never leads to an empty page.
 */

export function isReady(conceptId: string): boolean {
  return hasStory(conceptId) || isTraced(conceptId);
}

/** The concepts an audience can actually work through, in order. */
export function readyPath(audience: Audience): Concept[] {
  return pathFor(audience).filter((c) => isReady(c.id));
}

/** Everything still to come for that audience. Shown, not hidden — it is a roadmap. */
export function comingSoon(audience: Audience): Concept[] {
  return pathFor(audience).filter((c) => !isReady(c.id));
}

export function pathPosition(
  audience: Audience,
  conceptId: string,
): { index: number; total: number; prev?: Concept; next?: Concept } {
  const path = readyPath(audience);
  const index = path.findIndex((c) => c.id === conceptId);
  return {
    index,
    total: path.length,
    prev: index > 0 ? path[index - 1] : undefined,
    next: index >= 0 ? path[index + 1] : undefined,
  };
}

/** The minimum a link needs — this crosses the server/client boundary. */
export interface NavLink {
  id: string;
  title: string;
}

export interface ConceptNav {
  fresher: { index: number; total: number; prev?: NavLink; next?: NavLink };
  experienced: { index: number; total: number; prev?: NavLink; next?: NavLink };
  track: { prev?: NavLink; next?: NavLink };
}

const link = (c?: Concept): NavLink | undefined => (c ? { id: c.id, title: c.title } : undefined);

/**
 * Every possible "next" for a concept, computed once at build time.
 *
 * The page is static, so it cannot know which path the reader is on. It ships
 * all three answers and a tiny client component picks — which keeps the guided
 * ordering working on a host that only serves files.
 */
export function navFor(conceptId: string): ConceptNav {
  const f = pathPosition('fresher', conceptId);
  const e = pathPosition('experienced', conceptId);
  const t = neighbours(conceptId);
  return {
    fresher: { index: f.index, total: f.total, prev: link(f.prev), next: link(f.next) },
    experienced: { index: e.index, total: e.total, prev: link(e.prev), next: link(e.next) },
    track: { prev: link(t.prev), next: link(t.next) },
  };
}
