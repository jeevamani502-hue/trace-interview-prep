import type { Story } from '@/lib/story/types';

export const diHotelStory: Story = {
  conceptId: 'csharp/di/lifetimes',
  key: 'hotel',
  label: 'The hotel',
  analogy: 'a hotel: the lobby, your room key, and a fresh towel',
  zones: [
    { id: 'lobby', label: 'The lobby (singleton)', x: 2, y: 13, w: 44, h: 76, tone: 'warm' },
    { id: 'rooms', label: 'Guest stays (scoped)', x: 52, y: 13, w: 46, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'singleton',
      title: 'Singleton — there is one lobby',
      caption:
        'Built when the hotel opens, torn down when it closes. Every guest who ever stays uses the same lobby, at the same time.',
      inCode:
        'AddSingleton: one instance for the whole application. It must be thread-safe, because many requests touch it at once.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 46, big: true },
        { id: 'g1', emoji: '🧑', label: 'Guest 1', x: 70, y: 40 },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 70, y: 70 },
      ],
    },
    {
      id: 'scoped',
      title: 'Scoped — one room key per guest',
      caption:
        'Handed out at check-in, taken back at check-out. It belongs to that one stay and to nobody else.',
      inCode:
        'AddScoped: one instance per request in ASP.NET Core. This is what a DbContext is, and it is deliberately not thread-safe.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 46, big: true },
        { id: 'g1', emoji: '🧑', label: 'Guest 1', x: 66, y: 40 },
        { id: 'k1', emoji: '🔑', label: "Guest 1's key", x: 84, y: 40 },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 66, y: 70 },
        { id: 'k2', emoji: '🗝️', label: "Guest 2's key", x: 84, y: 70 },
      ],
    },
    {
      id: 'transient',
      title: 'Transient — a fresh towel every time you ask',
      caption: 'Ask three times, get three towels. Nobody tracks them and nobody shares them.',
      inCode: 'AddTransient: a new instance at every injection point. Cheap, stateless things belong here.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 46, big: true },
        { id: 'g1', emoji: '🧑', label: 'Guest 1', x: 66, y: 40 },
        { id: 't1', emoji: '🧻', label: 'towel', x: 80, y: 32 },
        { id: 't2', emoji: '🧻', label: 'towel', x: 88, y: 44 },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 66, y: 70 },
        { id: 't3', emoji: '🧻', label: 'towel', x: 84, y: 72 },
      ],
    },
    {
      id: 'checkout',
      title: 'Guest 1 checks out and the key is destroyed',
      caption: 'The stay is over. That key is gone and should never be usable again.',
      inCode: 'The request ends, the DI scope is disposed, and everything scoped to it is disposed with it.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 46, big: true },
        { id: 'g1', emoji: '🧑', label: 'Guest 1 (gone)', x: 92, y: 22, mood: 'happy' },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 66, y: 70 },
        { id: 'k2', emoji: '🗝️', label: "Guest 2's key", x: 84, y: 70 },
      ],
    },
    {
      id: 'captive',
      title: 'The bug: the lobby kept a key in its drawer',
      caption:
        'Somebody at reception put guest 1’s key in the desk drawer for convenience. The desk is never torn down, so that expired key now lives forever — and gets handed to guest 2.',
      inCode:
        'A captive dependency: injecting a scoped service into a singleton. The DbContext lives for the life of the app, is shared across requests, and eventually throws or returns another user’s data.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 40, big: true, mood: 'sad' },
        { id: 'k1', emoji: '🔑', label: "Guest 1's dead key", x: 22, y: 72, mood: 'sad' },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 70, y: 50, mood: 'sad', says: 'This opens someone else’s room?' },
      ],
    },
    {
      id: 'fix',
      title: 'Fix: ask reception for a key when you need one',
      caption:
        'The desk does not keep keys. When it needs one it asks the key machine, uses it, and lets it go.',
      inCode:
        'Inject IServiceScopeFactory and create a scope for the work, or make the consumer scoped too. Never hold a scoped service in a singleton field.',
      actors: [
        { id: 'desk', emoji: '🛎️', label: 'Reception desk', x: 22, y: 40, big: true, mood: 'happy' },
        { id: 'factory', emoji: '🏭', label: 'IServiceScopeFactory', x: 22, y: 72 },
        { id: 'g2', emoji: '👩', label: 'Guest 2', x: 70, y: 46, mood: 'happy' },
        { id: 'k2', emoji: '🗝️', label: 'her own key', x: 86, y: 46, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Singleton is one instance for the app, scoped is one per request, transient is one per injection. The lifetimes themselves are easy — the trap is mixing them.',
    'A captive dependency is a shorter-lived service held by a longer-lived one: a scoped DbContext injected into a singleton is effectively a singleton DbContext.',
    'It shows up as "A second operation was started on this context" or as one user seeing another user’s data. The fix is IServiceScopeFactory, not a different lifetime for the DbContext.',
  ],
};
