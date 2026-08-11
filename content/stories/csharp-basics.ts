import type { Story, Zone } from '@/lib/story/types';

/**
 * The beginner rung of the C# ladder.
 *
 * Every one of these is the same picture from a different angle: a variable
 * either holds the thing, or holds a note saying where the thing is. Get that
 * across five times and most "beginner C#" interview questions are answered.
 */

const STACK: Zone = { id: 'stack', label: 'Your variables', x: 2, y: 13, w: 42, h: 76 };
const HEAP: Zone = { id: 'heap', label: 'The heap (objects)', x: 50, y: 13, w: 48, h: 76, tone: 'warm' };

export const valueVsReferenceStory: Story = {
  conceptId: 'csharp/basics/value-vs-reference',
  key: 'boxes',
  label: 'Boxes and notes',
  analogy: 'a box that holds a number, and a note that holds an address',
  zones: [STACK, HEAP],
  steps: [
    {
      id: 'value',
      title: 'int a = 5 — the box holds the number',
      caption:
        'The variable is a small box with a 5 written inside it. The box does not point anywhere. The box is the number.',
      inCode: 'int is a value type. The value lives directly in the variable — on the stack, for a local like this one.',
      actors: [{ id: 'a', emoji: '5️⃣', label: 'int a', x: 22, y: 44, big: true, focus: true }],
    },
    {
      id: 'copy',
      title: 'int b = a — you copied the number',
      caption:
        'Now there are two boxes, each with its own 5 inside. There is no thread between them, no connection of any kind.',
      inCode: 'Assigning a value type copies the value. Two independent copies now exist.',
      actors: [
        { id: 'a', emoji: '5️⃣', label: 'int a', x: 16, y: 44 },
        { id: 'b', emoji: '5️⃣', label: 'int b', x: 34, y: 44, focus: true },
      ],
    },
    {
      id: 'mutate-value',
      title: 'b++ — and a does not care',
      caption:
        'b becomes 6. a is still 5. That is the whole behaviour of a value type, and it is exactly what you would expect from two separate boxes.',
      inCode: 'No aliasing is possible with value types: nothing else can be looking at the same storage.',
      actors: [
        { id: 'a', emoji: '5️⃣', label: 'int a — still 5', x: 16, y: 44 },
        { id: 'b', emoji: '6️⃣', label: 'int b — now 6', x: 34, y: 44, focus: true, mood: 'happy' },
      ],
    },
    {
      id: 'reference',
      title: 'Person p1 = new Person() — now the variable holds a note',
      caption:
        'The variable does not contain the person. It contains a note with an address on it. The person is standing somewhere else entirely.',
      inCode:
        'Person is a reference type. new allocates the object on the heap and gives you back a reference to it.',
      actors: [
        { id: 'p1', emoji: '📮', label: 'Person p1', x: 22, y: 44 },
        { id: 'obj', emoji: '🧑', label: 'Person { Name = "Ana" }', x: 74, y: 44, big: true, focus: true },
      ],
      links: [{ from: 'p1', to: 'obj', dashed: true, label: 'points at' }],
    },
    {
      id: 'copy-ref',
      title: 'Person p2 = p1 — you copied the note, not the person',
      caption:
        'Two notes now, both with the same address written on them. There is still exactly one person in the world.',
      inCode:
        'Assigning a reference copies the reference. Both variables refer to the same object — no object was created.',
      actors: [
        { id: 'p1', emoji: '📮', label: 'Person p1', x: 16, y: 36 },
        { id: 'p2', emoji: '📮', label: 'Person p2', x: 16, y: 66, focus: true },
        { id: 'obj', emoji: '🧑', label: 'Person { Name = "Ana" }', x: 74, y: 50, big: true },
      ],
      links: [
        { from: 'p1', to: 'obj', dashed: true },
        { from: 'p2', to: 'obj', dashed: true, label: 'same address' },
      ],
    },
    {
      id: 'mutate-ref',
      title: 'p2.Name = "Ben" — and p1 sees it too',
      caption:
        'You did not change p2. You followed the address on p2’s note and changed the person standing there — the same person p1 is pointing at.',
      inCode:
        'This is the answer to "I passed my object to a method, it changed it, and my caller saw the change". The method received a copy of the address, not a copy of the object.',
      actors: [
        { id: 'p1', emoji: '📮', label: 'Person p1', x: 16, y: 36 },
        { id: 'p2', emoji: '📮', label: 'Person p2', x: 16, y: 66 },
        { id: 'obj', emoji: '🧑', label: 'Person { Name = "Ben" }', x: 74, y: 50, big: true, focus: true, mood: 'happy' },
      ],
      links: [
        { from: 'p1', to: 'obj', dashed: true, label: 'sees "Ben"' },
        { from: 'p2', to: 'obj', dashed: true },
      ],
    },
    {
      id: 'null-out',
      title: 'p2 = null — the note is blanked, the person is untouched',
      caption:
        'Rubbing out your own note does nothing to the person. p1 still has the address, so they are still there.',
      inCode:
        'Reassigning a parameter inside a method is exactly this: you changed your copy of the note, and the caller never sees it.',
      actors: [
        { id: 'p1', emoji: '📮', label: 'Person p1', x: 16, y: 36 },
        { id: 'p2', emoji: '📭', label: 'p2 = null', x: 16, y: 66, mood: 'sad' },
        { id: 'obj', emoji: '🧑', label: 'still alive', x: 74, y: 50, big: true },
      ],
      links: [{ from: 'p1', to: 'obj', dashed: true, label: 'still points at' }],
    },
    {
      id: 'summary',
      title: 'The whole rule in one picture',
      caption:
        'A box holds the thing. A note holds where the thing is. Copying, passing to a method, comparing, setting to null — every one of those questions is answered by which of these two you are holding.',
      inCode:
        'One nuance worth saying out loud: stack versus heap is not the definition. A value type that is a field of a class lives on the heap, inside that object.',
      actors: [
        { id: 'a', emoji: '5️⃣', label: 'value: holds it', x: 22, y: 36 },
        { id: 'p1', emoji: '📮', label: 'reference: holds where', x: 22, y: 70 },
        { id: 'obj', emoji: '🧑', label: 'the object', x: 74, y: 70, big: true },
      ],
      links: [{ from: 'p1', to: 'obj', dashed: true }],
    },
  ],
  sayThis: [
    'A value type variable holds the data itself; a reference type variable holds a reference to an object on the heap. Copying a value copies the data; copying a reference copies the address.',
    'That is why mutating an object inside a method is visible to the caller, but reassigning the parameter is not — you were given a copy of the reference, not a copy of the object.',
    'Stack versus heap is an implementation detail rather than the definition: a value type stored as a field of a class lives on the heap alongside that object.',
  ],
};

