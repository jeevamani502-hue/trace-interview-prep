import type { Locale } from './i18n/core';

/**
 * Browser speech, used to actually narrate a scene out loud.
 *
 * Voice availability is the whole problem here: Tamil (ta-IN) ships with
 * Android and iOS and with Windows only when the Tamil language pack is
 * installed. So everything below degrades — the scene still plays, with
 * subtitles and a timed advance, when there is nothing to speak with.
 */

const LANG: Record<Locale, string> = { en: 'en-US', ta: 'ta-IN' };

function synth(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null;
  return window.speechSynthesis ?? null;
}

/** Voices load asynchronously; resolve once the list is populated. */
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const s = synth();
  if (!s) return Promise.resolve([]);
  const now = s.getVoices();
  if (now.length > 0) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => resolve(s.getVoices());
    s.addEventListener('voiceschanged', done, { once: true });
    // Some browsers never fire the event if the list is already warm.
    window.setTimeout(done, 1200);
  });
}

export function pickVoice(voices: SpeechSynthesisVoice[], locale: Locale): SpeechSynthesisVoice | null {
  const want = LANG[locale];
  const prefix = want.split('-')[0];
  return (
    voices.find((v) => v.lang === want) ??
    voices.find((v) => v.lang.replace('_', '-').startsWith(prefix)) ??
    null
  );
}

/** Roughly how long a line takes to read, for when there is no voice. */
export function readingMs(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.min(14000, Math.max(2600, words * 340));
}

export interface SpeakHandle {
  cancel: () => void;
}

/**
 * Speak one line. Resolves when it finishes, is cancelled, or fails — the
 * caller advances the scene either way, so a broken voice never stalls playback.
 */
export function speak(
  text: string,
  locale: Locale,
  voice: SpeechSynthesisVoice | null,
  onDone: () => void,
): SpeakHandle {
  const s = synth();

  if (!s || !voice) {
    const timer = window.setTimeout(onDone, readingMs(text));
    return { cancel: () => window.clearTimeout(timer) };
  }

  s.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.voice = voice;
  utter.lang = voice.lang || LANG[locale];
  utter.rate = locale === 'ta' ? 0.92 : 1;
  utter.pitch = 1;

  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    onDone();
  };
  utter.onend = finish;
  utter.onerror = finish;

  // Chrome silently drops long utterances; a ceiling keeps the scene moving.
  const guard = window.setTimeout(finish, readingMs(text) + 6000);

  s.speak(utter);

  return {
    cancel: () => {
      settled = true;
      window.clearTimeout(guard);
      s.cancel();
    },
  };
}

export function cancelAll(): void {
  synth()?.cancel();
}
