import type { Lesson } from '@/lib/lesson/types';

export const INTERMEDIATE_LESSONS: Lesson[] = [
  {
    conceptId: 'csharp/generics/constraints',
    oneLine:
      'Generics let you write one implementation that works for many types without giving up compile-time checking — and a constraint is how you tell the compiler what that type is allowed to do.',
    steps: [
      {
        title: 'The problem: the same code, once per type',
        body: 'Without generics you either copy the class for every type, or you take object and lose all type safety.',
        code: `// Copy-paste per type — unmaintainable
class IntBox   { int Value; }
class StringBox{ string Value; }

// object — compiles, but nothing is checked
class Box { object Value; }
var b = new Box { Value = 42 };
string s = (string)b.Value;   // compiles, throws at run time`,
      },
      {
        title: 'A generic type is written once, with a placeholder',
        body: 'T is not a type. It is a slot that gets filled in when somebody uses the class.',
        code: `class Box<T>
{
    public T Value { get; set; }
}

var a = new Box<int>    { Value = 42 };
var b = new Box<string> { Value = "hi" };
// b.Value = 42;   // compile error — checked at build time`,
      },
      {
        title: 'And the compiler still checks everything',
        body: 'That is the point. You get one implementation and full type safety, instead of trading one for the other.',
        note: 'For value types the runtime creates a specialised version per type, so List<int> stores real ints with no boxing. For reference types one shared implementation is used.',
      },
      {
        title: 'A constraint says what T is allowed to do',
        body: 'By default the compiler assumes nothing about T, so you can barely touch it. A constraint widens what is permitted.',
        code: `// Without a constraint, this does not compile:
T Largest<T>(T a, T b) => a > b ? a : b;   // error — what is > on T?

// With one, it does:
T Largest<T>(T a, T b) where T : IComparable<T>
    => a.CompareTo(b) > 0 ? a : b;`,
      },
      {
        title: 'The constraints you will actually use',
        body: 'There are several, but four cover almost everything in real code.',
        code: `where T : class          // must be a reference type
where T : struct         // must be a value type
where T : new()          // must have a parameterless constructor
where T : IEntity        // must implement this interface

// Combine them:
where T : class, IEntity, new()`,
      },
      {
        title: 'Generic methods work the same, and usually infer T',
        body: 'You rarely write the type argument yourself — the compiler works it out from what you passed in.',
        code: `static void Swap<T>(ref T a, ref T b)
{
    (a, b) = (b, a);
}

int x = 1, y = 2;
Swap(ref x, ref y);   // no <int> needed, it is inferred`,
      },
    ],
    remember: [
      'Generics give you one implementation with full compile-time type checking — the alternative was copy-paste per type or object with casts that fail at run time.',
      'A constraint tells the compiler what T can do. Without one you can barely use T at all, because the compiler assumes nothing about it.',
      'The runtime specialises generics per value type, so List<int> stores ints inline with no boxing. That is a real difference from Java, where generics are erased.',
    ],
    qa: [
      {
        q: 'Why use generics instead of object?',
        a: 'Type safety at compile time and no boxing. With object every value type gets boxed on the way in and needs a cast on the way out, and a wrong cast only fails at run time.',
      },
      {
        q: 'What do generic constraints buy you?',
        a: 'They tell the compiler what operations are legal on T. Without a constraint you can only do what every object can do; with `where T : IComparable<T>` you can compare, with `where T : new()` you can construct one.',
      },
      {
        q: 'How do C# generics differ from Java generics?',
        a: 'Java erases generic types at compile time, so List<int> is not possible and everything is boxed. C# keeps them at run time and JITs a specialised version per value type, so List<int> genuinely stores ints and reflection can still see the type argument.',
      },
    ],
  },

  {
    conceptId: 'csharp/basics/nullable-tuples',
    oneLine:
      'int? is a struct that carries a value plus a "do I have one" flag, and a tuple is how you return two things without inventing a class for it.',
    steps: [
      {
        title: 'A value type can never be null — unless you wrap it',
        body: 'An int always holds a number. Nullable<int> is a small struct holding an int and a bool saying whether it counts.',
        code: `int  a = null;   // compile error
int? b = null;   // fine — shorthand for Nullable<int>

if (b.HasValue) Console.WriteLine(b.Value);`,
        note: 'int? is not a reference. It is a struct with two fields, which is why it still lives on the stack and costs no allocation.',
      },
      {
        title: 'Read it safely rather than reaching for .Value',
        body: 'Calling .Value when there is nothing there throws. These three do not.',
        code: `int c = b ?? 0;              // 0 if null
int d = b.GetValueOrDefault();
if (b is int value) Use(value);   // pattern match`,
      },
      {
        title: 'Nullable reference types are a different feature entirely',
        body: 'string? looks similar but changes nothing at run time. It only turns on compiler warnings.',
        code: `#nullable enable
string  definitely = "hi";   // compiler warns if you assign null
string? maybe      = null;   // fine, and it warns if you use it unchecked`,
        note: 'int? changes the type. string? changes only what the compiler complains about — a null can still arrive from JSON, a database or older code.',
      },
      {
        title: 'A tuple returns several values without a class',
        body: 'When a method genuinely has two answers and a named type would be overkill.',
        code: `(string Name, int Age) GetUser()
{
    return ("Ana", 30);
}

var user = GetUser();
Console.WriteLine(user.Name);      // named, readable
var (name, age) = GetUser();       // or deconstruct it`,
      },
      {
        title: 'Tuples compare by value, and they are cheap',
        body: 'Two tuples with the same contents are equal, and there is no heap allocation.',
        code: `var a = (1, "x");
var b = (1, "x");
Console.WriteLine(a == b);   // True`,
      },
      {
        title: 'But do not put them in your public API',
        body: 'Names on a tuple are a compiler convenience, not part of the type. Once a shape crosses a boundary or gains meaning, it deserves a record.',
        code: `// Fine inside one method
var (min, max) = GetRange();

// Better on a public API
public record PriceRange(decimal Min, decimal Max);`,
      },
    ],
    remember: [
      'int? is Nullable<int> — a struct with a value and a HasValue flag, so it still costs no allocation. string? is compile-time analysis only and changes nothing at run time.',
      'Use ?? or GetValueOrDefault rather than .Value, which throws when there is nothing there.',
      'Tuples are value types that compare by value and are ideal inside a method; anything crossing a public boundary should be a record so the names are real.',
    ],
    qa: [
      {
        q: 'Is int? a reference type?',
        a: 'No. It is Nullable<int>, a struct with an int and a bool. It is still a value type, still on the stack, and boxing it produces either a boxed int or a real null.',
      },
      {
        q: 'What is the difference between int? and string?',
        a: 'They are unrelated features that share syntax. int? is a real generic type that changes the runtime representation. string? is nullable reference type analysis, which only produces compiler warnings and disappears at run time.',
      },
      {
        q: 'When should you return a tuple rather than a class?',
        a: 'Inside a method or for a private helper where the shape has no meaning of its own. Once it crosses a public boundary or gets reused, a record gives you real names, validation and versioning.',
      },
    ],
  },

  {
    conceptId: 'csharp/ef-core/change-tracking',
    oneLine:
      'EF Core watches every entity you loaded and works out the SQL from what changed — which is powerful right up until you loop over a collection and accidentally issue four hundred queries.',
    steps: [
      {
        title: 'DbContext is a unit of work, not a connection',
        body: 'You load entities, change ordinary C# properties, and call SaveChanges once. EF works out the SQL.',
        code: `var order = await db.Orders.FirstAsync(o => o.Id == 42);
order.Status = "Shipped";        // just a property assignment
await db.SaveChangesAsync();     // now the UPDATE is sent`,
        note: 'There is no Update call. SaveChanges compares each tracked entity to the snapshot taken when it was loaded.',
      },
      {
        title: 'That tracking is what costs you on a read-only query',
        body: 'If you are only displaying data, tracking is pure overhead — a snapshot of every row you never intend to change.',
        code: `// Read-only: skip the tracking entirely
var list = await db.Orders
    .AsNoTracking()
    .Where(o => o.Status == "Open")
    .ToListAsync();`,
      },
      {
        title: 'The N+1: one query becomes four hundred',
        body: 'The loop looks innocent. Each trip round it quietly goes back to the database for the related row.',
        code: `var orders = await db.Orders.ToListAsync();   // 1 query
foreach (var o in orders)
{
    Console.WriteLine(o.Customer.Name);      // 1 query EACH
}
// 1 + 400 queries for 400 orders`,
      },
      {
        title: 'Fix it by asking for what you need up front',
        body: 'Include tells EF to fetch the related data in the same round trip.',
        code: `var orders = await db.Orders
    .Include(o => o.Customer)
    .ToListAsync();               // 1 query, joined`,
        note: 'EF Core throws on lazy loading by default in most setups precisely because this was so easy to do by accident.',
      },
      {
        title: 'Better still, select only the columns you use',
        body: 'A projection stops EF from materialising whole entities, and nothing is tracked because there is no entity to track.',
        code: `var rows = await db.Orders
    .Where(o => o.Status == "Open")
    .Select(o => new { o.Id, Customer = o.Customer.Name })
    .ToListAsync();`,
      },
      {
        title: 'And remember which half of your LINQ runs where',
        body: 'While it is IQueryable, it becomes SQL. The moment you call ToList, everything after runs in your process.',
        code: `// Filtered by the database — good
db.Orders.Where(o => o.Total > 100).ToList();

// Whole table fetched, then filtered in memory — bad
db.Orders.ToList().Where(o => o.Total > 100);`,
      },
    ],
    remember: [
      'DbContext tracks every entity it loads and derives the SQL from what changed at SaveChanges — so you never write UPDATE by hand, but you do pay for the snapshot.',
      'Use AsNoTracking for read-only queries, and Include or a Select projection to avoid the N+1 where a loop silently issues one query per row.',
      'The position of ToList decides where filtering happens: before it, the database does the work; after it, your process fetched the whole table first.',
    ],
    qa: [
      {
        q: 'How does EF Core know what to update?',
        a: 'It keeps a snapshot of every tracked entity as it was loaded, and at SaveChanges it compares the current values to that snapshot. Only changed columns go into the UPDATE.',
      },
      {
        q: 'What is the N+1 problem and how do you fix it?',
        a: 'One query loads N rows, then touching a navigation property inside a loop issues one more query per row. Fix it with Include to fetch related data in the same round trip, or with a Select projection that pulls only the columns you need.',
      },
      {
        q: 'When would you use AsNoTracking?',
        a: 'Any read-only query. It skips the snapshot and the identity map, which cuts both allocation and CPU noticeably on list endpoints.',
      },
    ],
  },
];