export const stringImmutableStory: Story = {
  conceptId: 'csharp/basics/strings-immutable',
  key: 'printed',
  label: 'The printed page',
  analogy: 'printed pages you cannot edit, only reprint',
  zones: [
    { id: 'vars', label: 'Your variable', x: 2, y: 13, w: 28, h: 76 },
    { id: 'heap', label: 'The heap', x: 36, y: 13, w: 62, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'print',
      title: 'string s = "cat"',
      caption:
        'Your note points at a printed page that says cat. The page is printed — there is no way to change a letter on it.',
      inCode: 'string is a reference type whose contents are immutable. Every string method returns a new string.',
      actors: [
        { id: 's', emoji: '📮', label: 'string s', x: 15, y: 46 },
        { id: 'cat', emoji: '📄', label: '"cat"', x: 55, y: 46, big: true, focus: true },
      ],
      links: [{ from: 's', to: 'cat', dashed: true }],
    },
    {
      id: 'append',
      title: 's += "s" — nobody edited anything',
      caption:
        'A second page was printed saying cats, and your note now points at that one. The first page is litter on the floor.',
      inCode: 's += "s" allocates a brand new string and reassigns the variable. The original is unreachable garbage.',
      actors: [
        { id: 's', emoji: '📮', label: 'string s', x: 15, y: 46 },
        { id: 'cat', emoji: '📄', label: '"cat" — garbage', x: 50, y: 72, mood: 'sad' },
        { id: 'cats', emoji: '📄', label: '"cats"', x: 78, y: 40, big: true, focus: true },
      ],
      links: [{ from: 's', to: 'cats', dashed: true, label: 'now points here' }],
    },
    {
      id: 'loop',
      title: 'Do that a thousand times in a loop',
      caption:
        'A thousand pages printed, nine hundred and ninety-nine thrown away — and each reprint copies everything written so far, so the pages get slower to print as they get longer.',
      inCode:
        'Concatenating in a loop is quadratic in both time and allocations. This is the single most common performance mistake in beginner C#.',
      actors: [
        { id: 's', emoji: '📮', label: 'string s', x: 15, y: 46 },
        { id: 'g1', emoji: '📄', label: 'garbage', x: 46, y: 34, mood: 'sad' },
        { id: 'g2', emoji: '📄', label: 'garbage', x: 58, y: 62, mood: 'sad' },
        { id: 'g3', emoji: '📄', label: 'garbage', x: 46, y: 76, mood: 'sad' },
        { id: 'bin', emoji: '🗑️', label: '999 dead strings', x: 72, y: 70, big: true },
        { id: 'cats', emoji: '📄', label: 'the live one', x: 80, y: 34 },
      ],
      links: [{ from: 's', to: 'cats', dashed: true }],
    },
    {
      id: 'builder',
      title: 'StringBuilder is a whiteboard',
      caption:
        'One surface you can actually write on. Add a letter, add another, rub one out — no reprinting and no litter.',
      inCode:
        'StringBuilder holds a mutable character buffer and grows it in place, producing a string only when you call ToString().',
      actors: [
        { id: 's', emoji: '📮', label: 'StringBuilder sb', x: 15, y: 46 },
        { id: 'board', emoji: '📝', label: 'one buffer, written in place', x: 62, y: 46, big: true, focus: true, mood: 'happy' },
      ],
      links: [{ from: 's', to: 'board', dashed: true, tone: 'good' }],
    },
    {
      id: 'intern',
      title: 'Two notes can share one page',
      caption:
        'Write the same words twice in your source and both notes end up pointing at a single shared page. The runtime keeps a pool of them.',
      inCode:
        'String literals are interned, so identical literals are the same instance. Strings built at runtime are not, which is why == on strings compares letters rather than addresses.',
      actors: [
        { id: 'a', emoji: '📮', label: 'string a = "cat"', x: 15, y: 34 },
        { id: 'b', emoji: '📮', label: 'string b = "cat"', x: 15, y: 70 },
        { id: 'cat', emoji: '📄', label: 'one shared "cat"', x: 66, y: 50, big: true, focus: true },
      ],
      links: [
        { from: 'a', to: 'cat', dashed: true },
        { from: 'b', to: 'cat', dashed: true, label: 'same instance' },
      ],
    },
  ],
  sayThis: [
    'Strings are immutable, so every operation that looks like an edit actually allocates a new string and leaves the old one for collection.',
    'Concatenating in a loop is quadratic because each step copies everything built so far — use StringBuilder, which mutates one buffer and materialises a string once.',
    'Identical string literals are interned into a single shared instance, but strings built at runtime are separate objects — which is why you compare strings with == or Equals, never by reference.',
  ],
};

