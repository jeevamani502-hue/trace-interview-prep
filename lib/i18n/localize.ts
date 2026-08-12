import { TA_AUDIENCE, TA_CONCEPTS, TA_LEVELS, TA_TRACKS } from '@/content/i18n/ta';
import { TA_PHRASES, TA_STORIES } from '@/content/i18n/ta-stories';
import type { Story } from '@/lib/story/types';
import type { Locale } from './core';

/**
 * Applies the Tamil overlay to English content.
 *
 * Anything without a translation falls through to English rather than showing a
 * gap, and `translated` tells the UI whether to flag the story as English-only
 * — an honest badge beats a page that is silently half a language.
 */

const phrase = (locale: Locale, text?: string): string | undefined => {
  if (!text) return text;
  if (locale !== 'ta') return text;
  return TA_PHRASES[text] ?? text;
};

export function localizeStory(story: Story, locale: Locale): { story: Story; translated: boolean } {
  if (locale === 'en') return { story, translated: true };

  const t = TA_STORIES[`${story.conceptId}#${story.key}`];
  if (!t) return { story, translated: false };

  return {
    translated: true,
    story: {
      ...story,
      analogy: t.analogy ?? story.analogy,
      label: t.label ?? story.label,
      sayThis: t.sayThis ?? story.sayThis,
      zones: story.zones.map((z) => ({ ...z, label: phrase(locale, z.label) ?? z.label })),
      steps: story.steps.map((step) => {
        const st = t.steps?.[step.id];
        return {
          ...step,
          title: st?.title ?? step.title,
          caption: st?.caption ?? step.caption,
          inCode: st?.inCode ?? step.inCode,
          // Falls back to the Tamil caption rather than the English line, so a
          // played scene never switches language mid-sentence.
          say: st?.say ?? (st?.caption ? undefined : step.say),
          actors: step.actors.map((a) => ({
            ...a,
            label: phrase(locale, a.label),
            says: phrase(locale, a.says),
          })),
          links: step.links?.map((l) => ({ ...l, label: phrase(locale, l.label) })),
        };
      }),
    },
  };
}

/** Tamil strings for a concept, for pages that render its title or hook. */
export function conceptTa(conceptId: string) {
  return TA_CONCEPTS[conceptId];
}

export function trackTa(trackId: string) {
  return TA_TRACKS[trackId];
}

export function levelTa(level: string) {
  return TA_LEVELS[level];
}

export function audienceTa(audience: string) {
  return TA_AUDIENCE[audience];
}
