'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Audience } from '@/content/curriculum';
import { readVisited } from '@/lib/progress';

export interface PathItem {
  id: string;
  title: string;
  hook: string;
  track: string;
  analogy?: string;
}

/**
 * The numbered path. Ticks come from localStorage after mount, so the server
 * and the first client render agree and hydration stays quiet.
 */
export function PathList({ items, level }: { items: PathItem[]; level: Audience }) {
  const [visited, setVisited] = useState<string[]>([]);
  useEffect(() => setVisited(readVisited()), []);

  const nextUp = items.find((i) => !visited.includes(i.id));

  return (
    <ol className="m-0 list-none p-0">
      {items.map((item, n) => {
        const done = visited.includes(item.id);
        const isNext = nextUp?.id === item.id;
        return (
          <li key={item.id}>
            <Link
              href={`/learn/${item.id}?level=${level}`}
              className={`border-linesoft hover:bg-surface flex items-center gap-4 border-b px-2 py-3.5 no-underline transition-colors ${
                isNext ? 'bg-surface' : ''
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] ${
                  done
                    ? 'border-teal text-teal'
                    : isNext
                      ? 'border-accent text-accent'
                      : 'border-line text-faint'
                }`}
              >
                {done ? '✓' : n + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="text-ink block font-sans text-[14.5px] font-semibold">
                  {item.title}
                </span>
                <span className="text-mid mt-0.5 block font-sans text-[12.5px] leading-snug">
                  {item.analogy ? (
                    <>
                      <span className="text-faint">Explained as</span> {item.analogy}
                    </>
                  ) : (
                    item.hook
                  )}
                </span>
              </span>
              <span className="text-faint hidden shrink-0 font-mono text-[10px] tracking-wider uppercase sm:block">
                {item.track}
              </span>
              {isNext && (
                <span className="border-accent text-accent shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                  start here
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
