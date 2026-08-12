import type { Story } from '@/lib/story/types';

/** The first rung: what runs your code, and the shapes it runs through. */

export const dotnetIntroStory: Story = {
  conceptId: 'csharp/intro/what-is-dotnet',
  key: 'translator',
  label: 'The interpreter booth',
  analogy: 'a conference interpreter who translates only what is actually said',
  zones: [
    { id: 'build', label: 'Build time — your machine', x: 2, y: 13, w: 46, h: 76 },
    { id: 'run', label: 'Run time — the CLR', x: 54, y: 13, w: 44, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'write',
      title: 'You write C#, which no processor understands',
      caption:
        'C# is written for people. A processor cannot read a single line of it — something has to stand in between.',
      inCode: 'C# is the language. .NET is the runtime and libraries that run it. They are two different things.',
      speaker: 'dev',
      say: 'I write C#, and it reads beautifully to me. The problem is that no processor on earth can read a single line of it.',
      actors: [
        { id: 'dev', emoji: '🧑‍💻', character: 'customer', label: 'you', x: 16, y: 48 },
        { id: 'src', emoji: '📄', label: 'Program.cs', x: 38, y: 44, big: true, focus: true },
      ],
    },
    {
      id: 'compile',
      title: 'The compiler does not produce machine code',
      caption:
        'It produces an in-between language: readable by the runtime, tied to no particular processor. Along with it goes a full description of every type you wrote.',
      inCode:
        'Roslyn emits IL plus metadata into a .dll assembly. That is why one build runs on Windows, Linux, x64 and ARM.',
      actors: [
        { id: 'src', emoji: '📄', label: 'Program.cs', x: 14, y: 44 },
        { id: 'cc', emoji: '⚙️', label: 'compiler', x: 30, y: 44, mood: 'busy' },
        { id: 'il', emoji: '📦', label: 'IL + metadata (.dll)', x: 44, y: 44, big: true, focus: true },
      ],
      links: [
        { from: 'src', to: 'cc' },
        { from: 'cc', to: 'il', tone: 'good' },
      ],
    },
    {
      id: 'load',
      title: 'Press Run and the runtime picks it up',
      caption:
        'The .dll is handed to the interpreter booth. Nothing has been translated yet — the booth waits until somebody actually speaks.',
      inCode: 'The CLR loads the assembly and reads its metadata. Nothing is compiled to machine code up front.',
      actors: [
        { id: 'il', emoji: '📦', label: 'your assembly', x: 24, y: 44 },
        { id: 'clr', emoji: '🏛️', label: 'the CLR', x: 76, y: 44, big: true },
      ],
      links: [{ from: 'il', to: 'clr', label: 'loaded' }],
    },
    {
      id: 'jit',
      title: 'Each method is translated the first time it is called',
      caption:
        'Not the whole book up front — only the sentences somebody actually says. A method you never call is never translated at all.',
      inCode:
        'The JIT compiles a method to native code on first call and caches it. Later calls run the cached native version at full speed.',
      speaker: 'jit',
      say: 'I translate each method the first time it is called, and never again. Methods nobody calls, I never touch.',
      actors: [
        { id: 'clr', emoji: '🏛️', label: 'the CLR', x: 64, y: 30 },
        { id: 'jit', emoji: '🧑‍🏫', character: 'clerk', label: 'the JIT', x: 66, y: 62, mood: 'busy' },
        { id: 'nat', emoji: '⚡', label: 'native code, cached', x: 88, y: 62, focus: true, mood: 'happy' },
        { id: 'il', emoji: '📦', label: 'your assembly', x: 24, y: 44 },
      ],
      links: [
        { from: 'il', to: 'jit', dashed: true },
        { from: 'jit', to: 'nat', tone: 'good' },
      ],
    },
    {
      id: 'portable',
      title: 'Which is why one build runs everywhere',
      caption:
        'The translation happens on the machine that is running it, so the same package works on a laptop, a server or a phone.',
      inCode:
        'Same IL, different JIT per platform. Ahead-of-time compilation trades that portability for faster startup.',
      actors: [
        { id: 'il', emoji: '📦', label: 'one assembly', x: 24, y: 44, big: true },
        { id: 'w', emoji: '🖥️', label: 'Windows x64', x: 70, y: 26, mood: 'happy' },
        { id: 'l', emoji: '🐧', label: 'Linux', x: 70, y: 50, mood: 'happy' },
        { id: 'a', emoji: '📱', label: 'ARM', x: 70, y: 74, mood: 'happy' },
      ],
      links: [
        { from: 'il', to: 'w', tone: 'good' },
        { from: 'il', to: 'l', tone: 'good' },
        { from: 'il', to: 'a', tone: 'good' },
      ],
    },
    {
      id: 'managed',
      title: 'And the runtime keeps looking after you while it runs',
      caption:
        'It hands out memory, cleans it up when nothing is using it, and refuses to let you read past the end of an array. That supervision is what "managed" means.',
      inCode:
        'Managed code runs under the CLR: garbage collection, type safety, bounds checking and exceptions are the runtime’s job, not yours.',
      actors: [
        { id: 'clr', emoji: '🏛️', label: 'the CLR', x: 76, y: 40, big: true },
        { id: 'gc', emoji: '🧹', label: 'memory managed', x: 62, y: 74, mood: 'happy' },
        { id: 'safe', emoji: '🛡️', label: 'type + bounds safety', x: 88, y: 74, mood: 'happy' },
        { id: 'you', emoji: '🧑‍💻', character: 'customer', label: 'you', x: 20, y: 50, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'C# is the language; .NET is the runtime and libraries. The compiler produces IL and metadata in an assembly, not machine code.',
    'At run time the CLR loads that assembly and the JIT compiles each method to native code the first time it is called, then caches it — so a method you never call is never compiled.',
    'That is why one build is portable: the platform-specific step happens on the machine running it. Managed means the runtime owns memory, type safety and bounds checking.',
  ],
};

export const controlFlowStory: Story = {
  conceptId: 'csharp/basics/control-flow',
  key: 'railway',
  label: 'Points on a railway',
  analogy: 'a railway where every decision is a set of points',
  zones: [
    { id: 'track', label: 'The path your program takes', x: 2, y: 13, w: 96, h: 76 },
  ],
  steps: [
    {
      id: 'straight',
      title: 'By default the train just goes straight',
      caption:
        'Statement after statement, top to bottom. Everything else in this topic is a way of interrupting that.',
      inCode: 'Sequential execution. Control flow statements exist only to break out of it.',
      actors: [
        { id: 'train', emoji: '🚂', label: 'execution', x: 18, y: 46, big: true, focus: true },
        { id: 't1', emoji: '🟰', label: 'line 1', x: 40, y: 46 },
        { id: 't2', emoji: '🟰', label: 'line 2', x: 56, y: 46 },
        { id: 't3', emoji: '🟰', label: 'line 3', x: 72, y: 46 },
      ],
    },
    {
      id: 'if',
      title: 'if is a set of points: one question, two tracks',
      caption:
        'The train reaches the junction, the question is asked once, and it commits to one side. The other track is not travelled at all.',
      inCode: 'if/else evaluates the condition once and runs exactly one branch. The unchosen branch costs nothing.',
      actors: [
        { id: 'train', emoji: '🚂', label: 'execution', x: 30, y: 46, big: true },
        { id: 'q', emoji: '🔀', label: 'if (total > 100)', x: 48, y: 46, focus: true },
        { id: 'yes', emoji: '🟢', label: 'true branch', x: 74, y: 28, mood: 'happy' },
        { id: 'no', emoji: '⚪', label: 'false branch — not run', x: 74, y: 68 },
      ],
      links: [{ from: 'q', to: 'yes', tone: 'good' }],
    },
    {
      id: 'switch',
      title: 'switch is a whole junction box',
      caption:
        'Not ten questions in a row — one value, and a fan of tracks. Easier to read, and the compiler can check you covered the cases.',
      inCode:
        'A switch on a constant value can compile to a jump table rather than a chain of comparisons. Switch expressions also make exhaustiveness visible.',
      actors: [
        { id: 'train', emoji: '🚂', label: 'execution', x: 22, y: 46, big: true },
        { id: 'q', emoji: '🔀', label: 'switch (status)', x: 44, y: 46, focus: true },
        { id: 'a', emoji: '🟢', label: 'Pending', x: 74, y: 22 },
        { id: 'b', emoji: '🟢', label: 'Shipped', x: 74, y: 42, mood: 'happy' },
        { id: 'c', emoji: '🟢', label: 'Cancelled', x: 74, y: 62 },
        { id: 'd', emoji: '⚠️', label: 'default', x: 74, y: 82 },
      ],
      links: [{ from: 'q', to: 'b', tone: 'good' }],
    },
    {
      id: 'loop',
      title: 'A loop is a circle of track',
      caption:
        'The train comes back round until the condition finally says stop. Everything about loops is really about who moves the condition.',
      inCode:
        'for owns its counter; while trusts you to change something in the body; forgetting to is exactly how you write an infinite loop.',
      actors: [
        { id: 'train', emoji: '🚂', label: 'execution', x: 50, y: 34, big: true, mood: 'busy' },
        { id: 'body', emoji: '🔁', label: 'the body runs again', x: 50, y: 64, focus: true },
        { id: 'cond', emoji: '❓', label: 'i < items.Length', x: 22, y: 48 },
        { id: 'out', emoji: '🏁', label: 'when it is false', x: 80, y: 48 },
      ],
      links: [
        { from: 'cond', to: 'train', dashed: true },
        { from: 'body', to: 'cond', label: 'round again' },
      ],
    },
    {
      id: 'foreach',
      title: 'foreach asks the collection to hand you the next one',
      caption:
        'You never touch an index. You ask "is there another?" and "what is it?" — which is why it works on things that have no index at all.',
      inCode:
        'foreach compiles to GetEnumerator, then MoveNext and Current in a loop, with a finally that disposes the enumerator. That is why it works over a database reader or an infinite sequence.',
      actors: [
        { id: 'coll', emoji: '📚', label: 'the collection', x: 24, y: 46, big: true },
        { id: 'en', emoji: '👉', label: 'MoveNext() / Current', x: 52, y: 46, focus: true },
        { id: 'item', emoji: '📄', label: 'one item at a time', x: 80, y: 46, mood: 'happy' },
      ],
      links: [
        { from: 'coll', to: 'en', dashed: true },
        { from: 'en', to: 'item', tone: 'good' },
      ],
    },
    {
      id: 'breakcontinue',
      title: 'break leaves the circle, continue skips one lap',
      caption:
        'Two words people mix up constantly. One ends the loop entirely; the other abandons this trip round and starts the next.',
      inCode:
        'break exits the nearest loop or switch. continue jumps to the next iteration — including the increment in a for loop.',
      actors: [
        { id: 'brk', emoji: '🏁', label: 'break — out of the loop', x: 28, y: 40, big: true, mood: 'happy' },
        { id: 'cont', emoji: '↩️', label: 'continue — next lap', x: 72, y: 40, big: true },
        { id: 'loop', emoji: '🔁', label: 'the loop', x: 50, y: 76 },
      ],
      links: [
        { from: 'cont', to: 'loop', tone: 'good' },
        { from: 'brk', to: 'loop', tone: 'bad', dashed: true },
      ],
    },
  ],
  sayThis: [
    'if evaluates its condition once and runs exactly one branch; a switch on a constant can compile to a jump table rather than a chain of comparisons.',
    'foreach is not a for loop with nicer syntax — it compiles to GetEnumerator, MoveNext and Current in a try/finally, which is why it works over things that have no index.',
    'break exits the nearest loop or switch entirely; continue only abandons the current iteration, including running the increment in a for loop.',
  ],
};

export const parametersStory: Story = {
  conceptId: 'csharp/methods/parameters',
  key: 'photocopy',
  label: 'Photocopy or the original',
  analogy: 'handing over a photocopy, the original file, or a blank form',
  zones: [
    { id: 'caller', label: 'The caller', x: 2, y: 13, w: 44, h: 76 },
    { id: 'method', label: 'Inside the method', x: 52, y: 13, w: 46, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'default',
      title: 'By default the method gets a photocopy',
      caption:
        'You keep the original. Whatever they scribble on their copy, yours is untouched when they hand it back.',
      inCode: 'Parameters are passed by value. For an int, the number is copied.',
      speaker: 'you',
      say: 'By default I hand over a photocopy and keep the original. Whatever they scribble on their copy, mine is untouched.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'caller', x: 16, y: 46 },
        { id: 'orig', emoji: '📄', label: 'int total = 5', x: 34, y: 76 },
        { id: 'copy', emoji: '📄', label: 'a copy', x: 72, y: 46, focus: true },
        { id: 'm', emoji: '⚙️', label: 'the method', x: 88, y: 76 },
      ],
      links: [{ from: 'orig', to: 'copy', label: 'copied' }],
    },
    {
      id: 'reftype',
      title: 'For an object, the photocopy is of the address',
      caption:
        'Not of the thing itself. They still walk to the same building — which is why they can rearrange the furniture and you see it.',
      inCode:
        'A reference type is still passed by value: the reference is copied, not the object. Mutating the object is visible; reassigning the parameter is not.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'caller', x: 16, y: 40 },
        { id: 'note', emoji: '📮', label: 'your reference', x: 30, y: 74 },
        { id: 'copy', emoji: '📮', label: 'copy of the address', x: 62, y: 74 },
        { id: 'obj', emoji: '🏠', label: 'the same object', x: 82, y: 40, big: true, focus: true },
      ],
      links: [
        { from: 'note', to: 'obj', dashed: true },
        { from: 'copy', to: 'obj', dashed: true, label: 'same building' },
      ],
    },
    {
      id: 'ref',
      title: 'ref hands over the original file',
      caption:
        'No copy at all. They write on your sheet, and when they give it back the change is simply there.',
      inCode:
        'ref passes the variable itself, so assigning to the parameter changes the caller’s variable. It must be initialised before the call.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'caller', x: 16, y: 46 },
        { id: 'orig', emoji: '📄', label: 'the one and only copy', x: 60, y: 46, big: true, focus: true, mood: 'happy' },
        { id: 'm', emoji: '⚙️', label: 'writes on it directly', x: 86, y: 46 },
      ],
      links: [{ from: 'm', to: 'orig', tone: 'good', label: 'ref' }],
    },
    {
      id: 'out',
      title: 'out hands over a blank form they must fill in',
      caption:
        'You do not need to write anything first — but they are not allowed to hand it back empty.',
      inCode:
        'out does not require initialisation before the call, and the compiler forces the method to assign it before returning. int.TryParse is the classic example.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'caller', x: 16, y: 46 },
        { id: 'blank', emoji: '📃', label: 'out int result', x: 44, y: 46 },
        { id: 'filled', emoji: '📝', label: 'must come back filled', x: 76, y: 46, big: true, focus: true, mood: 'happy' },
      ],
      links: [{ from: 'blank', to: 'filled', tone: 'good', label: 'compiler enforces' }],
    },
    {
      id: 'in',
      title: 'in says look, but do not touch',
      caption:
        'You hand over the original to save the cost of copying something big — with a rule that they may only read it.',
      inCode:
        'in passes by reference as a readonly parameter. It exists for large structs, where copying costs more than the indirection.',
      actors: [
        { id: 'big', emoji: '📚', label: 'a large struct', x: 34, y: 46, big: true },
        { id: 'lock', emoji: '🔒', label: 'read only', x: 62, y: 46, focus: true },
        { id: 'm', emoji: '⚙️', label: 'may only read it', x: 84, y: 46 },
      ],
      links: [{ from: 'big', to: 'm', dashed: true, label: 'no copy' }],
    },
    {
      id: 'summary',
      title: 'So the question is always: copy, or the real thing?',
      caption:
        'Default copies. ref shares it both ways. out demands an answer. in shares it read-only. That is the entire feature.',
      inCode:
        'None of this changes what a reference type is — an object passed normally is already shared, because the address was copied, not the object.',
      actors: [
        { id: 'a', emoji: '📄', label: 'default — a copy', x: 24, y: 30 },
        { id: 'b', emoji: '✏️', label: 'ref — shared both ways', x: 24, y: 70 },
        { id: 'c', emoji: '📝', label: 'out — must be filled', x: 74, y: 30 },
        { id: 'd', emoji: '🔒', label: 'in — shared, read only', x: 74, y: 70 },
      ],
    },
  ],
  sayThis: [
    'Everything in C# is passed by value by default — for a reference type, the value being copied is the reference, which is why mutating the object is visible to the caller but reassigning the parameter is not.',
    'ref passes the variable itself and must be initialised first; out is the same mechanism but the compiler requires the method to assign it before returning.',
    'in is a readonly reference, used to avoid copying a large struct — it is a performance tool, not a correctness one.',
  ],
};

