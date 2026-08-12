import type { Story } from '@/lib/story/types';

export const classesObjectsStory: Story = {
  conceptId: 'csharp/oop/classes-objects',
  key: 'blueprint',
  label: 'Blueprint and building',
  analogy: 'one architect’s drawing and the houses built from it',
  zones: [
    { id: 'plan', label: 'The class', x: 2, y: 13, w: 40, h: 76, tone: 'cool' },
    { id: 'built', label: 'The objects', x: 50, y: 13, w: 48, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'plan',
      title: 'A class is a drawing, not a building',
      caption:
        'It says every house will have a door, two windows and an address. Nobody lives in a drawing — you cannot knock on it.',
      inCode: 'A class is a type: a description of shape and behaviour. It occupies no memory of its own.',
      actors: [{ id: 'plan', emoji: '📐', label: 'class House', x: 22, y: 46, big: true, focus: true }],
    },
    {
      id: 'new',
      title: '`new` is the builder turning up',
      caption:
        'Now a real house exists, with its own door and its own address. Build it twice and you have two houses, not one house you look at twice.',
      inCode: 'new allocates an object on the heap and runs the constructor. Every object gets its own copy of the fields.',
      actors: [
        { id: 'plan', emoji: '📐', label: 'class House', x: 22, y: 46 },
        { id: 'h1', emoji: '🏠', label: 'new House()', x: 68, y: 36, big: true, focus: true },
        { id: 'h2', emoji: '🏠', label: 'new House()', x: 68, y: 74, big: true },
      ],
      links: [
        { from: 'plan', to: 'h1', tone: 'good' },
        { from: 'plan', to: 'h2', tone: 'good', label: 'built twice' },
      ],
    },
    {
      id: 'ctor',
      title: 'The constructor is the handover checklist',
      caption:
        'It runs once, as the house is finished, and its job is to make sure nothing is left unset before anyone moves in.',
      inCode:
        'A constructor exists to leave the object in a valid state. Anything the object cannot function without belongs in its parameters.',
      actors: [
        { id: 'h1', emoji: '🏠', label: 'House("12 Elm St")', x: 62, y: 40, big: true },
        { id: 'chk', emoji: '📋', label: 'address set, door fitted', x: 62, y: 76, focus: true, mood: 'happy' },
        { id: 'plan', emoji: '📐', label: 'class House', x: 22, y: 46 },
      ],
      links: [{ from: 'chk', to: 'h1', tone: 'good' }],
    },
    {
      id: 'this',
      title: 'Each house has its own everything',
      caption:
        'Paint one blue and the other stays white. When code inside the house says "my address", it means this house — that is all `this` is.',
      inCode:
        'Instance fields belong to the object. `this` is the reference to the particular object the method was called on.',
      actors: [
        { id: 'h1', emoji: '🏠', label: 'blue · 12 Elm St', x: 66, y: 34, mood: 'happy' },
        { id: 'h2', emoji: '🏠', label: 'white · 9 Oak Rd', x: 66, y: 74 },
        { id: 'plan', emoji: '📐', label: 'class House', x: 22, y: 46 },
      ],
    },
    {
      id: 'static',
      title: 'Unless you nail it to the drawing itself',
      caption:
        'The street name belongs to the whole estate, not to any one house. Change it and every house is affected at once.',
      inCode:
        'A static member belongs to the type, so there is exactly one for the whole application — which is why static mutable state is a shared-memory hazard.',
      actors: [
        { id: 'plan', emoji: '📐', label: 'class House', x: 22, y: 34 },
        { id: 'stat', emoji: '📌', label: 'static string Estate', x: 22, y: 72, big: true, focus: true },
        { id: 'h1', emoji: '🏠', label: 'sees the same value', x: 66, y: 34 },
        { id: 'h2', emoji: '🏠', label: 'sees the same value', x: 66, y: 74 },
      ],
      links: [
        { from: 'stat', to: 'h1', dashed: true },
        { from: 'stat', to: 'h2', dashed: true, label: 'one shared copy' },
      ],
    },
    {
      id: 'struct',
      title: 'And a struct is a house you carry in your pocket',
      caption:
        'Small, copied whenever you hand it over, and there is no address to share — so nobody else can repaint yours.',
      inCode:
        'A struct is a value type: copied on assignment, no separate heap allocation. Keep them small and immutable, or the copying costs more than it saves.',
      actors: [
        { id: 'cls', emoji: '🏠', label: 'class — shared by address', x: 30, y: 46, big: true },
        { id: 'str', emoji: '🧱', label: 'struct — copied whole', x: 74, y: 46, big: true, focus: true },
      ],
    },
  ],
  sayThis: [
    'A class is a type — a description. An object is an instance of it, allocated by `new`, with its own copy of every instance field.',
    'The constructor exists to leave the object in a valid state; anything the object cannot work without should be a constructor parameter rather than set afterwards.',
    'A static member belongs to the type, so there is one for the whole application — which is exactly why static mutable state becomes a thread-safety problem.',
  ],
};

