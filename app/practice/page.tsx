import type { Metadata } from 'next';
import Link from 'next/link';
import { Drill, type DrillCard } from '@/components/practice/Drill';
import { ALL_CONCEPTS } from '@/content/curriculum';
import { writtenLesson } from '@/content/lessons';
import { storiesFor } from '@/content/stories';

export const metadata: Metadata = {
  title: 'Interview practice — Trace',
  description: 'Drill the questions out loud, mark yourself, and see what you still cannot answer.',
};

/**
 * Every interview question in the app, in one drill.
 *
 * Built at compile time from the written lessons, the concept prompts, and the
 * animations' "say this" lines — so a question added anywhere shows up here
 * without a second copy to maintain.
 */
function collectCards(): DrillCard[] {
  const cards: DrillCard[] = [];
  const seen = new Set<string>();

  for (const concept of ALL_CONCEPTS) {
    const lesson = writtenLesson(concept.id);

    for (const pair of lesson?.qa ?? []) {
      if (seen.has(pair.q)) continue;
      seen.add(pair.q);
      cards.push({ q: pair.q, a: pair.a, topic: concept.title });
    }

    // Concepts with an animation carry their questions and their answers
    // separately — pair them up in order so the drill still works.
    const prompts = concept.prompts ?? [];
    const answers = lesson?.remember ?? storiesFor(concept.id)?.[0]?.sayThis ?? [];
    prompts.forEach((q, i) => {
      const a = answers[i] ?? answers[0];
      if (!a || seen.has(q)) return;
      seen.add(q);
      cards.push({ q, a, topic: concept.title });
    });
  }

  return cards;
}

export default function PracticePage() {
  const cards = collectCards();

  return (
    <main className="mx-auto max-w-2xl px-5 py-10 sm:px-6 sm:py-14">
      <nav className="text-faint mb-6 text-[12px]">
        <Link href="/" className="hover:text-accent no-underline">
          home
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-ink m-0 text-[30px] leading-tight sm:text-[36px]">
          Interview practice
        </h1>
        <p className="text-mid mt-3 mb-0 max-w-xl text-[15px] leading-relaxed">
          {cards.length} questions from every topic in the app. The question comes first on its
          own — say your answer out loud, then check it and mark yourself honestly. Anything you
          mark shaky comes back around.
        </p>
      </header>

      <Drill cards={cards} title="Mixed questions" />
    </main>
  );
}
