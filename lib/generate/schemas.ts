/**
 * JSON schemas for generated content.
 *
 * Passed to the API as `output_config.format`, so the model is constrained to
 * emit exactly this shape rather than prose we then have to parse hopefully.
 * Every object needs `additionalProperties: false` and a `required` list —
 * that is what structured outputs enforce.
 */

export const SYLLABUS_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['subject', 'summary', 'levels'],
  properties: {
    subject: { type: 'string', description: 'The subject, tidied up for display.' },
    summary: { type: 'string', description: 'One sentence on what this track covers.' },
    levels: {
      type: 'array',
      description: 'Exactly four levels, in order.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'topics'],
        properties: {
          name: {
            type: 'string',
            enum: ['Beginner', 'Intermediate', 'Advanced', 'Enterprise'],
          },
          topics: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['title', 'hook'],
              properties: {
                title: { type: 'string', description: 'The topic, as an interviewer would name it.' },
                hook: {
                  type: 'string',
                  description: 'One sentence on what is really being tested. No jargon.',
                },
              },
            },
          },
        },
      },
    },
  },
} as const;

export const LESSON_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['oneLine', 'steps', 'remember', 'qa'],
  properties: {
    oneLine: { type: 'string', description: 'The whole topic in one plain sentence.' },
    steps: {
      type: 'array',
      description: 'Five to eight numbered steps, read top to bottom.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'body'],
        properties: {
          title: { type: 'string', description: 'Plain-language heading. No jargon.' },
          body: { type: 'string', description: 'One or two plain sentences.' },
          code: {
            type: 'string',
            description: 'A short, real code snippet under ten lines. Omit when code does not help.',
          },
          note: {
            type: 'string',
            description: 'The terminology, attached to what the reader now understands.',
          },
        },
      },
    },
    remember: {
      type: 'array',
      description: 'Two or three sentences to carry into the interview.',
      items: { type: 'string' },
    },
    qa: {
      type: 'array',
      description: 'Three or four real interview questions with the answer to say out loud.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['q', 'a'],
        properties: {
          q: { type: 'string' },
          a: { type: 'string' },
        },
      },
    },
  },
} as const;
