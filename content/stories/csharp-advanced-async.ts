import type { Story } from '@/lib/story/types';

export const valueTaskStory: Story = {
  conceptId: 'csharp/async/task-vs-valuetask',
  key: 'receipt',
  label: 'The receipt',
  analogy: 'a receipt for food that is already on the table',
  zones: [
    { id: 'you', label: 'The caller', x: 2, y: 13, w: 40, h: 76 },
    { id: 'svc', label: 'The cache and the database', x: 48, y: 13, w: 50, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'task',
      title: 'A Task is a receipt: proof that something is coming',
      caption:
        'You asked for data that is not ready. You get a slip of paper you can come back with later. That slip is a real object, and making it costs something.',
      inCode: 'An incomplete Task is a heap allocation. Entirely worth it when there is genuinely something to wait for.',
      actors: [
        { id: 'c', emoji: '🧑', label: 'caller', x: 20, y: 46 },
        { id: 'r', emoji: '🧾', label: 'Task<Order>', x: 64, y: 46, focus: true },
        { id: 'db', emoji: '🗄️', label: 'database — 9 ms', x: 86, y: 46, big: true, mood: 'busy' },
      ],
      links: [{ from: 'db', to: 'r', label: 'coming later' }],
    },
    {
      id: 'cached',
      title: 'But usually the food is already on the table',
      caption:
        'The answer is in the cache. There is nothing to wait for — and yet a receipt is still printed, handed over, and thrown away one line later.',
      inCode:
        'A method returning Task<T> allocates even when it completes synchronously. For a cache with a high hit rate, that allocation is the entire cost of the call.',
      actors: [
        { id: 'c', emoji: '🧑', label: 'caller', x: 24, y: 46 },
        { id: 'r', emoji: '🧾', label: 'Task — pointless', x: 48, y: 46, mood: 'sad', focus: true },
        { id: 'cache', emoji: '⚡', label: 'cache hit — already here', x: 80, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'cache', to: 'r', tone: 'bad', label: 'wrapped anyway' }],
    },
    {
      id: 'million',
      title: 'A million calls, a 99% hit rate, a million receipts',
      caption:
        'None of that paper did anything. It was printed, glanced at, and swept up — a million times, for work that never had to wait.',
      inCode:
        'This is a garbage-collection problem, not a latency problem: short-lived objects allocated in a hot path, all of which must be swept.',
      actors: [
        { id: 'r1', emoji: '🧾', label: 'garbage', x: 56, y: 30, mood: 'sad' },
        { id: 'r2', emoji: '🧾', label: 'garbage', x: 72, y: 56, mood: 'sad' },
        { id: 'r3', emoji: '🧾', label: 'garbage', x: 56, y: 78, mood: 'sad' },
        { id: 'bin', emoji: '🗑️', label: '1,000,000 receipts', x: 84, y: 36, big: true },
        { id: 'c', emoji: '🧑', label: 'the actual work', x: 20, y: 46 },
      ],
    },
    {
      id: 'valuetask',
      title: 'ValueTask: if it is already there, just hand it over',
      caption:
        'No paperwork for something you can give away immediately. The receipt is only printed on the rare occasion you genuinely have to wait.',
      inCode:
        'ValueTask<T> is a struct that either carries the result directly or wraps a Task when the operation really is asynchronous. No allocation on the synchronous path.',
      actors: [
        { id: 'c', emoji: '🧑', label: 'caller', x: 20, y: 46 },
        { id: 'v', emoji: '🍽️', label: 'ValueTask — the result itself', x: 56, y: 46, big: true, focus: true, mood: 'happy' },
        { id: 'cache', emoji: '⚡', label: 'cache hit', x: 84, y: 46, mood: 'happy' },
      ],
      links: [{ from: 'cache', to: 'v', tone: 'good', label: 'handed straight over' }],
    },
    {
      id: 'rules',
      title: 'The catch: the receipt is good for one use only',
      caption:
        'You may redeem it once. Trying to use it twice, or putting it in your pocket for later, is where this goes wrong.',
      inCode:
        'Await a ValueTask exactly once, and never store it, await it twice, or call .Result on it. If you need any of that, call AsTask() — or just return Task.',
      actors: [
        { id: 'ok', emoji: '✅', label: 'await once', x: 24, y: 34, mood: 'happy' },
        { id: 'no1', emoji: '❌', label: 'await twice', x: 66, y: 30, mood: 'sad' },
        { id: 'no2', emoji: '❌', label: 'store in a field', x: 66, y: 56, mood: 'sad' },
        { id: 'no3', emoji: '❌', label: 'Task.WhenAll over them', x: 66, y: 80, mood: 'sad' },
      ],
    },
    {
      id: 'when',
      title: 'So use it where the fast path is the common path',
      caption:
        'Almost always cached, almost always buffered, almost always already read. Everywhere else, a plain Task is simpler and free of these rules.',
      inCode:
        'Default to Task. Reach for ValueTask in measured hot paths that usually complete synchronously — the pattern Stream and pipelines use.',
      actors: [
        { id: 'yes', emoji: '⚡', label: 'hot path, usually synchronous', x: 24, y: 46, big: true, mood: 'happy' },
        { id: 'plain', emoji: '🧾', label: 'everything else: Task', x: 74, y: 46, big: true },
      ],
    },
  ],
  sayThis: [
    'A Task is a heap allocation even when the method completes synchronously, so a method that almost always hits a cache allocates for nothing on nearly every call.',
    'ValueTask is a struct that carries the result directly on the synchronous path and only wraps a Task when it genuinely has to wait.',
    'The price is strict rules: await it exactly once, never store it, never await it twice. Default to Task and use ValueTask in measured hot paths.',
  ],
};
