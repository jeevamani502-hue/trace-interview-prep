import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PathList, type PathItem } from '@/components/PathList';
import { AUDIENCE, isAudience, trackOf, type Audience } from '@/content/curriculum';
import { storiesFor } from '@/content/stories';
import { comingSoon, readyPath } from '@/lib/path';

interface PageProps {
  params: Promise<{ level: string }>;
}

export function generateStaticParams() {
  return [{ level: 'fresher' }, { level: 'experienced' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { level } = await params;
  if (!isAudience(level)) return { title: 'Not found — Trace' };
  return {
    title: `${AUDIENCE[level].name} path — Trace`,
    description: AUDIENCE[level].blurb,
  };
}

function toItem(id: string, title: string, hook: string): PathItem {
  return {
    id,
    title,
    hook,
    track: trackOf(id)?.name ?? '',
    analogy: storiesFor(id)?.[0]?.analogy,
  };
}

export default async function PathPage({ params }: PageProps) {
  const { level } = await params;
  if (!isAudience(level)) notFound();

  const audience: Audience = level;
  const ready = readyPath(audience);
  const later = comingSoon(audience);
  const other: Audience = audience === 'fresher' ? 'experienced' : 'fresher';

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <nav className="text-faint mb-5 font-mono text-[11px]">
        <Link href="/" className="hover:text-accent no-underline">
          home
        </Link>
        <span> / {AUDIENCE[audience].name.toLowerCase()}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-ink m-0 font-serif text-[28px] leading-tight font-normal">
          {AUDIENCE[audience].emoji} Your {AUDIENCE[audience].name.toLowerCase()} path
        </h1>
        <p className="text-mid mt-2 mb-0 max-w-2xl font-sans text-[14px] leading-relaxed">
          {AUDIENCE[audience].blurb} Work down the list in order — each one builds on the way of
          thinking from the last.
        </p>
        <p className="text-faint mt-3 font-mono text-[11.5px]">
          {ready.length} ready ·{' '}
          <Link href={`/path/${other}`} className="hover:text-accent underline-offset-2">
            switch to the {AUDIENCE[other].name.toLowerCase()} path
          </Link>
        </p>
      </header>

      <PathList
        level={audience}
        items={ready.map((c) => toItem(c.id, c.title, c.hook))}
      />

      {later.length > 0 && (
        <section className="mt-10">
          <h2 className="text-faint m-0 mb-2 font-mono text-[10px] tracking-[0.12em] uppercase">
            Also planned for this path
          </h2>
          <ul className="m-0 list-none p-0">
            {later.map((c) => (
              <li
                key={c.id}
                className="border-linesoft text-faint flex items-baseline gap-3 border-b py-2 font-sans text-[13px]"
              >
                <span className="min-w-0 flex-1">{c.title}</span>
                <span className="shrink-0 font-mono text-[10px] tracking-wider uppercase">
                  {trackOf(c.id)?.name}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
