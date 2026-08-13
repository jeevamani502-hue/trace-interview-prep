import type { Lesson } from '@/lib/lesson/types';

/** The last gaps, so every C# topic has a readable lesson. */
export const REMAINING_LESSONS: Lesson[] = [
  {
    conceptId: 'csharp/basics/arrays-vs-list',
    oneLine:
      'A List<T> is an array underneath — when it fills up it allocates a bigger array and copies everything across, which is why Capacity is worth knowing about.',
    steps: [
      {
        title: 'An array has a fixed size, decided once',
        body: 'You cannot add to it. Resizing means creating a new one and copying.',
        code: `int[] nums = new int[3];
nums[0] = 1;
// nums[3] = 4;   // IndexOutOfRangeException`,
      },
      {
        title: 'A List<T> wraps an array and hides the resizing',
        body: 'Add as much as you like. Behind the scenes it is still an array being replaced when it runs out of room.',
        code: `var list = new List<int>();
list.Add(1);
list.Add(2);   // grows automatically`,
      },
      {
        title: 'Growing means doubling and copying',
        body: 'When it is full, it allocates an array twice the size and copies every element over. The old array becomes garbage.',
        code: `var list = new List<int>();   // capacity 0
// 4 → 8 → 16 → 32 … each step allocates and copies
Console.WriteLine(list.Capacity);   // grows in powers of two`,
        note: 'Any single Add can therefore be expensive, but averaged over many adds the cost per item is constant — that is what "amortised O(1)" means.',
      },
      {
        title: 'So tell it the size when you know it',
        body: 'One allocation instead of a dozen, and no copying at all.',
        code: `var list = new List<int>(capacity: 10_000);   // one allocation`,
      },
      {
        title: 'And choose the collection by how you will use it',
        body: 'Index access and iteration are what a list is good at. Anything else usually has a better fit.',
        code: `List<T>        // ordered, index access, grows
Dictionary<K,V>// look up by key, O(1)
HashSet<T>     // "have I seen this?", no duplicates
Queue<T>       // first in, first out
Stack<T>       // last in, first out`,
      },
    ],
    remember: [
      'List<T> is an array underneath; when it fills up it allocates a new array of double the size and copies everything, so an individual Add can be expensive while the average stays constant.',
      'Pass a capacity to the constructor when you know roughly how many items there will be — it turns a dozen allocations and copies into one.',
      'An array is fixed-size and slightly faster to iterate; a list is what you want unless you have a specific reason.',
    ],
    qa: [
      {
        q: 'What is the difference between an array and a List<T>?',
        a: 'An array has a fixed length set at creation. A List<T> wraps an array and reallocates a larger one when it fills, so it can grow — at the cost of occasional allocation and copying.',
      },
      {
        q: 'What does Capacity mean and why set it?',
        a: 'Capacity is the size of the backing array; Count is how many slots are used. Setting it up front avoids the repeated doubling and copying as the list grows.',
      },
    ],
  },

  {
    conceptId: 'csharp/basics/static-vs-instance',
    oneLine:
      'A static member belongs to the type, so there is exactly one for the whole application — convenient in a console app, and a data race plus a memory leak in a web app.',
    steps: [
      {
        title: 'Instance members belong to the object',
        body: 'Every object gets its own copy. Change one and no other object notices.',
        code: `class Counter { public int Count; }

var a = new Counter(); a.Count++;   // 1
var b = new Counter();              // 0 — separate`,
      },
      {
        title: 'A static member belongs to the type itself',
        body: 'There is one, for the whole process, for its entire lifetime.',
        code: `class Counter { public static int Total; }

Counter.Total++;   // no object involved — there is only one Total`,
      },
      {
        title: 'Which on a server means every request shares it',
        body: 'Requests are handled concurrently on different threads, so two of them incrementing the same static field will lose updates.',
        code: `// Not thread-safe: read, add, write is three operations
static int _hits;
_hits++;

// Safe
Interlocked.Increment(ref _hits);`,
      },
      {
        title: 'And static state never gets collected',
        body: 'A static field is a root, so anything it references stays alive for the life of the process. A static cache with no eviction is a memory leak with a respectable name.',
        code: `// Grows forever, one entry per user, never released
static readonly Dictionary<int, User> _cache = new();`,
      },
      {
        title: 'Static methods are fine — static mutable state is the problem',
        body: 'A pure static helper that takes what it needs and returns a result has none of these issues.',
        code: `// Fine: no shared state
static decimal ApplyVat(decimal amount) => amount * 1.2m;`,
        note: 'When you do need one shared instance, register it as a singleton with the DI container: same single instance, but visible in the constructor and replaceable in tests.',
      },
    ],
    remember: [
      'Static members belong to the type, so there is one per process — which on a web server means shared across every concurrent request.',
      'Static mutable state needs synchronisation and never gets garbage collected, so an unbounded static cache is a memory leak.',
      'Static pure functions are fine. When you need one shared instance, prefer a DI singleton so the dependency stays visible and testable.',
    ],
    qa: [
      {
        q: 'Why is static state dangerous in a web application?',
        a: 'Requests run concurrently on many threads and all share it, so unsynchronised access loses updates or corrupts state. It also never gets collected, so anything it holds lives for the process lifetime.',
      },
    ],
  },

  {
    conceptId: 'csharp/async/configureawait',
    oneLine:
      'ConfigureAwait(false) says "I do not need to come back to the thread I started on" — which is what avoids the classic deadlock in UI and legacy ASP.NET code.',
    steps: [
      {
        title: 'Some environments insist you resume where you started',
        body: 'A UI has one thread allowed to touch the controls, so after an await your code is scheduled back onto it.',
        note: 'That mechanism is a synchronization context. WinForms and WPF have one; classic ASP.NET had one; ASP.NET Core does not.',
      },
      {
        title: 'The deadlock happens when you block that thread',
        body: 'The continuation needs the UI thread. The UI thread is blocked waiting for the continuation. Neither can move.',
        code: `// UI code — hangs forever
void Button_Click(object s, EventArgs e)
{
    var data = LoadAsync().Result;   // blocks the UI thread
}                                     // LoadAsync needs it back — deadlock`,
      },
      {
        title: 'ConfigureAwait(false) releases that requirement',
        body: 'It says the rest of this method does not care which thread it runs on, so it can resume on any pool thread.',
        code: `async Task<Data> LoadAsync()
{
    var res = await _http.GetAsync(url).ConfigureAwait(false);
    return Parse(await res.Content.ReadAsStringAsync().ConfigureAwait(false));
}`,
      },
      {
        title: 'Which is why library code uses it everywhere',
        body: 'A library does not know who is calling it, so it should never demand a particular context.',
        note: 'It is also slightly faster — capturing and restoring a context costs something even when there is one.',
      },
      {
        title: 'And why ASP.NET Core code does not need it',
        body: 'There is no synchronization context, so there is nothing to capture and nothing to deadlock against.',
        note: 'Application code in ASP.NET Core can leave it out. The real fix in every case is not blocking: async all the way from the entry point down.',
      },
    ],
    remember: [
      'ConfigureAwait(false) means the continuation does not need the original synchronization context, so it can resume on any thread pool thread.',
      'The classic deadlock is blocking a UI or classic-ASP.NET thread with .Result while the continuation is queued back to that same thread.',
      'Use it in library code, which cannot know its caller. ASP.NET Core has no synchronization context, so application code there does not need it — and the real fix is to stop blocking at all.',
    ],
    qa: [
      {
        q: 'What does ConfigureAwait(false) actually do?',
        a: 'It tells the awaiter not to capture the current synchronization context, so the continuation runs on a thread pool thread instead of being posted back to the original one.',
      },
      {
        q: 'Do you need it in ASP.NET Core?',
        a: 'No. ASP.NET Core has no synchronization context, so there is nothing to capture and the deadlock cannot occur. It is still correct in libraries, which may be consumed by UI applications.',
      },
    ],
  },

  {
    conceptId: 'csharp/async/cancellation',
    oneLine:
      'A CancellationToken is a signal, not a kill switch — nothing stops unless your code chooses to look at it.',
    steps: [
      {
        title: 'The token is a request, not a command',
        body: 'Nobody aborts your thread. Something sets a flag on the token, and it is your job to notice.',
        code: `async Task WorkAsync(CancellationToken ct)
{
    foreach (var item in items)
    {
        ct.ThrowIfCancellationRequested();   // you have to check
        await ProcessAsync(item, ct);
    }
}`,
      },
      {
        title: 'So pass it all the way down',
        body: 'A token that stops at the top of your call stack cancels nothing at all.',
        code: `await db.SaveChangesAsync(ct);
await http.GetAsync(url, ct);
await Task.Delay(interval, ct);`,
      },
      {
        title: 'Cancellation surfaces as an exception, and that is normal',
        body: 'OperationCanceledException means it worked. Catching it and logging an error is a common mistake.',
        code: `try { await WorkAsync(ct); }
catch (OperationCanceledException) when (ct.IsCancellationRequested)
{
    // expected — shutting down, not a failure
}`,
      },
      {
        title: 'ASP.NET Core hands you one for free',
        body: 'HttpContext.RequestAborted fires when the client disconnects, so you can stop doing work nobody is waiting for.',
        code: `app.MapGet("/report", async (CancellationToken ct) =>
    await BuildReportAsync(ct));   // bound automatically`,
      },
      {
        title: 'And you can combine or time-limit them',
        body: 'A timeout is just a token that cancels itself.',
        code: `using var cts = CancellationTokenSource
    .CreateLinkedTokenSource(ct, timeoutCts.Token);
await WorkAsync(cts.Token);   // stops on either`,
      },
    ],
    remember: [
      'Cancellation is cooperative: the token only sets a flag, so work continues unless your code checks it or passes it to something that does.',
      'Thread it through every async call you make — a token that is not passed down cancels nothing.',
      'OperationCanceledException is the success path for cancellation, not a failure to log as an error.',
    ],
    qa: [
      {
        q: 'Does cancelling a token stop the running task?',
        a: 'No. It sets a flag and triggers callbacks. The work stops only where the code checks the token or passes it to an API that does, which is why threading it through matters.',
      },
    ],
  },

  {
    conceptId: 'csharp/concurrency/channels',
    oneLine:
      'A Channel is a thread-safe queue between producers and consumers, and bounding it is what gives you backpressure instead of an unbounded memory leak.',
    steps: [
      {
        title: 'The producer–consumer problem',
        body: 'One part of the system creates work faster than another can handle it. Something has to sit in between.',
        code: `var channel = Channel.CreateBounded<Order>(capacity: 1000);`,
      },
      {
        title: 'Writing and reading are both async',
        body: 'No locks in your code — the channel handles the coordination.',
        code: `// Producer
await channel.Writer.WriteAsync(order, ct);

// Consumer
await foreach (var order in channel.Reader.ReadAllAsync(ct))
    await ProcessAsync(order, ct);`,
      },
      {
        title: 'Bounded is the important word',
        body: 'When the buffer is full, WriteAsync waits. That pause travels back up to the producer and slows it down.',
        note: 'An unbounded channel never pushes back, so a fast producer and a slow consumer simply grow the queue until the process runs out of memory.',
      },
      {
        title: 'You choose what happens when it is full',
        body: 'Wait, drop the oldest, drop the newest, or reject the write.',
        code: `new BoundedChannelOptions(1000)
{
    FullMode = BoundedChannelFullMode.Wait   // or DropOldest, DropWrite
}`,
      },
      {
        title: 'And tell the consumer when there is no more',
        body: 'Completing the writer ends the await foreach cleanly.',
        code: `channel.Writer.Complete();`,
      },
      {
        title: 'Parallel.ForEachAsync is the other half of this topic',
        body: 'When you already have the whole list and just want it processed concurrently with a limit.',
        code: `await Parallel.ForEachAsync(urls,
    new ParallelOptions { MaxDegreeOfParallelism = 8 },
    async (url, ct) => await FetchAsync(url, ct));`,
      },
    ],
    remember: [
      'A Channel is an async, thread-safe producer–consumer queue: writers await when it is full, readers await when it is empty, and you write no locks.',
      'Always bound it. An unbounded channel with a slow consumer is a memory leak that looks like a design.',
      'Use Parallel.ForEachAsync with MaxDegreeOfParallelism when the work is already a known collection rather than a stream.',
    ],
    qa: [
      {
        q: 'What is backpressure and why does it matter?',
        a: 'It is the slow consumer making the fast producer wait. A bounded channel provides it automatically: once full, WriteAsync does not complete until space frees up, so memory stays flat instead of growing until the process dies.',
      },
    ],
  },

  {
    conceptId: 'csharp/generics/variance',
    oneLine:
      'A List<Dog> is not a List<Animal> because you could then put a Cat in it — and out/in are how the compiler allows the conversions that are actually safe.',
    steps: [
      {
        title: 'Why the obvious thing is not allowed',
        body: 'If a list of dogs were usable as a list of animals, somebody could add a cat to it. Your dogs list would then contain a cat.',
        code: `List<Dog> dogs = new();
List<Animal> animals = dogs;   // compile error — and thank goodness
animals.Add(new Cat());        // would have corrupted dogs`,
      },
      {
        title: 'out means it only ever comes out',
        body: 'If a type only produces T and never accepts one, treating it as a producer of the base type is safe.',
        code: `public interface IEnumerable<out T> { }

IEnumerable<Dog> dogs = GetDogs();
IEnumerable<Animal> animals = dogs;   // allowed — you can only read
`,
        note: 'This is covariance, and it is why IEnumerable<T> works the way you expect while List<T> does not.',
      },
      {
        title: 'in means it only ever goes in',
        body: 'If a type only consumes T, something that can handle any animal can certainly handle a dog.',
        code: `public interface IComparer<in T> { int Compare(T x, T y); }

IComparer<Animal> byAge = new AnimalAgeComparer();
IComparer<Dog> forDogs = byAge;   // allowed — it only consumes`,
      },
      {
        title: 'Which is why List<T> can be neither',
        body: 'It both accepts and produces T, so allowing either direction would break it.',
      },
      {
        title: 'The practical rule',
        body: 'Read-only sequences are covariant, comparers and actions are contravariant, and anything read-write is invariant.',
        code: `IEnumerable<out T>   // covariant
Func<out TResult>    // covariant in its result
Action<in T>         // contravariant
IComparer<in T>      // contravariant
List<T>, IList<T>    // invariant`,
      },
    ],
    remember: [
      'Generic types are invariant by default because a mutable collection both accepts and produces T — allowing the conversion would let you insert the wrong type.',
      'out marks a type parameter that is only produced, which makes covariance safe: IEnumerable<Dog> is usable as IEnumerable<Animal>.',
      'in marks one that is only consumed, making contravariance safe: an IComparer<Animal> can be used wherever an IComparer<Dog> is needed.',
    ],
    qa: [
      {
        q: 'Why is IEnumerable<Dog> assignable to IEnumerable<Animal> but List<Dog> is not?',
        a: 'IEnumerable<T> declares T as out, so it only ever produces values and reading a dog as an animal is always safe. List<T> also accepts values, so the same conversion would let you add a cat to a list of dogs.',
      },
    ],
  },

  {
    conceptId: 'csharp/memory/false-sharing',
    oneLine:
      'Two threads writing to different variables can still fight, because the CPU moves memory in cache lines and both variables landed on the same line.',
    steps: [
      {
        title: 'The CPU does not move single values',
        body: 'It moves a whole cache line — typically 64 bytes — between cores. That is the unit of sharing.',
      },
      {
        title: 'So neighbours in memory travel together',
        body: 'Two counters declared next to each other almost certainly sit on the same line.',
        code: `class Counters
{
    public long A;   // these two are adjacent
    public long B;   // and land on one 64-byte line
}`,
      },
      {
        title: 'And every write invalidates the other core’s copy',
        body: 'Core 1 writes A, so core 2 must reload the line to write B. They are not sharing data, but they are sharing a line.',
        note: 'No lock is involved and there is no bug — just two cores taking turns on a line, which can make parallel code slower than single-threaded.',
      },
      {
        title: 'The fix is to push them apart',
        body: 'Pad them so they land on different lines.',
        code: `[StructLayout(LayoutKind.Explicit)]
struct PaddedCounter
{
    [FieldOffset(0)]  public long Value;
    [FieldOffset(64)] private long _pad;   // next line
}`,
      },
      {
        title: 'Or better, do not share at all',
        body: 'Give each thread its own local total and combine once at the end.',
        code: `Parallel.For(0, n,
    () => 0L,                          // thread-local start
    (i, state, local) => local + i,    // no shared write
    local => Interlocked.Add(ref total, local));`,
      },
    ],
    remember: [
      'The CPU transfers memory in cache lines, so two variables on the same line are shared by the hardware even when your code never shares them.',
      'The symptom is parallel code that gets slower as you add threads, with no lock contention to explain it.',
      'Fix it by padding to separate lines, or better, by giving each thread a local accumulator and combining once at the end.',
    ],
    qa: [
      {
        q: 'What is false sharing?',
        a: 'Two threads writing to different variables that happen to sit on the same CPU cache line. Each write invalidates the other core’s copy of the line, so they serialise on the hardware despite there being no shared variable and no lock.',
      },
    ],
  },

  {
    conceptId: 'csharp/perf/struct-copies',
    oneLine:
      'A struct is copied every time you pass it, return it or read it from a readonly field — and the compiler inserts extra copies you did not ask for unless you mark it readonly.',
    steps: [
      {
        title: 'Assignment copies the whole thing',
        body: 'That is the definition of a value type. For a small struct it is cheap; for a large one it is not.',
        code: `struct Big { public decimal A, B, C, D; }   // 64 bytes

Big x = default;
Big y = x;        // all 64 bytes copied
Use(x);           // copied again into the parameter`,
      },
      {
        title: 'The surprise: readonly fields copy defensively',
        body: 'If a struct is not marked readonly, the compiler cannot know a method will not mutate it — so it copies before calling one.',
        code: `readonly Big _value;

void Work()
{
    _value.Total();   // hidden copy before the call
}`,
      },
      {
        title: 'readonly struct removes those copies',
        body: 'Once the type promises not to mutate itself, the compiler has no reason to defend against it.',
        code: `readonly struct Big
{
    public readonly decimal A, B, C, D;
    public decimal Total() => A + B + C + D;   // no defensive copy
}`,
      },
      {
        title: 'in passes by reference without allowing changes',
        body: 'Useful for large structs, and it works properly once the struct is readonly.',
        code: `void Use(in Big value) { }   // no copy of the argument`,
        note: 'Passing a non-readonly struct by `in` can reintroduce defensive copies at every member access, which is why the two features belong together.',
      },
      {
        title: 'And the rule of thumb',
        body: 'Keep structs small and immutable, or use a class. A mutable struct is a well-known source of confusing bugs.',
        code: `// Mutating a struct in a list does nothing —
// the indexer returned a copy.
list[0].Value = 5;   // compile error for a property, silent no-op via a variable`,
      },
    ],
    remember: [
      'Structs are copied on every assignment, argument pass and return, so size matters — roughly 16 bytes or less is the usual guidance.',
      'A non-readonly struct in a readonly field causes a hidden defensive copy on every member access; marking the struct readonly removes it.',
      'in passes a large struct by reference without allowing mutation, but it only avoids copies properly when the struct is readonly.',
    ],
    qa: [
      {
        q: 'What is a defensive copy?',
        a: 'When a struct is stored in a readonly field and you call one of its members, the compiler copies it first in case the member mutates it. Marking the struct readonly tells the compiler it cannot, so the copy is elided.',
      },
      {
        q: 'When should you use a struct instead of a class?',
        a: 'Small, immutable, short-lived values that are logically a single value — a point, a money amount, a range. Once it grows past roughly 16 bytes or needs to be mutable, the copying costs more than the allocation it saved.',
      },
    ],
  },
];
