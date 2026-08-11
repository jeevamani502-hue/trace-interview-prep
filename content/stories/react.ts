import type { Story } from '@/lib/story/types';

export const keysCoatCheckStory: Story = {
  conceptId: 'react/reconciliation/keys',
  key: 'coatcheck',
  label: 'The coat check',
  analogy: 'a coat check with numbered tickets',
  zones: [
    { id: 'rack', label: 'The coat rack (the DOM)', x: 2, y: 13, w: 50, h: 76 },
    { id: 'guests', label: 'Guests (your data)', x: 56, y: 13, w: 42, h: 76 },
  ],
  steps: [
    {
      id: 'checkin',
      title: 'Three guests hand in their coats',
      caption:
        'The attendant hangs them left to right and writes tickets by position: 1, 2, 3. Simple, and it works fine — for now.',
      inCode: 'This is key={index}. The ticket says "the first one", not "Ana’s coat".',
      actors: [
        { id: 'c1', emoji: '🧥', label: 'position 1', x: 12, y: 40 },
        { id: 'c2', emoji: '🧣', label: 'position 2', x: 27, y: 40 },
        { id: 'c3', emoji: '🥼', label: 'position 3', x: 42, y: 40 },
        { id: 'g1', emoji: '🧑', label: 'Ana · ticket 1', x: 66, y: 34 },
        { id: 'g2', emoji: '🧔', label: 'Ben · ticket 2', x: 66, y: 54 },
        { id: 'g3', emoji: '👩', label: 'Cara · ticket 3', x: 66, y: 74 },
      ],
    },
    {
      id: 'leaves',
      title: 'Ana leaves early',
      caption: 'She takes her coat and goes. One coat off the rack, nothing dramatic.',
      inCode: 'The first item is removed from the array. This is the moment the bug is created.',
      actors: [
        { id: 'c2', emoji: '🧣', label: 'position 2', x: 27, y: 40 },
        { id: 'c3', emoji: '🥼', label: 'position 3', x: 42, y: 40 },
        { id: 'g1', emoji: '🧑', label: 'Ana (leaving)', x: 88, y: 26, mood: 'happy' },
        { id: 'g2', emoji: '🧔', label: 'Ben · ticket 2', x: 66, y: 54 },
        { id: 'g3', emoji: '👩', label: 'Cara · ticket 3', x: 66, y: 74 },
      ],
    },
    {
      id: 'shift',
      title: 'The coats shift up to fill the gap',
      caption:
        'Ben’s coat is now hanging in position 1. Cara’s is in position 2. Nobody moved the tickets, because the tickets only ever said "position".',
      inCode:
        'React matches old and new children by key. With index keys, key 1 now points at what used to be key 2 — so it reuses the wrong element.',
      actors: [
        { id: 'c2', emoji: '🧣', label: 'position 1', x: 12, y: 40 },
        { id: 'c3', emoji: '🥼', label: 'position 2', x: 27, y: 40 },
        { id: 'g2', emoji: '🧔', label: 'Ben · ticket 2', x: 66, y: 54 },
        { id: 'g3', emoji: '👩', label: 'Cara · ticket 3', x: 66, y: 74 },
      ],
    },
    {
      id: 'wrong',
      title: 'Ben hands over ticket 2 and gets the wrong coat',
      caption:
        'Ticket 2 now points at Cara’s coat. He is holding somebody else’s things and the attendant is certain everything is correct.',
      inCode:
        'This is the classic symptom: you delete a row and the text you typed in one input suddenly appears in a different row.',
      actors: [
        { id: 'c2', emoji: '🧣', label: 'position 1', x: 12, y: 40 },
        { id: 'c3', emoji: '🥼', label: 'position 2', x: 27, y: 40, mood: 'sad' },
        { id: 'g2', emoji: '🧔', label: 'Ben', x: 60, y: 54, mood: 'sad', says: 'This is not mine.' },
        { id: 'g3', emoji: '👩', label: 'Cara', x: 66, y: 74, mood: 'sad' },
      ],
    },
    {
      id: 'names',
      title: 'Fix: write the name on the ticket',
      caption:
        'Not "the second one" — Ben. Now the rack can be rearranged all night and every ticket still points at the right coat.',
      inCode:
        'key={item.id}. A key must be stable and unique per item, not per position. Index keys are only safe for a list that never reorders, never inserts and never deletes.',
      actors: [
        { id: 'c2', emoji: '🧣', label: "Ben's", x: 12, y: 40, mood: 'happy' },
        { id: 'c3', emoji: '🥼', label: "Cara's", x: 30, y: 40, mood: 'happy' },
        { id: 'g2', emoji: '🧔', label: 'Ben · ticket "ben"', x: 66, y: 44, mood: 'happy' },
        { id: 'g3', emoji: '👩', label: 'Cara · ticket "cara"', x: 66, y: 70, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Keys tell React which element corresponds to which item between renders. With index keys, removing or reordering an item makes a key point at different data.',
    'The visible symptom is state sticking to the wrong row — a typed input value or a checked checkbox jumping to a different item.',
    'Use a stable id from the data. Index keys are only safe when the list is append-only and never reordered.',
  ],
};

export const staleClosureStory: Story = {
  conceptId: 'react/hooks/closures-over-state',
  key: 'photo',
  label: 'The photograph',
  analogy: 'a photograph of a scoreboard',
  zones: [
    { id: 'r1', label: 'Render 1', x: 2, y: 13, w: 46, h: 76 },
    { id: 'r2', label: 'Render 2 (after the click)', x: 52, y: 13, w: 46, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'snap',
      title: 'A render is a photograph',
      caption:
        'When your component renders, it takes a picture of the world as it is right now. The scoreboard says zero, so the photo says zero. Forever.',
      inCode: 'On this render, the variable count is the number 0. It is not a live view of state — it is a value.',
      actors: [
        { id: 'board', emoji: '0️⃣', label: 'count = 0', x: 24, y: 38, big: true },
        { id: 'photo1', emoji: '📸', label: 'Photo of render 1', x: 24, y: 70 },
      ],
    },
    {
      id: 'hand',
      title: 'You hand the photo to a timer',
      caption:
        'The timer will look at its picture once a second and read the number out loud. It has a photograph, not a window.',
      inCode: 'useEffect(() => { setInterval(() => console.log(count), 1000) }, []) — the callback closed over this render’s count.',
      actors: [
        { id: 'board', emoji: '0️⃣', label: 'count = 0', x: 20, y: 38, big: true },
        { id: 'photo1', emoji: '📸', label: 'Photo: 0', x: 20, y: 70 },
        { id: 'timer', emoji: '⏰', label: 'Your interval', x: 40, y: 70, mood: 'busy' },
      ],
    },
    {
      id: 'click',
      title: 'Somebody clicks, and the scoreboard changes',
      caption:
        'A brand new render happens and takes a brand new photograph. This one says one. Both photographs now exist.',
      inCode: 'setCount(1) triggers a re-render. A new count variable is created, with a new value — the old one is untouched.',
      actors: [
        { id: 'photo1', emoji: '📸', label: 'Photo: 0', x: 20, y: 70 },
        { id: 'timer', emoji: '⏰', label: 'Your interval', x: 40, y: 70, mood: 'busy' },
        { id: 'board2', emoji: '1️⃣', label: 'count = 1', x: 74, y: 38, big: true },
        { id: 'photo2', emoji: '🖼️', label: 'Photo of render 2', x: 74, y: 70 },
      ],
    },
    {
      id: 'stale',
      title: 'The timer is still holding the old photo',
      caption:
        'It reads zero. It will read zero tomorrow. Nothing is broken — you gave it a picture and the picture has not changed.',
      inCode: 'This is a stale closure. The interval was created once and captured the first render’s count permanently.',
      actors: [
        { id: 'photo1', emoji: '📸', label: 'Photo: 0', x: 20, y: 60, mood: 'sad' },
        { id: 'timer', emoji: '⏰', label: 'logs 0 … 0 … 0', x: 20, y: 34, mood: 'sad', says: 'Zero!' },
        { id: 'board2', emoji: '1️⃣', label: 'count = 1', x: 74, y: 38, big: true },
        { id: 'photo2', emoji: '🖼️', label: 'Nobody is looking at this', x: 74, y: 70 },
      ],
    },
    {
      id: 'fix',
      title: 'Fix: hand over instructions, not a photograph',
      caption:
        '"Whatever the number is when you look, add one." Now it does not matter which photo it was holding — it asks for the current value instead.',
      inCode:
        'setCount(c => c + 1) reads the latest state at update time. The alternative is to put count in the dependency array so the effect is recreated with a fresh photo.',
      actors: [
        { id: 'timer', emoji: '⏰', label: 'setCount(c => c + 1)', x: 24, y: 40, mood: 'happy' },
        { id: 'note', emoji: '📝', label: 'instructions, not a value', x: 24, y: 70 },
        { id: 'board2', emoji: '🔢', label: 'always current', x: 74, y: 46, big: true, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'Every render creates new variables and new functions. A callback captures the values from the render that created it — that is a closure, not a bug.',
    'An effect with an empty dependency array runs once and keeps the first render’s values forever, which is why the interval logs the initial number.',
    'Fix it with a functional update, or by listing the value in the dependency array so the effect is recreated. A ref is the escape hatch when neither fits.',
  ],
};