export const encapsulationStory: Story = {
  conceptId: 'csharp/oop/properties-encapsulation',
  key: 'counter',
  label: 'The shop counter',
  analogy: 'a shop counter between customers and the stockroom',
  zones: [
    { id: 'out', label: 'Outside — other code', x: 2, y: 13, w: 42, h: 76 },
    { id: 'in', label: 'Inside the object', x: 52, y: 13, w: 46, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'public-field',
      title: 'A public field is a shop with no counter',
      caption:
        'Anyone can walk into the stockroom and take whatever they like, in any state. Including a negative quantity of things.',
      inCode: 'public int Balance; — no validation, no logging, and no way to add any later without breaking every caller.',
      actors: [
        { id: 'c', emoji: '🧑', character: 'customer', label: 'any caller', x: 20, y: 46 },
        { id: 'stock', emoji: '📦', label: 'public int Balance', x: 74, y: 46, big: true, mood: 'sad', focus: true },
      ],
      links: [{ from: 'c', to: 'stock', tone: 'bad', label: 'straight in' }],
    },
    {
      id: 'counter',
      title: 'A property is the counter',
      caption:
        'The stock is still there, but now everything goes through one place — and that place can ask questions.',
      inCode:
        'A property is a pair of methods wearing a field’s clothes: get_Balance and set_Balance. That is why adding one later is not a breaking change for callers.',
      actors: [
        { id: 'c', emoji: '🧑', character: 'customer', label: 'any caller', x: 18, y: 46 },
        { id: 'clerk', emoji: '🧑‍💼', character: 'clerk', label: 'the property', x: 52, y: 46, focus: true },
        { id: 'stock', emoji: '📦', label: 'private int _balance', x: 84, y: 46, big: true },
      ],
      links: [
        { from: 'c', to: 'clerk' },
        { from: 'clerk', to: 'stock', tone: 'good' },
      ],
    },
    {
      id: 'validate',
      title: 'Now you can refuse a bad request',
      caption:
        'Somebody asks to set the balance to minus five hundred. The counter says no — and there is exactly one place that has to say it.',
      inCode:
        'set { if (value < 0) throw new ArgumentOutOfRangeException(); _balance = value; } — the invariant lives with the data it protects.',
      speaker: 'clerk',
      say: 'Minus five hundred? No. And because everything goes through me, there is exactly one place that has to say no.',
      actors: [
        { id: 'c', emoji: '🧑', character: 'customer', label: 'set Balance = -500', x: 18, y: 46, mood: 'sad' },
        { id: 'clerk', emoji: '🧑‍💼', character: 'clerk', label: 'validates', x: 52, y: 46, mood: 'busy' },
        { id: 'stock', emoji: '📦', label: 'stays valid', x: 84, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'c', to: 'clerk', tone: 'bad', label: 'refused' }],
    },
    {
      id: 'auto',
      title: 'An auto-property is the same counter, pre-built',
      caption:
        'When you have no questions to ask yet, you still put the counter in — so that adding a question later changes nothing for anyone outside.',
      inCode:
        'public int Balance { get; set; } makes the compiler generate the hidden field and both methods. That is why you expose properties, not fields, even trivial ones.',
      actors: [
        { id: 'auto', emoji: '🏪', label: '{ get; set; }', x: 52, y: 40, big: true, focus: true, mood: 'happy' },
        { id: 'hidden', emoji: '📦', label: 'compiler-generated field', x: 84, y: 76 },
      ],
      links: [{ from: 'auto', to: 'hidden', dashed: true }],
    },
    {
      id: 'init',
      title: 'init: you may set it while building, never after',
      caption:
        'Fill the shelves before opening. Once the doors are open, that shelf is read-only to everybody.',
      inCode:
        'init-only setters allow object initialiser syntax while keeping the object immutable afterwards — the default for records.',
      actors: [
        { id: 'build', emoji: '🔨', label: 'new Order { Id = 42 }', x: 26, y: 40, mood: 'happy' },
        { id: 'lock', emoji: '🔒', label: 'read-only from now on', x: 74, y: 40, big: true, focus: true },
        { id: 'no', emoji: '❌', label: 'order.Id = 43', x: 74, y: 78, mood: 'sad' },
      ],
      links: [{ from: 'build', to: 'lock', tone: 'good' }],
    },
    {
      id: 'indexer',
      title: 'And an indexer is a counter you address by name',
      caption:
        'Ask for it the way you would ask a list or a dictionary — square brackets — while the object still decides what that means.',
      inCode:
        'public string this[string key] => …; is how Dictionary, List and Configuration all present themselves. It is still just a method.',
      actors: [
        { id: 'c', emoji: '🧑', character: 'customer', label: 'config["ConnectionString"]', x: 22, y: 46 },
        { id: 'ix', emoji: '🔖', label: 'this[string key]', x: 62, y: 46, big: true, focus: true },
        { id: 'val', emoji: '📄', label: 'the object decides', x: 88, y: 46 },
      ],
      links: [
        { from: 'c', to: 'ix' },
        { from: 'ix', to: 'val', tone: 'good' },
      ],
    },
  ],
  sayThis: [
    'Encapsulation is about protecting invariants, not about hiding data: the object owns the rules that keep its state valid, so there is one place those rules live.',
    'A property is a pair of methods that look like a field, which is why you expose properties even when trivial — swapping a field for a property later is a binary breaking change.',
    'init-only setters give you object-initialiser syntax with immutability afterwards, and an indexer is just a property addressed with square brackets.',
  ],
};

