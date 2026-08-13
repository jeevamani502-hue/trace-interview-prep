import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarkVisited } from '@/components/MarkVisited';
import { OptionalAnimation, PathCrumb, PathNav } from '@/components/PathNav';
import { LessonSection } from '@/components/lesson/LessonSection';
import { ScenarioSwitcher } from '@/components/trace/ScenarioSwitcher';
import { StoryPlayer } from '@/components/story/StoryPlayer';
import { CText, UIText } from '@/components/ui/Text';
import { ALL_CONCEPTS, conceptById, trackOf } from '@/content/curriculum';
import { writtenLesson } from '@/content/lessons';
import { bundleFor } from '@/content/registry';
import { storiesFor } from '@/content/stories';
import { conceptTa, trackTa } from '@/lib/i18n/localize';
import { navFor } from '@/lib/path';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return ALL_CONCEPTS.map((c) => ({ slug: c.id.split('/') }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = conceptById(slug.join('/'));
  if (!concept) return { title: 'Not found — Trace' };
  return { title: `${concept.title} — Trace`, description: concept.hook };
}

/**
 * A topic, read top to bottom.
 *
 * The written lesson is the page. The animation, when one exists, is a
 * collapsed block underneath — a second way of looking at the same steps for
 * anyone who wants it, and never something you have to operate first.
 */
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
  const written = writtenLesson(conceptId);

  return (
    <main className="mx-auto max-w-2xl px-5 py-8 sm:px-6 sm:py-12">
      <MarkVisited conceptId={conceptId} />
      <PathCrumb
        nav={nav}
        trackName={track?.name}
        trackNameTa={track ? trackTa(track.id)?.name : undefined}
      />

      <header className="mb-8">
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
          className="text-mid mt-3 mb-0 text-[15px] leading-relaxed"
        />
      </header>

      <LessonSection
        written={written}
        stories={stories}
        prompts={concept.prompts}
        promptsTa={ta?.prompts}
      />

      {stories && stories.length > 0 && (
        <OptionalAnimation>
          <StoryPlayer stories={stories} />
        </OptionalAnimation>
      )}

      {bundle && (
        <OptionalAnimation technical>
          <ScenarioSwitcher scenarios={bundle.scenarios} />
        </OptionalAnimation>
      )}

      <PathNav nav={nav} />
    </main>
  );
}