export const stackQueueStory: Story = {
  conceptId: 'csharp/collections/stack-queue',
  key: 'plates',
  label: 'Plates and ticket lines',
  analogy: 'a stack of plates versus a queue at a counter',
  zones: [
    { id: 'stack', label: 'Stack — last in, first out', x: 2, y: 13, w: 46, h: 76, tone: 'warm' },
    { id: 'queue', label: 'Queue — first in, first out', x: 54, y: 13, w: 44, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'stack-push',
      title: 'A stack is a pile of plates',
      caption:
        'You put each clean plate on top of the last. Nobody reaches into the middle of a pile of plates.',
      inCode: 'Stack<T>.Push adds to the top. Only the top is reachable.',
      actors: [
        { id: 'p1', emoji: '🍽️', label: 'first', x: 24, y: 78 },
        { id: 'p2', emoji: '🍽️', label: 'second', x: 24, y: 60 },
        { id: 'p3', emoji: '🍽️', label: 'third — on top', x: 24, y: 42, focus: true },
      ],
    },
    {
      id: 'stack-pop',
      title: 'So the newest one comes off first',
      caption:
        'The plate you put down last is the one you pick up first. The very first plate sits at the bottom until everything above it is gone.',
      inCode:
        'Pop returns the most recently pushed item — last in, first out. This is exactly how undo works, and how the call stack works.',
      actors: [
        { id: 'p1', emoji: '🍽️', label: 'first — still buried', x: 24, y: 78 },
        { id: 'p2', emoji: '🍽️', label: 'second', x: 24, y: 60 },
        { id: 'p3', emoji: '🍽️', label: 'popped', x: 40, y: 26, focus: true, mood: 'happy' },
      ],
      links: [{ from: 'p2', to: 'p3', tone: 'good', label: 'Pop()' }],
    },
    {
      id: 'queue-enq',
      title: 'A queue is a line at a counter',
      caption:
        'Everyone joins at the back. Nobody would accept the newest arrival being served first.',
      inCode: 'Queue<T>.Enqueue adds to the back; Dequeue removes from the front.',
      actors: [
        { id: 'q1', emoji: '🧑', character: 'customer', label: 'arrived first', x: 66, y: 34 },
        { id: 'q2', emoji: '🧑', character: 'customer2', label: 'second', x: 66, y: 58 },
        { id: 'q3', emoji: '🧑', character: 'customer3', label: 'just joined', x: 66, y: 80 },
      ],
    },
    {
      id: 'queue-deq',
      title: 'So the oldest one is served first',
      caption:
        'Fair, predictable, and the right shape for anything that processes work in the order it arrived.',
      inCode:
        'First in, first out. Background job processors and message consumers are queues for exactly this reason.',
      actors: [
        { id: 'q1', emoji: '🧑', character: 'customer', label: 'served', x: 84, y: 26, mood: 'happy', focus: true },
        { id: 'q2', emoji: '🧑', character: 'customer2', label: 'now at the front', x: 66, y: 46 },
        { id: 'q3', emoji: '🧑', character: 'customer3', label: 'still waiting', x: 66, y: 74 },
      ],
    },
    {
      id: 'choose',
      title: 'Choosing wrongly is a real bug, not a style question',
      caption:
        'Undo built on a queue undoes your oldest change. A job processor built on a stack leaves the first job waiting forever while new ones jump ahead.',
      inCode:
        'Stack: undo/redo, depth-first traversal, the call stack itself. Queue: job processing, breadth-first traversal, anything fairness-sensitive.',
      actors: [
        { id: 'undo', emoji: '↩️', label: 'undo → Stack', x: 24, y: 40, big: true, mood: 'happy' },
        { id: 'jobs', emoji: '📬', label: 'job processing → Queue', x: 76, y: 40, big: true, mood: 'happy' },
        { id: 'bad', emoji: '⚠️', label: 'swap them and both break', x: 50, y: 80, mood: 'sad' },
      ],
    },
    {
      id: 'others',
      title: 'And the other two you get asked about',
      caption:
        'A HashSet answers "have I seen this before?" instantly and refuses duplicates. A LinkedList is cheap to insert into the middle of, and slow to reach into.',
      inCode:
        'HashSet<T> is a Dictionary without values: O(1) Contains. LinkedList<T> is O(1) insert given a node, but O(n) to find one — which is why it is rarer than people expect.',
      actors: [
        { id: 'hs', emoji: '🎯', label: 'HashSet — no duplicates', x: 26, y: 46, big: true },
        { id: 'll', emoji: '🔗', label: 'LinkedList — cheap inserts', x: 74, y: 46, big: true },
      ],
    },
  ],
  sayThis: [
    'A Stack is last-in-first-out and a Queue is first-in-first-out — that single difference is why undo is a stack and job processing is a queue.',
    'The call stack is literally a stack: each method call pushes a frame and returning pops it, which is why a runaway recursion overflows it.',
    'HashSet is the right answer to "have I seen this already" because Contains is constant time; LinkedList is rarer than people think, because finding the node you want is still a linear walk.',
  ],
};

