/**
 * The content model for every animated explanation in the app.
 *
 * A TraceDoc is source code plus an ordered list of steps; each step is a small
 * set of operations applied to an immutable snapshot. Renderers are pure
 * functions of (snapshot, step) and hold no animation state of their own, which
 * is what makes a step deep-linkable (?step=7), snapshot-testable in CI,
 * narratable by the voice agent, and safely generatable by a model.
 */

export type ThreadState = 'running' | 'idle' | 'blocked' | 'gone';
export type IoState = 'pending' | 'completed';
export type Tone = 'neutral' | 'good' | 'warn' | 'bad';

export type TraceOp =
  | { op: 'thread'; id: string; state: ThreadState; frame?: string | null }
  | { op: 'io'; id: string; label: string; state: IoState }
  | { op: 'machine'; state: number; fields?: Record<string, string | null> }
  | { op: 'queue'; action: 'push' | 'pop' | 'clear'; item?: string }
  | { op: 'metric'; key: string; value: string; tone?: Tone }
  | { op: 'highlight'; lines: number[] }
  | { op: 'log'; text: string };

export interface TraceStep {
  id: string;
  /** Short heading shown above the narration. */
  title: string;
  /** Read aloud in voice mode; indexed for search. */
  narration: string;
  /** The wrong mental model this step exists to break. Optional but encouraged. */
  misconception?: string;
  ops: TraceOp[];
}

/** Which renderer draws the snapshot. Adding one is additive — no engine change. */
export type RendererId =
  | 'threads' // thread pool / async state machines / GIL
  | 'tree' // component trees, fiber, change detection
  | 'heap' // GC, refcounting, memory cells (canvas)
  | 'marbles' // RxJS
  | 'rows' // SQL row sets, execution order
  | 'graph'; // agent state machines, signal graphs, MCP topologies

export interface TraceDoc {
  id: string;
  /** FK into the concept catalogue (see content/curriculum.ts). */
  conceptId: string;
  title: string;
  language: 'csharp' | 'ts' | 'tsx' | 'python' | 'sql';
  /** The snippet the steps refer to; `highlight` ops index into its lines (1-based). */
  source: string;
  renderer: RendererId;
  steps: TraceStep[];
}

export interface ThreadSlot {
  state: ThreadState;
  frame: string | null;
}

export interface IoSlot {
  label: string;
  state: IoState;
}

export interface MetricSlot {
  value: string;
  tone: Tone;
}

/** The fully-folded state at a given step index. */
export interface TraceSnapshot {
  threads: Record<string, ThreadSlot>;
  /** Insertion order is preserved so lanes do not jump around between steps. */
  threadOrder: string[];
  io: Record<string, IoSlot>;
  ioOrder: string[];
  machine: { state: number; fields: Record<string, string | null> };
  queue: string[];
  metrics: Record<string, MetricSlot>;
  metricOrder: string[];
  highlight: number[];
  log: string[];
}
