'use client';

import { useEffect, useMemo, useState } from 'react';

export interface DrillCard {
  q: string;
  a: string;
  topic: string;
}

const KEY = 'trace:drill';

type Marks = Record<string, 'known' | 'shaky'>;

function readMarks(): Marks {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? '{}') as Marks;
  } catch {
    return {};
  }
}

/**
 * The part that actually gets you through the interview: saying the answer.
 *
 * Reading an answer and being able to produce one are different skills, and
 * only the second is tested in the room. So the question comes first, alone —
 * you answer out loud, then reveal and mark yourself honestly. What you mark
 * shaky comes back; what you know drops out until you reset.
 */
export function Drill({ cards, title }: { cards: DrillCard[]; title?: string }) {
  const [marks, setMarks] = useState<Marks>({});
  const [loaded, setLoaded] = useState(false);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setMarks(readMarks());
    setLoaded(true);
  }, []);

  // Shaky answers come back before untouched ones; known ones drop to the end.
  const queue = useMemo(() => {
    if (!loaded) return cards;
    const rank = (c: DrillCard) => (marks[c.q] === 'shaky' ? 0 : marks[c.q] === 'known' ? 2 : 1);
    return [...cards].sort((a, b) => rank(a) - rank(b));
    // Re-sorting on every mark would move the card out from under you.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, loaded]);

  function mark(value: 'known' | 'shaky') {
    const card = queue[i];
    const next = { ...marks, [card.q]: value };
    setMarks(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Progress ticks are not worth throwing over.
    }
    setRevealed(false);
    setI((n) => (n + 1) % queue.length);
  }

  if (!loaded || queue.length === 0) return null;

  const card = queue[i];
  const known = queue.filter((c) => marks[c.q] === 'known').length;
  const shaky = queue.filter((c) => marks[c.q] === 'shaky').length;

  return (
    <section className="card overflow-hidden">
      <div className="border-linesoft flex flex-wrap items-center gap-3 border-b px-5 py-3">
        <h2 className="text-ink m-0 text-[15px] font-semibold">{title ?? 'Practice'}</h2>
        <span className="text-faint ml-auto text-[12px]">
          <span className="text-teal">{known} solid</span> ·{' '}
          <span className="text-accent">{shaky} shaky</span> · {queue.length} total
        </span>
      </div>

      <div className="px-5 py-6">
        <p className="text-faint m-0 mb-2 text-[11px] font-semibold tracking-wide uppercase">
          {card.topic}
        </p>
        <p className="text-ink m-0 text-[19px] leading-snug font-semibold">{card.q}</p>

        {!revealed ? (
          <>
            <p className="text-faint mt-4 mb-4 text-[13px]">
              Answer it out loud first — that is the bit the interview tests.
            </p>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn-primary cursor-pointer rounded-full px-5 py-2.5 text-[13.5px]"
            >
              Show the answer
            </button>
          </>
        ) : (
          <>
            <p className="border-teal bg-tealwash text-ink mt-4 mb-5 rounded-r-xl border-l-2 px-4 py-3 text-[14.5px] leading-relaxed">
              {card.a}
            </p>
            <p className="text-faint mt-0 mb-3 text-[13px]">How close were you?</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => mark('known')}
                className="border-teal text-teal hover:bg-tealwash cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-colors"
              >
                ✓ I had that
              </button>
              <button
                type="button"
                onClick={() => mark('shaky')}
                className="border-accent text-accent hover:bg-accentwash cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-colors"
              >
                ↻ Ask me again
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
