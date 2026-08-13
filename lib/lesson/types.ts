/**
 * The written lesson: a topic explained as numbered steps you read top to
 * bottom.
 *
 * This is the primary way to learn a concept here. The animation is a second
 * way of looking at the same thing for people who want it — but nothing
 * requires you to press play, choose a mode, or operate anything to understand
 * a topic.
 *
 * A lesson can be written by hand (see content/lessons) or derived from an
 * animation, because a story already contains exactly these parts: an ordered
 * set of titled beats, plain-language explanation, and the interview answers.
 */

export interface LessonStep {
  title: string;
  /** One or two plain sentences. No jargon that has not been introduced. */
  body: string;
  /** A short, real C# snippet. Under about ten lines — it is an illustration. */
  code?: string;
  /** The terminology, attached to something the reader now understands. */
  note?: string;
}

export interface LessonQA {
  q: string;
  a: string;
}

export interface Lesson {
  conceptId: string;
  /** The whole topic in one sentence, shown before anything else. */
  oneLine: string;
  steps: LessonStep[];
  /** Two or three short things to carry into the room. */
  remember: string[];
  /** Paired questions and answers, when the lesson was written by hand. */
  qa?: LessonQA[];
  /** True when this was generated from an animation rather than written. */
  derived?: boolean;
}
