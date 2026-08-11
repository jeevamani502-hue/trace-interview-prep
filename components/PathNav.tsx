'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { isAudience, type Audience } from '@/content/curriculum';
import type { ConceptNav } from '@/lib/path';
import { readLevel } from '@/lib/progress';

/**
 * Which path the reader is on, resolved in the browser.
 *
 * The page itself is a static file and cannot read ?level=, so both of these
 * read it after mount — falling back to the level stored when they chose one,
 * and to plain track order for anyone who arrived by link.
 */
function useLevel(): Audience | null {
  const [level, setLevel] = useState<Audience | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('level');
    setLevel(q && isAudience(q) ? q : readLevel());
  }, []);
  return level;
}

export function PathCrumb({ nav, trackName }: { nav: ConceptNav; trackName?: string }) {
  const level = useLevel();
  const pos = level ? nav[level] : null;

  return (
    <nav className="text-faint mb-5 flex flex-wrap items-center gap-x-2 font-mono text-[11px]">
      <Link href={level ? `/path/${level}` : '/'} className="hover:text-accent no-underline">
        {level ? 'your path' : 'home'}
      </Link>
      {trackName && <span>/ {trackName}</span>}
      {pos && pos.index >= 0 && (
        <span className="text-accent ml-auto">
          {pos.index + 1} of {pos.total}
        </span>
      )}
    </nav>
  );
}

export function PathNav({ nav }: { nav: ConceptNav }) {
  const level = useLevel();
  const chosen = level ? nav[level] : nav.track;
  const suffix = level ? `?level=${level}` : '';
  const { prev, next } = chosen;

  return (
    <nav className="border-linesoft mt-10 flex flex-wrap gap-4 border-t pt-4 font-sans text-[13px]">
      {prev && (
        <Link href={`/learn/${prev.id}${suffix}`} className="text-mid hover:text-accent no-underline">
          ← {prev.title}
        </Link>
      )}
      {next ? (
        <Link
          href={`/learn/${next.id}${suffix}`}
          className="border-accent bg-accent text-ground ml-auto rounded-sm border px-3 py-1.5 font-semibold no-underline hover:opacity-90"
        >
          Next: {next.title} →
        </Link>
      ) : (
        level && (
          <Link
            href={`/path/${level}`}
            className="border-line text-mid hover:border-accent hover:text-accent ml-auto rounded-sm border px-3 py-1.5 no-underline"
          >
            Back to your path
          </Link>
        )
      )}
    </nav>
  );
}

/**
 * The code trace, collapsed by default and opened for readers who said they
 * are experienced. Static HTML cannot know that, so it opens after mount.
 */
export function AdvancedSection({ children }: { children: React.ReactNode }) {
  const level = useLevel();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (level === 'experienced') setOpen(true);
  }, [level]);

  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="border-line bg-surface mt-8 rounded-md border"
    >
      <summary className="text-mid hover:text-accent cursor-pointer px-4 py-3 font-sans text-[13.5px]">
        Show the technical version — real code, threads, step by step
      </summary>
      <div className="px-4 pb-4">
        <p className="text-faint mt-0 mb-3 font-sans text-[12.5px]">
          Same story, no analogy. This is the level of detail an interviewer digs into once your
          first answer lands.
        </p>
        {children}
      </div>
    </details>
  );
}
