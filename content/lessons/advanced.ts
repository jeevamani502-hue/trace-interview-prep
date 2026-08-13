import type { Lesson } from '@/lib/lesson/types';

export const ADVANCED_LESSONS: Lesson[] = [
  {
    conceptId: 'csharp/reflection/attributes',
    oneLine:
      'An attribute is a label you attach to code; reflection is how something reads that label at run time — and together they are how almost every framework you use finds your classes.',
    steps: [
      {
        title: 'An attribute is metadata, not behaviour',
        body: 'Putting one on a class does nothing by itself. It writes a note into the compiled assembly for somebody else to read later.',
        code: `[ApiController]
[Route("orders")]
public class OrdersController : ControllerBase { }`,
        note: '[ApiController] has no code that runs. ASP.NET Core scans your assembly, finds the label, and behaves differently because of it.',
      },
      {
        title: 'Reflection is how the label gets read',
        body: 'It lets code inspect types at run time: what they are called, what they contain, what they are labelled with.',
        code: `var type = typeof(OrdersController);

foreach (var m in type.GetMethods())
{
    var route = m.GetCustomAttribute<HttpGetAttribute>();
    if (route is not null)
        Console.WriteLine($"{m.Name} handles GET {route.Template}");
}`,
      },
      {
        title: 'This is what your frameworks are doing',
        body: 'Once you see it, the magic disappears — it is all the same mechanism.',
        code: `[Fact]                  // xUnit finds tests this way
[Required]              // model validation reads this
[JsonPropertyName("id")] // the serialiser reads this
[Obsolete("Use X")]     // the compiler reads this one`,
      },
      {
        title: 'Writing your own is straightforward',
        body: 'An attribute is just a class deriving from Attribute. Everything else is convention.',
        code: `[AttributeUsage(AttributeTargets.Method)]
public class AuditAttribute : Attribute
{
    public string Action { get; }
    public AuditAttribute(string action) => Action = action;
}

[Audit("delete-order")]
public void Delete(int id) { }`,
      },
      {
        title: 'The catch: reflection is slow',
        body: 'It resolves everything by name at run time, with no chance for the JIT to optimise it. Fine at startup, expensive in a loop.',
        code: `// Bad: reflects on every single call
foreach (var item in millionItems)
    type.GetProperty("Name").GetValue(item);

// Better: reflect once, reuse
var prop = type.GetProperty("Name");
foreach (var item in millionItems)
    prop.GetValue(item);`,
        note: 'Frameworks do the reflection once at startup and cache the result — often compiling it into a delegate so later calls are nearly as fast as normal code.',
      },
      {
        title: 'And it breaks trimming and AOT',
        body: 'A trimmer removes code nothing appears to call. Code only reached by reflection looks unused, so it gets deleted.',
        note: 'This is exactly why source generators exist: they do the same job at compile time, so the result is visible, fast and trimmable.',
      },
    ],
    remember: [
      'An attribute is inert metadata compiled into the assembly; reflection is what reads it at run time. Together they are how test runners, serialisers, validators and ASP.NET routing find your code.',
      'Reflection resolves by name at run time, so it is slow — frameworks do it once at startup and cache, often compiling the result into a delegate.',
      'Reflection-only code is invisible to the trimmer and to AOT compilation, which is the main reason modern .NET is moving that work to source generators.',
    ],
    qa: [
      {
        q: 'What is reflection actually used for?',
        a: 'Anything that has to discover code it did not know about at compile time: dependency injection scanning assemblies, a test runner finding [Fact] methods, a serialiser reading properties, model binding and validation.',
      },
      {
        q: 'Why is reflection slow, and what do you do about it?',
        a: 'Members are resolved by string at run time with no JIT optimisation and heavy allocation. You cache the MemberInfo, or compile it into a delegate with expression trees, so the expensive part happens once at startup.',
      },
      {
        q: 'Why do source generators exist if we have reflection?',
        a: 'Because reflection costs startup time, defeats trimming and does not work well with AOT. A source generator does the same discovery at compile time and emits ordinary code, which is fast, visible and trimmable.',
      },
    ],
  },

  {
    conceptId: 'csharp/aspnet/request-pipeline',
    oneLine:
      'Middleware is a chain where each piece can act before the next one, and again on the way back — so the order you register them is the behaviour.',
    steps: [
      {
        title: 'Every request walks a chain you built',
        body: 'Each piece gets the request, decides whether to pass it on, and gets a chance to touch the response on the way back out.',
        code: `app.UseExceptionHandler("/error");
app.UseHttpsRedirection();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`,
      },
      {
        title: 'A single piece of middleware is just this',
        body: 'Do something, call next, then do something after it comes back.',
        code: `app.Use(async (context, next) =>
{
    var start = Stopwatch.GetTimestamp();   // on the way in
    await next(context);                    // the rest of the pipeline
    Log(Stopwatch.GetElapsedTime(start));   // on the way back out
});`,
        note: 'That "and again on the way back" is why it is a nesting, not a list. Each one wraps everything registered after it.',
      },
      {
        title: 'So order is not a style choice',
        body: 'Authorization before authentication means you check permissions before anyone has established who the user is.',
        code: `// Wrong — nobody is authenticated yet
app.UseAuthorization();
app.UseAuthentication();

// Right
app.UseAuthentication();   // who are you?
app.UseAuthorization();    // are you allowed?`,
      },
      {
        title: 'Exception handling goes outermost',
        body: 'It can only catch what happens inside it, so it must wrap everything else — which means registering it first.',
        code: `app.UseExceptionHandler("/error");   // first = outermost
// everything below is inside its try`,
      },
      {
        title: 'Not calling next short-circuits the rest',
        body: 'If a piece writes a response and does not call next, nothing after it ever runs. That is how rate limiting and caching return early.',
        code: `app.Use(async (context, next) =>
{
    if (IsRateLimited(context))
    {
        context.Response.StatusCode = 429;
        return;             // pipeline stops here
    }
    await next(context);
});`,
      },
      {
        title: 'And the endpoint is simply the innermost layer',
        body: 'MapControllers goes last because your controller is what the whole chain was wrapping.',
        note: 'Middleware registered after MapControllers only runs for requests no endpoint matched — a very common source of confusion.',
      },
    ],
    remember: [
      'Middleware is a nested chain, not a list: each piece runs code before calling next and again after it returns, so it wraps everything registered after it.',
      'Order is behaviour. Exception handling must be outermost, authentication must come before authorization, and the endpoint is innermost.',
      'Not calling next short-circuits the rest of the pipeline, which is exactly how caching, rate limiting and auth failures return early.',
    ],
    qa: [
      {
        q: 'Why does middleware order matter?',
        a: 'Each piece wraps everything registered after it, so it controls what those pieces see and can modify their response. Authorization before authentication has nobody to authorize; exception handling registered late cannot catch what ran before it.',
      },
      {
        q: 'What is the difference between Use, Run and Map?',
        a: 'Use adds a piece that may call next. Run is terminal — it never calls next. Map branches the pipeline on a path prefix.',
      },
      {
        q: 'How would you add request timing to every request?',
        a: 'app.Use with a timestamp before await next and the elapsed time logged after it returns, registered early enough to wrap the work you want to measure.',
      },
    ],
  },

  {
    conceptId: 'csharp/signalr/realtime',
    oneLine:
      'Normal HTTP means the server can only answer; SignalR keeps a connection open so the server can speak first.',
    steps: [
      {
        title: 'The problem: HTTP only replies',
        body: 'The client asks, the server answers, the connection closes. The server has no way to say "something just changed".',
        code: `// Polling — the usual workaround, and it is wasteful
setInterval(() => fetch("/api/notifications"), 5000);
// 720 requests per hour per user, almost all returning nothing`,
      },
      {
        title: 'SignalR keeps the line open',
        body: 'One connection, held open, that either side can send a message down at any moment.',
        code: `public class ChatHub : Hub
{
    public async Task Send(string user, string message)
    {
        await Clients.All.SendAsync("received", user, message);
    }
}

app.MapHub<ChatHub>("/chat");`,
      },
      {
        title: 'The client calls the server, and the server calls back',
        body: 'Both directions are ordinary method calls as far as your code is concerned.',
        code: `const conn = new signalR.HubConnectionBuilder()
    .withUrl("/chat")
    .withAutomaticReconnect()
    .build();

conn.on("received", (user, msg) => addToPage(user, msg));
await conn.start();
await conn.invoke("Send", "ana", "hello");`,
      },
      {
        title: 'You send to groups, not just to everyone',
        body: 'A group is a named set of connections. It is how you push to one order, one document or one room.',
        code: `await Groups.AddToGroupAsync(Context.ConnectionId, $"order-{id}");
await Clients.Group($"order-{id}").SendAsync("statusChanged", "Shipped");`,
      },
      {
        title: 'It picks the best transport it can get',
        body: 'WebSockets when possible, falling back to server-sent events or long polling if a proxy blocks them. Your code does not change.',
      },
      {
        title: 'The scaling catch: connections are held in memory',
        body: 'Two servers behind a load balancer do not know about each other’s connections, so a broadcast reaches half your users.',
        code: `// Fixes it: a backplane every server publishes through
builder.Services.AddSignalR().AddStackExchangeRedis(connectionString);`,
        note: 'You also need sticky sessions, or a reconnecting client can land on a server that has never heard of it.',
      },
    ],
    remember: [
      'HTTP is request-response, so the server cannot initiate. SignalR holds a connection open so it can push, which replaces polling entirely.',
      'A Hub is the server-side class; clients invoke its methods and subscribe to messages by name, and Groups are how you target a subset of connections.',
      'Connections live in the memory of one server, so scaling out needs a backplane such as Redis plus sticky sessions — that is the question interviewers actually ask.',
    ],
    qa: [
      {
        q: 'When would you use SignalR instead of polling?',
        a: 'When updates are unpredictable and latency matters — live dashboards, chat, notifications, progress of a long job. Polling wastes a request per interval per user and still adds up to half the interval in latency.',
      },
      {
        q: 'What happens when you scale SignalR to multiple servers?',
        a: 'Each server only knows its own connections, so a broadcast only reaches the users connected to that instance. You add a backplane — Redis or Azure SignalR Service — so every server publishes through a shared channel, and you use sticky sessions for reconnects.',
      },
    ],
  },

  {
    conceptId: 'csharp/blazor/minimal-apis',
    oneLine:
      'Minimal APIs strip an endpoint down to a route and a lambda; Blazor lets you write the UI in C# and choose whether it runs on the server or in the browser.',
    steps: [
      {
        title: 'A minimal API is a route and a function',
        body: 'No controller class, no attributes, no base type. Just the two things an endpoint actually needs.',
        code: `var app = WebApplication.Create(args);

app.MapGet("/orders/{id}", async (int id, IOrderService svc)
    => await svc.GetAsync(id) is { } o ? Results.Ok(o) : Results.NotFound());

app.Run();`,
        note: 'Parameters are bound the same way: route values, query string, body, and anything registered in DI.',
      },
      {
        title: 'Group related endpoints so it stays readable',
        body: 'The usual objection is that it becomes a pile of lambdas. Groups are the answer.',
        code: `var orders = app.MapGroup("/orders").RequireAuthorization();

orders.MapGet("/{id}", GetOrder);
orders.MapPost("/",    CreateOrder);`,
      },
      {
        title: 'Controllers are still fine — choose on shape',
        body: 'Minimal APIs suit small services and focused endpoints. Controllers suit large APIs with lots of shared filters and conventions.',
      },
      {
        title: 'Blazor writes the UI in C# instead of JavaScript',
        body: 'Components with markup and C# in one file, a familiar model if you know Razor.',
        code: `<button @onclick="Add">Clicked @count times</button>

@code {
    int count;
    void Add() => count++;
}`,
      },
      {
        title: 'The real decision is where it runs',
        body: 'This is the interview question, and the two options have opposite trade-offs.',
        note: 'Server: the C# runs on your server and the UI is diffed over a SignalR connection — tiny download, instant start, but every interaction is a round trip and each user holds server memory. WebAssembly: the .NET runtime is downloaded and everything runs in the browser — slower first load, then works offline and costs you no server state.',
      },
      {
        title: 'And modern Blazor lets you mix them per component',
        body: 'Render mode is chosen per component, so a page can be static HTML with one interactive island.',
        code: `@rendermode InteractiveWebAssembly`,
      },
    ],
    remember: [
      'A minimal API is a route plus a lambda with the same DI and binding as controllers; MapGroup keeps it organised as it grows.',
      'Blazor Server keeps C# on the server and streams UI diffs over SignalR — fast to load, but a round trip per interaction and server memory per user.',
      'Blazor WebAssembly downloads the runtime and executes in the browser — slower first paint, then no server state and offline capable. Modern Blazor lets you choose per component.',
    ],
    qa: [
      {
        q: 'When would you choose a minimal API over a controller?',
        a: 'Small services, focused endpoints, and anything where the ceremony outweighs the logic. Controllers still win for large APIs that lean on shared filters, conventions and model binding attributes.',
      },
      {
        q: 'Blazor Server or WebAssembly?',
        a: 'Server for fast startup, small payload and code that must stay on the server — at the cost of a persistent connection, latency per interaction and memory per user. WebAssembly when you want offline support, no server state, and can accept the initial download.',
      },
    ],
  },

  {
    conceptId: 'csharp/grpc/contracts',
    oneLine:
      'gRPC is a shared schema both sides compile against, sent as binary over HTTP/2 — so the client cannot drift from the server the way a hand-written REST client can.',
    steps: [
      {
        title: 'The contract is a file, not documentation',
        body: 'You describe the service and its messages once, and both sides generate code from it.',
        code: `service Orders {
  rpc GetOrder (OrderRequest) returns (OrderReply);
}

message OrderRequest { int32 id = 1; }
message OrderReply   { string status = 1; double total = 2; }`,
      },
      {
        title: 'Both client and server are generated from it',
        body: 'There is no hand-written HTTP client, no URL strings, no guessing what the JSON looks like.',
        code: `// Server
public class OrderService : Orders.OrdersBase
{
    public override Task<OrderReply> GetOrder(OrderRequest req, ServerCallContext ctx)
        => Task.FromResult(new OrderReply { Status = "Shipped", Total = 130.8 });
}

// Client — a typed method call
var reply = await client.GetOrderAsync(new OrderRequest { Id = 42 });`,
      },
      {
        title: 'It is binary, and that is most of the speed',
        body: 'Protobuf writes field numbers and packed values rather than repeated field names as text.',
        note: 'Typically several times smaller than the equivalent JSON, and much cheaper to parse — which matters far more between services than between a server and a browser.',
      },
      {
        title: 'HTTP/2 gives it multiplexing and streaming',
        body: 'Many calls share one connection, and either side can stream a sequence rather than a single response.',
        code: `rpc WatchOrders (Empty) returns (stream OrderReply);   // server streams
rpc UploadRows  (stream Row) returns (Summary);       // client streams
rpc Chat        (stream Msg) returns (stream Msg);    // both`,
      },
      {
        title: 'The field numbers are the versioning rule',
        body: 'Names can change freely. Numbers cannot — they are what is on the wire.',
        code: `message OrderReply {
  string status = 1;
  double total  = 2;
  string note   = 3;   // safe to add: old clients ignore it
  // never reuse 1 or 2 for something else
}`,
      },
      {
        title: 'And the honest limitation: browsers',
        body: 'A browser cannot speak gRPC directly, because it cannot control HTTP/2 frames. That is why gRPC is mostly service-to-service.',
        note: 'gRPC-Web with a proxy exists, but it gives up client streaming. For a public API consumed by browsers and third parties, REST is usually still the right answer.',
      },
    ],
    remember: [
      'The .proto file is a real contract both sides generate code from, so client and server cannot silently drift — that is the main reason to choose it over REST between services.',
      'Protobuf over HTTP/2 gives small binary payloads, multiplexing on one connection, and first-class streaming in either or both directions.',
      'Field numbers are the wire format, so you may rename fields but never reuse a number. And browsers cannot call gRPC directly, which is why it is service-to-service.',
    ],
    qa: [
      {
        q: 'When would you use gRPC instead of REST?',
        a: 'Service-to-service calls inside your own system, where a generated contract, small binary payloads and streaming matter more than being readable by curl. For public APIs and browser clients, REST is still the practical choice.',
      },
      {
        q: 'Why can you rename a protobuf field but not renumber it?',
        a: 'The wire format carries field numbers, not names. Renaming only affects generated code; changing a number means old and new sides disagree about what a value is, which corrupts data silently.',
      },
    ],
  },

  {
    conceptId: 'csharp/source-generators',
    oneLine:
      'A source generator inspects your code during the build and adds more code to it — doing at compile time what reflection would otherwise do at run time.',
    steps: [
      {
        title: 'The problem it replaces',
        body: 'Serialisers, mappers and loggers traditionally inspect your types at run time, which costs startup and breaks trimming.',
        code: `// Reflection at run time: slow first call, invisible to the trimmer
var json = JsonSerializer.Serialize(order);`,
      },
      {
        title: 'A generator writes the code instead, at build time',
        body: 'It runs inside the compiler, sees your types, and emits ordinary C# that gets compiled with everything else.',
        code: `[JsonSerializable(typeof(Order))]
internal partial class OrderContext : JsonSerializerContext { }

// Now this uses generated code — no reflection at all
var json = JsonSerializer.Serialize(order, OrderContext.Default.Order);`,
      },
      {
        title: 'You have already been using them',
        body: 'Several things that feel like magic in modern .NET are generators.',
        code: `[LoggerMessage(Level = LogLevel.Warning, Message = "Order {id} was late")]
partial void LogLate(int id);   // the body is generated

// Also: System.Text.Json source generation, [GeneratedRegex],
// Blazor components, and record ToString/Equals.`,
      },
      {
        title: 'The output is real code you can read',
        body: 'That is the whole appeal — you can step into it in the debugger, and the compiler checks it like anything else.',
        code: `<PropertyGroup>
  <EmitCompilerGeneratedFiles>true</EmitCompilerGeneratedFiles>
</PropertyGroup>
<!-- generated files land in obj/generated -->`,
      },
      {
        title: 'They can only add, never modify',
        body: 'A generator cannot rewrite your method or change a class you wrote. It contributes new partial parts alongside it.',
        note: 'That constraint is deliberate: what you wrote is always what you wrote, so the build stays predictable and debuggable.',
      },
      {
        title: 'And they make trimming and AOT possible',
        body: 'Because everything is visible to the compiler, the trimmer can see what is used and native AOT has no reflection to resolve.',
      },
    ],
    remember: [
      'A source generator runs inside the compiler, inspects your code and emits additional C# — the same work reflection would do, moved from run time to build time.',
      'It can only add code, never modify what you wrote, which keeps the build predictable and the generated output debuggable.',
      'The payoff is startup time, trimming and native AOT: JSON source generation, [LoggerMessage] and [GeneratedRegex] all exist for exactly that reason.',
    ],
    qa: [
      {
        q: 'What problem do source generators solve?',
        a: 'They move reflection-based work to compile time. That removes startup cost, makes the code visible to the trimmer, and lets native AOT work — which reflection fundamentally cannot.',
      },
      {
        q: 'Can a source generator change my existing code?',
        a: 'No. It can only contribute new source, typically as another part of a partial class or method. That restriction is what keeps the compilation predictable.',
      },
    ],
  },

  {
    conceptId: 'csharp/testing/mocking-integration',
    oneLine:
      'A mock proves you called something; an integration test proves it actually worked — and a suite made only of mocks can be entirely green while the system is broken.',
    steps: [
      {
        title: 'A stub gives an answer, a mock checks a conversation',
        body: 'The distinction matters because they fail differently.',
        code: `// Stub: just supply a value
var rates = Substitute.For<IRateService>();
rates.GetAsync().Returns(1.09m);

// Mock: assert an interaction happened
await emails.Received(1).SendAsync("ana@x.com");`,
      },
      {
        title: 'Over-mocking tests your own assumptions',
        body: 'If a test asserts the exact sequence of calls, it fails on any refactor even though the behaviour is unchanged — and it passes when the real dependency behaves differently from your guess.',
        note: 'Assert on the outcome wherever you can, not the choreography. A test that breaks when nothing broke teaches the team to distrust the suite.',
      },
      {
        title: 'An integration test runs the real thing',
        body: 'A real host, real routing, real DI, real serialisation — everything except the parts you deliberately replace.',
        code: `public class OrdersTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    public OrdersTests(WebApplicationFactory<Program> f) => _client = f.CreateClient();

    [Fact]
    public async Task Returns_404_for_unknown_order()
    {
        var res = await _client.GetAsync("/orders/999999");
        Assert.Equal(HttpStatusCode.NotFound, res.StatusCode);
    }
}`,
      },
      {
        title: 'Use a real database, not a fake one',
        body: 'The in-memory provider does not enforce constraints or behave like SQL, so it passes tests that production fails.',
        code: `// A real database in a container, thrown away afterwards
var db = new PostgreSqlBuilder().Build();
await db.StartAsync();`,
      },
      {
        title: 'Keep the shape sensible',
        body: 'Many fast unit tests, a decent number of integration tests over the paths that matter, and very few end-to-end tests.',
        note: 'End-to-end tests are the most convincing and the most expensive: slow, flaky, and they fail for reasons unrelated to your change.',
      },
      {
        title: 'And BDD is about the language, not the tool',
        body: 'Given / when / then written in the business’s words, so a non-developer can confirm the rule is right.',
        code: `Scenario: Late orders are refunded
  Given an order shipped 5 days late
  When the refund job runs
  Then the customer is refunded 10%`,
      },
    ],
    remember: [
      'A stub supplies data; a mock asserts an interaction. Asserting on interactions couples the test to the implementation, so prefer asserting on outcomes.',
      'Integration tests with WebApplicationFactory exercise real routing, DI and serialisation — the layers unit tests deliberately skip, and where most real bugs live.',
      'Test against a real database in a container rather than the in-memory provider, which does not enforce constraints and will pass tests that production fails.',
    ],
    qa: [
      {
        q: 'What is the difference between a mock and a stub?',
        a: 'A stub exists to supply data so the test can proceed. A mock exists so you can assert a specific interaction happened. Over-using mocks produces tests that break on refactors without any behaviour changing.',
      },
      {
        q: 'Why not use the EF in-memory provider for tests?',
        a: 'It is not a relational database: no constraints, no transactions with real semantics, different query translation. Tests pass that production would fail. A throwaway container running the real engine is both realistic and fast enough.',
      },
    ],
  },

  {
    conceptId: 'csharp/perf/profiling',
    oneLine:
      'Measure first. The slow line is almost never the one you suspected, and optimising the wrong thing costs you readable code for nothing.',
    steps: [
      {
        title: 'Start with the question, not the code',
        body: 'Is it slow for one user, or only under load? Is it CPU, waiting, or memory pressure? Those have completely different causes.',
        note: 'A blocked thread uses no CPU, so a starved server looks idle. High CPU with low throughput is usually allocation and garbage collection.',
      },
      {
        title: 'Benchmark a method properly, do not time it by hand',
        body: 'A stopwatch around a loop measures JIT warm-up and noise. A benchmark harness handles that for you.',
        code: `[MemoryDiagnoser]
public class ParseBenchmarks
{
    [Benchmark(Baseline = true)]
    public int WithSubstring() => Parse(_line);

    [Benchmark]
    public int WithSpan() => ParseSpan(_line);
}`,
        note: 'BenchmarkDotNet warms up, runs many iterations, discards outliers and reports allocations per operation — which is usually the number that matters.',
      },
      {
        title: 'Watch allocations, not just time',
        body: 'Allocation is cheap; surviving is not. A hot path allocating per item shows up as GC pause, not as a slow line.',
        code: `// The fix is usually to stop producing garbage
Span<char> buffer = stackalloc char[64];
var pooled = ArrayPool<byte>.Shared.Rent(4096);`,
      },
      {
        title: 'Profile the real application, not a microbenchmark',
        body: 'A benchmark tells you which of two implementations is faster. A profiler tells you whether that method matters at all.',
        code: `dotnet-counters monitor --process-id 1234   # live GC, CPU, thread pool
dotnet-trace collect --process-id 1234      # a trace to open in a profiler
dotnet-dump collect                         # heap snapshot for leaks`,
      },
      {
        title: 'Fix the biggest thing, then measure again',
        body: 'Two changes at once and you no longer know which one worked — or which one made it worse.',
      },
      {
        title: 'And know when to stop',
        body: 'Making a request 3 ms faster when the database takes 40 ms is wasted effort you paid for in readability.',
        note: 'The usual real wins are not clever code: an index, removing an N+1, caching a repeated call, or not blocking a thread.',
      },
    ],
    remember: [
      'Measure before changing anything. Benchmarks compare two implementations; a profiler tells you whether the method is worth touching at all.',
      'Watch allocations as closely as time — most .NET throughput problems are garbage collection pressure from a hot path, not slow arithmetic.',
      'Change one thing at a time and re-measure, and stop when the remaining cost is dominated by something you are not optimising, such as the database.',
    ],
    qa: [
      {
        q: 'How would you find out why an endpoint is slow?',
        a: 'Establish whether it is slow always or only under load, then look at the metrics: CPU, GC pause, thread pool queue length. dotnet-counters live, dotnet-trace for a profile. Most often it is a database round trip, an N+1, or a blocked thread — not C# execution speed.',
      },
      {
        q: 'Why use BenchmarkDotNet instead of Stopwatch?',
        a: 'It handles JIT warm-up, runs enough iterations for statistical confidence, isolates runs and reports allocations per operation. A hand-rolled stopwatch usually measures warm-up and noise.',
      },
    ],
  },
];
