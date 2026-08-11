'use client';

import { useRouter } from 'next/navigation';
import { AUDIENCE, type Audience } from '@/content/curriculum';
import { writeLevel } from '@/lib/progress';

/**
 * The one decision the app asks for. Everything after this is a straight line.
 */
export function LevelPicker({ counts }: { counts: Record<Audience, number> }) {
  const router = useRouter();

  function choose(level: Audience) {
    writeLevel(level);
    router.push(`/path/${level}`);
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {(Object.keys(AUDIENCE) as Audience[]).map((level) => {
        const a = AUDIENCE[level];
        return (
          <button
            key={level}
            type="button"
            onClick={() => choose(level)}
            className="border-line bg-surface hover:border-accent hover:bg-surface2 group cursor-pointer rounded-md border p-6 text-left transition-colors"
          >
            <span className="block text-[40px] leading-none">{a.emoji}</span>
            <span className="text-ink group-hover:text-accent mt-3 block font-serif text-[22px]">
              {a.name}
            </span>
            <span className="text-mid mt-1.5 block font-sans text-[13px] leading-relaxed">
              {a.blurb}
            </span>
            <span className="text-faint mt-3 block font-mono text-[11px]">
              {counts[level]} concepts ready →
            </span>
          </button>
        );
      })}
    </div>
  );
}
