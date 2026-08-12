import type { Story, Zone } from '@/lib/story/types';

/**
 * async/await, as a restaurant — played as a scene with a speaking cast.
 *
 * Each step carries a `say` line delivered by one of the characters, so the
 * whole thing can be watched rather than read. Two versions of the same
 * evening, because "don't block" only means something once you have watched the
 * blocked version fall over.
 */

const DINING: Zone = { id: 'dining', label: 'Dining room', x: 2, y: 13, w: 54, h: 76 };
const KITCHEN: Zone = {
  id: 'kitchen',
  label: 'Kitchen (the database)',
  x: 60,
  y: 13,
  w: 38,
  h: 76,
  tone: 'warm',
};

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
      speaker: 'waiter',
      say: 'Table one would like pasta. I write it down. Nothing clever yet — this is just a normal restaurant.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38, says: 'One pasta!' },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70 },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 31, y: 38, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 80, y: 46 },
      ],
    },
    {
      id: 'to-kitchen',
      title: 'He hands the order to the kitchen',
      caption:
        'The chef takes the ticket and starts cooking. It will take about nine minutes. The waiter cannot make that go faster.',
      inCode:
        'svc.GetAsync(id) starts the database query and returns straight away. The data is not there yet — only the promise of it.',
      speaker: 'chef',
      say: 'I have the ticket. This will take about nine minutes, and nobody can make it cook faster.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70 },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 66, y: 46 },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 70, y: 74 },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46, mood: 'busy' },
      ],
    },
    {
      id: 'walks-away',
      title: 'He does NOT stand there watching',
      caption:
        'This is the whole idea, and it is the part people get wrong. Staring at a boiling pot does not cook it faster — it just wastes a waiter.',
      inCode:
        'await does not mean "wait here". Your method returns at the await, and the thread is handed back to the pool for someone else to use.',
      speaker: 'waiter',
      say: 'Now watch carefully. I do not stand here staring at the pot. Staring at it does not cook it faster — it only wastes a waiter.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70 },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 33, y: 50 },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 84, y: 74 },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46, mood: 'busy' },
      ],
    },
    {
      id: 'serves-others',
      title: 'He serves other tables while the pasta cooks',
      caption:
        'Same waiter, same nine minutes — but tables 2 and 3 have now been served too. The restaurant got more done without hiring anyone.',
      inCode:
        'That thread is now handling other requests. This is why async servers survive traffic that would flatten a blocking one.',
      speaker: 'waiter',
      say: 'While the pasta cooks I take table two and table three. Same nine minutes, three times as much work done, and I hired nobody.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70, mood: 'happy' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 26, y: 64, mood: 'busy' },
        { id: 'ticket', emoji: '📝', label: 'Order #42', x: 84, y: 74 },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46, mood: 'busy' },
      ],
    },
    {
      id: 'bell',
      title: 'Ding — the pasta is ready',
      caption:
        'The kitchen rings the bell. The food is sitting on the pass, and the waiter is in the middle of taking another order.',
      inCode:
        'The database replies. The rest of your method is now a work item sitting in a queue, waiting for any free thread to pick it up.',
      speaker: 'chef',
      say: 'Order forty-two is ready! It is on the pass. Whoever is free can take it.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70, mood: 'happy' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 45, y: 64, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46, mood: 'happy', says: 'Order 42 up!' },
        { id: 'pasta', emoji: '🍝', label: 'Pasta', x: 66, y: 74, big: true },
      ],
    },
    {
      id: 'other-waiter',
      title: 'Whoever is free delivers it',
      caption:
        'It does not have to be the same waiter. Any free one picks the plate up and takes it to table 1. The customer neither knows nor cares.',
      inCode:
        'Your code resumes on a different thread. Anything you stashed on the original thread is gone — this is the bug behind most "works locally, breaks in production" async stories.',
      speaker: 'waiter2',
      say: 'I am free, so I take the plate over. It does not have to be the waiter who took the order — and that is exactly where people get caught out.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38, mood: 'happy', says: 'Thank you!' },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70, mood: 'happy' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70 },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 45, y: 64, mood: 'busy' },
        { id: 'waiter2', emoji: '🤵‍♀️', character: 'waitress', label: 'Waiter 2', x: 28, y: 42, mood: 'busy' },
        { id: 'pasta', emoji: '🍝', label: 'Pasta', x: 20, y: 24 },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46 },
      ],
    },
    {
      id: 'done',
      title: 'Everybody eats',
      caption:
        'Three tables served by two waiters, and neither of them ever stood still. The kitchen was the slow part — and the kitchen never needed a waiter standing in it.',
      inCode:
        'Roughly 39 ms of real time and almost no thread time. Your capacity is limited by the database and the network, not by how many threads you own.',
      speaker: 'waiter',
      say: 'Everybody eats. Two waiters, three tables, and neither of us stood still. The kitchen was the slow part, and it never needed a waiter standing inside it.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 14, y: 38, mood: 'happy' },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 14, y: 70, mood: 'happy' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 40, y: 70, mood: 'happy' },
        { id: 'waiter', emoji: '🤵', character: 'waiter', label: 'Waiter', x: 30, y: 50, mood: 'happy' },
        { id: 'waiter2', emoji: '🤵‍♀️', character: 'waitress', label: 'Waiter 2', x: 47, y: 40, mood: 'happy' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 85, y: 46, mood: 'happy' },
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
    KITCHEN,
  ],
  steps: [
    {
      id: 'same',
      title: 'Same restaurant, one small change',
      caption:
        'Same customers, same chef, same nine-minute pasta. The only difference is what the waiter does after handing over the ticket.',
      inCode: 'Identical endpoint and identical database call. The only edit is .Result instead of await.',
      speaker: 'w1',
      say: 'Same restaurant, same chef, same nine minute pasta. Only one thing changes tonight: what I do after I hand over the ticket.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 25, y: 40, says: 'One pasta!' },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 25, y: 70 },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 46, y: 70 },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 40, y: 40, mood: 'busy' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 84, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'stands',
      title: '.Result parks the waiter at the kitchen door',
      caption:
        'He will not leave until the pasta is done. For nine solid minutes this waiter does absolutely nothing — but he is not available either.',
      inCode:
        '.Result blocks the thread. It is parked inside a wait handle: occupied, unusable, and burning no CPU at all.',
      speaker: 'w1',
      say: 'I am going to stand right here until it is ready. Nine whole minutes, doing nothing at all — and I am not available to anyone else either.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 25, y: 40 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 25, y: 70 },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 46, y: 70 },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 62, y: 42, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 86, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'ignored',
      title: 'Tables 2 and 3 are never even asked',
      caption:
        'They are not waiting for food. They are waiting for somebody to come and take their order. Nobody is coming.',
      inCode:
        'Those requests have not started yet. They are queued behind a thread that is asleep — their latency has nothing to do with the database.',
      speaker: 't2',
      say: 'Excuse me? We are not even waiting for food. We are waiting for somebody to come and take our order. Nobody is coming.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 25, y: 40 },
        { id: 't2', emoji: '🧑', character: 'customer2', label: 'Table 2', x: 25, y: 70, mood: 'sad', says: 'Excuse me?' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 46, y: 70, mood: 'sad', says: 'Hello?' },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 62, y: 42, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 86, y: 48, mood: 'busy' },
      ],
    },
    {
      id: 'all-blocked',
      title: 'Every waiter ends up in the same doorway',
      caption:
        'Each new order sends another waiter to stand and stare. Four waiters, four doorways, zero people serving the dining room.',
      inCode:
        'Thread pool starvation. Every worker is blocked on I/O that needed no thread in the first place.',
      speaker: 'w1',
      say: 'Now all four of us are standing in this doorway doing nothing, and there is not one person left serving the dining room.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 25, y: 40, mood: 'sad' },
        { id: 't3', emoji: '🧑', character: 'customer3', label: 'Table 3', x: 46, y: 70, mood: 'sad' },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 62, y: 30, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', character: 'waitress', label: 'Waiter 2', x: 62, y: 56, mood: 'waiting' },
        { id: 'w3', emoji: '🤵', character: 'clerk', label: 'Waiter 3', x: 62, y: 80, mood: 'waiting' },
        { id: 'w4', emoji: '🤵‍♀️', character: 'guest', label: 'Waiter 4', x: 75, y: 30, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 88, y: 62, mood: 'busy' },
      ],
    },
    {
      id: 'queue',
      title: 'The queue reaches the street',
      caption:
        'New customers cannot even get in. They are not slow because the kitchen is slow — they have not been let through the door.',
      inCode:
        'The thread pool queue is growing. New threads are injected at only one or two per second, which is far slower than requests arrive.',
      speaker: 'q1',
      say: 'We cannot even get through the door. The kitchen is not slow — we simply have not been let in yet.',
      actors: [
        { id: 'q1', emoji: '🚶', character: 'guest', label: 'Waiting', x: 7, y: 40, mood: 'sad' },
        { id: 'q2', emoji: '🚶‍♀️', label: 'Waiting', x: 7, y: 66, mood: 'sad' },
        { id: 'q3', emoji: '🚶', label: 'Waiting', x: 7, y: 82, mood: 'sad' },
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 28, y: 40, mood: 'sad' },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 62, y: 30, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', character: 'waitress', label: 'Waiter 2', x: 62, y: 56, mood: 'waiting' },
        { id: 'w3', emoji: '🤵', character: 'clerk', label: 'Waiter 3', x: 62, y: 80, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 88, y: 62, mood: 'busy' },
      ],
    },
    {
      id: 'looks-calm',
      title: 'And from the outside, it looks calm',
      caption:
        'Nobody is rushing. Nobody is sweating. If you judged this restaurant by how hard the staff were working, you would say it was having a quiet night.',
      inCode:
        'Blocked threads use no CPU, so a starved server shows a flat CPU graph while latency goes vertical. That is exactly why this bug reaches production.',
      speaker: 'w1',
      say: 'And look how calm it seems. Nobody is rushing, nobody is sweating. Judge us by how hard we are working and you would call this a quiet night. That is why this bug reaches production.',
      actors: [
        { id: 'q1', emoji: '🚶', character: 'guest', label: 'Waiting', x: 7, y: 40, mood: 'sad' },
        { id: 'q3', emoji: '🚶', label: 'Waiting', x: 7, y: 76, mood: 'sad' },
        { id: 'cpu', emoji: '📉', label: 'CPU: 4%', x: 36, y: 26, big: true },
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 30, y: 62, mood: 'sad' },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'Waiter 1', x: 62, y: 32, mood: 'waiting' },
        { id: 'w2', emoji: '🤵‍♀️', character: 'waitress', label: 'Waiter 2', x: 62, y: 60, mood: 'waiting' },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 88, y: 62 },
      ],
    },
    {
      id: 'deadlock',
      title: 'Worst case: nobody ever eats',
      caption:
        'In some restaurants only one particular waiter is allowed to carry plates into the dining room. He is standing in the kitchen, waiting for a plate that only he is allowed to carry. He waits forever.',
      inCode:
        'That is the classic deadlock in UI apps and legacy ASP.NET: the continuation needs the very thread you blocked. ConfigureAwait(false) dodges it, but the real fix is to stop blocking.',
      speaker: 'w1',
      say: 'Worst of all: in some restaurants only I am allowed to carry plates in. So I am standing here waiting for a plate that only I can carry. I will wait forever, and nobody ever eats.',
      actors: [
        { id: 't1', emoji: '🧑', character: 'customer', label: 'Table 1', x: 28, y: 42, mood: 'sad' },
        { id: 'w1', emoji: '🤵', character: 'waiter', label: 'The only waiter', x: 62, y: 42, mood: 'waiting', says: 'Waiting for myself.' },
        { id: 'pasta', emoji: '🍝', label: 'Never delivered', x: 80, y: 74, big: true },
        { id: 'chef', emoji: '👨‍🍳', character: 'chef', label: 'Chef', x: 88, y: 42 },
      ],
    },
  ],
  sayThis: [
    'Blocking on .Result or .Wait() holds a pool thread for the entire I/O. Under load every worker ends up asleep, so requests queue before they even start.',
    'A starved server looks idle: the threads are blocked, not busy, so CPU stays flat while p99 latency explodes.',
    'The fix is async all the way down from the entry point. Raising ThreadPool.SetMinThreads is a tourniquet — you are paying about a megabyte of stack per thread to do nothing but sleep.',
  ],
};
