'use client';

import { UIText } from '@/components/ui/Text';
import { useLocale } from '@/lib/i18n/core';
import { localizeStory } from '@/lib/i18n/localize';
import { lessonFromStory } from '@/lib/lesson/derive';
import type { Lesson } from '@/lib/lesson/types';
import type { Story } from '@/lib/story/types';
import { LessonView } from './LessonView';

/**
 * Chooses which lesson to show.
 *
 * A hand-written lesson wins. Otherwise one is derived from the animation,
 * localised first — so a topic with a Tamil animation gets a Tamil lesson for
 * free. Only a topic with neither shows the placeholder.
 */
export function LessonSection({
  written,
  stories,
  prompts,
  promptsTa,
}: {
  written?: Lesson;
  stories?: Story[];
  prompts?: string[];
  promptsTa?: string[];
}) {
  const locale = useLocale();

  let lesson: Lesson | undefined = written;
  if (!lesson && stories && stories.length > 0) {
    lesson = lessonFromStory(localizeStory(stories[0], locale).story);
  }

  if (!lesson) {
    return (
      <div className="card px-5 py-5">
        <UIText k="lessonNotWritten" as="p" className="text-mid m-0 text-[14px] leading-relaxed" />
      </div>
    );
  }

  const localizedPrompts = locale === 'ta' && promptsTa?.length ? promptsTa : prompts;
  return <LessonView lesson={lesson} prompts={localizedPrompts} />;
}
