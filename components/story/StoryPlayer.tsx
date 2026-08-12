'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from '@/lib/i18n/core';
import { localizeStory } from '@/lib/i18n/localize';
import { useUI } from '@/components/ui/Text';
import type { Story } from '@/lib/story/types';
import { StoryStage } from './StoryStage';

const STEP_MS = 4600; // These steps are read, not scanned.

/**
 * The main way to learn a concept here: an animation you step through.
 *
 * One idea per step, in plain language. The terminology is folded away behind a
 * toggle so the picture lands first — that was the thing making this feel like
 * documentation rather than an explanation.
 */
export function StoryPlayer({ stories }: { stories: Story[] }) {
  const locale = useLocale();
  const t = useUI();

  const [key, setKey] = useState(stories[0].key);
  const rawStory = stories.find((s) => s.key === key) ?? stories[0];
  const { story, translated } = localizeStory(rawStory, locale);
  const last = story.steps.length - 1;

  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showCode, setShowCode] = useState(false);

  // Static page: the deep link is applied here, on arrival. Declared before the
  // URL-sync effect so it reads the search string before that one rewrites it.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const v = p.get('v');
    const target = stories.find((s) => s.key === v) ?? stories[0];
    if (target.key !== stories[0].key) setKey(target.key);
    const s = Number(p.get('s'));
    if (Number.isFinite(s) && s > 1) setI(Math.min(target.steps.length - 1, s - 1));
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
    const timer = window.setTimeout(() => setI((n) => Math.min(last, n + 1)), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, i, last]);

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
      aria-label={story.analogy}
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
      className="card overflow-hidden"
    >
      {/* ---- header: the framing device, and the good/bad tabs ---- */}
      <div className="border-linesoft flex flex-wrap items-center gap-3 border-b px-4 py-3 sm:px-5">
        <p className="text-mid m-0 text-[13px]">
          <span className="text-faint">{t('playerThinkOf')}</span>{' '}
          <span className="text-ink font-semibold">{story.analogy}</span>
        </p>
        {!translated && (
          <span className="border-line text-faint rounded-full border px-2 py-0.5 text-[10px]">
            {t('notTranslated')}
          </span>
        )}
        {stories.length > 1 && (
          <div className="bg-surface2 border-line ml-auto flex gap-1 rounded-full border p-1">
            {stories.map((s) => {
              const localized = localizeStory(s, locale).story;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => switchStory(s.key)}
                  aria-pressed={s.key === key}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors ${
                    s.key === key
                      ? 'bg-accent text-ground font-semibold'
                      : 'text-mid hover:text-accent'
                  }`}
                >
                  {localized.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-3 sm:p-5">
        <StoryStage zones={story.zones} actors={step.actors} links={step.links} />
      </div>

      {/* ---- the one idea for this step ---- */}
      <div className="px-4 pb-5 sm:px-5">
        <div key={step.id} className="step-enter">
          <p className="text-accent m-0 text-[11px] font-semibold tracking-wide">
            {t('playerStep')} {i + 1} {t('playerOf')} {story.steps.length}
          </p>
          <h3 className="text-ink mt-1.5 mb-2 text-[21px] leading-snug sm:text-[24px]">
            {step.title}
          </h3>
          <p aria-live="polite" className="text-mid m-0 max-w-2xl text-[15px] leading-relaxed">
            {step.caption}
          </p>

          {step.inCode && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowCode((v) => !v)}
                className="border-line text-mid hover:border-accent hover:text-accent cursor-pointer rounded-full border px-3 py-1 text-[12px] transition-colors"
              >
                {showCode ? `− ${t('playerHideCode')}` : `+ ${t('playerShowCode')}`}
              </button>
              {showCode && (
                <p className="border-accent bg-accentwash text-ink step-enter mt-2.5 max-w-2xl rounded-r-xl border-l-2 px-4 py-3 text-[13.5px] leading-relaxed">
                  <span className="text-accent mb-1 block text-[10px] font-semibold tracking-wide uppercase">
                    {t('playerInCode')}
                  </span>
                  {step.inCode}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ---- controls: a segmented bar, not a row of dots ---- */}
      <div className="border-linesoft bg-surface2/60 border-t px-4 py-3.5 sm:px-5">
        <div
          className="mb-3 flex gap-1"
          role="group"
          aria-label={`${t('playerStep')} ${i + 1} / ${story.steps.length}`}
        >
          {story.steps.map((s, n) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setI(n)}
              aria-label={`${t('playerStep')} ${n + 1}: ${s.title}`}
              aria-current={n === i}
              className={`h-1.5 flex-1 cursor-pointer rounded-full transition-all duration-300 ${
                n < i ? 'bg-accent/45' : n === i ? 'bg-accent' : 'bg-line hover:bg-accent/40'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={i === 0}
            className="btn-ghost cursor-pointer rounded-full px-4 py-2 text-[13px] disabled:cursor-not-allowed"
          >
            ← {t('playerBack')}
          </button>
          <button
            type="button"
            onClick={() => (i >= last ? (setI(0), setPlaying(true)) : setPlaying((p) => !p))}
            className="btn-ghost cursor-pointer rounded-full px-4 py-2 text-[13px]"
          >
            {i >= last ? `↺ ${t('playerReplay')}` : playing ? `❚❚ ${t('playerPause')}` : `▶ ${t('playerPlay')}`}
          </button>
          <button
            type="button"
            onClick={next}
            disabled={i >= last}
            className="btn-primary ml-auto cursor-pointer rounded-full px-5 py-2 text-[13px] disabled:cursor-not-allowed"
          >
            {t('playerNext')} →
          </button>
        </div>
      </div>

      {/* Inside the player so switching to the wrong-way tab swaps the answers
          with it — the two versions have different things to say. */}
      <div className="border-linesoft border-t px-4 py-5 sm:px-5">
        <h2 className="text-ink m-0 mb-1 text-[19px]">{t('sayThisTitle')}</h2>
        <p className="text-faint mt-0 mb-3 text-[12.5px]">{t('sayThisLead')}</p>
        <ul className="m-0 list-none p-0">
          {story.sayThis.map((line) => (
            <li
              key={line}
              className="border-teal bg-tealwash text-ink mb-2 rounded-r-xl border-l-2 px-4 py-3 text-[14px] leading-relaxed"
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
