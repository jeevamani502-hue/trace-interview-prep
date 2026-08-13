'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { isAudience, type Audience } from '@/content/curriculum';
import { useLocale } from '@/lib/i18n/core';
import { conceptTa } from '@/lib/i18n/localize';
import { useUI } from '@/components/ui/Text';
import type { ConceptNav } from '@/lib/path';
import { readLevel } from '@/lib/progress';

/**
 * Which path the reader is on, resolved in the browser.
 *
 * The page is a static file and cannot read ?level=, so these read it after
 * mount — falling back to the level stored when they chose one, and to plain
 * track order for anyone who arrived by link.
 */
function useLevel(): Audience | null {
  const [level, setLevel] = useState<Audience | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('level');
    setLevel(q && isAudience(q) ? q : readLevel());
  }, []);
  return level;
}

function useTitle() {
  const locale = useLocale();
  return (id: string, en: string) => {
    const ta = conceptTa(id)?.title;
    return locale === 'ta' && ta ? ta : en;
  };
}

export function PathCrumb({
  nav,
  trackName,
  trackNameTa,
}: {
  nav: ConceptNav;
  trackName?: string;
  trackNameTa?: string;
}) {
  const level = useLevel();
  const locale = useLocale();
  const t = useUI();
  const pos = level ? nav[level] : null;
  const name = locale === 'ta' && trackNameTa ? trackNameTa : trackName;

  return (
    <nav className="text-faint mb-6 flex flex-wrap items-center gap-x-2 text-[12px]">
      <Link href={level ? `/path/${level}` : '/'} className="hover:text-accent no-underline">
        {level ? t('crumbYourPath') : t('crumbHome')}
      </Link>
      {name && <span>· {name}</span>}
      {pos && pos.index >= 0 && (
        <span className="bg-accentwash text-accent ml-auto rounded-full px-2.5 py-0.5 font-medium">
          {pos.index + 1} {t('crumbOf')} {pos.total}
        </span>
      )}
    </nav>
  );
}

export function PathNav({ nav }: { nav: ConceptNav }) {
  const level = useLevel();
  const t = useUI();
  const title = useTitle();
  const chosen = level ? nav[level] : nav.track;
  const suffix = level ? `?level=${level}` : '';
  const { prev, next } = chosen;

  return (
    <nav className="border-linesoft mt-10 flex flex-wrap items-center gap-3 border-t pt-5 text-[13px]">
      {prev && (
        <Link
          href={`/learn/${prev.id}${suffix}`}
          className="btn-ghost rounded-full px-4 py-2 no-underline"
        >
          ← {title(prev.id, prev.title)}
        </Link>
      )}
      {next ? (
        <Link
          href={`/learn/${next.id}${suffix}`}
          className="btn-primary ml-auto rounded-full px-5 py-2.5 no-underline"
        >
          {title(next.id, next.title)} →
        </Link>
      ) : (
        level && (
          <Link href={`/path/${level}`} className="btn-ghost ml-auto rounded-full px-4 py-2 no-underline">
            {t('pathBackTo')}
          </Link>
        )
      )}
    </nav>
  );
}

/**
 * Anything that is not the written lesson: the animation, and the code trace.
 *
 * Collapsed by default for everybody. The lesson above is the page — these are
 * a second way of looking at the same steps, offered rather than imposed.
 */
export function OptionalAnimation({
  children,
  technical = false,
}: {
  children: React.ReactNode;
  technical?: boolean;
}) {
  const t = useUI();
  const [open, setOpen] = useState(false);

  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="card mt-8 overflow-hidden"
    >
      <summary className="text-mid hover:text-accent cursor-pointer px-5 py-4 text-[14px]">
        {open ? '−' : '+'} {technical ? t('technicalTitle') : t('lessonWatch')}
      </summary>
      <div className="px-5 pb-5">
        <p className="text-faint mt-0 mb-4 text-[12.5px]">
          {technical ? t('technicalLead') : t('lessonWatchLead')}
        </p>
        {children}
      </div>
    </details>
  );
}
