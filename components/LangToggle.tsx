'use client';

import { LOCALES, LOCALE_SHORT, useLocale, useSetLocale } from '@/lib/i18n/core';

/** Two languages, so a segmented switch rather than a dropdown. */
export function LangToggle() {
  const locale = useLocale();
  const setLocale = useSetLocale();

  return (
    <div className="bg-surface2 border-line flex gap-0.5 rounded-full border p-0.5">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={l === locale}
          lang={l}
          className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
            l === locale ? 'bg-accent text-ground' : 'text-mid hover:text-accent'
          }`}
        >
          {LOCALE_SHORT[l]}
        </button>
      ))}
    </div>
  );
}
