import { conceptById } from '../content/curriculum';
import { hasStory } from '../content/stories';

/** The user's syllabus, verbatim, mapped to the concept ids in the app. */
const SYLLABUS: [string, string[]][][] = [
  [
    ['Introduction to C# and .NET', ['csharp/intro/what-is-dotnet']],
    ['Data Types and Variables', ['csharp/basics/value-vs-reference', 'csharp/basics/boxing', 'csharp/basics/null', 'csharp/basics/equality']],
    ['Operators', ['csharp/basics/operators']],
    ['Control Flow', ['csharp/basics/control-flow']],
    ['Methods and Parameters (ref/out/in)', ['csharp/methods/parameters']],
    ['Arrays and Collections', ['csharp/basics/arrays-vs-list', 'csharp/collections/stack-queue', 'csharp/collections/dictionary-hashing']],
    ['Strings and String Manipulation', ['csharp/basics/strings-immutable']],
    ['Exception Handling', ['csharp/exceptions/try-catch-finally', 'csharp/exceptions/throw-vs-throw-ex']],
    ['File I/O Basics', ['csharp/io/files']],
  ],
  [
    ['OOP: Classes and Objects', ['csharp/oop/classes-objects']],
    ['Inheritance and Polymorphism', ['csharp/oop/virtual-override-new']],
    ['Interfaces and Abstract Classes', ['csharp/oop/interface-vs-abstract']],
    ['Properties, Indexers, Encapsulation', ['csharp/oop/properties-encapsulation']],
    ['Generics', ['csharp/generics/constraints']],
    ['Delegates and Events', ['csharp/delegates/events']],
    ['Lambda Expressions, Func/Action', ['csharp/lambdas/func-action']],
    ['LINQ', ['csharp/linq/deferred-execution']],
    ['Nullable Types and Tuples', ['csharp/basics/nullable-tuples']],
    ['Records', ['csharp/records/value-equality']],
    ['Extension Methods', ['csharp/extension-methods']],
    ['Unit Testing (xUnit/NUnit)', ['csharp/testing/unit-tests']],
    ['Entity Framework Core Basics', ['csharp/ef-core/change-tracking']],
  ],
  [
    ['Asynchronous Programming', ['csharp/async-await/state-machine', 'csharp/async/task-vs-valuetask']],
    ['Reflection and Attributes', ['csharp/reflection/attributes']],
    ['Dependency Injection', ['csharp/di/lifetimes']],
    ['Middleware Pipeline', ['csharp/aspnet/request-pipeline']],
    ['SignalR', ['csharp/signalr/realtime']],
    ['Blazor and Minimal APIs', ['csharp/blazor/minimal-apis']],
    ['gRPC', ['csharp/grpc/contracts']],
    ['Advanced Memory (Span, Memory)', ['csharp/memory/span', 'csharp/gc/generations', 'csharp/disposable/using']],
    ['Source Generators', ['csharp/source-generators']],
    ['Concurrency (Channels, Parallel)', ['csharp/concurrency/channels', 'csharp/threading/locks-and-races']],
    ['Advanced Testing (Mocking, Integration)', ['csharp/testing/mocking-integration']],
    ['Performance and Profiling', ['csharp/perf/profiling']],
  ],
  [
    ['Microservices', ['csharp/microservices/boundaries']],
    ['Authentication & Authorization', ['csharp/auth/jwt-oauth']],
    ['Caching and Rate Limiting', ['csharp/caching/rate-limiting']],
    ['Background Services', ['csharp/hosting/background-services']],
    ['Cloud Integration', ['csharp/cloud/functions']],
    ['Design Patterns', ['csharp/patterns/design-patterns']],
    ['Domain-Driven Design', ['csharp/ddd/aggregates']],
    ['Clean Architecture and SOLID', ['csharp/architecture/solid-clean']],
  ],
];

const TIERS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'ENTERPRISE'];
let pages = 0, full = 0, partial = 0, none = 0, total = 0;
const missing: string[] = [];

SYLLABUS.forEach((tier, ti) => {
  console.log(`\n${TIERS[ti]}`);
  for (const [topic, ids] of tier) {
    total++;
    const known = ids.filter((id) => conceptById(id));
    const withStory = ids.filter((id) => hasStory(id));
    if (known.length !== ids.length) {
      console.log(`  MISSING PAGE  ${topic} -> ${ids.filter((i) => !conceptById(i))}`);
      continue;
    }
    pages++;
    let mark: string;
    if (withStory.length === ids.length) { mark = 'animated'; full++; }
    else if (withStory.length > 0) { mark = `partial (${withStory.length}/${ids.length})`; partial++; }
    else { mark = 'page only'; none++; missing.push(topic); }
    console.log(`  ${mark.padEnd(18)} ${topic}`);
  }
});

console.log(`\n${'='.repeat(60)}`);
console.log(`topics on your list      ${total}`);
console.log(`have a page in the app   ${pages}`);
console.log(`fully animated           ${full}`);
console.log(`partly animated          ${partial}`);
console.log(`page only, no animation  ${none}`);
console.log(`\nNo animation yet:\n  ${missing.join('\n  ')}`);
