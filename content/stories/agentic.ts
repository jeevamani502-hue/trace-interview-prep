import type { Story } from '@/lib/story/types';

export const agentLoopStory: Story = {
  conceptId: 'agentic/loop/tool-calling',
  key: 'detective',
  label: 'The detective',
  analogy: 'a detective with a pinboard and a telephone',
  zones: [
    { id: 'office', label: "The detective's office", x: 2, y: 13, w: 52, h: 76 },
    { id: 'experts', label: 'Specialists (your tools)', x: 60, y: 13, w: 38, h: 76, tone: 'cool' },
  ],
  steps: [
    {
      id: 'case',
      title: 'A case lands on the desk',
      caption:
        'One question: "did order 42 ship late, and why?" The detective knows nothing else about the world.',
      inCode: 'The user message goes into the message list. That list is the only thing the model can see.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'The model', x: 18, y: 46, mood: 'busy' },
        { id: 'board', emoji: '📋', label: 'Pinboard: 1 note', x: 40, y: 46, big: true },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 78, y: 34 },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 78, y: 66 },
      ],
    },
    {
      id: 'call',
      title: 'He cannot look anything up himself, so he phones a specialist',
      caption:
        'He does not open the database. He asks for exactly one thing, in a fixed format, and waits for an answer.',
      inCode:
        'The model emits a tool call: a name and a JSON argument object. It cannot execute anything — your code does that.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'The model', x: 18, y: 46 },
        { id: 'board', emoji: '📋', label: 'Pinboard: 1 note', x: 40, y: 46 },
        { id: 'ask', emoji: '📞', label: 'getOrder(42)', x: 60, y: 34, mood: 'busy' },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 82, y: 34, mood: 'busy' },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 82, y: 66 },
      ],
    },
    {
      id: 'pin',
      title: 'The answer gets pinned to the board',
      caption:
        'It does not go into his head — it goes on the wall, next to the original question. The board is his entire memory.',
      inCode:
        'The tool result is appended to the message list as a tool message. Nothing is remembered outside that list.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'The model', x: 18, y: 46 },
        { id: 'board', emoji: '📋', label: 'Pinboard: 3 notes', x: 40, y: 46, big: true },
        { id: 'note', emoji: '📄', label: 'order 42: shipped 3 days late', x: 40, y: 76 },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 82, y: 34 },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 82, y: 66 },
      ],
    },
    {
      id: 'again',
      title: 'He reads the whole board again, from the top',
      caption:
        'Every round he re-reads everything: the question, his own earlier thoughts, and every answer so far. Then he decides what to do next.',
      inCode:
        'The entire message list is sent again on every turn. The model is stateless — the loop is what creates the illusion of memory.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'reading it all again', x: 20, y: 46, mood: 'busy' },
        { id: 'board', emoji: '📋', label: 'Pinboard: 3 notes', x: 42, y: 46, big: true },
        { id: 'ask', emoji: '📞', label: 'getShipments(42)', x: 62, y: 66, mood: 'busy' },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 84, y: 66, mood: 'busy' },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 84, y: 34 },
      ],
    },
    {
      id: 'grows',
      title: 'The board keeps growing, and so does the bill',
      caption:
        'Round five means re-reading everything from rounds one to four. The case gets more expensive with every question he asks.',
      inCode:
        'Each turn re-sends the full history, so tokens, cost and latency grow with the number of steps. This is why tool results should be trimmed before they go on the board.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'The model', x: 18, y: 40 },
        { id: 'board', emoji: '🗒️', label: 'Pinboard: 9 notes', x: 42, y: 46, big: true, mood: 'busy' },
        { id: 'cost', emoji: '💸', label: 'tokens re-sent every turn', x: 42, y: 78 },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 84, y: 34 },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 84, y: 66 },
      ],
    },
    {
      id: 'stop',
      title: 'He has enough, so he stops',
      caption:
        'No more phone calls. He writes the answer. The loop ends because he stopped asking — not because anything told him to.',
      inCode:
        'The loop runs while the model returns tool calls and exits when it returns plain text. In production you also cap the iterations, because "he stopped asking" is not a guarantee.',
      actors: [
        { id: 'det', emoji: '🕵️', label: 'The model', x: 20, y: 46, mood: 'happy' },
        { id: 'board', emoji: '📋', label: 'Pinboard', x: 40, y: 46 },
        { id: 'answer', emoji: '✅', label: 'Final answer', x: 40, y: 76, big: true, mood: 'happy' },
        { id: 'lab', emoji: '🔬', label: 'getOrder()', x: 84, y: 34 },
        { id: 'bank', emoji: '🏦', label: 'getShipments()', x: 84, y: 66 },
      ],
    },
  ],
  sayThis: [
    'An agent is a loop: send the messages, the model either returns text or asks for a tool, you run the tool, append the result, and send everything again.',
    'The model is stateless. The message list is the entire memory, and it is re-sent in full on every turn — which is why cost and latency grow with each step.',
    'The two things that make it production-ready are a hard cap on iterations and trimming what tool results put back into the context.',
  ],
};
