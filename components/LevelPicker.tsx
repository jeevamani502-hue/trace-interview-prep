'use client';

import { useRouter } from 'next/navigation';
import { AUDIENCE, type Audience } from '@/content/curriculum';
import { audienceTa } from '@/lib/i18n/localize';
import { useLocale } from '@/lib/i18n/core';
import { useUI } from '@/components/ui/Text';
import { writeLevel } from '@/lib/progress';

/** The one decision the app asks for. Everything after this is a straight line. */
export function LevelPicker({ counts }: { counts: Record<Audience, number> }) {
  const router = useRouter();
  const locale = useLocale();
  const t = useUI();

  function choose(level: Audience) {
    writeLevel(level);
    router.push(`/path/${level}`);
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {(Object.keys(AUDIENCE) as Audience[]).map((level) => {
        const a = AUDIENCE[level];
        const ta = audienceTa(level);
        const name = locale === 'ta' && ta?.name ? ta.name : a.name;
        const blurb = locale === 'ta' && ta?.blurb ? ta.blurb : a.blurb;

        return (
          <button
            key={level}
            type="button"
            onClick={() => choose(level)}
            className="card card-hover group cursor-pointer p-6 text-left"
          >
            <span className="from-accent/25 to-accent2/20 mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-[24px]">
              {a.emoji}
            </span>
            <span className="text-ink group-hover:text-accent block text-[20px] font-semibold transition-colors">
              {name}
            </span>
            <span className="text-mid mt-1.5 block text-[13px] leading-relaxed">{blurb}</span>
            <span className="text-faint mt-3 block text-[12px]">
              {counts[level]} {t('conceptsReady')} →
            </span>
          </button>
        );
      })}
    </div>
  );
}
