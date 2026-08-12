import type { RendererId } from '@/lib/trace/types';
import { CSHARP_TRACK } from './csharp-track';

/**
 * The concept catalogue: the spine of the site.
 *
 * A concept is a URL (`/learn/{id}`), a promise about what an interviewer is
 * really testing, and a target renderer. Traces point back here via
 * `conceptId`, so a concept can exist before its trace does — that is what
 * makes the catalogue a roadmap rather than a table of contents.
 */

export type Level = 'beginner' | 'working' | 'senior' | 'architect';

/** The rungs of the ladder, in order. */
export const LEVEL_LABEL: Record<Level, string> = {
  beginner: 'Beginner',
  working: 'Intermediate',
  senior: 'Advanced',
  architect: 'Enterprise',
};

export const LEVEL_BLURB: Record<Level, string> = {
  beginner: 'What the language actually does with your data. Assumes nothing.',
  working: 'The questions that come up in almost every interview, at every company.',
  senior: 'Where "it works" stops being the answer: memory, lifetime and concurrency.',
  architect: 'System shape: services, security, caching, and the rules that keep a codebase alive.',
};

export const LEVEL_ORDER: Level[] = ['beginner', 'working', 'senior', 'architect'];

/** The only choice we ask the user to make. */
export type Audience = 'fresher' | 'experienced';

export const AUDIENCE: Record<Audience, { name: string; emoji: string; blurb: string }> = {
  fresher: {
    name: 'Fresher',
    emoji: '🎓',
    blurb:
      'Starting out, or first couple of years. Begins with the fundamentals and assumes nothing.',
  },
  experienced: {
    name: 'Experienced',
    emoji: '💼',
    blurb:
      'Skips the basics and goes straight to the questions that separate a senior from a mid-level answer.',
  },
};

/** Which levels each audience is walked through, in the order they meet them. */
const AUDIENCE_LEVELS: Record<Audience, Level[]> = {
  fresher: ['beginner', 'working'],
  experienced: ['working', 'senior', 'architect'],
};

export function isAudience(value: string): value is Audience {
  return value === 'fresher' || value === 'experienced';
}

export interface Concept {
  /** Also the URL path under /learn. Trace docs reference this as conceptId. */
  id: string;
  title: string;
  /** One line on what is actually being tested. Shown in the catalogue. */
  hook: string;
  level: Level;
  /** Which lane this lands in once traced. */
  renderer: RendererId;
  /** Questions this concept is the real answer to. */
  prompts?: string[];
}

export interface Track {
  id: string;
  name: string;
  blurb: string;
  concepts: Concept[];
}

