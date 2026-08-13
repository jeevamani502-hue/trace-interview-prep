import Anthropic from '@anthropic-ai/sdk';
import type { Lesson } from '@/lib/lesson/types';
import { LESSON_SCHEMA, SYLLABUS_SCHEMA } from './schemas';

/**
 * Generating a subject on demand, from the browser.
 *
 * The site is a static export with no server, so there is nowhere to keep a
 * shared API key — the user supplies their own and it stays in their browser.
 * `dangerouslyAllowBrowser` is the SDK's explicit opt-in for exactly this case:
 * the key is the user's, and it never travels anywhere except to Anthropic.
 */

const MODEL = 'claude-opus-5';

export interface SyllabusTopic {
  title: string;
  hook: string;
}

export interface SyllabusLevel {
  name: 'Beginner' | 'Intermediate' | 'Advanced' | 'Enterprise';
  topics: SyllabusTopic[];
}

export interface Syllabus {
  subject: string;
  summary: string;
  levels: SyllabusLevel[];
}

function client(apiKey: string): Anthropic {
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

/** Structured outputs guarantee the shape, so the text is safe to parse. */
function firstJson<T>(message: Anthropic.Message): T {
  const block = message.content.find((b) => b.type === 'text');
  if (!block || block.type !== 'text') throw new Error('The model returned no text to read.');
  return JSON.parse(block.text) as T;
}

const VOICE = `You write interview preparation that a beginner can follow.

Rules, in order of importance:
1. Plain language. Introduce every term the first time you use it.
2. Short sentences. No marketing tone, no filler, no "in today's fast-paced world".
3. Be concrete. Prefer a real example over a description of an example.
4. Say the thing interviewers actually probe, including the common wrong answer.
5. Never invent APIs, versions or behaviour. If you are unsure, leave it out.`;

export async function generateSyllabus(apiKey: string, subject: string): Promise<Syllabus> {
  const message = await client(apiKey).messages.create({
    model: MODEL,
    max_tokens: 16000,
    system: VOICE,
    output_config: { format: { type: 'json_schema', schema: SYLLABUS_SCHEMA } },
    messages: [
      {
        role: 'user',
        content: `Build the interview syllabus for: ${subject}

Four levels, in this order: Beginner, Intermediate, Advanced, Enterprise.
Five to eight topics per level, ordered so each builds on the last.

Cover what interviews actually ask for this subject, at every level — not a
textbook table of contents. A fresher should be able to start at the first
Beginner topic knowing nothing, and an experienced candidate should find the
Advanced and Enterprise levels worth their time.`,
      },
    ],
  });

  return firstJson<Syllabus>(message);
}

export async function generateLesson(
  apiKey: string,
  subject: string,
  topic: SyllabusTopic,
  level: string,
): Promise<Lesson> {
  const message = await client(apiKey).messages.create({
    model: MODEL,
    max_tokens: 16000,
    system: VOICE,
    output_config: { format: { type: 'json_schema', schema: LESSON_SCHEMA } },
    messages: [
      {
        role: 'user',
        content: `Subject: ${subject}
Level: ${level}
Topic: ${topic.title}
What it is really testing: ${topic.hook}

Write the lesson.

- oneLine: the whole idea in one sentence a beginner understands.
- steps: five to eight, read straight down. Each one idea. Include a short real
  code snippet where code makes it concrete, and use "note" for the terminology
  once the reader can attach it to something.
- remember: two or three sentences to carry into the room.
- qa: the questions an interviewer actually asks on this topic, each with the
  answer to say out loud — including the nuance that separates a good answer
  from a memorised one.`,
      },
    ],
  });

  const raw = firstJson<Omit<Lesson, 'conceptId'>>(message);
  return { ...raw, conceptId: `${subject}/${topic.title}` };
}

/** Cheap call used to check a pasted key before we let the user start. */
export async function verifyKey(apiKey: string): Promise<void> {
  await client(apiKey).messages.create({
    model: MODEL,
    max_tokens: 16,
    messages: [{ role: 'user', content: 'Reply with the single word: ready' }],
  });
}
