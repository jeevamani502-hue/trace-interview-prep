import type { Story } from '@/lib/story/types';

export const deferredExecutionStory: Story = {
  conceptId: 'csharp/linq/deferred-execution',
  key: 'recipe',
  label: 'Recipe vs meal',
  analogy: 'a recipe card, not a cooked meal',
  zones: [
    { id: 'you', label: 'Your code', x: 2, y: 13, w: 40, h: 76 },
    { id: 'db', label: 'The database', x: 50, y: 13, w: 48, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'write',
      title: 'var q = orders.Where(o => o.Total > 100)',
      caption:
        'Nothing has been read. No rows, no work, no waiting. You have written a recipe card and put it in your pocket.',
      inCode: 'Where() returns an object that describes the query. Building it does not execute it.',
      actors: [
        { id: 'q', emoji: '📋', label: 'the recipe', x: 22, y: 46, big: true, focus: true },
        { id: 'kitchen', emoji: '🍳', label: 'idle — nothing asked yet', x: 74, y: 46, big: true },
      ],
    },
    {
      id: 'run',
      title: 'foreach — only now does the kitchen start',
      caption:
        'The moment you actually walk through the results, the recipe is handed over and the work happens.',
      inCode:
        'Enumerating is what executes the query. This is deferred execution: the query runs at the point of consumption, not the point of definition.',
      actors: [
        { id: 'q', emoji: '📋', label: 'the recipe', x: 22, y: 46 },
        { id: 'kitchen', emoji: '🍳', label: 'cooking', x: 74, y: 40, big: true, mood: 'busy' },
        { id: 'rows', emoji: '🧾', label: '12 rows come back', x: 74, y: 76 },
      ],
      links: [{ from: 'q', to: 'kitchen', label: 'sends the recipe' }],
    },
    {
      id: 'again',
      title: 'Look at it again, and it cooks again',
      caption:
        'A second pass over the same variable sends the same recipe a second time. One question, two trips to the kitchen.',
      inCode:
        'Multiple enumeration: each foreach, .Count(), .Any() and .First() re-executes the whole query. Against a database that is another round trip every time.',
      actors: [
        { id: 'q', emoji: '📋', label: 'the same recipe', x: 22, y: 46 },
        { id: 'kitchen', emoji: '🍳', label: 'cooking it all over again', x: 74, y: 34, big: true, mood: 'busy' },
        { id: 'rows', emoji: '🧾', label: 'the same 12 rows', x: 74, y: 66 },
        { id: 'cost', emoji: '⏱️', label: '2 round trips', x: 40, y: 80, mood: 'sad' },
      ],
      links: [{ from: 'q', to: 'kitchen', tone: 'bad', label: 'again' }],
    },
    {
      id: 'tolist',
      title: '.ToList() — cook once, keep the food',
      caption:
        'Now the results are in your hands. Looking at them ten more times costs nothing, because the kitchen is no longer involved.',
      inCode:
        'ToList(), ToArray() and ToDictionary() force execution immediately and materialise the results. That is the fix when a query is consumed more than once.',
      actors: [
        { id: 'list', emoji: '🍽️', label: 'List<Order> — real data', x: 24, y: 46, big: true, focus: true, mood: 'happy' },
        { id: 'kitchen', emoji: '🍳', label: 'asked exactly once', x: 74, y: 46, big: true, mood: 'happy' },
      ],
      links: [{ from: 'kitchen', to: 'list', tone: 'good', label: 'one round trip' }],
    },
    {
      id: 'queryable',
      title: 'Who reads the recipe: you, or the kitchen?',
      caption:
        'Hand the recipe to the kitchen and only the dish you asked for comes back. Keep it yourself and the kitchen sends you absolutely everything, and you sort it out at home.',
      inCode:
        'IQueryable builds an expression tree that the provider translates into SQL. IEnumerable runs your lambda in memory — so casting to IEnumerable too early pulls the whole table across the wire and filters it locally.',
      actors: [
        { id: 'good', emoji: '📋', label: 'IQueryable — recipe goes to the kitchen', x: 22, y: 30 },
        { id: 'gk', emoji: '🍳', label: 'WHERE Total > 100', x: 74, y: 30, mood: 'happy' },
        { id: 'grows', emoji: '🧾', label: '12 rows', x: 74, y: 56, mood: 'happy' },
        { id: 'bad', emoji: '🏠', label: 'IEnumerable — you filter at home', x: 22, y: 72 },
        { id: 'brows', emoji: '📦', label: 'all 4,000,000 rows travel', x: 74, y: 80, mood: 'sad' },
      ],
      links: [
        { from: 'good', to: 'gk', tone: 'good' },
        { from: 'brows', to: 'bad', tone: 'bad', label: 'everything comes to you' },
      ],
    },
  ],
  sayThis: [
    'A LINQ query is built, not run. It executes when you enumerate it, which is why the work happens at the foreach rather than at the line that defines the query.',
    'That means enumerating twice runs it twice — two database round trips for one question. Call ToList once when the results are consumed more than once.',
    'IQueryable turns your lambda into an expression tree the provider translates into SQL; IEnumerable runs it in memory. Casting to IEnumerable too early silently moves the filtering from the database into your process.',
  ],
};
