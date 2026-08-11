import type { Story } from '@/lib/story/types';

/** SQL, as physical work someone does in a room. */

export const sqlOrderStory: Story = {
  conceptId: 'sql/execution/logical-order',
  key: 'library',
  label: 'The librarian',
  analogy: 'a librarian filling a request slip',
  zones: [
    { id: 'shelf', label: 'Shelves (your tables)', x: 2, y: 13, w: 28, h: 76 },
    { id: 'bench', label: 'Work bench', x: 34, y: 13, w: 40, h: 76, tone: 'warm' },
    { id: 'out', label: 'What you get back', x: 78, y: 13, w: 20, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'from',
      title: 'FROM — first, fetch the shelf',
      caption:
        'Nothing can happen until the librarian knows which shelf to walk to. She carries every book from that shelf to the bench.',
      inCode: 'FROM runs first. This is why a query over a huge table is slow before any filtering has happened.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Row 1', x: 42, y: 34 },
        { id: 'b2', emoji: '📗', label: 'Row 2', x: 54, y: 34 },
        { id: 'b3', emoji: '📘', label: 'Row 3', x: 66, y: 34 },
        { id: 'b4', emoji: '📕', label: 'Row 4', x: 42, y: 62 },
        { id: 'b5', emoji: '📗', label: 'Row 5', x: 54, y: 62 },
      ],
    },
    {
      id: 'join',
      title: 'JOIN — pull in the second shelf and match them up',
      caption:
        'Each book gets its author card clipped to it. If one book has two authors, you now have two rows for that book. The pile can get bigger, not just smaller.',
      inCode:
        'JOIN happens before WHERE. A one-to-many join multiplies rows, which is how a SUM quietly starts double-counting.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Row 1', x: 42, y: 34 },
        { id: 'b2', emoji: '📗', label: 'Row 2', x: 54, y: 34 },
        { id: 'b3', emoji: '📘', label: 'Row 3', x: 66, y: 34 },
        { id: 'b4', emoji: '📕', label: 'Row 4', x: 42, y: 62 },
        { id: 'b5', emoji: '📗', label: 'Row 5', x: 54, y: 62 },
        { id: 'a1', emoji: '🏷️', label: 'author', x: 42, y: 46 },
        { id: 'a2', emoji: '🏷️', label: 'author', x: 54, y: 46 },
        { id: 'a3', emoji: '🏷️', label: 'author', x: 66, y: 46 },
      ],
    },
    {
      id: 'where',
      title: 'WHERE — throw out the ones you do not want',
      caption:
        'Now she reads each row and bins the ones that fail your condition. Two rows go in the bin and never come back.',
      inCode:
        'WHERE filters individual rows, and it runs before grouping — so it cannot see a SUM or a COUNT yet.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Row 1', x: 42, y: 34 },
        { id: 'b2', emoji: '📗', label: 'Row 2', x: 54, y: 34 },
        { id: 'b3', emoji: '📘', label: 'Row 3', x: 66, y: 34 },
        { id: 'bin', emoji: '🗑️', label: 'Binned', x: 56, y: 76, big: true },
        { id: 'b4', emoji: '📕', label: 'Row 4', x: 50, y: 72, mood: 'sad' },
        { id: 'b5', emoji: '📗', label: 'Row 5', x: 62, y: 72, mood: 'sad' },
      ],
    },
    {
      id: 'group',
      title: 'GROUP BY — sort what survived into piles',
      caption:
        'Rows with the same value get stacked together. From here on you are no longer holding rows, you are holding piles.',
      inCode:
        'After GROUP BY, only the grouped columns and aggregates exist. Selecting a column you did not group by is an error for exactly this reason.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Pile A', x: 44, y: 40, big: true },
        { id: 'b2', emoji: '📗', label: 'Pile B', x: 64, y: 40, big: true },
        { id: 'b3', emoji: '📘', label: 'Pile C', x: 54, y: 68 },
      ],
    },
    {
      id: 'having',
      title: 'HAVING — now throw out whole piles',
      caption:
        'A small pile goes in the bin. Note what just happened: you could only ask "is this pile big enough?" after the piles existed.',
      inCode:
        'HAVING filters groups; WHERE filters rows. That is the entire difference, and it follows from the order rather than being a rule to memorise.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Pile A', x: 44, y: 40, big: true },
        { id: 'b2', emoji: '📗', label: 'Pile B', x: 64, y: 40, big: true },
        { id: 'bin', emoji: '🗑️', label: 'Binned', x: 56, y: 76, big: true },
        { id: 'b3', emoji: '📘', label: 'Pile C', x: 56, y: 70, mood: 'sad' },
      ],
    },
    {
      id: 'select',
      title: 'SELECT — only now does she copy out the columns',
      caption:
        'Almost last. She writes the answer onto the slip, and only at this moment do your nicknames — your aliases — exist.',
      inCode:
        'This is why an alias defined in SELECT cannot be used in WHERE: when WHERE ran, the alias had not been invented yet.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'busy' },
        { id: 'b1', emoji: '📕', label: 'Pile A', x: 48, y: 40 },
        { id: 'b2', emoji: '📗', label: 'Pile B', x: 62, y: 40 },
        { id: 'slip', emoji: '📋', label: 'Your rows', x: 88, y: 44, big: true },
      ],
    },
    {
      id: 'order',
      title: 'ORDER BY — put them in order',
      caption:
        'The slip gets rearranged. Because this happens after SELECT, sorting by an alias works perfectly well here.',
      inCode: 'ORDER BY can see SELECT aliases. WHERE cannot. Same rule, different position in the queue.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40 },
        { id: 'slip', emoji: '📋', label: 'Your rows', x: 88, y: 40, big: true, mood: 'busy' },
        { id: 'sortlbl', emoji: '🔢', label: 'sorted', x: 88, y: 66 },
      ],
    },
    {
      id: 'limit',
      title: 'LIMIT — take the top few and hand them over',
      caption:
        'Last of all, she tears off the top three lines. Everything else was still fetched, joined, filtered and sorted first.',
      inCode:
        'LIMIT does not make the work small. LIMIT 10 on an unsorted, unindexed table still touches everything before it stops.',
      actors: [
        { id: 'lib', emoji: '🧑‍🏫', label: 'Librarian', x: 16, y: 40, mood: 'happy' },
        { id: 'slip', emoji: '📋', label: 'Top 3', x: 88, y: 44, big: true, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'SQL is written SELECT-first but executed FROM-first: FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.',
    'That order explains the two questions everyone gets asked: why WHERE cannot use a SELECT alias, and why HAVING exists at all instead of just using WHERE.',
    'WHERE filters rows before grouping; HAVING filters groups after. If you can say that with the order behind it, you have answered the whole family of questions.',
  ],
};

export const sqlIndexStory: Story = {
  conceptId: 'sql/indexes/seek-vs-scan',
  key: 'phonebook',
  label: 'The phone book',
  analogy: 'an old paper phone book',
  zones: [
    { id: 'book', label: 'The phone book (your index)', x: 2, y: 13, w: 52, h: 76 },
    { id: 'ask', label: 'What you asked for', x: 58, y: 13, w: 40, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'seek',
      title: 'Find the number for "Smith"',
      caption:
        'You do not start at page one. You open near the end, see you have landed in R, flip forward a little, and you are there. Three pages touched out of nine hundred.',
      inCode: 'That is an index seek. The cost barely grows as the table grows, which is the whole point of an index.',
      actors: [
        { id: 'book', emoji: '📕', label: 'Sorted by name', x: 26, y: 40, big: true },
        { id: 'p1', emoji: '📄', label: 'A–E', x: 8, y: 78 },
        { id: 'p2', emoji: '📄', label: 'F–J', x: 17, y: 78 },
        { id: 'p3', emoji: '📄', label: 'K–O', x: 26, y: 78 },
        { id: 'p4', emoji: '📄', label: 'P–T', x: 35, y: 78, mood: 'happy' },
        { id: 'p5', emoji: '📄', label: 'U–Z', x: 44, y: 78 },
        { id: 'lens', emoji: '🔍', label: '3 pages read', x: 35, y: 62, mood: 'happy' },
        { id: 'q', emoji: '❓', label: "WHERE name = 'Smith'", x: 78, y: 44, big: true },
      ],
    },
    {
      id: 'scan',
      title: 'Now find everyone whose number ends in 7',
      caption:
        'The book is no help at all. It is sorted by name and you are asking about numbers, so you start at page one and read every single page.',
      inCode: 'That is a full scan. Not always wrong — but its cost grows in a straight line with the size of your table.',
      actors: [
        { id: 'book', emoji: '📕', label: 'Sorted by name', x: 26, y: 40, big: true, mood: 'busy' },
        { id: 'p1', emoji: '📄', label: 'read', x: 8, y: 78, mood: 'sad' },
        { id: 'p2', emoji: '📄', label: 'read', x: 17, y: 78, mood: 'sad' },
        { id: 'p3', emoji: '📄', label: 'read', x: 26, y: 78, mood: 'sad' },
        { id: 'p4', emoji: '📄', label: 'read', x: 35, y: 78, mood: 'sad' },
        { id: 'p5', emoji: '📄', label: 'read', x: 44, y: 78, mood: 'sad' },
        { id: 'lens', emoji: '🔍', label: '900 pages read', x: 8, y: 62, mood: 'sad' },
        { id: 'q', emoji: '❓', label: "WHERE phone LIKE '%7'", x: 78, y: 44, big: true },
      ],
    },
    {
      id: 'why',
      title: 'The sorted order IS the index',
      caption:
        'There is no magic in the book. Its only trick is that the names are in order, which lets you throw away most of it without looking at it.',
      inCode: 'An index is a sorted copy of one or more columns. Everything else follows from one question: is it still in a useful order for what you asked?',
      actors: [
        { id: 'book', emoji: '📗', label: 'A → Z', x: 26, y: 46, big: true },
        { id: 'lens', emoji: '🔤', label: 'in order', x: 26, y: 24 },
        { id: 'p1', emoji: '📄', label: 'A–E', x: 8, y: 78 },
        { id: 'p3', emoji: '📄', label: 'K–O', x: 26, y: 78 },
        { id: 'p5', emoji: '📄', label: 'U–Z', x: 44, y: 78 },
        { id: 'q', emoji: '💡', label: 'sorted = skippable', x: 78, y: 44, big: true, mood: 'happy' },
      ],
    },
    {
      id: 'function',
      title: 'The question that ruins it',
      caption:
        '"Find everyone whose name, with the first letter removed, is mith." The alphabetical order now tells you nothing, so you are back to reading all nine hundred pages.',
      inCode:
        'This is WHERE YEAR(created) = 2024. Wrapping the column in a function means the sorted order no longer matches the question, so the index is skipped.',
      actors: [
        { id: 'book', emoji: '📕', label: 'Sorted by name', x: 26, y: 40, big: true, mood: 'busy' },
        { id: 'p1', emoji: '📄', label: 'read', x: 8, y: 78, mood: 'sad' },
        { id: 'p2', emoji: '📄', label: 'read', x: 17, y: 78, mood: 'sad' },
        { id: 'p3', emoji: '📄', label: 'read', x: 26, y: 78, mood: 'sad' },
        { id: 'p4', emoji: '📄', label: 'read', x: 35, y: 78, mood: 'sad' },
        { id: 'p5', emoji: '📄', label: 'read', x: 44, y: 78, mood: 'sad' },
        { id: 'lens', emoji: '🔍', label: '900 pages again', x: 8, y: 62, mood: 'sad' },
        { id: 'q', emoji: '⚠️', label: 'YEAR(created) = 2024', x: 78, y: 44, big: true, mood: 'sad' },
      ],
    },
    {
      id: 'fix',
      title: 'Ask the same thing as a range',
      caption:
        '"Names from Sm to Sn." Identical answer, but the question now matches how the book is arranged — so you flip straight to it again.',
      inCode:
        'created >= 2024-01-01 AND created < 2025-01-01 returns exactly the same rows as YEAR(created) = 2024, and seeks instead of scanning.',
      actors: [
        { id: 'book', emoji: '📗', label: 'Sorted by name', x: 26, y: 40, big: true },
        { id: 'p1', emoji: '📄', label: 'A–E', x: 8, y: 78 },
        { id: 'p2', emoji: '📄', label: 'F–J', x: 17, y: 78 },
        { id: 'p3', emoji: '📄', label: 'K–O', x: 26, y: 78 },
        { id: 'p4', emoji: '📄', label: 'P–T', x: 35, y: 78, mood: 'happy' },
        { id: 'p5', emoji: '📄', label: 'U–Z', x: 44, y: 78 },
        { id: 'lens', emoji: '🔍', label: '4 pages read', x: 35, y: 62, mood: 'happy' },
        { id: 'q', emoji: '✅', label: 'created >= … AND < …', x: 78, y: 44, big: true, mood: 'happy' },
      ],
    },
  ],
  sayThis: [
    'An index is just a sorted copy of a column, so the only question that matters is whether your predicate matches that order.',
    'Wrapping a column in a function makes the predicate non-sargable: the sorted order no longer answers the question, so you get a scan. Rewrite it as a range.',
    'A scan is not automatically a bug. On a small table, or when you genuinely need most of the rows, a scan is the cheaper plan.',
  ],
};
