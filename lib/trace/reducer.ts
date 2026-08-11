import type { TraceDoc, TraceOp, TraceSnapshot } from './types';

export const EMPTY_SNAPSHOT: TraceSnapshot = {
  threads: {},
  threadOrder: [],
  io: {},
  ioOrder: [],
  machine: { state: -1, fields: {} },
  queue: [],
  metrics: {},
  metricOrder: [],
  highlight: [],
  log: [],
};

const MAX_LOG = 40;

/**
 * Apply one op. Returns a new snapshot — never mutates the input, because the
 * player memoises snapshots per step and React compares them by reference.
 */
export function applyOp(s: TraceSnapshot, op: TraceOp): TraceSnapshot {
  switch (op.op) {
    case 'thread': {
      const known = op.id in s.threads;
      return {
        ...s,
        threads: {
          ...s.threads,
          [op.id]: {
            state: op.state,
            frame: op.frame === undefined ? (s.threads[op.id]?.frame ?? null) : op.frame,
          },
        },
        threadOrder: known ? s.threadOrder : [...s.threadOrder, op.id],
      };
    }
    case 'io': {
      const known = op.id in s.io;
      return {
        ...s,
        io: { ...s.io, [op.id]: { label: op.label, state: op.state } },
        ioOrder: known ? s.ioOrder : [...s.ioOrder, op.id],
      };
    }
    case 'machine':
      return {
        ...s,
        machine: {
          state: op.state,
          fields: op.fields ? { ...s.machine.fields, ...op.fields } : s.machine.fields,
        },
      };
    case 'queue':
      if (op.action === 'clear') return { ...s, queue: [] };
      if (op.action === 'push') return { ...s, queue: [...s.queue, op.item ?? '(work item)'] };
      return { ...s, queue: s.queue.slice(1) };
    case 'metric': {
      const known = op.key in s.metrics;
      return {
        ...s,
        metrics: { ...s.metrics, [op.key]: { value: op.value, tone: op.tone ?? 'neutral' } },
        metricOrder: known ? s.metricOrder : [...s.metricOrder, op.key],
      };
    }
    case 'highlight':
      return { ...s, highlight: op.lines };
    case 'log':
      return { ...s, log: [...s.log, op.text].slice(-MAX_LOG) };
    default: {
      // Exhaustiveness guard: a new op kind is a compile error until handled.
      const never: never = op;
      return never;
    }
  }
}

/**
 * Fold every step up to and including `index`.
 *
 * Each doc's snapshots are computed once and cached, so scrubbing is an array
 * lookup. The cache is keyed by document identity, so hot-reloaded content
 * invalidates naturally.
 */
const cache = new WeakMap<TraceDoc, TraceSnapshot[]>();

export function snapshotsFor(doc: TraceDoc): TraceSnapshot[] {
  const hit = cache.get(doc);
  if (hit) return hit;

  const out: TraceSnapshot[] = [];
  let current = EMPTY_SNAPSHOT;
  for (const step of doc.steps) {
    for (const op of step.ops) current = applyOp(current, op);
    out.push(current);
  }
  cache.set(doc, out);
  return out;
}

export function snapshotAt(doc: TraceDoc, index: number): TraceSnapshot {
  const all = snapshotsFor(doc);
  if (all.length === 0) return EMPTY_SNAPSHOT;
  return all[clampStep(doc, index)];
}

export function clampStep(doc: TraceDoc, index: number): number {
  return Math.max(0, Math.min(doc.steps.length - 1, index));
}

/** Split source into 1-based numbered lines for the code pane. */
export function sourceLines(doc: TraceDoc): { n: number; text: string }[] {
  return doc.source.replace(/\n$/, '').split('\n').map((text, i) => ({ n: i + 1, text }));
}
