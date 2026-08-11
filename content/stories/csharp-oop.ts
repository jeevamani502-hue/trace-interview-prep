import type { Story } from '@/lib/story/types';

export const interfaceVsAbstractStory: Story = {
  conceptId: 'csharp/oop/interface-vs-abstract',
  key: 'jobdesc',
  label: 'Job description vs machine',
  analogy: 'a job description versus a half-built machine',
  zones: [
    { id: 'promise', label: 'What you promise', x: 2, y: 13, w: 42, h: 76, tone: 'cool' },
    { id: 'impl', label: 'What signs up for it', x: 50, y: 13, w: 48, h: 76 },
  ],
  steps: [
    {
      id: 'contract',
      title: 'An interface is a job description',
      caption:
        'It lists what must be possible: you must be able to pay. It says nothing about how, and it owns no tools of its own.',
      inCode: 'interface IPayable { void Pay(decimal amount); } — members, no fields, no state.',
      actors: [
        { id: 'doc', emoji: '📋', label: 'IPayable { Pay() }', x: 22, y: 46, big: true, focus: true },
      ],
    },
    {
      id: 'anyone',
      title: 'Anything can sign it, however unrelated',
      caption:
        'A shop, a delivery van and an invoice have nothing in common. A job description does not care who your family is.',
      inCode:
        'A class can implement any number of interfaces. This is how completely unrelated types get handled by one piece of code.',
      actors: [
        { id: 'doc', emoji: '📋', label: 'IPayable', x: 22, y: 46, big: true },
        { id: 'shop', emoji: '🏪', label: 'Shop', x: 74, y: 30 },
        { id: 'van', emoji: '🚚', label: 'Courier', x: 74, y: 54 },
        { id: 'inv', emoji: '🧾', label: 'Invoice', x: 74, y: 78 },
      ],
      links: [
        { from: 'shop', to: 'doc', dashed: true, tone: 'good' },
        { from: 'van', to: 'doc', dashed: true, tone: 'good' },
        { from: 'inv', to: 'doc', dashed: true, tone: 'good', label: 'all signed it' },
      ],
    },
    {
      id: 'machine',
      title: 'An abstract class is a half-built machine',
      caption:
        'Parts of it are already assembled and working. One socket is deliberately left empty, and filling it is your job.',
      inCode:
        'abstract class can hold fields, a constructor, real state and fully implemented methods — plus abstract members a subclass must override.',
      actors: [
        { id: 'mach', emoji: '🏗️', label: 'abstract PaymentBase', x: 22, y: 40, big: true, focus: true },
        { id: 'done', emoji: '⚙️', label: 'Validate() — already built', x: 22, y: 76 },
        { id: 'hole', emoji: '🕳️', label: 'abstract Send() — your part', x: 74, y: 56, big: true },
      ],
      links: [{ from: 'mach', to: 'hole', label: 'you must fill this' }],
    },
    {
      id: 'inherit',
      title: 'You inherit the built parts, and their belongings',
      caption:
        'Everything already assembled comes with you — including whatever it was holding on to.',
      inCode:
        'This is the real difference: an abstract class can carry state and constructor logic that every subclass shares. An interface cannot hold a single field.',
      actors: [
        { id: 'mach', emoji: '🏗️', label: 'abstract PaymentBase', x: 22, y: 40, big: true },
        { id: 'state', emoji: '🎒', label: 'shared state', x: 22, y: 76 },
        { id: 'sub', emoji: '🤖', label: 'CardPayment', x: 74, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'mach', to: 'sub', tone: 'good', label: 'inherits parts + state' }],
    },
    {
      id: 'one-parent',
      title: 'But you only get one machine',
      caption:
        'Sign as many job descriptions as you like. You can only be built on top of one machine.',
      inCode:
        'C# allows single inheritance for classes and multiple for interfaces, because merging behaviour is tractable and merging state is not.',
      actors: [
        { id: 'sub', emoji: '🤖', label: 'CardPayment', x: 22, y: 46, big: true },
        { id: 'm1', emoji: '🏗️', label: 'PaymentBase', x: 70, y: 30, mood: 'happy' },
        { id: 'm2', emoji: '🏗️', label: 'AuditBase', x: 70, y: 72, mood: 'sad' },
        { id: 'no', emoji: '❌', label: 'not allowed', x: 88, y: 72, mood: 'sad' },
      ],
      links: [
        { from: 'sub', to: 'm1', tone: 'good' },
        { from: 'sub', to: 'm2', tone: 'bad', dashed: true },
      ],
    },
    {
      id: 'default',
      title: 'Modern C# blurs it — but state is still the line',
      caption:
        'A job description can now include a suggested way of doing the job. It still cannot own any belongings.',
      inCode:
        'Default interface implementations give you shared behaviour without a base class, but interfaces still cannot declare instance fields. Choose an abstract class when there is shared state; an interface when there is only a capability.',
      actors: [
        { id: 'doc', emoji: '📋', label: 'interface with a default body', x: 24, y: 44, big: true },
        { id: 'ok', emoji: '✅', label: 'shared behaviour', x: 70, y: 32, mood: 'happy' },
        { id: 'no', emoji: '❌', label: 'no instance fields', x: 70, y: 72, mood: 'sad' },
      ],
    },
  ],
  sayThis: [
    'An interface describes a capability and carries no state; an abstract class is a partial implementation that can carry fields, a constructor and shared behaviour.',
    'The practical rule is single inheritance: a type can implement many interfaces but derive from only one class, because merging state safely is the part that does not work.',
    'Default interface implementations narrowed the gap for behaviour, but interfaces still cannot hold instance fields — so shared state is still what pushes you to an abstract class.',
  ],
};

