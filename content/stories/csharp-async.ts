import type { Story } from '@/lib/story/types';

/**
 * async/await, as a restaurant.
 *
 * Two versions of the same evening, because "don't block" only means something
 * once you have watched the blocked version fall over.
 */

const DINING = { id: 'dining', label: 'Dining room', x: 2, y: 13, w: 54, h: 76 } as const;
const KITCHEN = {
  id: 'kitchen',
  label: 'Kitchen (the database)',
  x: 60,
  y: 13,
  w: 38,
  h: 76,
  tone: 'warm',
} as const;

export const asyncRestaurantStory: Story = {
  conceptId: 'csharp/async-await/state-machine',
  key: 'await',
  label: '✅ The good way',
  analogy: 'a restaurant with one waiter',
  zones: [DINING, KITCHEN],
  steps: [
    {
      id: 'order',
      title: 'A customer orders',
      caption:
        'Table 1 asks for pasta. The waiter writes it down. Nothing clever has happened yet — this is just a normal restaurant.',
      inCode: 'A request arrives and your handler starts running on a thread from the pool.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40, says: 'One pasta!' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74 },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 30, y: 40, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 80, y: 48 },
      ],
    },
    {
      id: 'to-kitchen',
      title: 'He hands the order to the kitchen',
      caption:
        'The chef takes the ticket and starts cooking. It will take about nine minutes. The waiter cannot make that go faster.',
      inCode:
        'svc.GetAsync(id) starts the database query and returns straight away. The data is not there yet — only the promise of it.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74 },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 66, y: 48 },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 72, y: 66 },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48, mood: 'busy', says: '9 minutes.' },
      ],
    },
    {
      id: 'walks-away',
      title: 'He does NOT stand there watching',
      caption:
        'This is the whole idea, and it is the part people get wrong. Staring at a boiling pot does not cook it faster — it just wastes a waiter.',
      inCode:
        'await does not mean "wait here". Your method returns at the await, and the thread is handed back to the pool for someone else to use.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74 },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        {
          id: 'waiter',
          emoji: '🤵',
          label: 'Waiter',
          x: 34,
          y: 52,
          says: 'No point standing here.',
        },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 84, y: 66 },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'serves-others',
      title: 'He serves other tables while the pasta cooks',
      caption:
        'Same waiter, same nine minutes — but tables 2 and 3 have now been served too. The restaurant got more done without hiring anyone.',
      inCode:
        'That thread is now handling other requests. This is why async servers survive traffic that would flatten a blocking one.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74, mood: 'happy' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 26, y: 68, mood: 'busy', says: 'Ready to order?' },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 84, y: 66 },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'bell',
      title: 'Ding — the pasta is ready',
      caption:
        'The kitchen rings the bell. The food is sitting on the pass, and the waiter is in the middle of taking another order.',
      inCode:
        'The database replies. The rest of your method is now a work item sitting in a queue, waiting for any free thread to pick it up.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74, mood: 'happy' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 44, y: 68, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48, says: 'Order 42 up!', mood: 'happy' },
        { id: 'pasta', emoji: '🍝', label: 'Pasta', x: 66, y: 66, big: true },
      ],
    },
    {
      id: 'other-waiter',
      title: 'Whoever is free delivers it',
      caption:
        'It does not have to be the same waiter. Any free one picks the plate up and takes it to table 1. The customer neither knows nor cares.',
      inCode:
        'Your code resumes on a different thread. Anything you stashed on the original thread is gone — this is the bug behind most "works locally, breaks in production" async stories.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40, mood: 'happy', says: 'Thank you!' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74, mood: 'happy' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74 },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 44, y: 68, mood: 'busy' },
        { id: 'waiter2', emoji: '🤵‍♀️', label: 'Waiter 2', x: 28, y: 44, mood: 'busy' },
        { id: 'pasta', emoji: '🍝', label: 'Pasta', x: 20, y: 30 },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48 },
      ],
    },
    {
      id: 'done',
      title: 'Everybody eats',
      caption:
        'Three tables served by two waiters, and neither of them ever stood still. The kitchen was the slow part — and the kitchen never needed a waiter standing in it.',
      inCode:
        'Roughly 39 ms of real time and almost no thread time. Your capacity is limited by the database and the network, not by how many threads you own.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 14, y: 40, mood: 'happy' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 14, y: 74, mood: 'happy' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 40, y: 74, mood: 'happy' },
        { id: 'waiter', emoji: '🤵', label: 'Waiter', x: 34, y: 52 },
        { id: 'waiter2', emoji: '🤵‍♀️', label: 'Waiter 2', x: 46, y: 40 },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 48 },
      ],
    },
  ],
  sayThis: [
    'await does not block. The method returns at the await and the thread goes back to the pool, which is why async improves how many requests you can serve — not how fast one request runs.',
    'The code after an await usually resumes on a different thread, so anything thread-affine breaks there: thread statics, thread culture, or an HttpContext captured into background work.',
    'On a server, async is a throughput decision. A single user with a single request sees no benefit at all.',
  ],
};

