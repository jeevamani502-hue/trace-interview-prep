/**
 * The content model for the cartoon layer.
 *
 * Deliberately simpler than TraceDoc: a story step is just "here is the whole
 * picture right now", not a set of operations folded over a snapshot. Nothing
 * to reduce, nothing to replay — you can read a step and know exactly what is
 * on screen. Movement comes for free because actors keep their `id` between
 * steps, so React reuses the element and CSS animates it from the old position
 * to the new one.
 */

export type Mood = 'idle' | 'busy' | 'waiting' | 'happy' | 'sad';

/** Drawn people. An actor with a role is rendered as an SVG character. */
export type CharacterRole =
  | 'narrator'
  | 'waiter'
  | 'waitress'
  | 'chef'
  | 'customer'
  | 'customer2'
  | 'customer3'
  | 'clerk'
  | 'cook'
  | 'guest';

export interface SceneActor {
  /** Stable across steps — this is what makes the sprite slide instead of jump. */
  id: string;
  /** Fallback when there is no `character`: props, machines, data. */
  emoji: string;
  /** Draw this actor as a cartoon person rather than an emoji. */
  character?: CharacterRole;
  label?: string;
  /** Percent of the stage, 0–100, measured to the centre of the sprite. */
  x: number;
  y: number;
  /** Speech bubble. Keep it to a few words — it is a cartoon, not a paragraph. */
  says?: string;
  mood?: Mood;
  /** Draw larger: the thing this step is about. */
  big?: boolean;
  /** Accent ring: "look here". At most one or two per step, or it means nothing. */
  focus?: boolean;
}

/**
 * An arrow between two actors.
 *
 * This is what makes memory diagrams possible: a variable on the stack holding
 * an arrow to an object on the heap is the single most useful picture in C#,
 * and it cannot be drawn with sprites alone.
 */
export interface SceneLink {
  from: string;
  to: string;
  /** Short — it is drawn on top of the line. */
  label?: string;
  tone?: 'neutral' | 'good' | 'bad';
  /** Dashed reads as "a reference to", solid as "moves to". */
  dashed?: boolean;
}

export interface Zone {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: 'neutral' | 'warm' | 'cool';
}

export interface StoryStep {
  id: string;
  /** Plain language. No jargon allowed here — this is the headline. */
  title: string;
  /** One or two sentences a non-specialist would understand. */
  caption: string;
  /** The bridge back to the real thing. Jargon is allowed here, and only here. */
  inCode?: string;
  actors: SceneActor[];
  links?: SceneLink[];
  /**
   * Who is talking during this step, as an actor id. Their mouth moves while
   * the line is spoken; with no speaker the narrator delivers it.
   */
  speaker?: string;
  /**
   * What is said out loud. Defaults to the caption — set it when the scene
   * works better as dialogue than as narration.
   */
  say?: string;
}

export interface Story {
  conceptId: string;
  /** URL-safe; written to ?v= so a branch of the comparison is linkable. */
  key: string;
  /** Shown on the tab when a concept has more than one story. */
  label: string;
  /** The framing device: "A restaurant with one waiter". */
  analogy: string;
  zones: Zone[];
  steps: StoryStep[];
  /** Word-for-word answers. This is what the app is actually for. */
  sayThis: string[];
}
