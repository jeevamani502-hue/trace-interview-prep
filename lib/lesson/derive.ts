import type { Story } from '@/lib/story/types';
import type { Lesson } from './types';

/**
 * Turn an animation into a written lesson.
 *
 * A story is already an ordered list of titled beats with a plain-language
 * caption and a terminology line, which is exactly the shape of a lesson — so
 * every animated topic gets a readable version for free, in whichever language
 * the story was localised into.
 */
export function lessonFromStory(story: Story): Lesson {
  return {
    conceptId: story.conceptId,
    derived: true,
    // The crispest statement of the idea is the first thing you would say in
    // the interview, so it doubles as the summary.
    oneLine: story.sayThis[0] ?? '',
    steps: story.steps.map((s) => ({
      title: s.title,
      body: s.caption,
      note: s.inCode,
    })),
    remember: story.sayThis,
  };
}
