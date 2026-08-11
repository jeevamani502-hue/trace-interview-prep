import type { Story } from '@/lib/story/types';

export const gilKnifeStory: Story = {
  conceptId: 'python/gil/threads-vs-processes',
  key: 'knife',
  label: 'The one knife',
  analogy: 'a kitchen with four cooks and one knife',
  zones: [
    { id: 'kitchen', label: 'One Python process', x: 2, y: 13, w: 60, h: 76 },
    { id: 'oven', label: 'The oven (waiting on I/O)', x: 66, y: 13, w: 32, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'hire',
      title: 'You hire four cooks',
      caption:
        'Plenty of vegetables to chop, so you bring in four people. Reasonable. This is what starting four threads feels like when you write it.',
      inCode: 'threading.Thread × 4, all running the same CPU-heavy function.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Thread 1', x: 16, y: 38 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Thread 2', x: 34, y: 38 },
        { id: 'c3', emoji: '🧑‍🍳', label: 'Thread 3', x: 16, y: 70 },
        { id: 'c4', emoji: '👩‍🍳', label: 'Thread 4', x: 34, y: 70 },
        { id: 'veg', emoji: '🥕', label: 'Work to do', x: 52, y: 54, big: true },
      ],
    },
    {
      id: 'one-knife',
      title: 'But the kitchen owns exactly one knife',
      caption:
        'House rule: you may only chop while holding the knife, and there is only one. It does not matter how many cooks you hired.',
      inCode: 'That knife is the GIL — the global interpreter lock. Only one thread may execute Python bytecode at a time.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Thread 1', x: 16, y: 38 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Thread 2', x: 34, y: 38 },
        { id: 'c3', emoji: '🧑‍🍳', label: 'Thread 3', x: 16, y: 70 },
        { id: 'c4', emoji: '👩‍🍳', label: 'Thread 4', x: 34, y: 70 },
        { id: 'knife', emoji: '🔪', label: 'The GIL', x: 52, y: 40, big: true },
      ],
    },
    {
      id: 'chop',
      title: 'One chops, three stand still',
      caption:
        'Cook 1 takes the knife. The other three are in the kitchen, on the payroll, doing nothing at all.',
      inCode:
        'Four threads, one core’s worth of Python running. For CPU-bound work, threads buy you nothing — sometimes slightly less than nothing.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Thread 1', x: 22, y: 38, mood: 'busy', says: 'Chopping!' },
        { id: 'knife', emoji: '🔪', label: 'The GIL', x: 32, y: 30 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Thread 2', x: 44, y: 38, mood: 'waiting' },
        { id: 'c3', emoji: '🧑‍🍳', label: 'Thread 3', x: 16, y: 70, mood: 'waiting' },
        { id: 'c4', emoji: '👩‍🍳', label: 'Thread 4', x: 34, y: 70, mood: 'waiting' },
      ],
    },
    {
      id: 'handoff',
      title: 'The knife gets passed around',
      caption:
        'Every few moments the knife changes hands. Everyone gets a turn — and the total chopping still takes exactly as long as one cook would have taken.',
      inCode:
        'The interpreter releases the GIL periodically so threads take turns. Passing it around is not free, which is why CPU-bound threading is often slower than no threading.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Thread 1', x: 22, y: 38, mood: 'waiting' },
        { id: 'knife', emoji: '🔪', label: 'The GIL', x: 40, y: 30 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Thread 2', x: 44, y: 38, mood: 'busy', says: 'My turn.' },
        { id: 'c3', emoji: '🧑‍🍳', label: 'Thread 3', x: 16, y: 70, mood: 'waiting' },
        { id: 'c4', emoji: '👩‍🍳', label: 'Thread 4', x: 34, y: 70, mood: 'waiting' },
      ],
    },
    {
      id: 'oven',
      title: 'The oven changes everything',
      caption:
        'Cook 1 slides a tray into the oven. Watching it bake does not need the knife, so she puts the knife down — and cook 2 chops while she waits.',
      inCode:
        'Python releases the GIL during I/O: file reads, network calls, database queries. This is why threads work beautifully for I/O-bound work.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Thread 1', x: 74, y: 44, mood: 'waiting', says: 'Waiting on the oven.' },
        { id: 'oven', emoji: '🔥', label: 'I/O', x: 88, y: 44, big: true },
        { id: 'knife', emoji: '🔪', label: 'The GIL', x: 40, y: 30 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Thread 2', x: 44, y: 38, mood: 'busy', says: 'Still chopping.' },
        { id: 'c3', emoji: '🧑‍🍳', label: 'Thread 3', x: 16, y: 70, mood: 'waiting' },
        { id: 'c4', emoji: '👩‍🍳', label: 'Thread 4', x: 34, y: 70, mood: 'waiting' },
      ],
    },
    {
      id: 'processes',
      title: 'Want real chopping in parallel? Open a second kitchen',
      caption:
        'A second kitchen comes with its own knife. Two cooks really do chop at the same time — but they cannot hand ingredients to each other across the street for free.',
      inCode:
        'multiprocessing gives each process its own interpreter and its own GIL. Real parallelism, at the cost of pickling data between processes.',
      actors: [
        { id: 'c1', emoji: '👩‍🍳', label: 'Process 1', x: 22, y: 46, mood: 'busy' },
        { id: 'knife', emoji: '🔪', label: 'GIL 1', x: 34, y: 38 },
        { id: 'c2', emoji: '👨‍🍳', label: 'Process 2', x: 78, y: 46, mood: 'busy' },
        { id: 'knife2', emoji: '🔪', label: 'GIL 2', x: 90, y: 38 },
        { id: 'box', emoji: '📦', label: 'pickled data', x: 50, y: 74 },
      ],
    },
  ],
  sayThis: [
    'The GIL lets only one thread execute Python bytecode at a time, so threads do not speed up CPU-bound work.',
    'Python releases the GIL during I/O, so threads are still the right tool for network and disk-heavy work — and asyncio does the same job with far less overhead.',
    'For real CPU parallelism use multiprocessing, and remember the cost is that data has to be serialised between processes.',
  ],
};
