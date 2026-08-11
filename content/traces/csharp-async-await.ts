import type { TraceDoc } from '@/lib/trace/types';

/**
 * The flagship trace for the .NET track.
 *
 * Two documents over the same panels so blocking is taught as a comparison
 * rather than a warning: same handler, same request, one `await` and one
 * `.Result`.
 */

const AWAIT_SOURCE = `app.MapGet("/orders/{id}", async (int id, IOrderService svc) =>
{
    Order order  = await svc.GetAsync(id);      // DB round trip  ~9ms
    decimal rate = await svc.GetRateAsync();    // HTTP round trip ~30ms
    return Results.Ok(order.Total * rate);
});`;

export const asyncAwaitTrace: TraceDoc = {
  id: 'csharp/async-await/state-machine',
  conceptId: 'csharp/async-await/state-machine',
  title: 'What await actually does to your threads',
  language: 'csharp',
  renderer: 'threads',
  source: AWAIT_SOURCE,
  steps: [
    {
      id: 'arrive',
      title: 'Request arrives',
      narration:
        'Kestrel accepts GET /orders/42 and dispatches the handler onto a thread pool worker, T7. Nothing about async has happened yet.',
      ops: [
        { op: 'highlight', lines: [1] },
        { op: 'thread', id: 'T7', state: 'running', frame: 'Handler' },
        { op: 'thread', id: 'T3', state: 'idle', frame: null },
        { op: 'thread', id: 'T9', state: 'idle', frame: null },
        { op: 'thread', id: 'T12', state: 'idle', frame: null },
        { op: 'metric', key: 'distinct threads', value: '1' },
        { op: 'metric', key: 'blocked thread-ms', value: '0', tone: 'good' },
        { op: 'metric', key: 'in-flight requests', value: '1' },
        { op: 'log', text: 'T7 ← GET /orders/42' },
      ],
    },
    {
      id: 'machine-created',
      title: 'The compiler rewrote your method',
      narration:
        'There is no method body to run. The C# compiler turned it into a struct state machine with a MoveNext() method and one field per local. state = -1 means "not started"; MoveNext() runs the body up to the first await.',
      misconception:
        'async/await is not syntax sugar over callbacks bolted on at runtime — the rewrite happens at compile time and you can see it in the IL.',
      ops: [
        { op: 'highlight', lines: [2, 3] },
        { op: 'machine', state: -1, fields: { id: '42', order: null, rate: null } },
        { op: 'thread', id: 'T7', state: 'running', frame: 'MoveNext() state -1' },
        { op: 'log', text: 'struct <Handler>d__0 created on the stack' },
      ],
    },
    {
      id: 'db-start',
      title: 'The I/O starts, and returns immediately',
      narration:
        'svc.GetAsync(42) issues the command and registers a socket read with the OS. It returns an incomplete Task<Order> right away. No thread is sitting inside it.',
      ops: [
        { op: 'highlight', lines: [3] },
        { op: 'io', id: 'db', label: 'SELECT * FROM orders WHERE id = 42', state: 'pending' },
        { op: 'log', text: 'Task<Order> returned, IsCompleted = false' },
      ],
    },
    {
      id: 'suspend-1',
      title: 'await suspends: state saved, machine boxed',
      narration:
        'The awaiter is not complete, so the state machine sets state = 0, is boxed onto the heap so it can outlive the stack frame, and hands a continuation to the awaiter. Then MoveNext() returns.',
      misconception:
        'The single allocation in a well-written async method is this box — and only when the operation actually suspends. If the task completes synchronously, nothing is allocated at all.',
      ops: [
        { op: 'machine', state: 0 },
        { op: 'log', text: 'state = 0; box → heap; OnCompleted(continuation)' },
        { op: 'metric', key: 'heap allocations', value: '1 (state machine box)' },
      ],
    },
    {
      id: 'release-1',
      title: 'T7 goes back to the pool — this is the whole point',
      narration:
        'MoveNext() returned, so the handler frame is gone and T7 is free. While the database works, zero threads are dedicated to this request. That is the entire reason async exists on a server: throughput per thread, not speed.',
      misconception:
        '"await waits" is the most expensive misunderstanding in .NET. Nothing waits. The method returns, the thread leaves, and the rest of your method is a callback the runtime will schedule later.',
      ops: [
        { op: 'thread', id: 'T7', state: 'idle', frame: null },
        { op: 'metric', key: 'blocked thread-ms', value: '0', tone: 'good' },
        { op: 'log', text: 'T7 → pool (available for other requests)' },
      ],
    },
    {
      id: 'db-complete',
      title: 'I/O completes on a completion port',
      narration:
        'Nine milliseconds later the database responds. The I/O completion port signals, and the continuation is queued to the thread pool. It is a work item now, sitting in a queue like any other.',
      ops: [
        { op: 'io', id: 'db', label: 'SELECT * FROM orders WHERE id = 42 (9ms)', state: 'completed' },
        { op: 'queue', action: 'push', item: 'MoveNext() @ state 0' },
        { op: 'log', text: 'IOCP → ThreadPool.UnsafeQueueUserWorkItem' },
      ],
    },
    {
      id: 'resume-1',
      title: 'A different thread resumes you',
      narration:
        'T3 dequeues the continuation and calls MoveNext() at state 0. Your method is now running on a thread that never saw its beginning.',
      misconception:
        'Anything thread-affine breaks here: thread statics, [ThreadStatic] caches, thread culture set earlier, lock re-entrancy assumptions. This is also why HttpContext must not be captured across an await in a background task.',
      ops: [
        { op: 'queue', action: 'pop' },
        { op: 'thread', id: 'T3', state: 'running', frame: 'MoveNext() state 0' },
        { op: 'machine', state: 0, fields: { order: 'Order#42 (Total 120.00)' } },
        { op: 'metric', key: 'distinct threads', value: '2' },
        { op: 'log', text: 'resumed on T3 ≠ T7' },
      ],
    },
    {
      id: 'http-start',
      title: 'Second await, same mechanics',
      narration:
        'order is stored in the state machine field, GetRateAsync() starts an outbound HTTP call, state becomes 1, and T3 is released. One state machine, many suspension points.',
      ops: [
        { op: 'highlight', lines: [4] },
        { op: 'io', id: 'http', label: 'GET rates.example.com/usd', state: 'pending' },
        { op: 'machine', state: 1 },
        { op: 'thread', id: 'T3', state: 'idle', frame: null },
        { op: 'log', text: 'state = 1; T3 → pool' },
      ],
    },
    {
      id: 'resume-2',
      title: 'Resume again, on yet another thread',
      narration:
        'Thirty milliseconds later the HTTP response arrives and T9 picks up the continuation at state 1. Three threads have touched this request; none of them ever waited.',
      ops: [
        { op: 'io', id: 'http', label: 'GET rates.example.com/usd (30ms)', state: 'completed' },
        { op: 'queue', action: 'push', item: 'MoveNext() @ state 1' },
        { op: 'queue', action: 'pop' },
        { op: 'thread', id: 'T9', state: 'running', frame: 'MoveNext() state 1' },
        { op: 'machine', state: 1, fields: { rate: '1.09' } },
        { op: 'metric', key: 'distinct threads', value: '3' },
      ],
    },
    {
      id: 'complete',
      title: 'state = -2: done',
      narration:
        'The multiplication runs, state is set to -2 (the terminal state), and SetResult completes the Task the framework has been holding. ASP.NET Core writes the response.',
      ops: [
        { op: 'highlight', lines: [5] },
        { op: 'machine', state: -2, fields: { result: '130.80' } },
        { op: 'thread', id: 'T9', state: 'idle', frame: null },
        { op: 'metric', key: 'blocked thread-ms', value: '0', tone: 'good' },
        { op: 'log', text: 'builder.SetResult(130.80) → 200 OK' },
      ],
    },
    {
      id: 'summary',
      title: '39 ms of latency, 0 ms of blocked thread time',
      narration:
        'The request took 39 ms wall-clock and consumed almost no thread time. With four workers this server can hold hundreds of concurrent requests, because concurrency here is bounded by memory and sockets, not by threads. Now switch to the .Result version.',
      ops: [
        { op: 'metric', key: 'in-flight capacity', value: 'hundreds', tone: 'good' },
        { op: 'log', text: 'wall clock 39ms · thread time ~0.2ms' },
      ],
    },
  ],
};

