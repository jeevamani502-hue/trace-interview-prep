# Trace — interview prep you can picture

Interview preparation where every concept is a small cartoon you step through
before you ever see the code. Pick fresher or experienced, walk the path, and
each concept ends with the sentences you actually say in the interview.

**Live site:** https://jeevamani502-hue.github.io/trace-interview-prep/

## How it is put together

- **Stories** (`content/stories/`) are the cartoons. A step is the whole scene —
  actors at percentage coordinates, optional arrows between them — so movement
  is just a CSS transition between two steps. Jargon is confined to the "in
  code" line; captions stay plain language.
- **Traces** (`content/traces/`) are the optional technical layer: source plus
  ordered operations folded into a snapshot, rendered by a pure component.
- **The curriculum** (`content/curriculum.ts`) is the map: every concept, its
  rung on the ladder, and what it is really testing — including concepts that
  have no content yet, so the roadmap stays visible.
- **`lib/path.ts`** joins the two: which parts of the map you can walk today.

## Commands

```bash
npm run dev              # local dev server
npm run validate:traces  # content CI — runs before every deploy
npm run typecheck
npm run build            # static export into out/
```

`validate:traces` is what keeps the content honest: it fails on actors
positioned off the stage, arrows pointing at absent actors, and concept ids that
do not exist, and warns when a caption leaks jargon or when nothing moves
between two steps.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which validates, builds a
static export and publishes it to GitHub Pages. There is no server: the whole
site is files.
