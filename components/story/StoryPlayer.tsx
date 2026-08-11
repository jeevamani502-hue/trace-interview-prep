'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Story } from '@/lib/story/types';
import { StoryStage } from './StoryStage';

const STEP_MS = 4200; // Slower than the code trace: these steps are read, not scanned.

/**
 * The main way to learn a concept here: a cartoon you step through.
 *
 * Big buttons, plain-language captions, one idea per step. The jargon lives in
 * a single "in code" line per step, so the picture lands first and the
 * terminology attaches to something you already understand.
 */
export function StoryPlayer({ stories }: { stories: Story[] }) {
  const [key, setKey] = useState(stories[0].key);
  const story = stories.find((s) => s.key === key) ?? stories[0];
  const last = story.steps.length - 1;

  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  // The page is a static file, so the deep link is applied here after mount.
  // Declared before the URL-sync effect below so it reads the incoming search
  // string before that one rewrites it.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const v = p.get('v');
    const target = v && stories.some((s) => s.key === v) ? stories.find((s) => s.key === v)! : stories[0];
    if (target.key !== stories[0].key) setKey(target.key);
    const s = Number(p.get('s'));
    if (Number.isFinite(s) && s > 1) setI(Math.min(target.steps.length - 1, s - 1));
    // Deep links are read once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clamp = useCallback((n: number) => Math.max(0, Math.min(last, n)), [last]);
  const next = useCallback(() => setI((n) => Math.min(last, n + 1)), [last]);
  const prev = useCallback(() => setI((n) => Math.max(0, n - 1)), []);

  function switchStory(k: string) {
    if (k === key) return;
    setKey(k);
    setI(0);
    setPlaying(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('s');
    if (k === stories[0].key) url.searchParams.delete('v');
    else url.searchParams.set('v', k);
    window.history.replaceState(null, '', url);
  }

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setI((n) => Math.min(last, n + 1)), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, i, last]);

  // Deep-linkable frame: ?s=4 is "step 4 of this story".
  useEffect(() => {
    const url = new URL(window.location.href);
    if (i === 0) url.searchParams.delete('s');
    else url.searchParams.set('s', String(i + 1));
    window.history.replaceState(null, '', url);
  }, [i]);

  const step = story.steps[clamp(i)];

  return (
    <section
      tabIndex={0}
      aria-label={`${story.analogy}. Use the left and right arrow keys to step through.`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        } else if (e.key === ' ') {
          e.preventDefault();
          setPlaying((p) => !p);
        }
      }}
      className="border-line bg-surface overflow-hidden rounded-md border"
    >
      <div className="border-line bg-surface2 flex flex-wrap items-center gap-3 border-b px-4 py-2.5">
        <p className="text-mid m-0 font-sans text-[12.5px]">
          <span className="text-faint">Think of it like</span>{' '}
          <span className="text-ink font-semibold">{story.analogy}</span>
        </p>
        {stories.length > 1 && (
          <div
            role="group"
            aria-label="Version"
            className="border-line ml-auto flex overflow-hidden rounded-sm border"
          >
            {stories.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => switchStory(s.key)}
                aria-pressed={s.key === key}
                className={`cursor-pointer px-2.5 py-1 font-sans text-[12px] transition-colors ${
                  s.key === key
                    ? 'bg-accent text-ground font-semibold'
                    : 'bg-surface text-mid hover:text-accent'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4">
        <StoryStage zones={story.zones} actors={step.actors} links={step.links} />
      </div>

      <div className="px-4 pb-4">
        <p className="text-faint m-0 font-mono text-[10.5px] tracking-wider uppercase">
          Step {i + 1} of {story.steps.length}
        </p>
        <h3 className="text-ink mt-1 mb-1.5 font-serif text-[20px] leading-tight font-normal">
          {step.title}
        </h3>
        <p aria-live="polite" className="text-mid m-0 max-w-2xl font-sans text-[14px] leading-relaxed">
          {step.caption}
        </p>
        {step.inCode && (
          <p className="border-accent bg-accentwash text-ink mt-3 max-w-2xl border-l-2 py-2 pr-3 pl-3 font-sans text-[13px] leading-snug">
            <span className="text-accent font-mono text-[10px] tracking-wider uppercase">
              In real code
            </span>
            <br />
            {step.inCode}
          </p>
        )}
      </div>

      <div className="border-line bg-surface2 flex flex-wrap items-center gap-2 border-t px-4 py-3">
        <button
          type="button"
          onClick={prev}
          disabled={i === 0}
          className="border-line bg-surface text-ink hover:border-accent hover:text-accent cursor-pointer rounded-sm border px-3 py-1.5 font-sans text-[13px] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={() => (i >= last ? (setI(0), setPlaying(true)) : setPlaying((p) => !p))}
          className="border-line bg-surface text-mid hover:border-accent hover:text-accent cursor-pointer rounded-sm border px-3 py-1.5 font-sans text-[13px]"
        >
          {i >= last ? '↺ Watch again' : playing ? '❚❚ Pause' : '▶ Play it'}
        </button>
        <button
          type="button"
          onClick={next}
          disabled={i >= last}
          className="border-accent bg-accent text-ground hover:opacity-90 cursor-pointer rounded-sm border px-3 py-1.5 font-sans text-[13px] font-semibold disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next →
        </button>

        <div className="ml-auto flex items-center gap-1.5">
          {story.steps.map((s, n) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Step ${n + 1}: ${s.title}`}
              aria-current={n === i}
              className={`h-2 w-2 cursor-pointer rounded-full border transition-colors ${
                n === i ? 'border-accent bg-accent' : 'border-line bg-transparent hover:border-accent'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lives inside the player so switching to the wrong-way tab swaps the
          answers with it — the two versions have different things to say. */}
      <div className="border-line bg-surface2 border-t px-4 py-4">
        <h2 className="text-ink m-0 mb-1 font-serif text-[19px] font-normal">
          Say this in the interview
        </h2>
        <p className="text-faint mt-0 mb-3 font-sans text-[12.5px]">
          The cartoon is how you understand it. These are the sentences you actually say.
        </p>
        <ul className="m-0 list-none p-0">
          {story.sayThis.map((line) => (
            <li
              key={line}
              className="border-teal bg-tealwash text-ink mb-2 rounded-r-sm border-l-2 py-2.5 pr-3 pl-3 font-sans text-[13.5px] leading-relaxed"
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