export const overrideVsNewStory: Story = {
  conceptId: 'csharp/oop/virtual-override-new',
  key: 'signs',
  label: 'The shop sign',
  analogy: 'repainting a sign versus hanging a second one in front of it',
  zones: [
    { id: 'holding', label: 'How you are holding it', x: 2, y: 13, w: 40, h: 76 },
    { id: 'runs', label: 'What actually runs', x: 48, y: 13, w: 50, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'base',
      title: 'The base class hangs a sign: Speak()',
      caption: 'Every animal has one. It says "generic noise" until somebody changes it.',
      inCode: 'class Animal { public virtual void Speak() … } — virtual means "a subclass may replace this".',
      actors: [
        { id: 'obj', emoji: '🐾', label: 'Animal', x: 70, y: 34, big: true },
        { id: 'sign', emoji: '🪧', label: 'Speak → "…"', x: 70, y: 72 },
      ],
      links: [{ from: 'obj', to: 'sign', dashed: true }],
    },
    {
      id: 'override',
      title: 'override repaints that same sign',
      caption:
        'There is still one sign. The words on it have been changed, and the old ones are gone.',
      inCode: 'class Dog : Animal { public override void Speak() … } — the entry in the method table is replaced.',
      actors: [
        { id: 'obj', emoji: '🐕', label: 'new Dog()', x: 70, y: 34, big: true, focus: true },
        { id: 'sign', emoji: '🪧', label: 'Speak → "Woof"', x: 70, y: 72, mood: 'happy' },
      ],
      links: [{ from: 'obj', to: 'sign', dashed: true, tone: 'good', label: 'one sign, repainted' }],
    },
    {
      id: 'polymorphism',
      title: 'Hold it as an Animal — still Woof',
      caption:
        'The object decides what happens, not the variable you happen to be holding it in. That is polymorphism, in one sentence.',
      inCode:
        'A virtual call is dispatched through the object’s method table at run time, so the most derived override always wins.',
      actors: [
        { id: 'var', emoji: '📮', label: 'Animal a = new Dog()', x: 20, y: 46 },
        { id: 'obj', emoji: '🐕', label: 'a Dog', x: 66, y: 34, big: true },
        { id: 'sign', emoji: '🪧', label: '"Woof"', x: 66, y: 72, mood: 'happy' },
      ],
      links: [
        { from: 'var', to: 'obj', dashed: true },
        { from: 'obj', to: 'sign', tone: 'good', label: 'the object decides' },
      ],
    },
    {
      id: 'new',
      title: '`new` hangs a second sign in front',
      caption:
        'The original sign is still there, untouched, behind the new one. Nothing was replaced — something was added on top.',
      inCode: 'public new void Speak() hides the base member instead of overriding it. Two separate methods now exist.',
      actors: [
        { id: 'obj', emoji: '🐕', label: 'new Dog()', x: 70, y: 30, big: true },
        { id: 'sold', emoji: '🪧', label: 'Animal.Speak → "…"', x: 58, y: 72 },
        { id: 'snew', emoji: '🪧', label: 'Dog.Speak (new) → "Woof"', x: 84, y: 72, focus: true },
      ],
      links: [
        { from: 'obj', to: 'sold', dashed: true },
        { from: 'obj', to: 'snew', dashed: true },
      ],
    },
    {
      id: 'trap',
      title: 'Now where you stand decides what you read',
      caption:
        'One single object, two different answers — chosen by the type of the variable rather than by the thing itself.',
      inCode:
        'Hiding is resolved at compile time from the static type. Animal a = new Dog(); a.Speak() calls Animal.Speak, while Dog d = …; d.Speak() calls Dog.Speak. This is exactly what the question is testing.',
      actors: [
        { id: 'va', emoji: '📮', label: 'Animal a', x: 20, y: 32 },
        { id: 'vd', emoji: '📮', label: 'Dog d', x: 20, y: 72 },
        { id: 'sold', emoji: '🪧', label: 'runs Animal.Speak', x: 72, y: 32, mood: 'sad' },
        { id: 'snew', emoji: '🪧', label: 'runs Dog.Speak', x: 72, y: 72, mood: 'happy' },
      ],
      links: [
        { from: 'va', to: 'sold', tone: 'bad', label: 'reads the old sign' },
        { from: 'vd', to: 'snew', tone: 'good' },
      ],
    },
    {
      id: 'intent',
      title: 'Which is why the compiler nags you',
      caption:
        'If you meant to replace it, say override. If you genuinely meant to hide it, say new out loud so the next person knows it was on purpose.',
      inCode:
        'Hiding without the new keyword is a warning, not an error — the language wants the intent written down, because the two behave differently at every call site.',
      actors: [
        { id: 'ok', emoji: '✅', label: 'override — one behaviour', x: 30, y: 44, mood: 'happy' },
        { id: 'warn', emoji: '⚠️', label: 'new — two behaviours, be sure', x: 74, y: 44, big: true },
      ],
    },
  ],
  sayThis: [
    'override replaces the base implementation, so a virtual call finds the derived version no matter which variable type you call it through.',
    'new hides the base member instead: both methods exist, and which one runs is decided at compile time by the static type of the variable.',
    'So with hiding, the same object can behave differently depending on whether you hold it as the base or the derived type — which is why it is a warning unless you say new explicitly.',
  ],
};
