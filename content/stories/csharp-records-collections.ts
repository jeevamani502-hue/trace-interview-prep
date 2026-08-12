import type { Story } from '@/lib/story/types';

export const recordsStory: Story = {
  conceptId: 'csharp/records/value-equality',
  key: 'form',
  label: 'The filled-in form',
  analogy: 'a filled-in paper form you photocopy rather than edit',
  zones: [
    { id: 'desk', label: 'Your variables', x: 2, y: 13, w: 40, h: 76 },
    { id: 'heap', label: 'The heap', x: 48, y: 13, w: 50, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'two-forms',
      title: 'A record is a filled-in form',
      caption:
        'Two forms, filled in identically: same name, same date. As a piece of paper they are two objects — but everything written on them matches.',
      inCode: 'record Person(string Name, DateOnly Born); two separate allocations on the heap.',
      actors: [
        { id: 'a', emoji: '📮', label: 'a', x: 16, y: 36 },
        { id: 'b', emoji: '📮', label: 'b', x: 16, y: 70 },
        { id: 'f1', emoji: '🧾', label: 'Person "Ana"', x: 70, y: 36 },
        { id: 'f2', emoji: '🧾', label: 'Person "Ana"', x: 70, y: 70 },
      ],
      links: [
        { from: 'a', to: 'f1', dashed: true },
        { from: 'b', to: 'f2', dashed: true },
      ],
    },
    {
      id: 'equal',
      title: 'And identical forms count as equal',
      caption:
        'Ask whether these two are the same and the answer is yes — because a record compares what is written on it, not which sheet of paper it is.',
      inCode:
        'record generates Equals and GetHashCode from every field. With a plain class this same comparison would be false.',
      actors: [
        { id: 'f1', emoji: '🧾', label: 'Person "Ana"', x: 70, y: 36 },
        { id: 'f2', emoji: '🧾', label: 'Person "Ana"', x: 70, y: 70 },
        { id: 'yes', emoji: '✅', label: 'a == b is true', x: 22, y: 52, big: true, mood: 'happy' },
      ],
    },
    {
      id: 'with',
      title: '`with` photocopies it and changes one line',
      caption:
        'You cannot rub out a field. You take a copy, alter that one entry as it is copied, and the original stays exactly as it was.',
      inCode:
        'var b = a with { Name = "Ben" }; — non-destructive mutation. The original object is untouched and still valid.',
      actors: [
        { id: 'f1', emoji: '🧾', label: 'original — unchanged', x: 68, y: 34 },
        { id: 'f2', emoji: '🧾', label: 'copy · Name = "Ben"', x: 68, y: 72, focus: true, mood: 'happy' },
        { id: 'a', emoji: '📮', label: 'a', x: 16, y: 34 },
        { id: 'b', emoji: '📮', label: 'b', x: 16, y: 72 },
      ],
      links: [
        { from: 'a', to: 'f1', dashed: true },
        { from: 'f1', to: 'f2', tone: 'good', label: 'with { … }' },
        { from: 'b', to: 'f2', dashed: true },
      ],
    },
    {
      id: 'safe',
      title: 'Because nobody can edit it, sharing it is safe',
      caption:
        'Hand the form to three different people and none of them can change what you are holding. No defensive copying, no surprises.',
      inCode:
        'Init-only properties make the object effectively immutable, which is what makes records good for DTOs, messages and cache keys.',
      actors: [
        { id: 'f1', emoji: '🧾', label: 'shared safely', x: 70, y: 50, big: true, mood: 'happy' },
        { id: 'p1', emoji: '🧑', label: 'caller 1', x: 16, y: 32 },
        { id: 'p2', emoji: '👩', label: 'caller 2', x: 16, y: 56 },
        { id: 'p3', emoji: '🧔', label: 'caller 3', x: 16, y: 80 },
      ],
      links: [
        { from: 'p1', to: 'f1', dashed: true },
        { from: 'p2', to: 'f1', dashed: true },
        { from: 'p3', to: 'f1', dashed: true },
      ],
    },
    {
      id: 'shallow',
      title: 'But the photocopy only copies the form',
      caption:
        'If the form has a folder stapled to it, the copy gets a staple to the same folder — not a copy of the folder. Add a page and both forms see it.',
      inCode:
        'with performs a shallow copy. A record holding a List<T> shares that list with every copy, and the generated Equals compares the list by reference — so two records with identical contents can still be unequal.',
      actors: [
        { id: 'f1', emoji: '🧾', label: 'original', x: 62, y: 30 },
        { id: 'f2', emoji: '🧾', label: 'the copy', x: 62, y: 74 },
        { id: 'folder', emoji: '📂', label: 'one shared List<T>', x: 88, y: 52, big: true, mood: 'sad' },
      ],
      links: [
        { from: 'f1', to: 'folder', dashed: true, tone: 'bad' },
        { from: 'f2', to: 'folder', dashed: true, tone: 'bad', label: 'same list' },
      ],
    },
  ],
  sayThis: [
    'A record is a class with value equality generated for you: Equals, GetHashCode, ToString and a copy constructor come from its fields.',
    'It is still a reference type. `with` produces a shallow copy, so a record holding a mutable collection shares that collection with every copy.',
    'That also means the generated equality compares a List property by reference, which is why records suit immutable data — DTOs, messages, cache keys — rather than anything with a mutable collection inside.',
  ],
};

