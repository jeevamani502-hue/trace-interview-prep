/**
 * Content CI for trace documents.
 *
 * The point of the TraceDoc model is that a step is data, which means a step
 * can be wrong in ways TypeScript cannot catch: a highlight pointing past the
 * end of the snippet, a queue pop with nothing queued, a doc pointing at a
 * concept that does not exist. Those are the failures a model-generated trace
 * will produce, so they are checked here and this runs in CI.
 *
 *   npm run validate:traces
 */

import { conceptById } from '../content/curriculum';
import { ALL_DOCS } from '../content/registry';
import { ALL_STORIES } from '../content/stories';
import { sourceLines } from '../lib/trace/reducer';
import type { TraceDoc } from '../lib/trace/types';
import type { Story } from '../lib/story/types';

/** Renderers with an implementation today; others are roadmap lanes. */
const IMPLEMENTED_RENDERERS = new Set(['threads']);

const OP_KINDS = new Set(['thread', 'io', 'machine', 'queue', 'metric', 'highlight', 'log']);

/** Long narration stops being narration and starts being an essay. */
const MAX_NARRATION = 420;

const errors: string[] = [];
const warnings: string[] = [];

function fail(where: string, message: string) {
  errors.push(`${where}: ${message}`);
}

function warn(where: string, message: string) {
  warnings.push(`${where}: ${message}`);
}

function validateDoc(doc: TraceDoc) {
  const lineCount = sourceLines(doc).length;
  const stepIds = new Set<string>();
  let queueDepth = 0;
  let sawHighlight = false;
  let sawMisconception = false;
  const highlighted = new Set<number>();

  if (!conceptById(doc.conceptId)) {
    fail(doc.id, `conceptId "${doc.conceptId}" is not in the curriculum`);
  }
  if (!IMPLEMENTED_RENDERERS.has(doc.renderer)) {
    warn(doc.id, `renderer "${doc.renderer}" has no implementation yet — falls back to threads`);
  }
  if (doc.steps.length < 2) {
    fail(doc.id, 'a trace needs at least two steps to be steppable');
  }
  if (!doc.source.trim()) {
    fail(doc.id, 'source is empty');
  }

  doc.steps.forEach((step, i) => {
    const where = `${doc.id} step ${i + 1} (${step.id})`;

    if (stepIds.has(step.id)) fail(where, `duplicate step id "${step.id}"`);
    stepIds.add(step.id);

    if (!step.title.trim()) fail(where, 'empty title');
    if (!step.narration.trim()) fail(where, 'empty narration');
    if (step.narration.length > MAX_NARRATION) {
      warn(where, `narration is ${step.narration.length} chars (soft limit ${MAX_NARRATION})`);
    }
    if (step.misconception) sawMisconception = true;
    if (step.ops.length === 0) warn(where, 'no ops — the snapshot does not change');

    for (const op of step.ops) {
      if (!OP_KINDS.has(op.op)) {
        fail(where, `unknown op kind "${(op as { op: string }).op}"`);
        continue;
      }
      switch (op.op) {
        case 'highlight': {
          sawHighlight = true;
          if (op.lines.length === 0) warn(where, 'highlight with no lines');
          for (const n of op.lines) {
            if (!Number.isInteger(n) || n < 1 || n > lineCount) {
              fail(where, `highlight line ${n} is outside source (1..${lineCount})`);
            } else {
              highlighted.add(n);
            }
          }
          break;
        }
        case 'queue': {
          if (op.action === 'push') queueDepth += 1;
          else if (op.action === 'clear') queueDepth = 0;
          else if (queueDepth === 0) fail(where, 'queue pop with an empty queue');
          else queueDepth -= 1;
          break;
        }
        case 'io': {
          if (!op.label.trim()) fail(where, `io "${op.id}" has an empty label`);
          break;
        }
        case 'metric': {
          if (!op.key.trim()) fail(where, 'metric with an empty key');
          if (!op.value.trim()) fail(where, `metric "${op.key}" has an empty value`);
          break;
        }
        case 'log': {
          if (!op.text.trim()) fail(where, 'empty log line');
          break;
        }
        case 'thread': {
          if (!op.id.trim()) fail(where, 'thread with an empty id');
          break;
        }
        case 'machine':
          break;
      }
    }
  });

  if (!sawHighlight) warn(doc.id, 'no highlight ops — the code pane never moves');
  if (!sawMisconception) {
    warn(doc.id, 'no step names a misconception — the trace explains but never corrects');
  }
  if (sawHighlight && highlighted.size < Math.ceil(lineCount / 2)) {
    warn(
      doc.id,
      `only ${highlighted.size}/${lineCount} source lines are ever highlighted`,
    );
  }
  if (queueDepth !== 0) {
    warn(doc.id, `queue ends with depth ${queueDepth} — intentional only if it shows a backlog`);
  }
}

/**
 * Words that mean nothing to someone meeting the idea for the first time.
 *
 * A story caption is the plain-language layer; jargon belongs in `inCode`,
 * where it is being deliberately introduced. This check is what stops the
 * cartoon from quietly turning back into documentation.
 */
