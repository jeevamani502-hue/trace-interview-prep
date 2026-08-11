import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarkVisited } from '@/components/MarkVisited';
import { AdvancedSection, PathCrumb, PathNav } from '@/components/PathNav';
import { ScenarioSwitcher } from '@/components/trace/ScenarioSwitcher';
import { StoryPlayer } from '@/components/story/StoryPlayer';
import { ALL_CONCEPTS, conceptById, trackOf } from '@/content/curriculum';
import { bundleFor } from '@/content/registry';
import { storiesFor } from '@/content/stories';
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

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <MarkVisited conceptId={conceptId} />
      <PathCrumb nav={nav} trackName={track?.name} />

      <header className="mb-5 max-w-3xl">
        <h1 className="text-ink m-0 font-serif text-[27px] leading-tight font-normal">
          {concept.title}
        </h1>
        <p className="text-mid mt-2 mb-0 font-sans text-[14px] leading-relaxed">{concept.hook}</p>
      </header>

      {stories && stories.length > 0 ? (
        <StoryPlayer stories={stories} />
      ) : (
        <div className="border-line bg-surface rounded-md border p-6">
          <p className="text-accent m-0 font-mono text-[11px] tracking-wider uppercase">
            No cartoon for this one yet
          </p>
          <p className="text-mid mt-2 mb-0 max-w-xl font-sans text-[13.5px] leading-relaxed">
            This concept is on the map but its story has not been drawn yet.
            {bundle ? ' The technical walkthrough below is ready, though.' : ''}
          </p>
        </div>
      )}

      {concept.prompts && concept.prompts.length > 0 && (
        <section className="mt-8">
          <h2 className="text-faint m-0 mb-2 font-mono text-[10px] tracking-[0.12em] uppercase">
            Questions this answers
          </h2>
          <ul className="border-linesoft m-0 list-none border-t p-0">
            {concept.prompts.map((p) => (
              <li key={p} className="border-linesoft text-ink border-b py-2 font-sans text-[13.5px]">
                {p}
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