export const boxingStory: Story = {
  conceptId: 'csharp/basics/boxing',
  key: 'parcel',
  label: 'The parcel',
  analogy: 'posting a coin: it needs a parcel first',
  zones: [STACK, HEAP],
  steps: [
    {
      id: 'plain',
      title: 'int x = 42 — no parcel needed',
      caption: 'A number sitting in its box. Nothing is wrapped, nothing is posted, nothing is allocated.',
      inCode: 'A local int is just bytes in the stack frame. Reading and writing it costs essentially nothing.',
      actors: [{ id: 'x', emoji: '🔢', label: 'int x = 42', x: 22, y: 46, big: true, focus: true }],
    },
    {
      id: 'box',
      title: 'object o = x — now it must be parcelled',
      caption:
        'The heap only accepts objects. So the runtime wraps your 42 in a parcel, puts the parcel on the heap, and your note points at the parcel.',
      inCode: 'That wrap is boxing: one heap allocation, plus a copy of the value into it.',
      actors: [
        { id: 'x', emoji: '🔢', label: 'int x = 42', x: 18, y: 36 },
        { id: 'o', emoji: '📮', label: 'object o', x: 18, y: 68 },
        { id: 'parcel', emoji: '📦', label: 'a boxed 42', x: 74, y: 50, big: true, focus: true },
      ],
      links: [{ from: 'o', to: 'parcel', dashed: true, label: 'boxed' }],
    },
    {
      id: 'unbox',
      title: 'Unboxing: open the parcel, and it must be the right shape',
      caption:
        'To use it as a number again you open the parcel and copy the value back out. Ask for the wrong kind of thing and it throws.',
      inCode:
        '(int)o checks the type then copies. Casting a boxed int to long throws InvalidCastException — boxing remembers the exact type.',
      actors: [
        { id: 'parcel', emoji: '📦', label: 'a boxed 42', x: 74, y: 40, big: true },
        { id: 'y', emoji: '🔢', label: 'int y = (int)o', x: 22, y: 40, focus: true },
        { id: 'bad', emoji: '💥', label: '(long)o throws', x: 74, y: 76, mood: 'sad' },
      ],
      links: [{ from: 'parcel', to: 'y', label: 'copied back' }],
    },
    {
      id: 'loop',
      title: 'A loop that parcels a million times',
      caption:
        'Every trip round the loop wraps a new parcel and throws the last one away. None of that work has anything to do with your actual problem.',
      inCode:
        'Non-generic collections, object parameters and struct-to-interface casts all box. Each box is a heap allocation, and they add up to real collection pressure.',
      actors: [
        { id: 'p1', emoji: '📦', label: 'garbage', x: 58, y: 34, mood: 'sad' },
        { id: 'p2', emoji: '📦', label: 'garbage', x: 72, y: 60, mood: 'sad' },
        { id: 'p3', emoji: '📦', label: 'garbage', x: 58, y: 76, mood: 'sad' },
        { id: 'bin', emoji: '🗑️', label: '1,000,000 parcels', x: 84, y: 46, big: true },
        { id: 'x', emoji: '🔢', label: 'the actual work', x: 22, y: 46 },
      ],
    },
    {
      id: 'generics',
      title: 'Generics: the numbers go in directly',
      caption:
        'A List<int> holds the numbers themselves, side by side. No wrapping, no unwrapping, nothing thrown away.',
      inCode:
        'The runtime compiles a specialised version of generic code for each value type, so List<int> stores raw ints inline. This is exactly why ArrayList was replaced.',
      actors: [
        { id: 'list', emoji: '📚', label: 'List<int>', x: 66, y: 40, big: true, focus: true, mood: 'happy' },
        { id: 'n1', emoji: '1️⃣', label: 'stored inline', x: 58, y: 74 },
        { id: 'n2', emoji: '2️⃣', x: 68, y: 74 },
        { id: 'n3', emoji: '3️⃣', x: 78, y: 74 },
        { id: 'x', emoji: '🔢', label: 'no parcels at all', x: 22, y: 46, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Boxing wraps a value type in a heap-allocated object so it can be treated as a reference; unboxing copies the value back out after a type check.',
    'The cost is an allocation and a copy every single time, which is why it matters in loops and hot paths rather than in one-off code.',
    'Generics were introduced largely to remove it: List<int> stores ints inline because the runtime specialises generic code per value type.',
  ],
};

export const nullStory: Story = {
  conceptId: 'csharp/basics/null',
  key: 'signpost',
  label: 'The blank signpost',
  analogy: 'a signpost with no address written on it',
  zones: [STACK, HEAP],
  steps: [
    {
      id: 'normal',
      title: 'A reference is a signpost',
      caption: 'It does not contain the house. It tells you where the house is, and you go and look.',
      inCode: 'p holds a reference. p.Name means "go to that address, then read the Name field".',
      actors: [
        { id: 'p', emoji: '📮', label: 'Person p', x: 22, y: 46 },
        { id: 'house', emoji: '🏠', label: 'the object', x: 74, y: 46, big: true },
      ],
      links: [{ from: 'p', to: 'house', dashed: true }],
    },
    {
      id: 'blank',
      title: 'null is a signpost with nothing written on it',
      caption:
        'Not zero. Not empty. Blank. There is no address to go to, and no house at the other end.',
      inCode: 'null is the absence of a reference — a well-defined "this refers to nothing".',
      actors: [{ id: 'p', emoji: '📭', label: 'Person p = null', x: 22, y: 46, big: true, focus: true }],
    },
    {
      id: 'boom',
      title: 'p.Name — and the runtime walks off a cliff',
      caption:
        'You asked it to go to the address and read the name. There is no address. That is all a NullReferenceException ever is.',
      inCode:
        'The exception tells you a reference was null, never which one — which is why the fix is usually to find who failed to set it, not to add a null check here.',
      actors: [
        { id: 'p', emoji: '📭', label: 'Person p = null', x: 22, y: 46, mood: 'sad', focus: true },
        { id: 'boom', emoji: '💥', label: 'NullReferenceException', x: 72, y: 46, big: true, mood: 'sad' },
      ],
      links: [{ from: 'p', to: 'boom', tone: 'bad', label: 'follows nothing' }],
    },
    {
      id: 'kinds',
      title: 'null, empty and default are three different things',
      caption:
        'An empty string is a real page with nothing written on it — you can still ask how long it is. A number has no signpost at all, so it can never be blank.',
      inCode:
        'string s = null is no object; string s = "" is a real instance of length zero; int has no null because a value type always holds a value — default(int) is 0.',
      actors: [
        { id: 'p', emoji: '📭', label: 'null — no object', x: 22, y: 32, mood: 'sad' },
        { id: 'e', emoji: '📮', label: 'empty string', x: 22, y: 62 },
        { id: 'page', emoji: '📄', label: '"" — real, length 0', x: 70, y: 62 },
        { id: 'i', emoji: '0️⃣', label: 'int — never null', x: 22, y: 84 },
      ],
      links: [{ from: 'e', to: 'page', dashed: true }],
    },
    {
      id: 'nrt',
      title: 'Nullable reference types are a warning, not a wall',
      caption:
        'Turning them on changes nothing about how the program runs. The compiler simply starts telling you where a signpost might be blank.',
      inCode:
        'string? versus string is compile-time analysis only. A null can still arrive at runtime from older libraries, JSON, or a database column — which is why validation at the boundary still matters.',
      actors: [
        { id: 'q', emoji: '📭', label: 'string? — may be blank', x: 22, y: 36, mood: 'sad' },
        { id: 'nn', emoji: '📮', label: 'string — promised not to be', x: 22, y: 70, mood: 'happy' },
        { id: 'warn', emoji: '⚠️', label: 'compiler warning', x: 70, y: 36 },
        { id: 'db', emoji: '🗄️', label: 'reality can still send null', x: 70, y: 70 },
      ],
      links: [{ from: 'q', to: 'warn', tone: 'bad', dashed: true }],
    },
  ],
  sayThis: [
    'A NullReferenceException means you followed a reference that pointed at nothing — the fix is usually finding who failed to assign it, not adding a check at the crash site.',
    'null, empty and default are distinct: an empty string is a real instance of length zero, and a value type can never be null because it always holds a value.',
    'Nullable reference types are compile-time analysis only. They add no runtime check, so data from JSON, a database or an older library can still be null.',
  ],
};

export const equalityStory: Story = {
  conceptId: 'csharp/basics/equality',
  key: 'twins',
  label: 'The twins',
  analogy: 'identical twins: the same person, or two people who match?',
  zones: [STACK, HEAP],
  steps: [
    {
      id: 'two',
      title: 'Two variables, two objects that look the same',
      caption:
        'Both people are called Ana. They look identical. But there are two of them standing there — that is not in dispute.',
      inCode: 'var a = new Person("Ana"); var b = new Person("Ana"); two allocations, two references.',
      actors: [
        { id: 'a', emoji: '📮', label: 'a', x: 20, y: 36 },
        { id: 'b', emoji: '📮', label: 'b', x: 20, y: 70 },
        { id: 'o1', emoji: '👩', label: 'Person "Ana"', x: 72, y: 36 },
        { id: 'o2', emoji: '👩', label: 'Person "Ana"', x: 72, y: 70 },
      ],
      links: [
        { from: 'a', to: 'o1', dashed: true },
        { from: 'b', to: 'o2', dashed: true },
      ],
    },
    {
      id: 'refeq',
      title: 'a == b is false — different people',
      caption:
        'By default the question being asked is "is this literally the same person?" Identical twins are still two people, so the answer is no.',
      inCode: 'For a class with no overrides, == and Equals both compare references: is this the same object?',
      actors: [
        { id: 'a', emoji: '📮', label: 'a', x: 20, y: 36 },
        { id: 'b', emoji: '📮', label: 'b', x: 20, y: 70 },
        { id: 'o1', emoji: '👩', label: 'Person "Ana"', x: 72, y: 36, focus: true },
        { id: 'o2', emoji: '👩', label: 'Person "Ana"', x: 72, y: 70, focus: true },
        { id: 'no', emoji: '❌', label: 'a == b is false', x: 46, y: 84, mood: 'sad' },
      ],
      links: [
        { from: 'a', to: 'o1', dashed: true },
        { from: 'b', to: 'o2', dashed: true },
      ],
    },
    {
      id: 'valueeq',
      title: 'Override Equals and you change the question',
      caption:
        'Now you are asking "do these two mean the same thing?" Same name, same date of birth — as far as your program is concerned, that is the same customer.',
      inCode: 'Overriding Equals defines value equality for your type. == still compares references unless you also overload it.',
      actors: [
        { id: 'o1', emoji: '👩', label: 'Person "Ana"', x: 72, y: 36 },
        { id: 'o2', emoji: '👩', label: 'Person "Ana"', x: 72, y: 70 },
        { id: 'yes', emoji: '✅', label: 'a.Equals(b) is true', x: 32, y: 52, big: true, mood: 'happy' },
      ],
    },
    {
      id: 'strings',
      title: 'Strings break the rule on purpose',
      caption:
        'Comparing two strings with == compares the letters, not the addresses. It is a deliberate special case — and it is why the general rule confuses everybody.',
      inCode: 'string overloads == to compare content. Object.ReferenceEquals is how you ask the original question.',
      actors: [
        { id: 's1', emoji: '📄', label: '"cat"', x: 62, y: 36 },
        { id: 's2', emoji: '📄', label: '"cat"', x: 62, y: 70 },
        { id: 'yes', emoji: '✅', label: '== is true (letters match)', x: 26, y: 52, big: true, mood: 'happy' },
      ],
    },
    {
      id: 'hash',
      title: 'And this is why GetHashCode has to agree',
      caption:
        'A dictionary uses the hash to choose which drawer to file you in, then compares inside that drawer. Two people who are equal but hash differently get filed in one drawer and looked for in another.',
      inCode:
        'Override Equals without GetHashCode and your objects silently vanish from dictionaries and hash sets. Equal objects must return equal hash codes — that is the contract.',
      actors: [
        { id: 'd1', emoji: '🗄️', label: 'drawer 3', x: 62, y: 36 },
        { id: 'd2', emoji: '🗄️', label: 'drawer 7', x: 62, y: 74 },
        { id: 'o1', emoji: '👩', label: 'filed here', x: 80, y: 36 },
        { id: 'look', emoji: '🔍', label: 'looked for here', x: 80, y: 74, mood: 'sad' },
        { id: 'miss', emoji: '❌', label: 'not found', x: 26, y: 56, big: true, mood: 'sad' },
      ],
      links: [{ from: 'look', to: 'd2', tone: 'bad', label: 'wrong drawer' }],
    },
    {
      id: 'records',
      title: 'A record does all of that for you',
      caption:
        'Declare it as a record and equality by value, a matching hash, and a readable ToString all arrive for free.',
      inCode:
        'record generates Equals, GetHashCode, ToString and a copy constructor. Structs already compare by value, but the default implementation uses reflection and is slow — override it in hot paths.',
      actors: [
        { id: 'rec', emoji: '🧾', label: 'record Person(string Name)', x: 60, y: 44, big: true, focus: true, mood: 'happy' },
        { id: 'ok1', emoji: '✅', label: 'Equals', x: 42, y: 76, mood: 'happy' },
        { id: 'ok2', emoji: '✅', label: 'GetHashCode', x: 62, y: 76, mood: 'happy' },
        { id: 'ok3', emoji: '✅', label: 'ToString', x: 82, y: 76, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'By default, reference types compare by reference — "is this the same object" — while value types compare field by field.',
    'Overriding Equals changes the meaning to value equality, and you must override GetHashCode with it, because dictionaries pick a bucket by hash before ever calling Equals.',
    'string is the special case everyone learns from: it overloads == to compare content, which is why the general rule looks wrong the first time you meet it.',
  ],
};
