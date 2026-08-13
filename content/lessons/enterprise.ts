import type { Lesson } from '@/lib/lesson/types';

export const ENTERPRISE_LESSONS: Lesson[] = [
  {
    conceptId: 'csharp/patterns/design-patterns',
    oneLine:
      'Patterns are names for shapes you have already built by accident — the value is the shared vocabulary, not cleverness.',
    steps: [
      {
        title: 'Strategy: swap the algorithm, not the if/else',
        body: 'When behaviour varies by case, give each case a class and choose one, instead of growing a chain of branches.',
        code: `public interface IDiscount { decimal Apply(decimal total); }

public class NoDiscount    : IDiscount { public decimal Apply(decimal t) => t; }
public class TenPercentOff : IDiscount { public decimal Apply(decimal t) => t * 0.9m; }

// Adding a discount means adding a class, not editing this method.
decimal Total(IDiscount discount, decimal t) => discount.Apply(t);`,
        note: 'This is the pattern behind most uses of dependency injection, and it is what "open for extension, closed for modification" means in practice.',
      },
      {
        title: 'Factory: something else decides which one to build',
        body: 'Use it when the choice depends on data you only have at run time.',
        code: `public static IDiscount For(Customer c) => c.Tier switch
{
    "gold" => new TenPercentOff(),
    _      => new NoDiscount(),
};`,
      },
      {
        title: 'Observer: tell whoever is interested',
        body: 'The publisher does not know or care who is listening. In C# this is simply an event.',
        code: `public event Action<Order>? Placed;

// Subscribers add themselves; the publisher never knows their names.
orders.Placed += SendEmail;
orders.Placed += UpdateStock;`,
      },
      {
        title: 'Decorator: wrap it to add behaviour',
        body: 'Same interface in, same interface out, with something extra around the edge. This is how caching and retries get added without touching the original.',
        code: `public class CachedOrders : IOrderService
{
    private readonly IOrderService _inner;
    public async Task<Order> GetAsync(int id)
        => _cache.TryGet(id, out var o) ? o : await _inner.GetAsync(id);
}`,
      },
      {
        title: 'Singleton: one instance — and why it is treated with suspicion',
        body: 'The pattern is fine; the classic hand-written implementation is the problem.',
        code: `// The version people mean when they call it an anti-pattern:
// global, hidden dependency, hard to test, easy to make thread-unsafe.
public static class Config { public static Config Instance = new(); }

// The version you should write — the container owns the lifetime.
services.AddSingleton<IConfig, Config>();`,
        note: 'Registering a singleton with DI keeps the single instance but leaves the dependency visible in the constructor and replaceable in tests.',
      },
      {
        title: 'And the honest rule about all of them',
        body: 'Reach for a pattern when the problem has actually appeared. Applying them up front produces indirection nobody needed.',
        note: 'In an interview, the strongest answer is naming one you used, the problem it solved, and what it cost you.',
      },
    ],
    remember: [
      'Strategy replaces a growing if/else with one class per case, which is the practical meaning of open for extension, closed for modification.',
      'Decorator adds behaviour by wrapping the same interface — how caching, retry and logging get added without editing the original class.',
      'Singleton is criticised for the hand-rolled static version: a hidden global dependency that is hard to test. Registering it with the DI container keeps the single instance without those problems.',
    ],
    qa: [
      {
        q: 'Which design patterns do you actually use?',
        a: 'Strategy and decorator constantly, usually through dependency injection without naming them. Factory when the implementation depends on run-time data. Observer via events. The rest come up far less often than the books suggest.',
      },
      {
        q: 'Why is singleton often called an anti-pattern?',
        a: 'Because the static implementation hides the dependency — you cannot see it in the constructor, cannot substitute it in a test, and it is easy to make thread-unsafe. Singleton lifetime managed by a container has none of those problems.',
      },
    ],
  },

  {
    conceptId: 'csharp/microservices/boundaries',
    oneLine:
      'Splitting a system replaces method calls with network calls — so you inherit latency, partial failure and data consistency problems you did not have before.',
    steps: [
      {
        title: 'The reason to split is teams, not code',
        body: 'Services let separate teams deploy independently. If one team owns everything, you have added the cost and kept none of the benefit.',
        note: 'The strongest answer to "when would you use microservices" starts with organisational scale, not with technology.',
      },
      {
        title: 'The boundary is a business boundary',
        body: 'Split by capability — orders, payments, shipping — not by layer. A "database service" and an "API service" are one system split in the worst possible place.',
      },
      {
        title: 'Each service owns its data, and that is the hard part',
        body: 'No shared database. If another service needs your data, it asks you — otherwise you can never change your schema.',
        code: `// Wrong: two services reading the same tables. They are now
// one system that merely deploys twice.

// Right: Orders owns order data. Shipping asks, or subscribes.`,
      },
      {
        title: 'Every call can now fail on its own',
        body: 'A method call either runs or throws. A network call can also hang, half-succeed, or succeed after you gave up.',
        code: `builder.Services.AddHttpClient<IShippingClient, ShippingClient>()
    .AddStandardResilienceHandler();   // retries, timeout, circuit breaker`,
        note: 'Retries need the receiver to be idempotent, or a retry after a timeout charges the customer twice.',
      },
      {
        title: 'Prefer events over chains of synchronous calls',
        body: 'If placing an order calls four services in a row, your availability is the product of all five and the latency is their sum.',
        code: `// Publish, and let interested services react on their own time.
await bus.PublishAsync(new OrderPlaced(order.Id));`,
      },
      {
        title: 'Which buys you eventual consistency, and a conversation',
        body: 'The stock count is briefly out of date. Usually that is fine — but it has to be a decision somebody made, not an accident.',
        note: 'Distributed transactions are effectively unavailable, so the real pattern is a saga: a sequence of local transactions with compensating actions when one fails.',
      },
      {
        title: 'And the honest default is: start with one',
        body: 'A well-structured monolith with clean internal boundaries is easier to split later than a distributed system is to merge.',
      },
    ],
    remember: [
      'Microservices are an organisational solution: independent deployment for independent teams. With one team you pay the cost and get none of the benefit.',
      'Each service owns its data and nobody shares a database, otherwise the services are coupled through the schema and cannot evolve separately.',
      'Every call becomes a network call, so you need timeouts, retries with idempotency, and circuit breakers — and chains of synchronous calls multiply your failure probability, which is why events are preferred.',
    ],
    qa: [
      {
        q: 'When should you not use microservices?',
        a: 'Small teams, unclear domain boundaries, or anything where you cannot yet name the seams. Start with a modular monolith — it is far easier to split a well-structured single deployment than to merge a distributed system.',
      },
      {
        q: 'What breaks when one service is down?',
        a: 'That depends entirely on whether callers are synchronous. A chain of HTTP calls fails outright; an event-driven flow degrades — the message waits and is processed when the service returns. That is the main argument for asynchronous messaging.',
      },
      {
        q: 'How do you handle a transaction across services?',
        a: 'You do not — two-phase commit is impractical. You use a saga: a sequence of local transactions, each publishing an event, with compensating actions to undo earlier steps if a later one fails.',
      },
    ],
  },

  {
    conceptId: 'csharp/caching/rate-limiting',
    oneLine:
      'Caching stops you doing the same expensive work twice; rate limiting stops one caller consuming everything — and both are about protecting a resource you do not want to scale.',
    steps: [
      {
        title: 'Cache the expensive and rarely-changing',
        body: 'A lookup table, a computed report, an external API response. Not a user’s shopping basket.',
        code: `var rate = await cache.GetOrCreateAsync("usd-rate", async entry =>
{
    entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
    return await rates.GetAsync();
});`,
      },
      {
        title: 'In-memory is fastest and does not survive scaling',
        body: 'Each instance has its own copy, so two servers can disagree and a restart empties it.',
        code: `builder.Services.AddMemoryCache();          // per instance
builder.Services.AddStackExchangeRedisCache(o => // shared
    o.Configuration = redisConnectionString);`,
        note: 'Hybrid caching — a small in-memory layer in front of a shared one — gets you most of both, and is built in as HybridCache in recent .NET.',
      },
      {
        title: 'Invalidation is the actual hard problem',
        body: 'Expiry is a guess. Deciding when data becomes wrong is a design decision, not a configuration value.',
        code: `// Simplest sound approach: short expiry plus explicit removal on write
await cache.RemoveAsync($"order-{id}");`,
      },
      {
        title: 'Watch for the stampede',
        body: 'When a popular key expires, every request in flight misses at once and they all hit the database together.',
        note: 'The fix is to let one caller repopulate while the others wait or serve slightly stale data. GetOrCreateAsync in HybridCache does this for you.',
      },
      {
        title: 'Rate limiting protects you from one caller',
        body: 'Built into ASP.NET Core, and the algorithm you choose changes the behaviour under a burst.',
        code: `builder.Services.AddRateLimiter(o =>
{
    o.AddFixedWindowLimiter("api", opt =>
    {
        opt.PermitLimit = 100;
        opt.Window = TimeSpan.FromMinutes(1);
        opt.QueueLimit = 0;
    });
});
app.UseRateLimiter();`,
      },
      {
        title: 'And the algorithm matters more than the number',
        body: 'A fixed window lets somebody use their whole allowance at the end of one window and again at the start of the next — double the intended burst on the boundary.',
        note: 'Sliding window fixes that. Token bucket allows a genuine burst then a steady rate, which is usually what an API actually wants. Return 429 with Retry-After so clients back off correctly.',
      },
    ],
    remember: [
      'Cache what is expensive and rarely changes. In-memory is per instance and dies on restart; a distributed cache is shared and consistent but adds a network hop.',
      'Expiry is a guess — pair a short expiry with explicit invalidation on write, and guard against stampedes where one popular key expiring sends every request to the database at once.',
      'For rate limiting the algorithm matters more than the number: fixed windows allow double the burst on the boundary, sliding windows fix it, and token bucket allows a burst then a steady rate.',
    ],
    qa: [
      {
        q: 'What would you cache, and what would you never cache?',
        a: 'Cache expensive, shared, slow-changing data: reference tables, external API responses, computed reports. Never cache anything user-specific in a shared cache without keying it carefully — that is how one user sees another user’s data.',
      },
      {
        q: 'What is a cache stampede and how do you avoid it?',
        a: 'A popular key expires and every concurrent request misses simultaneously, all hitting the origin at once. You avoid it by letting a single caller repopulate while others wait or receive stale data, plus jitter on expiry so keys do not expire together.',
      },
    ],
  },

  {
    conceptId: 'csharp/hosting/background-services',
    oneLine:
      'A hosted service is work that runs without a request — which means nothing restarts it for you, nothing scopes it for you, and you must handle shutdown yourself.',
    steps: [
      {
        title: 'BackgroundService is the starting point',
        body: 'One method that runs for the lifetime of the application.',
        code: `public class ExpiryWorker : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            await DoWorkAsync(stoppingToken);
            await Task.Delay(TimeSpan.FromMinutes(5), stoppingToken);
        }
    }
}

builder.Services.AddHostedService<ExpiryWorker>();`,
      },
      {
        title: 'Honour the token, or deployments hang',
        body: 'The token is how the host asks you to stop. Ignore it and shutdown waits, then kills you mid-work.',
        code: `// Pass it into everything, including Task.Delay and EF calls
await db.SaveChangesAsync(stoppingToken);`,
      },
      {
        title: 'One unhandled exception can stop the whole application',
        body: 'By default a failing hosted service brings the host down. Usually the right answer is to catch, log and continue the loop.',
        code: `while (!stoppingToken.IsCancellationRequested)
{
    try { await DoWorkAsync(stoppingToken); }
    catch (OperationCanceledException) { break; }        // shutting down
    catch (Exception ex) { _log.LogError(ex, "iteration failed"); }

    await Task.Delay(_interval, stoppingToken);
}`,
      },
      {
        title: 'A background service is a singleton, so create a scope',
        body: 'You cannot inject a DbContext directly — it is scoped, and holding one forever is the captive dependency problem.',
        code: `using var scope = _scopeFactory.CreateScope();
var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();`,
      },
      {
        title: 'Scaling out means the job runs on every instance',
        body: 'Three replicas means the same job three times, which for a "send reminder emails" job means three emails.',
        note: 'Either elect a leader with a distributed lock, or move the work to a queue so exactly one consumer picks up each message.',
      },
      {
        title: 'And a web app is not always the right host',
        body: 'A long job inside the web process competes with requests and dies on a scale-in. A worker service, a queue consumer or a scheduled function is often the honest answer.',
      },
    ],
    remember: [
      'A hosted service runs outside the request pipeline, so it must honour the stopping token — ignoring it makes deployments hang and then kills work mid-flight.',
      'It is registered as a singleton, so scoped dependencies like DbContext must be resolved from a scope you create per iteration.',
      'Every instance runs it, so scaling out duplicates the work. Use a distributed lock for leader election, or a queue so exactly one consumer handles each message.',
    ],
    qa: [
      {
        q: 'Why can you not inject a DbContext into a BackgroundService?',
        a: 'Hosted services are singletons and DbContext is scoped. Injecting it directly creates a captive dependency — one context alive for the whole process, not thread-safe, and accumulating tracked entities. You inject IServiceScopeFactory and create a scope per iteration.',
      },
      {
        q: 'What happens to your background job when you scale to three instances?',
        a: 'It runs three times, once per instance. You either elect a leader using a distributed lock, or restructure the work as a queue so each message is handled by exactly one consumer.',
      },
    ],
  },

  {
    conceptId: 'csharp/cloud/functions',
    oneLine:
      'Serverless means you deploy a function and pay per execution — no server to keep warm, and a cold start to pay for instead.',
    steps: [
      {
        title: 'A function is a handler plus a trigger',
        body: 'You do not write a host or a listener. You say what starts it and what it does.',
        code: `[Function("ResizeImage")]
public async Task Run(
    [BlobTrigger("uploads/{name}")] Stream image,
    string name)
{
    await ResizeAsync(image, name);
}`,
      },
      {
        title: 'The triggers are the point',
        body: 'HTTP is only one of them, and often the least interesting.',
        code: `[HttpTrigger]        // a request
[TimerTrigger]       // a schedule — cron without a server
[QueueTrigger]       // a message arrived
[BlobTrigger]        // a file was uploaded
[ServiceBusTrigger]  // an event was published`,
      },
      {
        title: 'It scales to zero, which is the saving',
        body: 'Nothing running means nothing to pay for. Ideal for spiky or occasional work.',
      },
      {
        title: 'And scaling from zero is the cold start',
        body: 'The first request after idle waits for the runtime to load. Hundreds of milliseconds to several seconds.',
        note: 'Mitigations: keep the deployment small, avoid heavy startup work, use ReadyToRun or native AOT, or pay for a pre-warmed instance — which gives back some of the saving.',
      },
      {
        title: 'Design for being run twice',
        body: 'Delivery is usually at-least-once, so the same message can arrive again after a timeout or a retry.',
        code: `// Make the work idempotent — a natural key, not a blind insert
if (await db.Payments.AnyAsync(p => p.RequestId == msg.RequestId))
    return;`,
      },
      {
        title: 'Know when it is the wrong shape',
        body: 'Long-running work, anything needing持续 in-memory state, or steady high traffic where an always-on container is simply cheaper and faster.',
      },
    ],
    remember: [
      'A function is a trigger plus a handler, billed per execution and scaled to zero when idle — which is why it suits spiky, event-driven and scheduled work.',
      'Scaling from zero costs a cold start, so keep the deployment small and startup work minimal, or pay for a pre-warmed instance and give back part of the saving.',
      'Triggers deliver at least once, so handlers must be idempotent — check a natural key rather than blindly inserting.',
    ],
    qa: [
      {
        q: 'When is serverless the wrong choice?',
        a: 'Steady high traffic, where an always-on container costs less and avoids cold starts entirely. Also long-running work, anything needing in-memory state between calls, or where you need fine control over the runtime.',
      },
      {
        q: 'How do you deal with cold starts?',
        a: 'Keep the deployment small, move work out of startup, use ReadyToRun or native AOT, and for latency-critical paths pay for pre-warmed instances. Or accept it: for a queue-triggered job nobody is waiting.',
      },
    ],
  },

  {
    conceptId: 'csharp/ddd/aggregates',
    oneLine:
      'An aggregate is the set of objects that must stay consistent together — and its boundary tells you what one transaction covers.',
    steps: [
      {
        title: 'Start with the language, not the classes',
        body: 'If the business says "an order is placed", your code should say Place, not SetStatus(2). Names that match the conversation stop meaning being lost in translation.',
        code: `// Anaemic: the rules live somewhere else, if anywhere
order.Status = "Placed";

// Rich: the rule and the data live together
order.Place();`,
      },
      {
        title: 'An aggregate is a consistency boundary',
        body: 'One root object owns the things inside it. Everything outside refers to the root only, by id.',
        code: `public class Order            // the aggregate root
{
    private readonly List<OrderLine> _lines = new();
    public IReadOnlyList<OrderLine> Lines => _lines;

    public void AddLine(Product p, int qty)
    {
        if (Status != OrderStatus.Draft)
            throw new InvalidOperationException("Order already placed");
        _lines.Add(new OrderLine(p.Id, qty));
    }
}`,
        note: 'Nothing outside reaches in to add a line, because then the rule above could be skipped.',
      },
      {
        title: 'Keep aggregates small — one per transaction',
        body: 'The rule of thumb is to change exactly one aggregate per transaction. Anything else becomes eventual consistency, deliberately.',
      },
      {
        title: 'Value objects have no identity',
        body: 'Money, an address, a date range. Two with the same contents are the same thing, and they carry their own validation.',
        code: `public record Money(decimal Amount, string Currency)
{
    public Money Add(Money other) =>
        other.Currency == Currency
            ? this with { Amount = Amount + other.Amount }
            : throw new InvalidOperationException("Currency mismatch");
}`,
      },
      {
        title: 'Bounded contexts let the same word mean different things',
        body: '"Customer" in billing is an address and a payment method. In support it is a history of tickets. Forcing one shared class is how you get a type with forty properties nobody understands.',
        note: 'Each context has its own model, and they exchange messages rather than sharing a class. This is also the most sensible way to draw service boundaries.',
      },
      {
        title: 'And know when it is too much',
        body: 'A CRUD application does not need this. DDD earns its cost where the business rules are genuinely complicated and change often.',
      },
    ],
    remember: [
      'An aggregate is a consistency boundary with a single root: outside code holds a reference to the root only, so the root can enforce its rules.',
      'Change one aggregate per transaction. Anything spanning two becomes eventual consistency, which should be a decision rather than an accident.',
      'Bounded contexts let the same word have different models in different parts of the system, which is usually where service boundaries should be drawn.',
    ],
    qa: [
      {
        q: 'What is an aggregate root?',
        a: 'The single entry point to a cluster of objects that must stay consistent. External code references only the root and calls its methods, which is what lets the root enforce invariants — nothing can reach inside and skip them.',
      },
      {
        q: 'What is the difference between an entity and a value object?',
        a: 'An entity has identity that persists as its data changes — an Order is the same order after you edit it. A value object is defined entirely by its contents: two Money instances of £10 are interchangeable, which is why records fit them so well.',
      },
      {
        q: 'When is DDD not worth it?',
        a: 'When the application is essentially CRUD. The modelling cost only pays back where the domain rules are genuinely complex and change often; otherwise it is ceremony over a form.',
      },
    ],
  },
];
