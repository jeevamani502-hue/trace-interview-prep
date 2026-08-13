import Link from 'next/link';
import { LevelPicker } from '@/components/LevelPicker';
import { UIText } from '@/components/ui/Text';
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
    <main className="mx-auto max-w-3xl px-5 py-14 sm:px-6 sm:py-20">
      <span className="border-line bg-surface text-accent inline-block rounded-full border px-3 py-1 text-[11.5px] font-medium">
        <UIText k="homeEyebrow" />
      </span>

      <UIText
        k="homeTitle"
        as="h1"
        className="text-ink mt-5 mb-4 text-[34px] leading-[1.12] sm:text-[44px]"
      />
      <UIText k="homeLead" as="p" className="text-mid m-0 max-w-2xl text-[15.5px] leading-relaxed" />

      <UIText k="homeWhere" as="h2" className="text-ink mt-12 mb-4 text-[20px]" />
      <LevelPicker counts={counts} />

      {csharp && (
        <Link
          href="/track/csharp"
          className="card card-hover mt-4 block overflow-hidden p-5 no-underline sm:p-6"
        >
          <span className="text-accent text-[11px] font-semibold tracking-wide">
            <UIText k="homeInDepth" />
          </span>
          <UIText k="homeCsharpTitle" as="h3" className="text-ink mt-2 mb-1.5 text-[21px]" />
          <UIText k="homeCsharpBody" as="p" className="text-mid m-0 text-[13.5px] leading-relaxed" />
          <span className="text-faint mt-3 block text-[12px]">
            {csharpReady} / {csharp.concepts.length} →
          </span>
        </Link>
      )}

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/practice" className="card card-hover block p-5 no-underline">
          <span className="mb-3 block text-[26px]">🎤</span>
          <UIText k="homePracticeTitle" as="h3" className="text-ink mt-0 mb-1.5 text-[18px]" />
          <UIText k="homePracticeBody" as="p" className="text-mid m-0 text-[13px] leading-relaxed" />
        </Link>
        <Link href="/create" className="card card-hover block p-5 no-underline">
          <span className="mb-3 block text-[26px]">✨</span>
          <UIText k="homeAddTitle" as="h3" className="text-ink mt-0 mb-1.5 text-[18px]" />
          <UIText k="homeAddBody" as="p" className="text-mid m-0 text-[13px] leading-relaxed" />
        </Link>
      </div>

      <ol className="m-0 mt-12 list-none space-y-3 p-0">
        {(['homeHow1', 'homeHow2', 'homeHow3'] as const).map((k, i) => (
          <li key={k} className="flex gap-3.5">
            <span className="border-accent text-accent mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold">
              {i + 1}
            </span>
            <UIText k={k} as="span" className="text-mid text-[14px] leading-relaxed" />
          </li>
        ))}
      </ol>
    </main>
  );
}
