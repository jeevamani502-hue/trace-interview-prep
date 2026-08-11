import type { Story } from '@/lib/story/types';

export const changeDetectionClassroomStory: Story = {
  conceptId: 'angular/change-detection/zone',
  key: 'classroom',
  label: 'The classroom',
  analogy: 'a teacher checking every desk whenever a bell rings',
  zones: [
    { id: 'class', label: 'Your component tree', x: 2, y: 13, w: 64, h: 76 },
    { id: 'bells', label: 'Things that ring the bell', x: 70, y: 13, w: 28, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'desks',
      title: 'Every component is a desk',
      caption:
        'The teacher is Angular. The desks are your components, arranged in rows from the top of the app down.',
      inCode: 'Each component has a view, and each view has bindings that might need re-evaluating.',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'Angular', x: 10, y: 30 },
        { id: 'd1', emoji: '🧒', label: 'AppComponent', x: 34, y: 28 },
        { id: 'd2', emoji: '👧', label: 'Header', x: 18, y: 54 },
        { id: 'd3', emoji: '🧒', label: 'OrderList', x: 40, y: 54 },
        { id: 'd4', emoji: '👦', label: 'OrderRow', x: 30, y: 78 },
        { id: 'd5', emoji: '👧', label: 'Footer', x: 54, y: 78 },
      ],
    },
    {
      id: 'bell',
      title: 'Something rings the bell',
      caption:
        'A click. A timer finishing. A reply arriving from the server. Any of these count, and they can come from anywhere — including a library you did not write.',
      inCode:
        'Zone.js monkey-patches setTimeout, addEventListener, XHR and more. When any of them fire, it tells Angular that something may have changed.',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'Angular', x: 10, y: 30 },
        { id: 'd1', emoji: '🧒', label: 'AppComponent', x: 34, y: 28 },
        { id: 'd2', emoji: '👧', label: 'Header', x: 18, y: 54 },
        { id: 'd3', emoji: '🧒', label: 'OrderList', x: 40, y: 54 },
        { id: 'd4', emoji: '👦', label: 'OrderRow', x: 30, y: 78 },
        { id: 'd5', emoji: '👧', label: 'Footer', x: 54, y: 78 },
        { id: 'bell', emoji: '🔔', label: 'setTimeout fired', x: 84, y: 40, big: true, mood: 'busy' },
      ],
    },
    {
      id: 'walk',
      title: 'The teacher walks past every single desk',
      caption:
        'Not the desk where the noise came from. Every desk, top to bottom, checking each one against what it showed last time.',
      inCode:
        'Change detection runs from the root down the whole tree, comparing every binding to its previous value.',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'checking…', x: 40, y: 54, mood: 'busy' },
        { id: 'd1', emoji: '🧒', label: 'checked', x: 34, y: 28, mood: 'happy' },
        { id: 'd2', emoji: '👧', label: 'checked', x: 18, y: 54, mood: 'happy' },
        { id: 'd3', emoji: '🧒', label: 'checking', x: 52, y: 54, mood: 'busy' },
        { id: 'd4', emoji: '👦', label: 'next', x: 30, y: 78 },
        { id: 'd5', emoji: '👧', label: 'next', x: 54, y: 78 },
        { id: 'bell', emoji: '🔔', label: 'one bell', x: 84, y: 40 },
      ],
    },
    {
      id: 'waste',
      title: 'Including desks that could not possibly have changed',
      caption:
        'The footer has shown the same copyright line since the page loaded. It gets checked anyway, every single time, on every bell.',
      inCode:
        'This is why a slow expression in a template — or a function call in an {{ }} binding — is expensive: it runs on every check, not once.',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'still going', x: 54, y: 62, mood: 'busy' },
        { id: 'd1', emoji: '🧒', label: 'checked', x: 34, y: 28, mood: 'happy' },
        { id: 'd2', emoji: '👧', label: 'checked', x: 18, y: 54, mood: 'happy' },
        { id: 'd3', emoji: '🧒', label: 'checked', x: 44, y: 54, mood: 'happy' },
        { id: 'd4', emoji: '👦', label: 'checked', x: 30, y: 78, mood: 'happy' },
        { id: 'd5', emoji: '👧', label: 'unchanged since 2019', x: 58, y: 78, mood: 'sad' },
      ],
    },
    {
      id: 'onpush',
      title: 'OnPush — some students promise to raise a hand',
      caption:
        'Those desks are skipped entirely unless they raise a hand: new work handed to them, a button pressed at that desk, or they ask for attention themselves.',
      inCode:
        'ChangeDetectionStrategy.OnPush checks a component only on an input reference change, an event from within it, an async pipe emission, or an explicit markForCheck().',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'skipping most', x: 14, y: 40, mood: 'happy' },
        { id: 'd1', emoji: '🧒', label: 'checked', x: 34, y: 28, mood: 'happy' },
        { id: 'd2', emoji: '😴', label: 'OnPush · skipped', x: 18, y: 54 },
        { id: 'd3', emoji: '🙋', label: 'OnPush · raised a hand', x: 44, y: 54, mood: 'busy' },
        { id: 'd4', emoji: '😴', label: 'OnPush · skipped', x: 30, y: 78 },
        { id: 'd5', emoji: '😴', label: 'OnPush · skipped', x: 58, y: 78 },
      ],
    },
    {
      id: 'mutate',
      title: 'Which is why mutating an array "does nothing"',
      caption:
        'Pushing onto the same list is not handing over new work — it is the same folder with an extra page. The student never raises a hand, so the teacher never comes.',
      inCode:
        'OnPush compares input references. items.push(x) keeps the same reference; items = [...items, x] creates a new one and triggers the check.',
      actors: [
        { id: 'teacher', emoji: '🧑‍🏫', label: 'saw no change', x: 14, y: 40 },
        { id: 'd3', emoji: '😴', label: 'same array reference', x: 44, y: 46, big: true, mood: 'sad' },
        { id: 'fix', emoji: '✅', label: 'items = [...items, x]', x: 44, y: 76, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Zone.js patches async browser APIs so Angular knows when something might have changed; it then checks the whole component tree from the root down.',
    'Change detection is triggered by any async event anywhere, not by the specific data that changed — that is the cost, and OnPush is how you opt out of most of it.',
    'An OnPush component is checked on input reference change, an event inside it, an async pipe emission, or markForCheck. Mutating an array in place hits none of those.',
  ],
};