export const tryCatchStory: Story = {
  conceptId: 'csharp/exceptions/try-catch-finally',
  key: 'net',
  label: 'The safety net',
  analogy: 'a trapeze act with a safety net and a stagehand',
  zones: [
    { id: 'stage', label: 'try — the risky part', x: 2, y: 13, w: 52, h: 76, tone: 'warm' },
    { id: 'after', label: 'What happens next', x: 60, y: 13, w: 38, h: 76 },
  ],
  steps: [
    {
      id: 'try',
      title: 'try marks the part that might go wrong',
      caption:
        'Reading a file, calling a service, parsing what somebody typed. You are not saying it will fail — you are saying it might.',
      inCode: 'A try block costs essentially nothing when no exception is thrown. The cost is in throwing, not in guarding.',
      speaker: 'acro',
      say: 'This is the part that might go wrong. Not that it will — only that it might. That is all a try block claims.',
      actors: [
        { id: 'acro', emoji: '🤸', character: 'customer', label: 'the risky call', x: 26, y: 40, mood: 'busy' },
        { id: 'net', emoji: '🕸️', label: 'catch', x: 26, y: 78 },
        { id: 'hand', emoji: '🧹', character: 'clerk', label: 'finally', x: 80, y: 46 },
      ],
    },
    {
      id: 'ok',
      title: 'If nothing goes wrong, the net is never touched',
      caption:
        'The act lands. Nobody looks at the net — but the stagehand still comes out and clears the stage, because that is his job either way.',
      inCode: 'On the happy path, catch is skipped entirely and finally still runs.',
      actors: [
        { id: 'acro', emoji: '🤸', character: 'customer', label: 'landed it', x: 26, y: 40, mood: 'happy' },
        { id: 'net', emoji: '🕸️', label: 'catch — skipped', x: 26, y: 78 },
        { id: 'hand', emoji: '🧹', character: 'clerk', label: 'finally — still runs', x: 80, y: 46, mood: 'busy', focus: true },
      ],
      links: [{ from: 'acro', to: 'hand', tone: 'good' }],
    },
    {
      id: 'catch',
      title: 'If it does go wrong, the net catches it',
      caption:
        'The fall stops there instead of bringing down the whole show. But only if the net was strung for that kind of fall.',
      inCode:
        'catch matches by exception type. A catch for FormatException does not catch an IOException — the exception keeps travelling up.',
      speaker: 'acro',
      say: 'Something went wrong, and the net catches me. The show carries on — but only because the net was strung for this kind of fall.',
      actors: [
        { id: 'acro', emoji: '🤕', character: 'customer', label: 'threw', x: 26, y: 62, mood: 'sad' },
        { id: 'net', emoji: '🕸️', label: 'catch (FormatException)', x: 26, y: 82, focus: true, mood: 'happy' },
        { id: 'hand', emoji: '🧹', character: 'clerk', label: 'finally', x: 80, y: 46 },
      ],
      links: [{ from: 'acro', to: 'net', tone: 'bad' }],
    },
    {
      id: 'finally',
      title: 'finally runs whether you land it or fall',
      caption:
        'That is the whole reason it exists. Not "at the end" — but "no matter what happened", including on the way out of a failure.',
      inCode:
        'finally runs on success, on a caught exception, and on one still travelling upward. It is where you release things you borrowed.',
      speaker: 'hand',
      say: 'I come out whether the act lands or fails. That is the whole reason I exist — somebody has to close the door either way.',
      actors: [
        { id: 'acro', emoji: '🤕', character: 'customer', label: 'failed', x: 26, y: 62, mood: 'sad' },
        { id: 'hand', emoji: '🧹', character: 'clerk', label: 'finally runs anyway', x: 80, y: 46, mood: 'busy', focus: true },
        { id: 'door', emoji: '🚪', label: 'file closed, lock released', x: 80, y: 82, mood: 'happy' },
      ],
      links: [{ from: 'hand', to: 'door', tone: 'good' }],
    },
    {
      id: 'using',
      title: 'Which is exactly what a `using` block is',
      caption:
        'You almost never write the cleanup by hand. `using` is a try/finally you did not have to type.',
      inCode: 'using var f = File.OpenRead(path); compiles into try { … } finally { f.Dispose(); }.',
      actors: [
        { id: 'u', emoji: '📦', label: 'using var f = …', x: 26, y: 40, big: true, mood: 'happy' },
        { id: 'hand', emoji: '🧹', character: 'clerk', label: 'the finally you did not write', x: 78, y: 46, mood: 'happy' },
      ],
      links: [{ from: 'u', to: 'hand', tone: 'good', label: 'compiles to' }],
    },
    {
      id: 'dontcatchall',
      title: 'And do not string a net you cannot actually hold',
      caption:
        'Catching absolutely everything means catching bugs you have no answer for, and carrying on with the work half done.',
      inCode:
        'Catch the exceptions you can genuinely handle. Let the rest travel — a crash with a stack trace is worth more than silent corruption.',
      actors: [
        { id: 'bad', emoji: '🕳️', label: 'catch (Exception) { }', x: 26, y: 46, big: true, mood: 'sad' },
        { id: 'good', emoji: '✅', label: 'catch what you can answer', x: 78, y: 46, big: true, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'try marks code that might fail, catch handles a specific exception type, and finally runs no matter what — success, caught failure, or an exception still travelling upward.',
    'That last guarantee is why finally exists and why `using` compiles into try/finally: it is where you release what you borrowed.',
    'Catch only what you can genuinely handle. Catching Exception and doing nothing leaves the program running with its work half done and destroys the stack trace.',
  ],
};