export const blockingRestaurantStory: Story = {
  conceptId: 'csharp/async-await/state-machine',
  key: 'blocking',
  label: '❌ The bad way (.Result)',
  analogy: 'the same restaurant, one habit changed',
  zones: [
    { id: 'street', label: 'Street', x: 1, y: 13, w: 13, h: 76 },
    { id: 'dining', label: 'Dining room', x: 16, y: 13, w: 40, h: 76 },
    { ...KITCHEN, label: 'Kitchen (the database)' },
  ],
  steps: [
    {
      id: 'same',
      title: 'Same restaurant, one small change',
      caption:
        'Same customers, same chef, same nine-minute pasta. The only difference is what the waiter does after handing over the ticket.',
      inCode: 'Identical endpoint and identical database call. The only edit is .Result instead of await.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42, says: 'One pasta!' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 24, y: 74 },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74 },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 40, y: 42, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 50, mood: 'busy' },
      ],
    },
    {
      id: 'stands',
      title: 'He stands at the kitchen door and waits',
      caption:
        'He will not leave until the pasta is done. For nine solid minutes this waiter does absolutely nothing — but he is not available either.',
      inCode:
        '.Result blocks the thread. It is parked inside a wait handle: occupied, unusable, and burning no CPU at all.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 24, y: 74 },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74 },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 61, y: 42, mood: 'waiting', says: 'I will wait here.' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 50, mood: 'busy' },
      ],
    },
    {
      id: 'ignored',
      title: 'Tables 2 and 3 are never even asked',
      caption:
        'They are not waiting for food. They are waiting for somebody to come and take their order. Nobody is coming.',
      inCode:
        'Those requests have not started yet. They are queued behind a thread that is asleep — their latency has nothing to do with the database.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42 },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 24, y: 74, mood: 'sad', says: 'Excuse me?' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74, mood: 'sad', says: 'Hello?' },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 61, y: 42, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 84, y: 50, mood: 'busy' },
      ],
    },
    {
      id: 'all-blocked',
      title: 'Every waiter ends up in the same doorway',
      caption:
        'Each new order sends another waiter to stand and stare. Four waiters, four doorways, zero people serving the dining room.',
      inCode:
        'Thread pool starvation. Every worker is blocked on I/O that needed no thread in the first place.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42, mood: 'sad' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 24, y: 74, mood: 'sad' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74, mood: 'sad' },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 61, y: 32, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', label: 'Waiter 2', x: 61, y: 52, mood: 'waiting' },
        { id: 'w3', emoji: '🤵', label: 'Waiter 3', x: 61, y: 72, mood: 'waiting' },
        { id: 'w4', emoji: '🤵‍♀️', label: 'Waiter 4', x: 73, y: 32, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 87, y: 62, mood: 'busy' },
      ],
    },
    {
      id: 'queue',
      title: 'The queue reaches the street',
      caption:
        'New customers cannot even get in. They are not slow because the kitchen is slow — they have not been let through the door.',
      inCode:
        'The thread pool queue is growing. New threads are injected at only one or two per second, which is far slower than requests arrive.',
      actors: [
        { id: 'q1', emoji: '🚶', label: 'Waiting', x: 7, y: 36, mood: 'sad' },
        { id: 'q2', emoji: '🚶‍♀️', label: 'Waiting', x: 7, y: 54, mood: 'sad' },
        { id: 'q3', emoji: '🚶', label: 'Waiting', x: 7, y: 72, mood: 'sad' },
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42, mood: 'sad' },
        { id: 't2', emoji: '🧑', label: 'Table 2', x: 24, y: 74, mood: 'sad' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74, mood: 'sad' },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 61, y: 32, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', label: 'Waiter 2', x: 61, y: 52, mood: 'waiting' },
        { id: 'w3', emoji: '🤵', label: 'Waiter 3', x: 61, y: 72, mood: 'waiting' },
        { id: 'w4', emoji: '🤵‍♀️', label: 'Waiter 4', x: 73, y: 32, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 87, y: 62, mood: 'busy' },
      ],
    },
    {
      id: 'looks-calm',
      title: 'And from the outside, it looks calm',
      caption:
        'Nobody is rushing. Nobody is sweating. If you judged this restaurant by how hard the staff were working, you would say it was having a quiet night.',
      inCode:
        'Blocked threads use no CPU, so a starved server shows a flat CPU graph while latency goes vertical. That is exactly why this bug reaches production.',
      actors: [
        { id: 'q1', emoji: '🚶', label: 'Waiting', x: 7, y: 36, mood: 'sad' },
        { id: 'q2', emoji: '🚶‍♀️', label: 'Waiting', x: 7, y: 54, mood: 'sad' },
         { id: 'q3', emoji: '🚶', label: 'Waiting', x: 7, y: 72, mood: 'sad' },
        { id: 'cpu', emoji: '📉', label: 'CPU: 4%', x: 36, y: 30, big: true },
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 60, mood: 'sad' },
        { id: 't3', emoji: '🧑', label: 'Table 3', x: 46, y: 74, mood: 'sad' },
        { id: 'w1', emoji: '🤵', label: 'Waiter 1', x: 61, y: 32, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', label: 'Waiter 2', x: 61, y: 52, mood: 'waiting' },
        { id: 'w3', emoji: '🤵', label: 'Waiter 3', x: 61, y: 72, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 87, y: 62 },
      ],
    },
    {
      id: 'deadlock',
      title: 'Worst case: nobody ever eats',
      caption:
        'In some restaurants only one particular waiter is allowed to carry plates into the dining room. He is standing in the kitchen, waiting for a plate that only he is allowed to carry. He waits forever.',
      inCode:
        'That is the classic deadlock in UI apps and legacy ASP.NET: the continuation needs the very thread you blocked. ConfigureAwait(false) dodges it, but the real fix is to stop blocking.',
      actors: [
        { id: 't1', emoji: '🧑', label: 'Table 1', x: 24, y: 42, mood: 'sad' },
        { id: 'w1', emoji: '🤵', label: 'The only waiter', x: 61, y: 42, mood: 'waiting', says: 'Waiting for myself.' },
        { id: 'pasta', emoji: '🍝', label: 'Never delivered', x: 78, y: 42, big: true },
        { id: 'chef', emoji: '👨‍🍳', label: 'Chef', x: 88, y: 68 },
      ],
    },
  ],
  sayThis: [
    'Blocking on .Result or .Wait() holds a pool thread for the entire I/O. Under load every worker ends up asleep, so requests queue before they even start.',
    'A starved server looks idle: the threads are blocked, not busy, so CPU stays flat while p99 latency explodes.',
    'The fix is async all the way down from the entry point. Raising ThreadPool.SetMinThreads is a tourniquet — you are paying about a megabyte of stack per thread to do nothing but sleep.',
  ],
};
