import type { Story } from '@/lib/story/types';

export const throwStory: Story = {
  conceptId: 'csharp/exceptions/throw-vs-throw-ex',
  key: 'report',
  label: 'The accident report',
  analogy: 'an accident report that records which room it happened in',
  zones: [
    { id: 'deep', label: 'Where it actually broke', x: 2, y: 13, w: 44, h: 76, tone: 'warm' },
    { id: 'catch', label: 'Where you caught it', x: 52, y: 13, w: 46, h: 76 },
  ],
  steps: [
    {
      id: 'break',
      title: 'Something breaks in room 402',
      caption:
        'A report is written automatically, and the most valuable thing on it is the exact room number and the corridor you walked to get there.',
      inCode: 'The exception captures the stack trace at the throw site — every frame from the failure up to here.',
      actors: [
        { id: 'room', emoji: '💥', label: 'room 402 · SqlException', x: 22, y: 44, big: true, focus: true },
        { id: 'report', emoji: '📋', label: 'trace: 402 → 310 → 120', x: 22, y: 78 },
      ],
    },
    {
      id: 'rethrow',
      title: '`throw;` passes the same report upward',
      caption:
        'You read it, you log it, you hand the very same sheet on. The room number is still on it, untouched.',
      inCode: 'A bare throw rethrows the original exception and preserves the original stack trace.',
      actors: [
        { id: 'report', emoji: '📋', label: 'trace: 402 → 310 → 120', x: 22, y: 44, big: true, mood: 'happy' },
        { id: 'up', emoji: '🙂', label: 'caller sees room 402', x: 76, y: 44, mood: 'happy' },
      ],
      links: [{ from: 'report', to: 'up', tone: 'good', label: 'throw;' }],
    },
    {
      id: 'throwex',
      title: '`throw ex;` rewrites it with your room number',
      caption:
        'You copy the report onto a fresh sheet and, without meaning to, put your own room at the top. Room 402 is gone. Nobody can tell where it broke.',
      inCode:
        'throw ex resets the stack trace to this line. Your log now says the failure happened in the catch block, which is the one place it definitely did not.',
      actors: [
        { id: 'old', emoji: '📋', label: 'room 402 — erased', x: 22, y: 44, mood: 'sad' },
        { id: 'new', emoji: '📄', label: 'trace starts here', x: 76, y: 44, big: true, mood: 'sad', focus: true },
      ],
      links: [{ from: 'old', to: 'new', tone: 'bad', label: 'throw ex;' }],
    },
    {
      id: 'wrap',
      title: 'Wrapping staples the old report to a new one',
      caption:
        'You write your own note — "could not load the order" — and staple the original underneath. Both survive, and the reader gets the context and the cause.',
      inCode:
        'throw new OrderLoadException("...", ex) sets InnerException. Wrap when you are adding meaning; rethrow bare when you are only logging.',
      actors: [
        { id: 'new', emoji: '📄', label: 'OrderLoadException', x: 74, y: 34, big: true, mood: 'happy' },
        { id: 'old', emoji: '📋', label: 'InnerException · room 402', x: 74, y: 74 },
        { id: 'src', emoji: '💥', label: 'room 402', x: 22, y: 54 },
      ],
      links: [
        { from: 'src', to: 'old', dashed: true },
        { from: 'old', to: 'new', tone: 'good', label: 'stapled on' },
      ],
    },
    {
      id: 'swallow',
      title: 'And an empty catch files it in the bin',
      caption:
        'The program carries on as if nothing happened, with half its work undone. Months later somebody asks why the totals are wrong and there is nothing to read.',
      inCode:
        'catch { } is the most expensive line in most codebases. Catch only what you can actually handle, and let everything else travel.',
      actors: [
        { id: 'bin', emoji: '🗑️', label: 'catch { }', x: 74, y: 46, big: true, mood: 'sad', focus: true },
        { id: 'old', emoji: '📋', label: 'never seen again', x: 22, y: 46, mood: 'sad' },
      ],
      links: [{ from: 'old', to: 'bin', tone: 'bad' }],
    },
  ],
  sayThis: [
    'A bare `throw;` rethrows and preserves the original stack trace; `throw ex;` resets it, so the log points at your catch block instead of the real failure.',
    'Wrap with a new exception and an InnerException when you are genuinely adding context; rethrow bare when you are only logging and passing it on.',
    'Catch only what you can handle. An empty catch block leaves the program running with its work half done and destroys the evidence.',
  ],
};

