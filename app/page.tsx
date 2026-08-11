import Link from 'next/link';
import { LevelPicker } from '@/components/LevelPicker';
import { TRACKS, type Audience } from '@/content/curriculum';
import { isReady, readyPath } from '@/lib/path';

export default function HomePage() {
  const counts: Record<Audience, number> = {
    fresher: readyPath('fresher').length,
    experienced: readyPath('experienced').length,
  };
  const csharp = TRACKS.find((t) => t.id === 'csharp');
  const csharpReady = csharp?.concepts.filter((c) => isReady(c.id)).length ?? 0;

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <p className="text-accent font-mono text-[11px] tracking-[0.16em] uppercase">
        Interview preparation
      </p>
      <h1 className="text-ink mt-3 mb-4 font-serif text-[34px] leading-[1.15] font-normal">
        Understand it as a story first. Then say it like an engineer.
      </h1>
      <p className="text-mid m-0 font-sans text-[15px] leading-relaxed">
        Every concept here is a small cartoon you step through — a restaurant, a phone book, a
        kitchen with one knife. Once the picture makes sense, you get the exact words to use in the
        interview, and the real code underneath if you want it.
      </p>

      <h2 className="text-ink mt-10 mb-4 font-serif text-[19px] font-normal">
        Where are you right now?
      </h2>
      <LevelPicker counts={counts} />

      {csharp && (
        <Link
          href="/track/csharp"
          className="border-accent bg-surface hover:bg-surface2 mt-4 block rounded-md border p-5 no-underline transition-colors"
        >
          <span className="text-accent font-mono text-[10px] tracking-[0.14em] uppercase">
            In depth right now
          </span>
          <span className="text-ink mt-1.5 block font-serif text-[20px]">
            C# — the whole ladder, beginner to expert
          </span>
          <span className="text-mid mt-1 block font-sans text-[13px] leading-relaxed">
            What a variable actually holds, all the way to allocation-free parsing. {csharpReady} of{' '}
            {csharp.concepts.length} concepts have their cartoon; the rest are on the map. →
          </span>
        </Link>
      )}

      <ol className="text-mid m-0 mt-10 list-none p-0 font-sans text-[13.5px] leading-relaxed">
        {[
          'Pick fresher or experienced — that decides the order you meet things in.',
          'Work down the path. Each concept is one cartoon, five to eight steps, arrow keys to move.',
          'Read the "say this" lines at the bottom. That is the interview answer, in sentences.',
        ].map((line, i) => (
          <li key={line} className="border-linesoft flex gap-3 border-b py-2.5">
            <span className="text-accent shrink-0 font-mono text-[12px]">{i + 1}</span>
            {line}
          </li>
        ))}
      </ol>
    </main>
  );
}