export const TRACKS: Track[] = [
  CSHARP_TRACK,
  {
    id: 'angular',
    name: 'Angular',
    blurb: 'Change detection as a mechanism you can predict, not a black box you fight.',
    concepts: [
      {
        id: 'angular/change-detection/zone',
        title: 'Zone.js patches the browser, then checks everything',
        hook: 'A setTimeout in a third-party library re-renders your whole tree. Watch the dirty-marking walk.',
        level: 'working',
        renderer: 'tree',
      },
      {
        id: 'angular/change-detection/onpush',
        title: 'OnPush: the four things that mark a component dirty',
        hook: 'Not "when data changes" — reference change, event, async pipe, or explicit markForCheck. Nothing else.',
        level: 'senior',
        renderer: 'tree',
      },
      {
        id: 'angular/signals/graph',
        title: 'Signals: a dependency graph, pulled not pushed',
        hook: 'Computed values are lazy and glitch-free. Watch the graph invalidate without recomputing.',
        level: 'senior',
        renderer: 'graph',
      },
      {
        id: 'angular/rxjs/switchmap-vs-mergemap',
        title: 'switchMap vs mergeMap vs concatMap, as marbles',
        hook: 'The typeahead bug is choosing the wrong one. See out-of-order responses arrive and overwrite.',
        level: 'working',
        renderer: 'marbles',
      },
    ],
  },
  {
    id: 'react',
    name: 'React',
    blurb: 'Render, commit, effects — and the closures that capture stale state.',
    concepts: [
      {
        id: 'react/rendering/commit-phase',
        title: 'Render is not the DOM update',
        hook: 'Render, reconcile, commit, then effects. Most "React is slow" answers confuse the first with the third.',
        level: 'working',
        renderer: 'tree',
      },
      {
        id: 'react/hooks/closures-over-state',
        title: 'Why your interval logs the same number forever',
        hook: 'Each render makes a new closure over that render’s state. Step through the two renders and two closures.',
        level: 'working',
        renderer: 'heap',
      },
      {
        id: 'react/reconciliation/keys',
        title: 'Keys, and the input that keeps the wrong value',
        hook: 'Index keys reuse the wrong fiber. Watch state stay behind while the list reorders.',
        level: 'beginner',
        renderer: 'tree',
      },
      {
        id: 'react/server-components/boundary',
        title: 'The server/client boundary is a serialization boundary',
        hook: '"use client" is not "runs in the browser only" — it is where the payload stops being HTML and starts being props.',
        level: 'senior',
        renderer: 'tree',
      },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    blurb: 'Set-based thinking, index access paths, and what isolation levels actually let through.',
    concepts: [
      {
        id: 'sql/execution/logical-order',
        title: 'SQL runs FROM first and SELECT nearly last',
        hook: 'Why you cannot use a SELECT alias in WHERE, but can in ORDER BY. Watch the row set take shape.',
        level: 'beginner',
        renderer: 'rows',
      },
      {
        id: 'sql/indexes/seek-vs-scan',
        title: 'Seek, scan, and the function that killed your index',
        hook: 'WHERE YEAR(created) = 2024 scans. The same predicate as a range seeks. See both walk the B-tree.',
        level: 'working',
        renderer: 'rows',
      },
      {
        id: 'sql/joins/row-multiplication',
        title: 'Your JOIN multiplied the rows, then SUM lied',
        hook: 'One-to-many joins inflate aggregates. Step through the row set before and after.',
        level: 'working',
        renderer: 'rows',
      },
      {
        id: 'sql/isolation/read-phenomena',
        title: 'Dirty, non-repeatable, phantom — as two interleaved sessions',
        hook: 'Isolation levels are a table everyone memorises and nobody pictures. Here they are, as transcripts.',
        level: 'senior',
        renderer: 'rows',
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    blurb: 'The GIL, the event loop, and the object model that surprises people in interviews.',
    concepts: [
      {
        id: 'python/gil/threads-vs-processes',
        title: 'Four threads, one interpreter lock',
        hook: 'CPU-bound threading gets you nothing; I/O-bound threading gets you everything. Watch the lock hand off.',
        level: 'working',
        renderer: 'threads',
      },
      {
        id: 'python/asyncio/event-loop',
        title: 'One thread, a ready queue, and cooperative yielding',
        hook: 'A single blocking call in a coroutine stops every other task. See the loop starve.',
        level: 'working',
        renderer: 'threads',
      },
      {
        id: 'python/generators/lazy-pipelines',
        title: 'Generators: functions that pause',
        hook: 'The frame is kept alive between next() calls. Step through a pipeline that never builds a list.',
        level: 'beginner',
        renderer: 'heap',
      },
      {
        id: 'python/mutability/default-args',
        title: 'The default argument evaluated once, at def time',
        hook: 'Shared mutable defaults, and the reference semantics behind them. Watch the same list get reused.',
        level: 'beginner',
        renderer: 'heap',
      },
    ],
  },
  {
    id: 'agentic',
    name: 'Agentic AI & MCP',
    blurb: 'The loop, the protocol, and the context budget — the parts interviews now actually probe.',
    concepts: [
      {
        id: 'agentic/loop/tool-calling',
        title: 'An agent is a while loop with a stop condition',
        hook: 'Model, tool call, result, model again. Watch the message list grow and the loop decide to stop.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'agentic/mcp/transport-handshake',
        title: 'MCP: initialize, list tools, call, notify',
        hook: 'Client and server over stdio or HTTP. Step through the handshake and one tool invocation.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'agentic/rag/retrieval-pipeline',
        title: 'Chunk, embed, retrieve, rerank — where recall dies',
        hook: 'Most RAG failures are retrieval failures. Watch the wrong chunk win on cosine similarity.',
        level: 'senior',
        renderer: 'graph',
      },
      {
        id: 'agentic/context/window-budget',
        title: 'The context window is a budget, and it compounds',
        hook: 'Every turn re-sends the history. See tokens, cost, and latency grow across a ten-step task.',
        level: 'architect',
        renderer: 'graph',
      },
    ],
  },
];

export const ALL_CONCEPTS: Concept[] = TRACKS.flatMap((t) => t.concepts);

const BY_ID = new Map(ALL_CONCEPTS.map((c) => [c.id, c] as const));
const TRACK_OF = new Map(
  TRACKS.flatMap((t) => t.concepts.map((c) => [c.id, t] as const)),
);

export function conceptById(id: string): Concept | undefined {
  return BY_ID.get(id);
}

export function trackOf(conceptId: string): Track | undefined {
  return TRACK_OF.get(conceptId);
}

/** Previous/next within the same track — used when there is no chosen path. */
export function neighbours(conceptId: string): { prev?: Concept; next?: Concept } {
  const track = TRACK_OF.get(conceptId);
  if (!track) return {};
  const i = track.concepts.findIndex((c) => c.id === conceptId);
  return { prev: track.concepts[i - 1], next: track.concepts[i + 1] };
}

/**
 * The guided path for an audience: easiest level first, then track order.
 *
 * Ordering by difficulty rather than by track is what makes this a path
 * instead of a menu — a fresher meets the gentlest idea in every language
 * before meeting the harder ones.
 */
export function pathFor(audience: Audience): Concept[] {
  const levels = AUDIENCE_LEVELS[audience];
  return levels.flatMap((level) =>
    TRACKS.flatMap((t) => t.concepts.filter((c) => c.level === level)),
  );
}