export const eventsStory: Story = {
  conceptId: 'csharp/delegates/events',
  key: 'doorbell',
  label: 'The doorbell',
  analogy: 'a doorbell with a list of who to call',
  zones: [
    { id: 'bell', label: 'The publisher', x: 2, y: 13, w: 40, h: 76, tone: 'warm' },
    { id: 'subs', label: 'The subscribers', x: 48, y: 13, w: 50, h: 76 },
  ],
  steps: [
    {
      id: 'delegate',
      title: 'A delegate is a note saying "call this person"',
      caption:
        'Not the person. A note with their number on it, which you can pass around, store, and hand to somebody else.',
      inCode: 'A delegate is a type-safe reference to a method — including the object it belongs to.',
      actors: [
        { id: 'note', emoji: '📝', label: 'Action<Order>', x: 20, y: 46, big: true, focus: true },
        { id: 'm', emoji: '🧑‍💻', label: 'SendEmail()', x: 74, y: 46 },
      ],
      links: [{ from: 'note', to: 'm', dashed: true, label: 'points at' }],
    },
    {
      id: 'list',
      title: 'An event is a bell holding a list of those notes',
      caption:
        'Anyone who wants to know can add their number. The bell has no idea who they are or what they will do about it.',
      inCode:
        'event OrderPlaced; += adds a handler to the invocation list. The publisher knows nothing about its subscribers.',
      actors: [
        { id: 'b', emoji: '🔔', label: 'OrderPlaced', x: 20, y: 46, big: true },
        { id: 's1', emoji: '📧', label: 'EmailService', x: 74, y: 28 },
        { id: 's2', emoji: '📊', label: 'Analytics', x: 74, y: 52 },
        { id: 's3', emoji: '📦', label: 'Warehouse', x: 74, y: 78 },
      ],
      links: [
        { from: 's1', to: 'b', dashed: true },
        { from: 's2', to: 'b', dashed: true },
        { from: 's3', to: 'b', dashed: true, label: '+= subscribed' },
      ],
    },
    {
      id: 'ring',
      title: 'Ringing it calls everyone, one at a time',
      caption:
        'In the order they signed up, on the same thread, one after another. The bell waits for each one to finish before calling the next.',
      inCode:
        'Raising an event is a synchronous loop over the invocation list — not a broadcast, and not concurrent.',
      actors: [
        { id: 'b', emoji: '🔔', label: 'raised', x: 20, y: 46, big: true, mood: 'busy', focus: true },
        { id: 's1', emoji: '📧', label: 'ran', x: 74, y: 28, mood: 'happy' },
        { id: 's2', emoji: '📊', label: 'running', x: 74, y: 52, mood: 'busy' },
        { id: 's3', emoji: '📦', label: 'waiting its turn', x: 74, y: 78, mood: 'waiting' },
      ],
      links: [{ from: 'b', to: 's2', tone: 'good' }],
    },
    {
      id: 'throws',
      title: 'One subscriber throws and the rest are never called',
      caption:
        'The second person on the list shouts and hangs up. The third is never phoned at all — and the person ringing the bell gets the exception.',
      inCode:
        'An exception in a handler propagates out of the raise and stops the remaining handlers. Handlers should not throw, or the publisher must isolate them.',
      actors: [
        { id: 'b', emoji: '🔔', label: 'exception surfaces here', x: 20, y: 46, big: true, mood: 'sad' },
        { id: 's1', emoji: '📧', label: 'ran', x: 74, y: 28, mood: 'happy' },
        { id: 's2', emoji: '💥', label: 'threw', x: 74, y: 52, mood: 'sad', focus: true },
        { id: 's3', emoji: '📦', label: 'never called', x: 74, y: 78, mood: 'sad' },
      ],
      links: [{ from: 's2', to: 'b', tone: 'bad' }],
    },
    {
      id: 'leak',
      title: 'And a forgotten `-=` keeps the subscriber alive forever',
      caption:
        'The subscriber closes down, but the bell still has their number written on the list — so as far as anyone is concerned, they are still here.',
      inCode:
        'The publisher holds a reference to every handler, and through it to the whole subscriber object. If the publisher is long-lived, the subscriber can never be collected.',
      actors: [
        { id: 'b', emoji: '🔔', label: 'long-lived publisher', x: 20, y: 46, big: true },
        { id: 's2', emoji: '👻', label: 'disposed, but still referenced', x: 74, y: 46, big: true, mood: 'sad', focus: true },
      ],
      links: [{ from: 'b', to: 's2', tone: 'bad', label: 'keeps it alive' }],
    },
    {
      id: 'fix',
      title: 'So unsubscribe where you subscribed',
      caption:
        'Cross the name off the list when you leave. If you cannot be sure you will get the chance, do not sign up to a bell that outlives you.',
      inCode:
        'Unsubscribe in Dispose, or use a weak event pattern. This is the classic .NET memory leak, and it is almost always a static or singleton publisher.',
      actors: [
        { id: 'b', emoji: '🔔', label: 'list is clean', x: 20, y: 46, big: true, mood: 'happy' },
        { id: 's2', emoji: '✅', label: '-= in Dispose()', x: 74, y: 46, big: true, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'A delegate is a type-safe reference to a method; an event is a delegate the publisher controls, so subscribers can only add and remove, not overwrite or raise it.',
    'Raising an event runs the handlers synchronously in subscription order, so one handler throwing stops the rest and surfaces at the publisher.',
    'The publisher holds a reference to every subscriber, so a forgotten -= against a long-lived or static publisher keeps the subscriber alive — the classic .NET memory leak.',
  ],
};
