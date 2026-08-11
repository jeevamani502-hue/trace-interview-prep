import type { Story } from '@/lib/story/types';

export const raceConditionStory: Story = {
  conceptId: 'csharp/threading/locks-and-races',
  key: 'seat',
  label: 'The last cinema seat',
  analogy: 'two ticket clerks selling the last seat',
  zones: [
    { id: 'a', label: 'Clerk A', x: 2, y: 13, w: 28, h: 76 },
    { id: 'map', label: 'The seat map (shared state)', x: 34, y: 13, w: 32, h: 76, tone: 'warm' },
    { id: 'b', label: 'Clerk B', x: 70, y: 13, w: 28, h: 76 },
  ],
  steps: [
    {
      id: 'setup',
      title: 'One seat left, two customers',
      caption:
        'Two clerks, each with their own customer, both looking at the same seat map on the wall.',
      inCode: 'Two threads, one shared field. Everything from here follows from those two facts.',
      actors: [
        { id: 'ca', emoji: '🧑‍💼', label: 'Clerk A', x: 15, y: 46 },
        { id: 'cb', emoji: '👩‍💼', label: 'Clerk B', x: 84, y: 46 },
        { id: 'seat', emoji: '💺', label: 'seats left: 1', x: 50, y: 46, big: true, focus: true },
      ],
    },
    {
      id: 'both-read',
      title: 'Both clerks check at the same moment',
      caption:
        'Both look up. Both see one seat free. Neither has done anything wrong yet, and neither knows the other is standing there.',
      inCode: 'Both threads read the same value. This is the "check" half of check-then-act.',
      actors: [
        { id: 'ca', emoji: '🧑‍💼', label: 'sees 1 free', x: 20, y: 46, mood: 'busy' },
        { id: 'cb', emoji: '👩‍💼', label: 'sees 1 free', x: 79, y: 46, mood: 'busy' },
        { id: 'seat', emoji: '💺', label: 'seats left: 1', x: 50, y: 46, big: true },
      ],
      links: [
        { from: 'ca', to: 'seat', dashed: true, label: 'reads' },
        { from: 'cb', to: 'seat', dashed: true, label: 'reads' },
      ],
    },
    {
      id: 'both-sell',
      title: 'Both clerks sell it',
      caption:
        'Each of them checked first, so each of them is certain the sale is valid. Two tickets are printed for one seat.',
      inCode:
        'This is the "act" half. Between your check and your write, another thread did the same thing — count-- is read, modify, write, and it is not atomic.',
      actors: [
        { id: 'ca', emoji: '🧑‍💼', label: 'sold!', x: 20, y: 40, mood: 'busy' },
        { id: 'cb', emoji: '👩‍💼', label: 'sold!', x: 79, y: 40, mood: 'busy' },
        { id: 't1', emoji: '🎟️', label: 'ticket, row F 12', x: 20, y: 76 },
        { id: 't2', emoji: '🎟️', label: 'ticket, row F 12', x: 79, y: 76 },
        { id: 'seat', emoji: '💺', label: 'seats left: 0', x: 50, y: 46, big: true, mood: 'sad' },
      ],
    },
    {
      id: 'boom',
      title: 'Two tickets, one seat — and it only happens sometimes',
      caption:
        'If one clerk had been a second slower, everything would have been fine. That is why you cannot reproduce it on your machine and it happens twice a day in production.',
      inCode:
        'A race condition depends on timing, so it appears under load and vanishes under a debugger. Load is simply more chances to interleave badly.',
      actors: [
        { id: 'boom', emoji: '💥', label: 'double booked', x: 50, y: 46, big: true, mood: 'sad' },
        { id: 't1', emoji: '🎟️', label: 'row F 12', x: 18, y: 74, mood: 'sad' },
        { id: 't2', emoji: '🎟️', label: 'row F 12', x: 82, y: 74, mood: 'sad' },
      ],
    },
    {
      id: 'lock',
      title: 'A lock: only one clerk may touch the map',
      caption:
        'Clerk A takes the marker pen. Clerk B physically cannot look-and-sell until it is put back, so there is no gap to slip through.',
      inCode:
        'lock(_gate) { … } makes check-and-act one indivisible step. The cost is that the other thread waits — locks trade throughput for correctness.',
      actors: [
        { id: 'ca', emoji: '🧑‍💼', label: 'holds the pen', x: 20, y: 46, mood: 'busy' },
        { id: 'pen', emoji: '🔒', label: 'lock taken', x: 50, y: 28 },
        { id: 'seat', emoji: '💺', label: 'seats left: 1', x: 50, y: 52, big: true },
        { id: 'cb', emoji: '👩‍💼', label: 'waiting her turn', x: 84, y: 46, mood: 'waiting' },
      ],
      links: [{ from: 'ca', to: 'seat', tone: 'good', label: 'exclusive' }],
    },
    {
      id: 'interlocked',
      title: 'For a plain counter, use a turnstile instead',
      caption:
        'If all you are doing is counting, you do not need a clerk at all. A turnstile physically cannot let two people through as one.',
      inCode:
        'Interlocked.Decrement is a single atomic CPU instruction — no lock object, no waiting, no chance of forgetting to take it.',
      actors: [
        { id: 'gate', emoji: '🚏', label: 'Interlocked.Decrement', x: 50, y: 44, big: true, focus: true, mood: 'happy' },
        { id: 'ca', emoji: '🧑‍💼', label: 'no waiting', x: 16, y: 44, mood: 'happy' },
        { id: 'cb', emoji: '👩‍💼', label: 'no waiting', x: 84, y: 44, mood: 'happy' },
      ],
    },
    {
      id: 'deadlock',
      title: 'And the failure mode on the other side: deadlock',
      caption:
        'A is holding the seat map and waiting for the till. B is holding the till and waiting for the seat map. Neither will ever move again.',
      inCode:
        'Always take multiple locks in the same order everywhere, keep the held section short, and never call code you do not control while holding one.',
      actors: [
        { id: 'ca', emoji: '🧑‍💼', label: 'has map, wants till', x: 18, y: 46, mood: 'waiting' },
        { id: 'cb', emoji: '👩‍💼', label: 'has till, wants map', x: 82, y: 46, mood: 'waiting' },
        { id: 'map', emoji: '💺', label: 'seat map', x: 42, y: 32 },
        { id: 'till', emoji: '💰', label: 'the till', x: 58, y: 74 },
      ],
      links: [
        { from: 'ca', to: 'till', tone: 'bad', label: 'waits for' },
        { from: 'cb', to: 'map', tone: 'bad', label: 'waits for' },
      ],
    },
  ],
  sayThis: [
    'A race condition is check-then-act without exclusivity: two threads read the same value and both act on it, because the read and the write are not one indivisible step.',
    'lock makes that sequence atomic at the cost of making the other thread wait. For a simple counter, Interlocked is a single atomic instruction and avoids the lock entirely.',
    'Deadlock is the opposite failure: two threads each holding what the other needs. Take locks in a consistent order, hold them briefly, and never call unknown code while holding one.',
  ],
};
