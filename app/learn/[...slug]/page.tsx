import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarkVisited } from '@/components/MarkVisited';
import { AdvancedSection, PathCrumb, PathNav } from '@/components/PathNav';
import { ScenarioSwitcher } from '@/components/trace/ScenarioSwitcher';
import { StoryPlayer } from '@/components/story/StoryPlayer';
import { CText, UIText } from '@/components/ui/Text';
import { ALL_CONCEPTS, conceptById, trackOf } from '@/content/curriculum';
import { bundleFor } from '@/content/registry';
import { storiesFor } from '@/content/stories';
import { conceptTa, trackTa } from '@/lib/i18n/localize';
import { navFor } from '@/lib/path';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

/** Every concept gets a page, including the ones still on the roadmap. */
export function generateStaticParams() {
  return ALL_CONCEPTS.map((c) => ({ slug: c.id.split('/') }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = conceptById(slug.join('/'));
  if (!concept) return { title: 'Not found — Trace' };
  const analogy = storiesFor(concept.id)?.[0]?.analogy;
  return {
    title: `${concept.title} — Trace`,
    description: analogy ? `Explained as ${analogy}. ${concept.hook}` : concept.hook,
  };
}

export default async function ConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const conceptId = slug.join('/');
  const concept = conceptById(conceptId);
  if (!concept) notFound();

  const track = trackOf(conceptId);
  const stories = storiesFor(conceptId);
  const bundle = bundleFor(conceptId);
  const nav = navFor(conceptId);
  const ta = conceptTa(conceptId);

  return (
    <main className="mx-auto max-w-3xl px-5 py-8 sm:px-6 sm:py-12">
      <MarkVisited conceptId={conceptId} />
      <PathCrumb
        nav={nav}
        trackName={track?.name}
        trackNameTa={track ? trackTa(track.id)?.name : undefined}
      />

      <header className="mb-6">
        <CText
          en={concept.title}
          ta={ta?.title}
          as="h1"
          className="text-ink m-0 text-[28px] leading-tight sm:text-[33px]"
        />
        <CText
          en={concept.hook}
          ta={ta?.hook}
          as="p"
          className="text-mid mt-3 mb-0 text-[14.5px] leading-relaxed"
        />
      </header>

      {stories && stories.length > 0 ? (
        <StoryPlayer stories={stories} />
      ) : (
        <div className="card p-6">
          <UIText k="noStoryTitle" as="p" className="text-accent m-0 text-[12px] font-semibold" />
          <UIText
            k="noStoryBody"
            as="p"
            className="text-mid mt-2 mb-0 max-w-xl text-[13.5px] leading-relaxed"
          />
        </div>
      )}

      {concept.prompts && concept.prompts.length > 0 && (
        <section className="mt-8">
          <UIText
            k="questionsTitle"
            as="h2"
            className="text-faint m-0 mb-3 text-[11px] font-semibold tracking-wide uppercase"
          />
          <ul className="m-0 list-none space-y-2 p-0">
            {concept.prompts.map((p, i) => (
              <li key={p} className="card flex items-start gap-3 px-4 py-3">
                <span className="text-accent mt-0.5 text-[12px] font-semibold">{i + 1}</span>
                <CText
                  en={p}
                  ta={ta?.prompts?.[i]}
                  className="text-ink text-[13.5px] leading-snug"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {bundle && (
        <AdvancedSection>
          <ScenarioSwitcher scenarios={bundle.scenarios} />
        </AdvancedSection>
      )}

      <PathNav nav={nav} />
    </main>
  );
}
