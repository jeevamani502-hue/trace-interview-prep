import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  LEVEL_BLURB,
  LEVEL_LABEL,
  LEVEL_ORDER,
  TRACKS,
  type Concept,
  type Level,
} from '@/content/curriculum';
import { storiesFor } from '@/content/stories';
import { isReady } from '@/lib/path';

interface PageProps {
  params: Promise<{ track: string }>;
}

export function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { track } = await params;
  const found = TRACKS.find((t) => t.id === track);
  if (!found) return { title: 'Not found — Trace' };
  return {
    title: `${found.name} — beginner to expert — Trace`,
    description: found.blurb,
  };
}

/**
 * One track as a ladder: every rung, in order, with what is ready to learn now
 * and what is still on the map. This is the "beginner to expert" view of a
 * language, as opposed to the mixed-track guided path.
 */
export default async function TrackPage({ params }: PageProps) {
  const { track: trackId } = await params;
  const track = TRACKS.find((t) => t.id === trackId);
  if (!track) notFound();

  const ready = track.concepts.filter((c) => isReady(c.id));

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <nav className="text-faint mb-5 font-mono text-[11px]">
        <Link href="/" className="hover:text-accent no-underline">
          home
        </Link>
        <span> / {track.name}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-ink m-0 font-serif text-[30px] leading-tight font-normal">
          {track.name} — beginner to expert
        </h1>
        <p className="text-mid mt-2 mb-0 max-w-2xl font-sans text-[14px] leading-relaxed">
          {track.blurb}
        </p>
        <p className="text-faint mt-3 font-mono text-[11.5px]">
          {ready.length} of {track.concepts.length} ready · four rungs
        </p>
      </header>

      <div className="flex flex-col gap-9">
        {LEVEL_ORDER.map((level, rung) => {
          const concepts = track.concepts.filter((c) => c.level === level);
          if (concepts.length === 0) return null;
          return (
            <section key={level}>
              <div className="border-line flex flex-wrap items-baseline gap-x-3 border-b pb-2">
                <span className="border-accent text-accent flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[11px]">
                  {rung + 1}
                </span>
                <h2 className="text-ink m-0 font-serif text-[20px] font-normal">
                  {LEVEL_LABEL[level]}
                </h2>
                <p className="text-faint m-0 font-mono text-[11px]">
                  {concepts.filter((c) => isReady(c.id)).length}/{concepts.length}
                </p>
                <p className="text-mid m-0 ml-auto max-w-md font-sans text-[12.5px]">
                  {LEVEL_BLURB[level]}
                </p>
              </div>
              <ul className="m-0 list-none p-0">
                {concepts.map((c) => (
                  <li key={c.id}>
                    <ConceptRow concept={c} level={level} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}

function ConceptRow({ concept, level }: { concept: Concept; level: Level }) {
  const ready = isReady(concept.id);
  const analogy = storiesFor(concept.id)?.[0]?.analogy;
  // A track page is a reference view, so link into whichever path fits the rung.
  const audience = level === 'beginner' ? 'fresher' : 'experienced';

  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className={`block font-sans text-[14px] font-semibold ${ready ? 'text-ink' : 'text-mid'}`}>
          {concept.title}
        </span>
        <span className="text-mid mt-0.5 block font-sans text-[12.5px] leading-snug">
          {analogy ? (
            <>
              <span className="text-faint">Explained as</span> {analogy}
            </>
          ) : (
            concept.hook
          )}
        </span>
      </span>
      <span
        className={`shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${
          ready ? 'border-accent text-accent' : 'border-linesoft text-faint'
        }`}
      >
        {ready ? 'ready' : 'planned'}
      </span>
    </>
  );

  const shared = 'border-linesoft flex items-center gap-4 border-b py-3 no-underline';

  return ready ? (
    <Link href={`/learn/${concept.id}?level=${audience}`} className={`${shared} hover:bg-surface`}>
      {body}
    </Link>
  ) : (
    <div className={`${shared} opacity-60`} aria-disabled="true">
      {body}
    </div>
  );
}