export const dictionaryStory: Story = {
  conceptId: 'csharp/collections/dictionary-hashing',
  key: 'pigeonholes',
  label: 'The pigeonhole wall',
  analogy: 'a wall of numbered pigeonholes in a post room',
  zones: [
    { id: 'key', label: 'Your key', x: 2, y: 13, w: 30, h: 76 },
    { id: 'wall', label: 'The buckets', x: 38, y: 13, w: 60, h: 76, tone: 'warm' },
  ],
  steps: [
    {
      id: 'wall',
      title: 'A dictionary is a wall of numbered pigeonholes',
      caption:
        'Not a shelf you search along. A wall where every slot has a number, and you can reach straight into any one of them.',
      inCode: 'Internally an array of buckets. Reaching a bucket by index is what makes lookup constant time.',
      actors: [
        { id: 'h0', emoji: '📭', label: '0', x: 48, y: 36 },
        { id: 'h1', emoji: '📭', label: '1', x: 62, y: 36 },
        { id: 'h2', emoji: '📭', label: '2', x: 76, y: 36 },
        { id: 'h3', emoji: '📭', label: '3', x: 48, y: 72 },
        { id: 'h4', emoji: '📭', label: '4', x: 62, y: 72 },
        { id: 'h5', emoji: '📭', label: '5', x: 76, y: 72 },
      ],
    },
    {
      id: 'hash',
      title: 'GetHashCode turns your key into a slot number',
      caption:
        'You do not search for the right slot. The key itself tells you which one, in a single calculation that costs the same whether the wall has ten slots or ten million.',
      inCode: 'bucket = hash % capacity. This is why lookup does not get slower as the dictionary grows.',
      actors: [
        { id: 'k', emoji: '🔑', label: '"ana@x.com"', x: 15, y: 40, big: true },
        { id: 'calc', emoji: '🔢', label: 'hash → slot 3', x: 15, y: 74, focus: true },
        { id: 'h3', emoji: '📭', label: '3', x: 48, y: 72, mood: 'happy' },
        { id: 'h1', emoji: '📭', label: '1', x: 62, y: 36 },
        { id: 'h5', emoji: '📭', label: '5', x: 76, y: 72 },
      ],
      links: [{ from: 'calc', to: 'h3', tone: 'good', label: 'straight there' }],
    },
    {
      id: 'store',
      title: 'Store it there — and look it up the same way',
      caption:
        'Because the same key always produces the same number, finding it later is not a search at all. You just go back to slot 3.',
      inCode: 'Add and TryGetValue both compute the bucket the same way. That is the whole trick.',
      actors: [
        { id: 'k', emoji: '🔑', label: '"ana@x.com"', x: 15, y: 46, big: true },
        { id: 'h3', emoji: '📬', label: '3 · Ana', x: 48, y: 72, mood: 'happy', focus: true },
        { id: 'h1', emoji: '📭', label: '1', x: 62, y: 36 },
        { id: 'h5', emoji: '📭', label: '5', x: 76, y: 72 },
      ],
      links: [{ from: 'k', to: 'h3', tone: 'good' }],
    },
    {
      id: 'collision',
      title: 'Two keys can land in the same slot',
      caption:
        'That is fine and expected. The slot holds a short list, and the keys inside are compared one by one until the right one is found.',
      inCode:
        'A collision falls back to comparing with Equals inside the bucket. This is why a type used as a key needs both GetHashCode and Equals to be correct.',
      actors: [
        { id: 'h3', emoji: '📬', label: '3 · Ana, Ben', x: 52, y: 60, big: true, focus: true },
        { id: 'eq', emoji: '🔍', label: 'Equals picks the right one', x: 82, y: 60 },
        { id: 'k', emoji: '🔑', label: 'two keys, one slot', x: 15, y: 46 },
      ],
      links: [{ from: 'k', to: 'h3', dashed: true }],
    },
    {
      id: 'badhash',
      title: 'A bad hash puts everything in one slot',
      caption:
        'If your key always returns the same number, every entry lands in the same pigeonhole and finding one means reading the whole pile. The wall has become a list.',
      inCode:
        'Returning a constant from GetHashCode is legal and correct, and it degrades lookup from O(1) to O(n). Hash all the fields you compare in Equals.',
      actors: [
        { id: 'h3', emoji: '📦', label: '3 · all 10,000 entries', x: 58, y: 52, big: true, mood: 'sad', focus: true },
        { id: 'h1', emoji: '📭', label: '1 · empty', x: 82, y: 32 },
        { id: 'h5', emoji: '📭', label: '5 · empty', x: 82, y: 74 },
        { id: 'slow', emoji: '🐌', label: 'now a linear search', x: 15, y: 52 },
      ],
    },
    {
      id: 'mutate',
      title: 'And mutating a key loses the entry entirely',
      caption:
        'You filed it under slot 3, then changed the key so it now calculates slot 9. You look in slot 9, it is empty. The entry is still in slot 3, unreachable forever.',
      inCode:
        'Never use a mutable object as a dictionary key, or never mutate it after insertion. This is another reason records and immutable value types make good keys.',
      actors: [
        { id: 'h3', emoji: '📬', label: '3 · still here', x: 52, y: 72, mood: 'sad' },
        { id: 'h9', emoji: '📭', label: '9 · you look here', x: 80, y: 40, mood: 'sad', focus: true },
        { id: 'k', emoji: '🔑', label: 'key was changed', x: 15, y: 46, mood: 'sad' },
      ],
      links: [{ from: 'k', to: 'h9', tone: 'bad', label: 'wrong slot' }],
    },
  ],
  sayThis: [
    'A dictionary hashes the key to pick a bucket, then compares with Equals inside that bucket — which is why lookup is roughly constant time regardless of size.',
    'A poor GetHashCode puts everything in one bucket and quietly degrades lookup to a linear search, so hash every field that Equals compares.',
    'Never mutate an object after using it as a key: the hash changes, you look in the new bucket, and the entry is stranded in the old one.',
  ],
};