export const lambdaStory: Story = {
  conceptId: 'csharp/lambdas/func-action',
  key: 'errand',
  label: 'Instructions you hand over',
  analogy: 'a written instruction you hand to somebody else to carry out',
  zones: [
    { id: 'you', label: 'Where you write it', x: 2, y: 13, w: 42, h: 76 },
    { id: 'them', label: 'Where it runs', x: 52, y: 13, w: 46, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'note',
      title: 'A lambda is an instruction small enough to hand over',
      caption:
        'Not a whole department with a name on the door. A single sentence, written where you needed it, and passed to somebody else to carry out.',
      inCode: 'x => x.Total > 100 is a method with no name, written inline and passed as an argument.',
      actors: [
        { id: 'you', emoji: '🧑', character: 'customer', label: 'you', x: 18, y: 46 },
        { id: 'note', emoji: '📝', label: 'o => o.Total > 100', x: 40, y: 46, big: true, focus: true },
        { id: 'them', emoji: '⚙️', label: 'Where(...)', x: 78, y: 46, big: true },
      ],
      links: [{ from: 'note', to: 'them', tone: 'good', label: 'handed over' }],
    },
    {
      id: 'shapes',
      title: 'Func returns something, Action does not',
      caption:
        'One is an errand that comes back with an answer. The other is an errand that just gets done.',
      inCode:
        'Func<T, TResult> returns a value; Action<T> returns void; Predicate<T> is a Func<T,bool> with an older name.',
      actors: [
        { id: 'f', emoji: '📩', label: 'Func<Order, bool> — brings an answer', x: 26, y: 32 },
        { id: 'a', emoji: '📤', label: 'Action<Order> — just does it', x: 26, y: 70 },
        { id: 'r1', emoji: '✅', label: 'true / false', x: 76, y: 32, mood: 'happy' },
        { id: 'r2', emoji: '🔇', label: 'void', x: 76, y: 70 },
      ],
      links: [
        { from: 'f', to: 'r1', tone: 'good' },
        { from: 'a', to: 'r2' },
      ],
    },
    {
      id: 'capture',
      title: 'And it takes your notepad with it',
      caption:
        'You wrote "more than the limit". The limit was a value sitting on your desk — and the instruction carries a link back to that desk, wherever it ends up.',
      inCode:
        'A lambda captures the variables it uses. The compiler lifts them into a hidden class, so they outlive the method that declared them.',
      actors: [
        { id: 'limit', emoji: '🔢', label: 'int limit = 100', x: 22, y: 74 },
        { id: 'note', emoji: '📝', label: 'o => o.Total > limit', x: 42, y: 40, big: true, focus: true },
        { id: 'them', emoji: '⚙️', label: 'runs later, elsewhere', x: 80, y: 40 },
      ],
      links: [
        { from: 'note', to: 'limit', dashed: true, label: 'captured' },
        { from: 'note', to: 'them', tone: 'good' },
      ],
    },
    {
      id: 'trap',
      title: 'Which is why changing it afterwards changes the errand',
      caption:
        'It captured the desk, not a photograph of the desk. Move the number after handing the note over and the note quietly means something else.',
      inCode:
        'Capture is by reference, not by value. The classic bug is a loop variable captured by several lambdas — before C# 5, every one of them saw the final value.',
      actors: [
        { id: 'limit', emoji: '🔢', label: 'limit is now 500', x: 22, y: 74, mood: 'sad', focus: true },
        { id: 'note', emoji: '📝', label: 'silently means > 500', x: 42, y: 40, big: true, mood: 'sad' },
        { id: 'them', emoji: '⚙️', label: 'runs with the new value', x: 80, y: 40, mood: 'sad' },
      ],
      links: [{ from: 'note', to: 'limit', dashed: true, tone: 'bad' }],
    },
    {
      id: 'lifetime',
      title: 'And the desk cannot be cleared while a note points at it',
      caption:
        'You went home, but somebody still holds an instruction that refers to your desk — so the desk stays exactly where it is.',
      inCode:
        'A captured variable lives as long as the delegate does. An event handler capturing a big object keeps that object alive, which is a common leak.',
      actors: [
        { id: 'limit', emoji: '🗄️', label: 'still alive because of the capture', x: 24, y: 70, big: true },
        { id: 'note', emoji: '📝', label: 'a long-lived handler', x: 74, y: 40, big: true, mood: 'sad' },
      ],
      links: [{ from: 'note', to: 'limit', dashed: true, tone: 'bad', label: 'keeps it alive' }],
    },
  ],
  sayThis: [
    'A lambda is an anonymous method you can pass as an argument. Func returns a value, Action returns void, and Predicate is an older name for Func<T,bool>.',
    'Lambdas capture variables by reference, not by value — the compiler lifts them into a hidden class, so changing the variable afterwards changes what the lambda does.',
    'That capture also extends lifetime: a long-lived delegate holding a captured variable keeps the whole object graph alive, which is a common source of leaks in event handlers.',
  ],
};

