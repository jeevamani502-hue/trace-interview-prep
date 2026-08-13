import type { Lesson } from '@/lib/lesson/types';

export const BEGINNER_LESSONS: Lesson[] = [
  {
    conceptId: 'csharp/basics/operators',
    oneLine:
      'The two that catch people out are integer division, which throws away the remainder, and && / ||, which stop as soon as they know the answer.',
    steps: [
      {
        title: 'Arithmetic works as you expect — except for whole numbers',
        body: 'Dividing two integers gives you an integer. The fractional part is not rounded, it is simply dropped.',
        code: `int a = 7 / 2;        // 3   — not 3.5, the .5 is thrown away
double b = 7 / 2;     // 3.0 — still 3! both sides are int
double c = 7 / 2.0;   // 3.5 — one side is double, so it works
int r = 7 % 2;        // 1   — the remainder`,
        note: 'The type of the operands decides the maths, not the type you assign it to. This is the single most common beginner arithmetic bug.',
      },
      {
        title: 'Comparison operators give you a bool',
        body: 'They ask a question and hand back true or false. Nothing more.',
        code: `bool isAdult = age >= 18;
bool same    = a == b;
bool differs = a != b;`,
      },
      {
        title: 'Logical operators combine those answers',
        body: 'AND needs both sides to be true. OR needs one. NOT flips it.',
        code: `if (isAdult && hasTicket) Enter();   // both
if (isVip || hasTicket)   Enter();   // either
if (!hasTicket)           Refuse();  // not`,
      },
      {
        title: 'And they stop the moment the answer is certain',
        body: 'If the left side of && is false, the right side is never run at all. There is no point — the answer is already false.',
        code: `// If user is null, the second part is never evaluated,
// so this cannot throw a NullReferenceException.
if (user != null && user.IsActive)
    Send(user);`,
        note: 'This is called short-circuiting. It is not an optimisation you can ignore — a huge amount of everyday C# depends on it for safety.',
      },
      {
        title: 'The null operators are the ones you will use daily',
        body: 'Three shortcuts for "if this is null, do something sensible instead".',
        code: `string name = input ?? "unknown";      // use "unknown" if null
int? len    = text?.Length;            // null if text is null, no throw
config ??= LoadDefaults();             // assign only if it is null`,
      },
      {
        title: 'And the ternary is an if that produces a value',
        body: 'Use it when you are choosing between two values. Do not use it when you are choosing between two actions — that is what if is for.',
        code: `string label = count == 1 ? "item" : "items";`,
      },
    ],
    remember: [
      'Integer division truncates: 7 / 2 is 3, and assigning it to a double does not help — one of the operands has to be a double.',
      '&& and || short-circuit, so the right-hand side is skipped once the answer is known. That is what makes `x != null && x.IsActive` safe.',
      '?? gives a fallback for null, ?. stops a null from throwing, and ??= assigns only when the target is null.',
    ],
    qa: [
      {
        q: 'What is the difference between & and &&?',
        a: '&& short-circuits — if the left side is false it never evaluates the right. & always evaluates both sides. In practice you want && for conditions; & is for bitwise work or when the right side has a side effect you genuinely need.',
      },
      {
        q: 'Why does `double x = 5 / 2;` give 2.0?',
        a: 'Both operands are int, so integer division happens first and produces 2. Only then is that 2 converted to a double. Making either operand a double — 5 / 2.0 — fixes it.',
      },
      {
        q: 'What does the ?. operator do?',
        a: 'It evaluates the left side once and returns null instead of throwing if it is null. The result type becomes nullable, which is why `int? len = text?.Length` and not `int`.',
      },
    ],
  },

  {
    conceptId: 'csharp/io/files',
    oneLine:
      'Opening a file borrows a handle from the operating system, so the important part is not reading it — it is making sure you always give the handle back.',
    steps: [
      {
        title: 'For a small file, one line is enough',
        body: 'If the whole file fits comfortably in memory, the framework has already written the code for you.',
        code: `string text  = File.ReadAllText("orders.csv");
string[] rows = File.ReadAllLines("orders.csv");
File.WriteAllText("out.txt", "done");`,
        note: 'These open, read and close the file for you. Nothing is left borrowed.',
      },
      {
        title: 'For a big file, read it a line at a time',
        body: 'A four gigabyte file will not fit in memory. A reader gives you one line at a time and never holds more than a buffer.',
        code: `foreach (string line in File.ReadLines("huge.csv"))
{
    Process(line);   // one line in memory, not the whole file
}`,
        note: 'ReadLines is lazy and streams; ReadAllLines loads the entire file into an array first. One character of difference, very different memory use.',
      },
      {
        title: 'Anything you open yourself, you must close',
        body: 'A stream holds a handle from the operating system. Until you give it back, the file may be locked to everybody else.',
        code: `// Wrong — if Process throws, the file is never closed.
var reader = new StreamReader("orders.csv");
Process(reader.ReadToEnd());
reader.Close();`,
      },
      {
        title: '`using` gives it back for you, even when things go wrong',
        body: 'It closes the file the moment you leave the block, whether you left normally or an exception threw you out.',
        code: `using var reader = new StreamReader("orders.csv");
Process(reader.ReadToEnd());
// closed here, automatically, even if Process throws`,
        note: 'using compiles into try/finally with a Dispose() call in the finally. That is the whole feature.',
      },
      {
        title: 'File work is I/O, so use the async versions',
        body: 'While the disk is working, the thread has nothing to do. The async version hands it back instead of holding it.',
        code: `string text = await File.ReadAllTextAsync("orders.csv");

await using var stream = File.OpenRead("huge.csv");
using var reader = new StreamReader(stream);
while (await reader.ReadLineAsync() is { } line)
    Process(line);`,
      },
      {
        title: 'And build paths, never glue them together',
        body: 'Separators differ between operating systems, and a hardcoded backslash is a bug the moment your code runs on Linux.',
        code: `// Wrong
string bad = folder + "\\\\" + name;

// Right
string good = Path.Combine(folder, name);`,
      },
    ],
    remember: [
      'File.ReadAllText and ReadAllLines load everything into memory; File.ReadLines streams one line at a time — use the streaming version for anything large.',
      'Any stream you open yourself must be disposed, and `using` is how you guarantee that even when an exception is thrown.',
      'File access is I/O, so prefer the Async variants on a server: the thread is released while the disk works instead of sitting blocked.',
    ],
    qa: [
      {
        q: 'Why wrap a FileStream in a using statement?',
        a: 'The stream holds an operating system file handle, which the garbage collector knows nothing about. using compiles to try/finally with Dispose in the finally, so the handle is released immediately and even if an exception is thrown.',
      },
      {
        q: 'What is the difference between File.ReadAllLines and File.ReadLines?',
        a: 'ReadAllLines reads the entire file into a string array up front. ReadLines returns a lazy IEnumerable that reads one line at a time, so memory stays flat regardless of file size.',
      },
      {
        q: 'Why use Path.Combine instead of string concatenation?',
        a: 'It handles the separator for the platform and avoids double or missing separators. Hardcoding a backslash breaks the moment the code runs on Linux or macOS.',
      },
    ],
  },
];
