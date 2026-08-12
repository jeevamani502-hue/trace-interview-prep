import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CText, UIText } from '@/components/ui/Text';
import {
  LEVEL_BLURB,
  LEVEL_LABEL,
  LEVEL_ORDER,
  TRACKS,
  type Concept,
  type Level,
} from '@/content/curriculum';
import { storiesFor } from '@/content/stories';
import { TA_STORIES } from '@/content/i18n/ta-stories';
import { conceptTa, levelTa, trackTa } from '@/lib/i18n/localize';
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
  return { title: `${found.name} — beginner to expert — Trace`, description: found.blurb };
}

/**
 * One track as a ladder: every rung in order, with what is ready to learn now
 * and what is still on the map.
 */
export default async function TrackPage({ params }: PageProps) {
  const { track: trackId } = await params;
  const track = TRACKS.find((t) => t.id === trackId);
  if (!track) notFound();

  const ready = track.concepts.filter((c) => isReady(c.id));
  const ta = trackTa(track.id);

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
      <nav className="text-faint mb-6 text-[12px]">
        <Link href="/" className="hover:text-accent no-underline">
          <UIText k="crumbHome" />
        </Link>
      </nav>

      <header className="mb-10">
        <h1 className="text-ink m-0 text-[32px] leading-tight sm:text-[38px]">
          <CText en={track.name} ta={ta?.name} />{' '}
          <span className="grad-text">
            <UIText k="trackBeginnerToExpert" />
          </span>
        </h1>
        <CText
          en={track.blurb}
          ta={ta?.blurb}
          as="p"
          className="text-mid mt-3 mb-0 max-w-2xl text-[14.5px] leading-relaxed"
        />
        <p className="text-faint mt-4 text-[12.5px]">
          <UIText k="trackReadyOf" vars={{ ready: ready.length, total: track.concepts.length }} /> ·{' '}
          <UIText k="trackRungs" />
        </p>
      </header>

      <div className="space-y-10">
        {LEVEL_ORDER.map((level, rung) => {
          const concepts = track.concepts.filter((c) => c.level === level);
          if (concepts.length === 0) return null;
          const lta = levelTa(level);
          return (
            <section key={level}>
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="from-accent to-accent2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-bold text-[#0a0a12]">
                  {rung + 1}
                </span>
                <CText
                  en={LEVEL_LABEL[level]}
                  ta={lta?.label}
                  as="h2"
                  className="text-ink m-0 text-[21px]"
                />
                <span className="bg-surface2 text-faint rounded-full px-2 py-0.5 text-[11px]">
                  {concepts.filter((c) => isReady(c.id)).length}/{concepts.length}
                </span>
                <CText
                  en={LEVEL_BLURB[level]}
                  ta={lta?.blurb}
                  as="p"
                  className="text-mid m-0 w-full text-[12.5px] sm:w-auto sm:flex-1"
                />
              </div>
              <ul className="m-0 list-none space-y-2 p-0">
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
  const story = storiesFor(concept.id)?.[0];
  const ta = conceptTa(concept.id);
  const analogyTa = story ? TA_STORIES[`${concept.id}#${story.key}`]?.analogy : undefined;
  const audience = level === 'beginner' ? 'fresher' : 'experienced';

  const body = (
    <>
      <span className="min-w-0 flex-1">
        <CText
          en={concept.title}
          ta={ta?.title}
          className={`block text-[14px] font-semibold ${ready ? 'text-ink' : 'text-mid'}`}
        />
        {story ? (
          <span className="text-mid mt-0.5 block text-[12.5px] leading-snug">
            <UIText k="pathExplainedAs" className="text-faint" />{' '}
            <CText en={story.analogy} ta={analogyTa} />
          </span>
        ) : (
          <CText
            en={concept.hook}
            ta={ta?.hook}
            className="text-mid mt-0.5 block text-[12.5px] leading-snug"
          />
        )}
      </span>
      <UIText
        k={ready ? 'statusReady' : 'statusPlanned'}
        className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium ${
          ready ? 'bg-accentwash text-accent' : 'bg-surface2 text-faint'
        }`}
      />
    </>
  );

  return ready ? (
    <Link
      href={`/learn/${concept.id}?level=${audience}`}
      className="card card-hover flex items-center gap-4 px-4 py-3.5 no-underline"
    >
      {body}
    </Link>
  ) : (
    <div
      className="border-linesoft flex items-center gap-4 rounded-xl border px-4 py-3.5 opacity-70"
      aria-disabled="true"
    >
      {body}
    </div>
  );
}