const JARGON = [
  'thread pool',
  'continuation',
  'state machine',
  'synchronizationcontext',
  'closure',
  'reconciliation',
  'sargable',
  'bytecode',
  'singleton',
  'dependency injection',
  'change detection',
  'idempotent',
  'serialise',
  'serialize',
];

function validateStory(story: Story) {
  const where = `story ${story.conceptId}/${story.key}`;

  if (!conceptById(story.conceptId)) {
    fail(where, `conceptId "${story.conceptId}" is not in the curriculum`);
  }
  if (!story.analogy.trim()) fail(where, 'empty analogy — the framing device is the whole point');
  if (story.steps.length < 3) fail(where, 'a story needs at least three steps');
  if (story.sayThis.length === 0) {
    fail(where, 'no sayThis lines — the interview answer is missing');
  }

  const zoneIds = new Set<string>();
  for (const z of story.zones) {
    if (zoneIds.has(z.id)) fail(where, `duplicate zone id "${z.id}"`);
    zoneIds.add(z.id);
    if (z.x < 0 || z.y < 0 || z.x + z.w > 100 || z.y + z.h > 100) {
      fail(where, `zone "${z.id}" runs off the stage`);
    }
  }

  const stepIds = new Set<string>();
  story.steps.forEach((step, i) => {
    const at = `${where} step ${i + 1} (${step.id})`;
    let focusCount = 0;
    if (stepIds.has(step.id)) fail(at, `duplicate step id "${step.id}"`);
    stepIds.add(step.id);

    if (!step.title.trim()) fail(at, 'empty title');
    if (!step.caption.trim()) fail(at, 'empty caption');
    if (step.actors.length === 0) fail(at, 'no actors — the stage is empty');

    const hit = JARGON.find((w) => step.caption.toLowerCase().includes(w));
    if (hit) warn(at, `caption uses jargon ("${hit}") — that belongs in the "in code" line`);

    const actorIds = new Set<string>();
    for (const a of step.actors) {
      if (actorIds.has(a.id)) fail(at, `duplicate actor id "${a.id}" in the same step`);
      actorIds.add(a.id);
      if (a.focus) focusCount += 1;
      // 4/96 rather than 0/100: sprites are centred on their point and have a label.
      if (a.x < 4 || a.x > 96 || a.y < 4 || a.y > 92) {
        fail(at, `actor "${a.id}" at (${a.x}, ${a.y}) is outside the safe area`);
      }
      if (a.says && a.says.length > 40) {
        warn(at, `actor "${a.id}" says ${a.says.length} chars — speech bubbles should be short`);
      }
    }

    // A speaker who is not on stage means nobody's mouth moves while the line
    // is read out — the scene silently loses its point.
    if (step.speaker && !actorIds.has(step.speaker)) {
      fail(at, `speaker "${step.speaker}" is not an actor in this step`);
    }
    if (step.say && step.say.length > 320) {
      warn(at, `spoken line is ${step.say.length} chars — long to listen to in one breath`);
    }

    // An arrow to an actor that is not on stage would silently not be drawn.
    for (const link of step.links ?? []) {
      if (!actorIds.has(link.from)) fail(at, `link from unknown actor "${link.from}"`);
      if (!actorIds.has(link.to)) fail(at, `link to unknown actor "${link.to}"`);
      if (link.from === link.to) fail(at, `link from "${link.from}" to itself`);
      if (link.label && link.label.length > 26) {
        warn(at, `link label "${link.label}" is long — it is drawn on top of the line`);
      }
    }

    // "Look here" only works if it is rare.
    if (focusCount > 2) warn(at, `${focusCount} actors are focused — the ring stops meaning anything`);
  });

  // An actor that never moves and never changes is scenery; more than a few
  // suggests the step list is not actually animating anything.
  const moved = new Set<string>();
  for (let i = 1; i < story.steps.length; i++) {
    for (const a of story.steps[i].actors) {
      const before = story.steps[i - 1].actors.find((p) => p.id === a.id);
      if (before && (before.x !== a.x || before.y !== a.y)) moved.add(a.id);
    }
  }
  if (moved.size === 0) warn(where, 'nothing ever moves between steps — it is a slideshow');
}

function main() {
  const ids = new Set<string>();
  for (const doc of ALL_DOCS) {
    if (ids.has(doc.id)) fail(doc.id, 'duplicate document id');
    ids.add(doc.id);
    validateDoc(doc);
  }

  const storyKeys = new Set<string>();
  for (const story of ALL_STORIES) {
    const key = `${story.conceptId}/${story.key}`;
    if (storyKeys.has(key)) fail(key, 'duplicate story key for this concept');
    storyKeys.add(key);
    validateStory(story);
  }

  const steps = ALL_DOCS.reduce((n, d) => n + d.steps.length, 0);
  const storySteps = ALL_STORIES.reduce((n, s) => n + s.steps.length, 0);
  console.log(
    `checked ${ALL_STORIES.length} stories / ${storySteps} steps` +
      ` and ${ALL_DOCS.length} code traces / ${steps} steps`,
  );

  for (const w of warnings) console.log(`  warn  ${w}`);
  for (const e of errors) console.error(`  FAIL  ${e}`);

  if (errors.length > 0) {
    console.error(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
    process.exit(1);
  }
  console.log(`\nok — 0 errors, ${warnings.length} warning(s)`);
}

main();
