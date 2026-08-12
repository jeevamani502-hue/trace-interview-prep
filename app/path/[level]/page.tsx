import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PathList, type PathItem } from '@/components/PathList';
import { CText, UIText } from '@/components/ui/Text';
import { AUDIENCE, isAudience, trackOf, type Audience } from '@/content/curriculum';
import { storiesFor } from '@/content/stories';
import { TA_STORIES } from '@/content/i18n/ta-stories';
import { audienceTa, conceptTa } from '@/lib/i18n/localize';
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
  return { title: `${AUDIENCE[level].name} path — Trace`, description: AUDIENCE[level].blurb };
}

function toItem(id: string, title: string, hook: string): PathItem {
  const story = storiesFor(id)?.[0];
  const ta = conceptTa(id);
  return {
    id,
    title,
    titleTa: ta?.title,
    hook: ta?.hook ?? hook,
    track: trackOf(id)?.name ?? '',
    analogy: story?.analogy,
    analogyTa: story ? TA_STORIES[`${id}#${story.key}`]?.analogy : undefined,
  };
}

export default async function PathPage({ params }: PageProps) {
  const { level } = await params;
  if (!isAudience(level)) notFound();

  const audience: Audience = level;
  const ready = readyPath(audience);
  const later = comingSoon(audience);
  const other: Audience = audience === 'fresher' ? 'experienced' : 'fresher';
  const ta = audienceTa(audience);
  const otherTa = audienceTa(other);

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
      <nav className="text-faint mb-6 text-[12px]">
        <Link href="/" className="hover:text-accent no-underline">
          <UIText k="crumbHome" />
        </Link>
      </nav>

      <header className="mb-8">
        <span className="mb-3 block text-[34px]">{AUDIENCE[audience].emoji}</span>
        <h1 className="text-ink m-0 text-[30px] leading-tight">
          <UIText
            k="pathYours"
            vars={{ level: (ta?.name ?? AUDIENCE[audience].name).toLowerCase() }}
          />
        </h1>
        <CText
          en={`${AUDIENCE[audience].blurb}`}
          ta={ta?.blurb}
          as="p"
          className="text-mid mt-2.5 mb-0 max-w-2xl text-[14.5px] leading-relaxed"
        />
        <UIText k="pathLead" as="p" className="text-faint mt-1.5 mb-0 max-w-2xl text-[13px]" />
        <p className="text-faint mt-4 text-[12.5px]">
          {ready.length} <UIText k="pathReady" /> ·{' '}
          <Link href={`/path/${other}`} className="text-accent no-underline hover:underline">
            <UIText
              k="pathSwitch"
              vars={{ other: (otherTa?.name ?? AUDIENCE[other].name).toLowerCase() }}
            />
          </Link>
        </p>
      </header>

      <PathList level={audience} items={ready.map((c) => toItem(c.id, c.title, c.hook))} />

      {later.length > 0 && (
        <section className="mt-10">
          <UIText
            k="pathAlsoPlanned"
            as="h2"
            className="text-faint m-0 mb-3 text-[11px] font-semibold tracking-wide uppercase"
          />
          <ul className="m-0 list-none space-y-1.5 p-0">
            {later.map((c) => (
              <li
                key={c.id}
                className="border-linesoft text-faint flex items-baseline gap-3 rounded-xl border px-4 py-2.5 text-[13px]"
              >
                <CText en={c.title} ta={conceptTa(c.id)?.title} className="min-w-0 flex-1" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
