import type { Metadata } from 'next';
import Link from 'next/link';
import { Generator } from '@/components/generate/Generator';

export const metadata: Metadata = {
  title: 'Add a subject — Trace',
  description: 'Type any subject and get the full interview syllabus, level by level.',
};

export default function CreatePage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 sm:px-6 sm:py-14">
      <nav className="text-faint mb-6 text-[12px]">
        <Link href="/" className="hover:text-accent no-underline">
          home
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-ink m-0 text-[30px] leading-tight sm:text-[36px]">
          Add any subject
        </h1>
        <p className="text-mid mt-3 mb-0 max-w-xl text-[15px] leading-relaxed">
          Type a name — Angular, React, Node, System Design, anything — and it builds the whole
          interview syllabus: four levels, the topics that actually get asked, and a simple
          step-by-step lesson for each one, written when you open it.
        </p>
      </header>

      <Generator />
    </main>
  );
}
