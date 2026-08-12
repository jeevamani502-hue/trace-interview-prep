'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from '@/lib/i18n/core';
import { localizeStory } from '@/lib/i18n/localize';
import { useUI } from '@/components/ui/Text';
import { cancelAll, loadVoices, pickVoice, speak, type SpeakHandle } from '@/lib/speech';
import type { Story } from '@/lib/story/types';
import { Cartoon } from './Cartoon';
import { StoryStage } from './StoryStage';

/**
 * Plays a concept as a narrated cartoon.
 *
 * Press play and it runs like a video: a character speaks the line out loud in
 * the chosen language, their mouth moves while they do, the subtitle shows what
 * is being said, and the scene advances when the line finishes rather than on a
 * fixed timer — so the pacing follows the speech instead of fighting it.
 *
 * Where there is no voice for the language, it still plays: the subtitle stays
 * up for a reading-length pause instead. Nothing about the scene depends on
 * audio being available.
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
  const [speaking, setSpeaking] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voiceReady, setVoiceReady] = useState(false);
  const handle = useRef<SpeakHandle | null>(null);

  const step = story.steps[Math.max(0, Math.min(last, i))];
  const line = step.say ?? step.caption;
  const speakerActor = step.speaker ? step.actors.find((a) => a.id === step.speaker) : undefined;

  // ---- deep link, read once on arrival (the page is a static file) ----
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const v = p.get('v');
    const target = stories.find((s) => s.key === v) ?? stories[0];
    if (target.key !== stories[0].key) setKey(target.key);
    const s = Number(p.get('s'));
    if (Number.isFinite(s) && s > 1) setI(Math.min(target.steps.length - 1, s - 1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- pick a voice for the active language ----
  useEffect(() => {
    let alive = true;
    loadVoices().then((voices) => {
      if (!alive) return;
      setVoice(pickVoice(voices, locale));
      setVoiceReady(true);
    });
    return () => {
      alive = false;
    };
  }, [locale]);

  const stop = useCallback(() => {
    handle.current?.cancel();
    handle.current = null;
    cancelAll();
    setPlaying(false);
    setSpeaking(false);
  }, []);

  // ---- playback: speak the line, advance when it ends ----
  useEffect(() => {
    if (!playing) return;

    setSpeaking(true);
    handle.current = speak(line, locale, voice, () => {
      setSpeaking(false);
      if (i >= last) {
        setPlaying(false);
        return;
      }
      // A beat between scenes, so lines do not run into each other.
      window.setTimeout(() => setI((n) => Math.min(last, n + 1)), 500);
    });

    return () => {
      handle.current?.cancel();
      handle.current = null;
      setSpeaking(false);
    };
    // Re-runs on every step change, which is what drives the scene forward.
  }, [playing, i, line, locale, voice, last]);

  // Changing language mid-scene should not leave the old voice talking over it.
  useEffect(() => stop, [stop]);
  useEffect(() => {
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, key]);

  function go(n: number) {
    stop();
    setI(Math.max(0, Math.min(last, n)));
  }

  function togglePlay() {
    if (playing) stop();
    else setPlaying(true);
  }

  function switchStory(k: string) {
    if (k === key) return;
    stop();
    setKey(k);
    setI(0);
    const url = new URL(window.location.href);
    url.searchParams.delete('s');
    if (k === stories[0].key) url.searchParams.delete('v');
    else url.searchParams.set('v', k);
    window.history.replaceState(null, '', url);
  }

  useEffect(() => {
    const url = new URL(window.location.href);
    if (i === 0) url.searchParams.delete('s');
    else url.searchParams.set('s', String(i + 1));
    window.history.replaceState(null, '', url);
  }, [i]);

  const noVoice = voiceReady && !voice;

  return (
    <section
      tabIndex={0}
      aria-label={story.analogy}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(i + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(i - 1);
        } else if (e.key === ' ') {
          e.preventDefault();
          togglePlay();
        }
      }}
      className="card overflow-hidden"
    >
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
            {stories.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => switchStory(s.key)}
                aria-pressed={s.key === key}
                className={`cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors ${
                  s.key === key ? 'bg-accent text-ground font-semibold' : 'text-mid hover:text-accent'
                }`}
              >
                {localizeStory(s, locale).story.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ---------- the scene ---------- */}
      <div className="relative p-3 sm:p-5">
        <StoryStage
          zones={story.zones}
          actors={step.actors}
          links={step.links}
          speaker={speaking ? step.speaker : undefined}
        />

        {/* Narrator: present whenever nobody in the scene is doing the talking. */}
        {!speakerActor && (
          <div className="pointer-events-none absolute bottom-2 left-4 hidden sm:block">
            <div className={speaking ? 'speaking-ring rounded-full' : ''}>
              <Cartoon role="narrator" talking={speaking} size={78} />
            </div>
          </div>
        )}

        {/* Subtitles, the way a video does them. */}
        <div className="pointer-events-none absolute inset-x-3 bottom-5 flex justify-center sm:inset-x-5 sm:bottom-8">
          <p
            key={`${step.id}-${locale}`}
            className="subtitle m-0 max-w-[92%] rounded-2xl bg-black/72 px-4 py-2.5 text-center text-[14px] leading-snug font-medium text-white shadow-lg backdrop-blur-sm sm:max-w-[80%] sm:text-[15.5px]"
          >
            {speakerActor?.label && (
              <span className="text-accent2 mr-1.5 font-semibold">{speakerActor.label}:</span>
            )}
            {line}
          </p>
        </div>
      </div>

      {/* ---------- controls ---------- */}
      <div className="border-linesoft bg-surface2/60 border-t px-4 py-3.5 sm:px-5">
        <div className="mb-3 flex gap-1" role="group" aria-label={t('playerStep')}>
          {story.steps.map((s, n) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(n)}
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
            onClick={togglePlay}
            className="btn-primary flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px]"
          >
            {playing ? `❚❚ ${t('playerPause')}` : i >= last ? `↺ ${t('playerReplay')}` : `▶ ${t('playerWatch')}`}
          </button>
          <button
            type="button"
            onClick={() => go(i - 1)}
            disabled={i === 0}
            className="btn-ghost cursor-pointer rounded-full px-4 py-2 text-[13px] disabled:cursor-not-allowed"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(i + 1)}
            disabled={i >= last}
            className="btn-ghost cursor-pointer rounded-full px-4 py-2 text-[13px] disabled:cursor-not-allowed"
          >
            →
          </button>
          <span className="text-faint ml-auto text-[12px]">
            {t('playerStep')} {i + 1} {t('playerOf')} {story.steps.length}
          </span>
        </div>

        {noVoice && (
          <p className="text-faint mt-2.5 mb-0 text-[11.5px]">{t('playerNoVoice')}</p>
        )}
      </div>

      {/* ---------- the written version of the same beat ---------- */}
      <div className="px-4 py-5 sm:px-5">
        <div key={step.id} className="step-enter">
          <h3 className="text-ink mt-0 mb-2 text-[20px] leading-snug sm:text-[23px]">{step.title}</h3>
          <p className="text-mid m-0 max-w-2xl text-[15px] leading-relaxed">{step.caption}</p>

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

      <div className="border-linesoft border-t px-4 py-5 sm:px-5">
        <h2 className="text-ink m-0 mb-1 text-[19px]">{t('sayThisTitle')}</h2>
        <p className="text-faint mt-0 mb-3 text-[12.5px]">{t('sayThisLead')}</p>
        <ul className="m-0 list-none p-0">
          {story.sayThis.map((l) => (
            <li
              key={l}
              className="border-teal bg-tealwash text-ink mb-2 rounded-r-xl border-l-2 px-4 py-3 text-[14px] leading-relaxed"
            >
              {l}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
