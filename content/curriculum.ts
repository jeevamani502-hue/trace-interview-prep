import type { RendererId } from '@/lib/trace/types';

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
  architect: 'Expert',
};

export const LEVEL_BLURB: Record<Level, string> = {
  beginner: 'What the language actually does with your data. Assumes nothing.',
  working: 'The questions that come up in almost every interview, at every company.',
  senior: 'Where "it works" stops being the answer: memory, lifetime and concurrency.',
  architect: 'The last mile — allocation, cache lines and throughput under real load.',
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
  {
    id: 'csharp',
    name: 'C# / .NET',
    blurb:
      'The full ladder: what a variable really holds, all the way to allocation-free code under load.',
    concepts: [
      // ---------- Beginner: what the language does with your data ----------
      {
        id: 'csharp/basics/value-vs-reference',
        title: 'What a variable actually holds',
        hook: 'Some variables hold the thing. Some hold the address of the thing. Almost every beginner bug comes from mixing those up.',
        level: 'beginner',
        renderer: 'heap',
        prompts: [
          'What is the difference between a value type and a reference type?',
          'What goes on the stack and what goes on the heap?',
          'If I pass an object to a method and change it, does the caller see the change?',
          'What does `ref` actually do?',
        ],
      },
      {
        id: 'csharp/basics/strings-immutable',
        title: 'Why strings are immutable, and why += in a loop hurts',
        hook: 'You never change a string. You make another one, and abandon the old — a thousand times, in that loop.',
        level: 'beginner',
        renderer: 'heap',
        prompts: [
          'Are strings mutable in C#?',
          'Why use StringBuilder instead of string concatenation?',
          'What is string interning?',
        ],
      },
      {
        id: 'csharp/basics/boxing',
        title: 'Boxing: the allocation you never asked for',
        hook: 'An int is a value. Put it somewhere that expects an object and the runtime quietly wraps it on the heap.',
        level: 'beginner',
        renderer: 'heap',
        prompts: [
          'What is boxing and unboxing?',
          'Why is boxing a performance problem?',
          'How do generics avoid boxing?',
        ],
      },
      {
        id: 'csharp/basics/null',
        title: 'Null is not zero, and not empty',
        hook: 'It is the absence of an address. NullReferenceException is the runtime following a signpost that points nowhere.',
        level: 'beginner',
        renderer: 'heap',
        prompts: [
          'What causes a NullReferenceException?',
          'What is the difference between null, empty and default?',
          'What do nullable reference types actually change?',
        ],
      },
      {
        id: 'csharp/basics/equality',
        title: '== and Equals are not the same question',
        hook: 'One asks "is this the same object?", the other asks "do these mean the same thing?" — and for strings, one of them lies to you.',
        level: 'beginner',
        renderer: 'heap',
        prompts: [
          'What is the difference between == and .Equals()?',
          'Why must you override GetHashCode when you override Equals?',
          'How does equality differ for records, structs and classes?',
        ],
      },
      {
        id: 'csharp/basics/arrays-vs-list',
        title: 'How List<T> grows, and what that costs',
        hook: 'It is an array in a trench coat. When it fills up it allocates a bigger one and copies everything across.',
        level: 'beginner',
        renderer: 'heap',
      },
      {
        id: 'csharp/basics/static-vs-instance',
        title: 'Static: one copy, shared by everyone, forever',
        hook: 'Convenient in a console app, a data race and a memory leak in a web app.',
        level: 'beginner',
        renderer: 'heap',
      },

      // ---------- Intermediate: the everyday interview ----------
      {
        id: 'csharp/oop/interface-vs-abstract',
        title: 'Interface or abstract class?',
        hook: 'A job description versus a half-built machine. The answer is about what you are promising, not about syntax.',
        level: 'working',
        renderer: 'graph',
        prompts: [
          'When would you use an abstract class over an interface?',
          'Can an interface have implementation now?',
          'Why can a class implement many interfaces but inherit one base class?',
        ],
      },
      {
        id: 'csharp/oop/virtual-override-new',
        title: 'virtual, override, and the `new` that fools you',
        hook: 'Two ways to replace a method. One really replaces it; the other just hides it, and which one runs depends on how you are holding the object.',
        level: 'working',
        renderer: 'graph',
        prompts: [
          'What is the difference between overriding and hiding a method?',
          'What does the `new` keyword do on a method?',
          'What is a virtual method table?',
        ],
      },
      {
        id: 'csharp/linq/deferred-execution',
        title: 'A LINQ query is a recipe, not a meal',
        hook: 'Nothing has run yet. It runs when you look at it — and it runs again every time you look again.',
        level: 'working',
        renderer: 'rows',
        prompts: [
          'What is deferred execution in LINQ?',
          'What is the difference between IEnumerable and IQueryable?',
          'Why can enumerating a query twice hit the database twice?',
          'When should you call .ToList()?',
        ],
      },
      {
        id: 'csharp/async-await/state-machine',
        title: 'What await actually does to your threads',
        hook: 'The answer is not "it waits". Watch the thread walk away, and the work come back on a different one.',
        level: 'working',
        renderer: 'threads',
        prompts: [
          'What does async/await actually do under the hood?',
          'Why is blocking on .Result dangerous in ASP.NET Core?',
          'Does async make a single request faster?',
          'Why does ConfigureAwait(false) matter, and when does it not?',
        ],
      },
      {
        id: 'csharp/di/lifetimes',
        title: 'Captive dependencies: when scoped becomes singleton',
        hook: 'A DbContext injected into a singleton outlives every request — and starts handing one user another user’s data.',
        level: 'working',
        renderer: 'graph',
        prompts: [
          'What are the three DI lifetimes and when do you use each?',
          'What is a captive dependency?',
          'Why does injecting a DbContext into a singleton break?',
        ],
      },
      {
        id: 'csharp/exceptions/throw-vs-throw-ex',
        title: '`throw ex` erases the crime scene',
        hook: 'One character difference, and your stack trace now starts at the catch block instead of the bug.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'csharp/delegates/events',
        title: 'Delegates and events: a doorbell with a subscriber list',
        hook: 'And the reason a forgotten -= keeps whole objects alive long after you thought they were gone.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'csharp/collections/dictionary-hashing',
        title: 'How a Dictionary finds anything instantly',
        hook: 'Buckets, hash codes, and what happens when you mutate a key after inserting it.',
        level: 'working',
        renderer: 'heap',
      },
      {
        id: 'csharp/records/value-equality',
        title: 'Records: equality by value, copies by `with`',
        hook: 'A class where two different objects can be equal, and where changing one means making a new one.',
        level: 'working',
        renderer: 'heap',
      },
      {
        id: 'csharp/generics/constraints',
        title: 'Generics are not templates — one implementation, many types',
        hook: 'Why List<int> and List<string> share code differently, and what a constraint really buys you.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'csharp/aspnet/request-pipeline',
        title: 'Middleware is a linked list you build backwards',
        hook: 'Order changes behaviour: auth after routing, exceptions outermost. Watch a request fold through it and come back.',
        level: 'working',
        renderer: 'graph',
      },
      {
        id: 'csharp/ef-core/change-tracking',
        title: 'Change tracking and the N+1 you did not write',
        hook: 'One lazy-loaded navigation property inside a loop becomes 400 round trips.',
        level: 'working',
        renderer: 'rows',
      },

      // ---------- Advanced: memory, lifetime, concurrency ----------
      {
        id: 'csharp/gc/generations',
        title: 'The garbage collector runs a three-drawer office',
        hook: 'Allocation is nearly free. Surviving is what costs you — and a gen 2 collection stops the world.',
        level: 'senior',
        renderer: 'heap',
        prompts: [
          'How does .NET garbage collection work?',
          'What are generations and why do they exist?',
          'What is the large object heap and why is it special?',
          'What is the difference between workstation and server GC?',
        ],
      },
      {
        id: 'csharp/disposable/using',
        title: 'IDisposable: the things the GC cannot clean up',
        hook: 'The collector knows about memory. It knows nothing about your file handle, your socket or your database connection.',
        level: 'senior',
        renderer: 'heap',
        prompts: [
          'What is IDisposable for, if there is a garbage collector?',
          'What does a `using` statement compile to?',
          'When do you need a finalizer, and why is it a last resort?',
        ],
      },
      {
        id: 'csharp/threading/locks-and-races',
        title: 'The race you cannot reproduce locally',
        hook: 'Two threads, one check-then-act, and an interleaving that only shows up under load.',
        level: 'senior',
        renderer: 'threads',
        prompts: [
          'What is a race condition?',
          'What does lock actually do?',
          'When would you use Interlocked instead of a lock?',
          'What is a deadlock and how do you avoid one?',
        ],
      },
      {
        id: 'csharp/async/configureawait',
        title: 'ConfigureAwait, and the deadlock it dodges',
        hook: 'Why library code says false, why ASP.NET Core no longer cares, and why UI code still does.',
        level: 'senior',
        renderer: 'threads',
      },
      {
        id: 'csharp/async/task-vs-valuetask',
        title: 'Task, ValueTask, and the allocation per call',
        hook: 'When the answer is usually already cached, allocating a Task to say so is the whole cost.',
        level: 'senior',
        renderer: 'heap',
      },
      {
        id: 'csharp/async/cancellation',
        title: 'CancellationToken: nobody cancels you, you cancel yourself',
        hook: 'The token is a signal, not a kill switch. If you never look at it, nothing stops.',
        level: 'senior',
        renderer: 'threads',
      },
      {
        id: 'csharp/linq/expression-trees',
        title: 'How IQueryable turns your lambda into SQL',
        hook: 'The same lambda is either code or data, depending on which interface you handed it to.',
        level: 'senior',
        renderer: 'graph',
      },
      {
        id: 'csharp/generics/variance',
        title: 'in, out, and why List<Dog> is not a List<Animal>',
        hook: 'The rule that looks arbitrary until you watch what would break if it were allowed.',
        level: 'senior',
        renderer: 'graph',
      },

      // ---------- Expert: allocation, cache, throughput ----------
      {
        id: 'csharp/memory/span',
        title: 'Span<T>: a window onto memory, not a copy of it',
        hook: 'Substring allocates. Slicing does not. This is how modern .NET parses without touching the heap.',
        level: 'architect',
        renderer: 'heap',
        prompts: [
          'What problem does Span<T> solve?',
          'Why can a Span not be stored in a field or used across an await?',
          'When would you reach for Memory<T> instead?',
        ],
      },
      {
        id: 'csharp/memory/false-sharing',
        title: 'False sharing: two threads fighting over one cache line',
        hook: 'Two counters, no shared variable, no lock — and the CPU still serialises them.',
        level: 'architect',
        renderer: 'threads',
      },
      {
        id: 'csharp/concurrency/channels',
        title: 'Channels and backpressure',
        hook: 'An unbounded queue is a memory leak with good manners. Watch a bounded one push back instead.',
        level: 'architect',
        renderer: 'threads',
      },
      {
        id: 'csharp/perf/struct-copies',
        title: 'The struct that copies itself everywhere',
        hook: 'readonly, in, and the defensive copies the compiler inserts when you forget them.',
        level: 'architect',
        renderer: 'heap',
      },
    ],
  },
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
