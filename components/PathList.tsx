'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Audience } from '@/content/curriculum';
import { useLocale } from '@/lib/i18n/core';
import { useUI } from '@/components/ui/Text';
import { readVisited } from '@/lib/progress';

export interface PathItem {
  id: string;
  title: string;
  titleTa?: string;
  hook: string;
  track: string;
  analogy?: string;
  analogyTa?: string;
}

/**
 * The numbered path. Ticks come from localStorage after mount, so the server
 * and the first client render agree and hydration stays quiet.
 */
export function PathList({ items, level }: { items: PathItem[]; level: Audience }) {
  const [visited, setVisited] = useState<string[]>([]);
  const locale = useLocale();
  const t = useUI();
  useEffect(() => setVisited(readVisited()), []);

  const nextUp = items.find((i) => !visited.includes(i.id));

  return (
    <ol className="m-0 list-none space-y-2 p-0">
      {items.map((item, n) => {
        const done = visited.includes(item.id);
        const isNext = nextUp?.id === item.id;
        const title = locale === 'ta' && item.titleTa ? item.titleTa : item.title;
        const analogy = locale === 'ta' && item.analogyTa ? item.analogyTa : item.analogy;

        return (
          <li key={item.id}>
            <Link
              href={`/learn/${item.id}?level=${level}`}
              className={`card card-hover flex items-center gap-4 px-4 py-3.5 no-underline ${
                isNext ? 'border-accent/60' : ''
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
                  done
                    ? 'bg-tealwash text-teal'
                    : isNext
                      ? 'bg-accent text-ground'
                      : 'bg-surface2 text-faint'
                }`}
              >
                {done ? '✓' : n + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="text-ink block text-[14.5px] font-semibold">{title}</span>
                <span className="text-mid mt-0.5 block text-[12.5px] leading-snug">
                  {analogy ? (
                    <>
                      <span className="text-faint">{t('pathExplainedAs')}</span> {analogy}
                    </>
                  ) : (
                    item.hook
                  )}
                </span>
              </span>
              {isNext && (
                <span className="bg-accentwash text-accent shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium">
                  {t('pathStartHere')}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