const BLOCKING_SOURCE = `app.MapGet("/orders/{id}", (int id, IOrderService svc) =>
{
    Order order  = svc.GetAsync(id).Result;     // blocks this thread
    decimal rate = svc.GetRateAsync().Result;   // blocks it again
    return Results.Ok(order.Total * rate);
});`;

export const blockingResultTrace: TraceDoc = {
  id: 'csharp/async-await/sync-over-async',
  conceptId: 'csharp/async-await/state-machine',
  title: 'The same handler with .Result — thread pool starvation',
  language: 'csharp',
  renderer: 'threads',
  source: BLOCKING_SOURCE,
  steps: [
    {
      id: 'arrive',
      title: 'Identical request, non-async handler',
      narration:
        'Same endpoint, same service, same I/O. The only change is .Result instead of await — and the lambda is no longer async, so there is no state machine at all.',
      ops: [
        { op: 'highlight', lines: [1] },
        { op: 'thread', id: 'T7', state: 'running', frame: 'Handler' },
        { op: 'thread', id: 'T3', state: 'idle', frame: null },
        { op: 'thread', id: 'T9', state: 'idle', frame: null },
        { op: 'thread', id: 'T12', state: 'idle', frame: null },
        { op: 'metric', key: 'free workers', value: '3 / 4' },
        { op: 'metric', key: 'blocked thread-ms', value: '0' },
        { op: 'metric', key: 'queued requests', value: '0' },
      ],
    },
    {
      id: 'block',
      title: '.Result parks the thread on a wait handle',
      narration:
        'The task is incomplete, so .Result blocks. T7 is now sleeping inside a wait handle for 9 ms — occupied, unusable, and invisible to CPU graphs because it is not burning CPU.',
      misconception:
        'Blocking does not show up as high CPU. A starved server looks idle in a CPU dashboard while latency goes vertical — which is exactly why this bug survives to production.',
      ops: [
        { op: 'highlight', lines: [3] },
        { op: 'io', id: 'db', label: 'SELECT * FROM orders WHERE id = 42', state: 'pending' },
        { op: 'thread', id: 'T7', state: 'blocked', frame: 'WaitHandle.Wait' },
        { op: 'metric', key: 'free workers', value: '3 / 4', tone: 'warn' },
        { op: 'metric', key: 'blocked thread-ms', value: '9', tone: 'warn' },
        { op: 'log', text: 'T7 BLOCKED (not idle, not available)' },
      ],
    },
    {
      id: 'load',
      title: 'Load arrives and every worker does the same thing',
      narration:
        'Three more requests hit the same endpoint. Each grabs a worker and each blocks on .Result. All four pool threads are now asleep waiting for I/O that needs no thread at all.',
      ops: [
        { op: 'thread', id: 'T3', state: 'blocked', frame: 'WaitHandle.Wait' },
        { op: 'thread', id: 'T9', state: 'blocked', frame: 'WaitHandle.Wait' },
        { op: 'thread', id: 'T12', state: 'blocked', frame: 'WaitHandle.Wait' },
        { op: 'io', id: 'db2', label: '3 more DB round trips', state: 'pending' },
        { op: 'metric', key: 'free workers', value: '0 / 4', tone: 'bad' },
        { op: 'metric', key: 'blocked thread-ms', value: '36', tone: 'bad' },
      ],
    },
    {
      id: 'queue',
      title: 'Request 5 onwards has nowhere to run',
      narration:
        'New requests are queued. They are not slow because the database is slow — they have not started. The work item queue is growing while every thread sleeps.',
      ops: [
        { op: 'queue', action: 'push', item: 'request #5' },
        { op: 'queue', action: 'push', item: 'request #6' },
        { op: 'queue', action: 'push', item: 'request #7' },
        { op: 'metric', key: 'queued requests', value: '3', tone: 'bad' },
        { op: 'log', text: 'ThreadPool queue depth 3 and climbing' },
      ],
    },
    {
      id: 'injection',
      title: 'The pool grows at 1–2 threads per second',
      narration:
        'The hill-climbing algorithm notices the starvation and injects threads — but slowly, roughly one or two per second, because rapid injection destroys throughput in the normal case. Arrival rate is 200/s. The gap is the outage.',
      misconception:
        'Raising ThreadPool.SetMinThreads is a tourniquet, not a fix: you are paying ~1 MB of stack per thread to do nothing but sleep.',
      ops: [
        { op: 'thread', id: 'T15', state: 'blocked', frame: 'injected → blocked' },
        { op: 'queue', action: 'push', item: 'request #8 … #74' },
        { op: 'metric', key: 'queued requests', value: '70', tone: 'bad' },
        { op: 'metric', key: 'p99 latency', value: '4200 ms', tone: 'bad' },
      ],
    },
    {
      id: 'deadlock',
      title: 'On a single-threaded SynchronizationContext this deadlocks outright',
      narration:
        'In a UI app or legacy ASP.NET, the continuation must run on the captured context — the very thread you just blocked. It can never run, so the task can never complete, so the block never ends. Not slow: stopped, permanently.',
      misconception:
        'ConfigureAwait(false) prevents this specific deadlock, but it treats the symptom. The fix is to stop blocking: async all the way from the entry point down.',
      ops: [
        { op: 'io', id: 'ctx', label: 'continuation waiting for the UI thread', state: 'pending' },
        { op: 'metric', key: 'p99 latency', value: '∞ (deadlock)', tone: 'bad' },
        { op: 'log', text: 'thread holds the context AND waits for it' },
      ],
    },
    {
      id: 'summary',
      title: 'Same I/O, same database, 100× worse',
      narration:
        'Nothing about the workload changed. Switch back to the await version and compare the two metric strips: identical latency per request, opposite behaviour under concurrency. That comparison is the answer to the interview question.',
      ops: [
        { op: 'metric', key: 'blocked thread-ms', value: '36+ per 4 requests', tone: 'bad' },
        { op: 'metric', key: 'in-flight capacity', value: '= worker count', tone: 'bad' },
      ],
    },
  ],
};

export const csharpAsyncTraces = { await: asyncAwaitTrace, block: blockingResultTrace };
