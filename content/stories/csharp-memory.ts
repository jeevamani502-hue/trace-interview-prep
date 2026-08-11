import type { Story } from '@/lib/story/types';

export const gcGenerationsStory: Story = {
  conceptId: 'csharp/gc/generations',
  key: 'office',
  label: 'The three-drawer office',
  analogy: 'a desk, a drawer and an archive room',
  zones: [
    { id: 'g0', label: 'Gen 0 — the desk', x: 2, y: 13, w: 30, h: 76 },
    { id: 'g1', label: 'Gen 1 — the drawer', x: 35, y: 13, w: 28, h: 76 },
    { id: 'g2', label: 'Gen 2 — the archive', x: 66, y: 13, w: 32, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'alloc',
      title: 'Everything new lands on the desk',
      caption:
        'Making a new object is almost free — the runtime slides a marker along and hands you the space next to the last one.',
      inCode:
        'Allocation in gen 0 is a pointer bump. This is why "allocating is cheap" is true in .NET; it is surviving that costs you.',
      actors: [
        { id: 'o1', emoji: '📄', label: 'new', x: 10, y: 36 },
        { id: 'o2', emoji: '📄', label: 'new', x: 20, y: 52 },
        { id: 'o3', emoji: '📄', label: 'new', x: 12, y: 70 },
        { id: 'o4', emoji: '📄', label: 'new', x: 24, y: 82 },
      ],
    },
    {
      id: 'collect0',
      title: 'The desk fills up, so it gets tidied',
      caption:
        'Most of what is on it is already rubbish — temporary things made by a method that has already finished.',
      inCode:
        'A gen 0 collection is quick because it only examines gen 0, and the generational hypothesis says nearly all of it is dead.',
      actors: [
        { id: 'o1', emoji: '📄', label: 'dead', x: 10, y: 36, mood: 'sad' },
        { id: 'o2', emoji: '📄', label: 'still used', x: 20, y: 52, focus: true },
        { id: 'o3', emoji: '📄', label: 'dead', x: 12, y: 70, mood: 'sad' },
        { id: 'o4', emoji: '📄', label: 'dead', x: 24, y: 82, mood: 'sad' },
        { id: 'bin', emoji: '🗑️', label: 'swept away, free', x: 16, y: 24 },
      ],
    },
    {
      id: 'promote1',
      title: 'The few survivors are moved into the drawer',
      caption:
        'Anything still in use gets carried across. That carrying is the real cost of a tidy-up — not the throwing away.',
      inCode:
        'Survivors are promoted to gen 1 and the remaining space is compacted. Collection cost is proportional to what lives, not to what died.',
      actors: [
        { id: 'o2', emoji: '📄', label: 'promoted', x: 49, y: 52, focus: true, mood: 'happy' },
        { id: 'desk', emoji: '✨', label: 'desk empty again', x: 16, y: 52 },
      ],
      links: [{ from: 'desk', to: 'o2', tone: 'good', label: 'copied across' }],
    },
    {
      id: 'promote2',
      title: 'Survive the drawer and you end up in the archive',
      caption:
        'Anything that lasts long enough moves in permanently: your caches, and everything you set up once when the application started.',
      inCode:
        'Gen 2 holds long-lived objects. Being there is fine — the problem is objects that live just long enough to reach it and then die.',
      actors: [
        { id: 'o2', emoji: '📄', label: 'long-lived', x: 82, y: 40, focus: true },
        { id: 'cache', emoji: '🗃️', label: 'your cache', x: 82, y: 66 },
        { id: 'drawer', emoji: '📄', label: 'passing through', x: 49, y: 52 },
      ],
      links: [{ from: 'drawer', to: 'o2', label: 'promoted again' }],
    },
    {
      id: 'gen2',
      title: 'Cleaning the archive stops the whole office',
      caption:
        'To be sure nothing in there is still needed, everything in the building has to be checked — and everyone puts their pens down while it happens.',
      inCode:
        'A gen 2 collection walks the entire heap. Even with background GC doing most of the work concurrently, this is where your pause times come from.',
      actors: [
        { id: 'stop', emoji: '⏸️', label: 'everything pauses', x: 16, y: 46, big: true, mood: 'sad' },
        { id: 'w1', emoji: '🧹', label: 'checking everything', x: 49, y: 46, mood: 'busy' },
        { id: 'o2', emoji: '📄', label: 'archive', x: 82, y: 40 },
        { id: 'cache', emoji: '🗃️', label: 'archive', x: 82, y: 66 },
      ],
    },
    {
      id: 'loh',
      title: 'Big things skip the desk entirely',
      caption:
        'Anything bulky goes straight to a separate room and is never shuffled around, because moving it would cost more than living with the gaps it leaves.',
      inCode:
        'Objects over about 85 KB go on the Large Object Heap, which is collected with gen 2 and is not compacted by default — so it fragments. Large arrays and buffers are the usual culprits.',
      actors: [
        { id: 'big', emoji: '📦', label: 'byte[100_000]', x: 82, y: 40, big: true, focus: true },
        { id: 'gap', emoji: '🕳️', label: 'gaps never closed', x: 82, y: 74, mood: 'sad' },
        { id: 'desk', emoji: '📄', label: 'small objects', x: 16, y: 52 },
      ],
    },
    {
      id: 'lesson',
      title: 'So: short-lived is cheap, middle-aged is expensive',
      caption:
        'Rubbish that dies on the desk costs almost nothing. The costly objects are the ones that live just long enough to be carried twice, and then die anyway.',
      inCode:
        'This is the argument for pooling buffers and for not holding references longer than needed: promote less, and the expensive collections stay rare.',
      actors: [
        { id: 'cheap', emoji: '✅', label: 'dies on the desk — free', x: 16, y: 40, mood: 'happy' },
        { id: 'bad', emoji: '⚠️', label: 'promoted, then dies — costly', x: 49, y: 66, big: true, mood: 'sad' },
        { id: 'fine', emoji: '✅', label: 'lives forever — fine', x: 82, y: 40, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'The heap is generational: new objects start in gen 0, and anything that survives a collection is promoted. Collections cost in proportion to what survives, not what died.',
    'Gen 0 collections are frequent and cheap; gen 2 walks the whole heap and is where pause times come from. Objects over roughly 85 KB go on the Large Object Heap, which is not compacted by default and therefore fragments.',
    'The practical takeaway is that allocation is cheap but promotion is not — the expensive object is the one that lives just long enough to be promoted and then dies.',
  ],
};

export const disposableStory: Story = {
  conceptId: 'csharp/disposable/using',
  key: 'key',
  label: 'The borrowed key',
  analogy: 'a key you borrowed and have to give back',
  zones: [
    { id: 'managed', label: 'Memory — the collector’s job', x: 2, y: 13, w: 44, h: 76 },
    { id: 'native', label: 'Outside the runtime', x: 52, y: 13, w: 46, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'scope',
      title: 'The collector tidies memory, and only memory',
      caption:
        'It knows how to clear a desk. It has no idea that you borrowed a key from the building manager, because the key is not yours and was never on the desk.',
      inCode:
        'The GC manages managed memory. File handles, sockets, database connections and window handles belong to the operating system and are invisible to it.',
      actors: [
        { id: 'gc', emoji: '🧹', label: 'the collector', x: 22, y: 40, big: true },
        { id: 'mem', emoji: '📦', label: 'your objects', x: 22, y: 74 },
        { id: 'key', emoji: '🔑', label: 'an OS file handle', x: 74, y: 46, big: true },
      ],
    },
    {
      id: 'open',
      title: 'new FileStream — you have borrowed the key',
      caption:
        'The object in your hand is tiny. What it is holding on your behalf is the thing that matters, and only one person may hold it at a time.',
      inCode: 'The managed object is a few dozen bytes; the handle it wraps is an exclusive, limited resource.',
      actors: [
        { id: 'obj', emoji: '📄', label: 'FileStream object', x: 22, y: 46 },
        { id: 'key', emoji: '🔑', label: 'the file is now locked', x: 74, y: 46, big: true, focus: true },
      ],
      links: [{ from: 'obj', to: 'key', dashed: true, label: 'holds' }],
    },
    {
      id: 'forget',
      title: 'Drop the object and the memory goes — the key does not',
      caption:
        'The desk gets cleared. The file stays locked. The next person who asks for it is simply told no, and nobody can explain why.',
      inCode:
        'This is non-deterministic cleanup: the collector may not run for a long time, and there is no guarantee about when — or whether — a finalizer runs at shutdown.',
      actors: [
        { id: 'obj', emoji: '💨', label: 'object collected', x: 22, y: 46, mood: 'sad' },
        { id: 'key', emoji: '🔒', label: 'still locked', x: 74, y: 40, big: true, mood: 'sad' },
        { id: 'other', emoji: '🧑', label: 'next caller: denied', x: 74, y: 76, mood: 'sad' },
      ],
      links: [{ from: 'other', to: 'key', tone: 'bad', label: 'blocked' }],
    },
    {
      id: 'using',
      title: '`using` — you give it back on the way out, always',
      caption:
        'The key is returned the moment you leave the room. It does not matter whether you walked out calmly or fell out backwards.',
      inCode:
        'using compiles into try/finally with Dispose() in the finally block, so an exception still releases the handle. That is the entire point of it.',
      actors: [
        { id: 'obj', emoji: '📄', label: 'using var fs = …', x: 22, y: 40 },
        { id: 'exit', emoji: '🚪', label: 'finally { Dispose() }', x: 22, y: 74, mood: 'happy' },
        { id: 'key', emoji: '🔑', label: 'returned immediately', x: 74, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'exit', to: 'key', tone: 'good', label: 'given back' }],
    },
    {
      id: 'finalizer',
      title: 'The finalizer is the janitor who eventually notices',
      caption:
        'A safety net, not a plan. He comes round on his own schedule, long after you left, and having him on the rota makes your object stay in the building longer.',
      inCode:
        'A finalizer makes the object survive at least one extra collection so it can be finalised. Implement the full Dispose pattern and call GC.SuppressFinalize when Dispose runs properly.',
      actors: [
        { id: 'jan', emoji: '🧑‍🔧', label: 'finalizer — later, maybe', x: 24, y: 46, big: true },
        { id: 'obj', emoji: '📄', label: 'survives an extra collection', x: 24, y: 80, mood: 'sad' },
        { id: 'key', emoji: '🔑', label: 'released eventually', x: 74, y: 46, big: true },
      ],
      links: [{ from: 'jan', to: 'key', dashed: true, label: 'eventually' }],
    },
    {
      id: 'async',
      title: 'And if giving it back takes a trip, say goodbye asynchronously',
      caption:
        'Some things have to send a message before they can be handed over — a connection has to tell the other end it is closing.',
      inCode:
        'await using and IAsyncDisposable exist because Dispose cannot block on network work without holding a thread hostage.',
      actors: [
        { id: 'obj', emoji: '📄', label: 'await using var conn = …', x: 24, y: 46 },
        { id: 'key', emoji: '🔑', label: 'closes over the network', x: 74, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'obj', to: 'key', tone: 'good', label: 'DisposeAsync()' }],
    },
  ],
  sayThis: [
    'The garbage collector manages memory only. IDisposable exists for everything it knows nothing about: file handles, sockets, database connections and other operating system resources.',
    'A using block compiles to try/finally with Dispose in the finally, so the resource is released even when an exception is thrown — that determinism is the whole point.',
    'A finalizer is a backstop, not a strategy: it runs non-deterministically and makes the object survive an extra collection, which is why the Dispose pattern calls GC.SuppressFinalize.',
  ],
};

export const spanStory: Story = {
  conceptId: 'csharp/memory/span',
  key: 'window',
  label: 'The window frame',
  analogy: 'a window frame laid over a page, instead of a photocopy',
  zones: [
    { id: 'heap', label: 'The heap', x: 2, y: 13, w: 56, h: 76, tone: 'warm' },
    { id: 'stack', label: 'Your stack frame', x: 64, y: 13, w: 34, h: 76 },
  ],
  steps: [
    {
      id: 'substring',
      title: 'Substring makes a photocopy',
      caption:
        'Ask for the middle of a page and you get a brand new page, with those letters copied onto it. The original is untouched, and now there are two.',
      inCode: 's.Substring(4, 6) allocates a new string and copies the characters into it.',
      actors: [
        { id: 'page', emoji: '📄', label: 'the original string', x: 24, y: 36, big: true },
        { id: 'copy', emoji: '📄', label: 'a new string — allocated', x: 24, y: 74, focus: true },
        { id: 'v', emoji: '📮', label: 'string part', x: 80, y: 74 },
      ],
      links: [{ from: 'v', to: 'copy', dashed: true }],
    },
    {
      id: 'many',
      title: 'Parse a file and you photocopy thousands of times',
      caption:
        'Split a line into columns, trim each one, do it for a million lines. Every single piece is another page printed and thrown away.',
      inCode:
        'Split, Substring and Trim each allocate. In a hot parsing loop this is usually the entire cost of the program.',
      actors: [
        { id: 'page', emoji: '📄', label: 'the original', x: 20, y: 30, big: true },
        { id: 'c1', emoji: '📄', label: 'copy', x: 14, y: 62, mood: 'sad' },
        { id: 'c2', emoji: '📄', label: 'copy', x: 30, y: 76, mood: 'sad' },
        { id: 'c3', emoji: '📄', label: 'copy', x: 44, y: 58, mood: 'sad' },
        { id: 'bin', emoji: '🗑️', label: 'millions of them', x: 44, y: 82 },
      ],
    },
    {
      id: 'window',
      title: 'A Span is a window frame laid over the page',
      caption:
        'Nothing is printed. The frame simply says "from here to here", and looking through it shows you the original letters.',
      inCode:
        'A Span<T> is a pointer plus a length. Slicing allocates nothing at all — you are still reading the same memory.',
      actors: [
        { id: 'page', emoji: '📄', label: 'the original string', x: 24, y: 40, big: true },
        { id: 'frame', emoji: '🪟', label: 'from 4, length 6', x: 24, y: 74, big: true, focus: true, mood: 'happy' },
        { id: 'v', emoji: '📐', label: 'ReadOnlySpan<char>', x: 80, y: 46 },
      ],
      links: [{ from: 'v', to: 'frame', tone: 'good', dashed: true, label: 'points into it' }],
    },
    {
      id: 'slice',
      title: 'Moving or shrinking the frame is free',
      caption:
        'Slide it along, make it narrower, hand it to another method. Still nothing printed, because there is nothing to print.',
      inCode:
        'span.Slice(2, 3) returns another span over the same memory. A parser can walk an entire file without allocating once.',
      actors: [
        { id: 'page', emoji: '📄', label: 'still the only copy', x: 24, y: 40, big: true },
        { id: 'frame', emoji: '🪟', label: 'slid along — no allocation', x: 40, y: 74, big: true, mood: 'happy' },
        { id: 'v', emoji: '📐', label: 'span.Slice(2, 3)', x: 80, y: 46, mood: 'happy' },
      ],
      links: [{ from: 'v', to: 'frame', tone: 'good', dashed: true }],
    },
    {
      id: 'limits',
      title: 'Which is exactly why it cannot leave the room',
      caption:
        'A window frame only means something while you are standing at the shelf. You cannot post it to someone, or leave it lying around for later.',
      inCode:
        'Span<T> is a ref struct: stack only. It cannot be a field of a class, cannot be boxed, and cannot live across an await or inside an async method. Use Memory<T> when you need any of those.',
      actors: [
        { id: 'frame', emoji: '🪟', label: 'valid here, now', x: 24, y: 46, big: true, mood: 'happy' },
        { id: 'no1', emoji: '❌', label: 'no fields', x: 76, y: 30, mood: 'sad' },
        { id: 'no2', emoji: '❌', label: 'no await', x: 76, y: 52, mood: 'sad' },
        { id: 'ok', emoji: '✅', label: 'Memory<T> for those', x: 76, y: 76, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Span<T> is a pointer and a length over memory you already have, so slicing costs nothing — where Substring or Split would allocate and copy.',
    'It is a ref struct, which means it lives on the stack only: no fields on a class, no boxing, and it cannot cross an await. Memory<T> is the heap-friendly version for those cases.',
    'The reason it exists is hot parsing paths — reading a file or a request body without producing millions of short-lived strings for the collector to clean up.',
  ],
};