export const extensionMethodStory: Story = {
  conceptId: 'csharp/extension-methods',
  key: 'clipon',
  label: 'The clip-on tool',
  analogy: 'a clip-on attachment that looks like part of the tool',
  zones: [
    { id: 'theirs', label: 'A type you do not own', x: 2, y: 13, w: 44, h: 76, tone: 'cool' },
    { id: 'yours', label: 'Your static class', x: 52, y: 13, w: 46, h: 76 },
  ],
  steps: [
    {
      id: 'want',
      title: 'You want a method on a type you cannot change',
      caption:
        'string is not yours. You cannot open it up and add IsValidEmail to it, however much you would like to.',
      inCode: 'You cannot modify System.String, and inheriting from it is not an option — it is sealed.',
      actors: [
        { id: 'str', emoji: '🔒', label: 'string — sealed, not yours', x: 24, y: 46, big: true },
        { id: 'want', emoji: '💭', label: '"IsValidEmail()"', x: 74, y: 46 },
      ],
    },
    {
      id: 'clip',
      title: 'So you clip a tool onto the outside',
      caption:
        'A separate part, made in your own workshop, that snaps on so cleanly it looks like it came with the original.',
      inCode:
        'public static bool IsValidEmail(this string value) — a static method in a static class, with `this` on the first parameter.',
      actors: [
        { id: 'str', emoji: '🔒', label: 'string', x: 24, y: 46, big: true },
        { id: 'ext', emoji: '🔧', label: 'static class StringExtensions', x: 74, y: 46, big: true, focus: true, mood: 'happy' },
      ],
      links: [{ from: 'ext', to: 'str', tone: 'good', label: 'this string value' }],
    },
    {
      id: 'call',
      title: 'And it reads exactly like a real method',
      caption:
        'email.IsValidEmail(). Nobody reading that line can tell the difference, which is the entire point.',
      inCode: 'The compiler rewrites it to StringExtensions.IsValidEmail(email). Nothing is added to string at all.',
      actors: [
        { id: 'call', emoji: '📄', label: 'email.IsValidEmail()', x: 24, y: 40, big: true, focus: true },
        { id: 'real', emoji: '⚙️', label: 'StringExtensions.IsValidEmail(email)', x: 74, y: 40, big: true },
      ],
      links: [{ from: 'call', to: 'real', tone: 'good', label: 'compiles to' }],
    },
    {
      id: 'limits',
      title: 'But it is still standing outside the building',
      caption:
        'A clip-on tool can only reach what everyone else can reach. It cannot open a locked drawer just because it looks attached.',
      inCode:
        'An extension method has no access to private or protected members. It is ordinary static code with syntax sugar over the call.',
      actors: [
        { id: 'ext', emoji: '🔧', label: 'the extension', x: 74, y: 40 },
        { id: 'pub', emoji: '✅', label: 'public members', x: 24, y: 30, mood: 'happy' },
        { id: 'priv', emoji: '🔒', label: 'private members — no', x: 24, y: 72, mood: 'sad' },
      ],
      links: [
        { from: 'ext', to: 'pub', tone: 'good' },
        { from: 'ext', to: 'priv', tone: 'bad' },
      ],
    },
    {
      id: 'losing',
      title: 'And a real method always wins',
      caption:
        'If the tool ever grows that feature itself, yours is quietly ignored — the built-in one is used instead, without a word.',
      inCode:
        'Instance methods take priority over extension methods. If the framework later adds a method with your signature, your call silently changes meaning.',
      actors: [
        { id: 'real', emoji: '🛠️', label: 'the type’s own method', x: 24, y: 46, big: true, mood: 'happy', focus: true },
        { id: 'ext', emoji: '🔧', label: 'yours — ignored', x: 74, y: 46, big: true, mood: 'sad' },
      ],
    },
    {
      id: 'linq',
      title: 'This is how the entire LINQ library exists',
      caption:
        'Where, Select and OrderBy were never part of IEnumerable. They are clip-on tools, and that is why anything enumerable gets them for free.',
      inCode:
        'System.Linq.Enumerable is a static class of extension methods on IEnumerable<T>. Adding them to the interface itself would have broken every existing implementation.',
      actors: [
        { id: 'ie', emoji: '📚', label: 'IEnumerable<T>', x: 24, y: 46, big: true },
        { id: 'linq', emoji: '🔧', label: 'Where · Select · OrderBy', x: 74, y: 46, big: true, mood: 'happy', focus: true },
      ],
      links: [{ from: 'linq', to: 'ie', tone: 'good' }],
    },
  ],
  sayThis: [
    'An extension method is a static method whose first parameter is marked `this`. The compiler rewrites the call site — nothing is added to the type itself.',
    'So it has no access to private state, and if the type ever gains a real method with the same signature, the instance method wins and your extension is silently skipped.',
    'LINQ is the proof of why they exist: Where and Select are extension methods on IEnumerable<T>, because adding them to the interface would have broken every existing implementation.',
  ],
};

