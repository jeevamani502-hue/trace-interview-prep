import type { TraceDoc } from '@/lib/trace/types';
import { asyncAwaitTrace, blockingResultTrace } from './traces/csharp-async-await';

/**
 * The map from concept → the trace document(s) that teach it.
 *
 * A bundle with more than one scenario renders a switcher, which is how a
 * comparison ("await" vs ".Result") is taught over the same panels instead of
 * as two unrelated pages. Concepts absent from this map are roadmap entries:
 * the catalogue still lists them, the page says so plainly.
 */

export interface Scenario {
  /** Stable, URL-safe: written to ?scenario= so a comparison is linkable. */
  key: string;
  label: string;
  doc: TraceDoc;
}

export interface TraceBundle {
  conceptId: string;
  scenarios: Scenario[];
}

const BUNDLES: TraceBundle[] = [
  {
    conceptId: 'csharp/async-await/state-machine',
    scenarios: [
      { key: 'await', label: 'await', doc: asyncAwaitTrace },
      { key: 'result', label: '.Result', doc: blockingResultTrace },
    ],
  },
];

const BY_CONCEPT = new Map(BUNDLES.map((b) => [b.conceptId, b] as const));

export function bundleFor(conceptId: string): TraceBundle | undefined {
  return BY_CONCEPT.get(conceptId);
}

export function isTraced(conceptId: string): boolean {
  return BY_CONCEPT.has(conceptId);
}

export const TRACED_CONCEPT_IDS: string[] = BUNDLES.map((b) => b.conceptId);

/** Every document in the app — what CI validates. */
export const ALL_DOCS: TraceDoc[] = BUNDLES.flatMap((b) => b.scenarios.map((s) => s.doc));