export const unitTestStory: Story = {
  conceptId: 'csharp/testing/unit-tests',
  key: 'rig',
  label: 'The test rig',
  analogy: 'a bench rig you check one part on, off the machine',
  zones: [
    { id: 'bench', label: 'The test', x: 2, y: 13, w: 46, h: 76 },
    { id: 'world', label: 'The real system', x: 54, y: 13, w: 44, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'part',
      title: 'You take one part off the machine',
      caption:
        'Not the whole engine. One pump, on a bench, where you control exactly what goes into it.',
      inCode: 'A unit test exercises one unit of behaviour in isolation, with everything it depends on under your control.',
      actors: [
        { id: 'part', emoji: '⚙️', label: 'PriceCalculator', x: 24, y: 46, big: true, focus: true },
        { id: 'machine', emoji: '🏭', label: 'the whole system', x: 76, y: 46, big: true },
      ],
      links: [{ from: 'machine', to: 'part', label: 'taken out' }],
    },
    {
      id: 'aaa',
      title: 'Arrange, act, assert — in that order, every time',
      caption:
        'Set up the inputs. Do the one thing. Check the one outcome. A test that does those three things in a jumble is a test nobody trusts.',
      inCode:
        'Arrange the inputs and dependencies, act by calling the method under test once, assert on the result. One behaviour per test.',
      actors: [
        { id: 'a1', emoji: '🧰', label: 'Arrange — inputs', x: 24, y: 28 },
        { id: 'a2', emoji: '▶️', label: 'Act — call it once', x: 24, y: 52, focus: true },
        { id: 'a3', emoji: '✅', label: 'Assert — one outcome', x: 24, y: 76, mood: 'happy' },
      ],
      links: [
        { from: 'a1', to: 'a2', tone: 'good' },
        { from: 'a2', to: 'a3', tone: 'good' },
      ],
    },
    {
      id: 'fast',
      title: 'The rig has no engine attached to it',
      caption:
        'No database, no network, no clock. That is what lets you run two thousand of these in a couple of seconds.',
      inCode:
        'A test that touches a database or the network is an integration test — still valuable, but slower and able to fail for reasons you did not write.',
      actors: [
        { id: 'part', emoji: '⚙️', label: 'the unit', x: 26, y: 46, big: true, mood: 'happy' },
        { id: 'db', emoji: '🗄️', label: 'no database', x: 72, y: 28, mood: 'sad' },
        { id: 'net', emoji: '🌐', label: 'no network', x: 72, y: 52, mood: 'sad' },
        { id: 'clock', emoji: '🕐', label: 'no real clock', x: 72, y: 76, mood: 'sad' },
      ],
    },
    {
      id: 'fake',
      title: 'Anything it needs, you supply by hand',
      caption:
        'A stand-in that always returns the same rate, so the answer never changes just because the world did.',
      inCode:
        'That is why the class takes its dependencies through its constructor. Untestable code is usually code that creates its own dependencies with `new`.',
      actors: [
        { id: 'part', emoji: '⚙️', label: 'PriceCalculator', x: 30, y: 40, big: true },
        { id: 'fake', emoji: '🎭', label: 'fake IRateService · always 1.09', x: 70, y: 46, big: true, focus: true, mood: 'happy' },
      ],
      links: [{ from: 'fake', to: 'part', tone: 'good', label: 'injected' }],
    },
    {
      id: 'cases',
      title: 'One rig, many readings',
      caption:
        'Zero. One. A negative number. The largest value there is. The interesting failures live at the edges, not in the middle.',
      inCode:
        '[Theory] with [InlineData] in xUnit, or [TestCase] in NUnit, runs the same test body over many inputs — and each case reports separately.',
      actors: [
        { id: 'part', emoji: '⚙️', label: 'same test body', x: 24, y: 54, big: true },
        { id: 'c1', emoji: '0️⃣', label: 'zero', x: 68, y: 24 },
        { id: 'c2', emoji: '➖', label: 'negative', x: 68, y: 46 },
        { id: 'c3', emoji: '🔝', label: 'max value', x: 68, y: 68 },
        { id: 'c4', emoji: '␀', label: 'null', x: 68, y: 86 },
      ],
      links: [{ from: 'part', to: 'c2', tone: 'good' }],
    },
    {
      id: 'why',
      title: 'And the point is not the green tick',
      caption:
        'It is that you can change the part tomorrow and find out in seconds whether you broke it — which is the only thing that makes a codebase safe to touch.',
      inCode:
        'Test behaviour, not implementation. A test that asserts on internals breaks every time you refactor, which teaches the team to delete tests.',
      actors: [
        { id: 'safe', emoji: '🛡️', label: 'safe to change tomorrow', x: 30, y: 46, big: true, mood: 'happy' },
        { id: 'bad', emoji: '⚠️', label: 'testing internals breaks on refactor', x: 74, y: 46, mood: 'sad' },
      ],
    },
  ],
  sayThis: [
    'A unit test exercises one behaviour in isolation with arrange, act, assert — no database, no network, no real clock, which is what keeps the whole suite in seconds rather than minutes.',
    'That isolation is only possible if the class receives its dependencies rather than creating them, which is why hard-to-test code is usually a design signal rather than a testing problem.',
    'Test behaviour, not implementation. Asserting on internals produces tests that fail on every refactor, and a team that learns to delete tests instead of trusting them.',
  ],
};
