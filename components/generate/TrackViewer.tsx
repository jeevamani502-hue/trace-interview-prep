'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LessonView } from '@/components/lesson/LessonView';
import { generateLesson, type SyllabusTopic } from '@/lib/generate/generate';
import {
  readApiKey,
  readLesson,
  readTrack,
  saveLesson,
  topicId,
  type GeneratedTrack,
} from '@/lib/generate/store';
import type { Lesson } from '@/lib/lesson/types';

/**
 * A generated subject, read the same way as a built-in one.
 *
 * Everything here is client-side because the track only exists in this
 * browser — there is no route to prerender for a subject that did not exist
 * when the site was built, so the track id and topic ride in the query string.
 */
export function TrackViewer({ trackId, topic }: { trackId: string; topic?: string }) {
  const [track, setTrack] = useState<GeneratedTrack | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTrack(readTrack(trackId) ?? null);
    setReady(true);
  }, [trackId]);

  const current = track?.syllabus.levels
    .flatMap((l) => l.topics.map((t) => ({ level: l.name, topic: t })))
    .find(({ level, topic: t }) => topicId(level, t.title) === topic);

  // Show a stored lesson at once; only call the API when there isn't one.
  useEffect(() => {
    if (!track || !current || !topic) {
      setLesson(null);
      return;
    }
    const cached = readLesson(trackId, topic);
    if (cached) {
      setLesson(cached);
      return;
    }
    setLesson(null);
    const apiKey = readApiKey();
    if (!apiKey) {
      setError('Add your API key on the Create page to write this lesson.');
      return;
    }
    let alive = true;
    setBusy(true);
    setError('');
    generateLesson(apiKey, track.syllabus.subject, current.topic, current.level)
      .then((made) => {
        if (!alive) return;
        saveLesson(trackId, topic, made);
        setLesson(made);
      })
      .catch((e: unknown) =>
        alive && setError(e instanceof Error ? e.message : 'Could not write that lesson.'),
      )
      .finally(() => alive && setBusy(false));
    return () => {
      alive = false;
    };
  }, [trackId, topic, track, current]);

  if (!ready) return null;

  if (!track) {
    return (
      <div className="card px-5 py-5">
        <p className="text-mid m-0 text-[14px]">
          That subject is not in this browser.{' '}
          <Link href="/create" className="text-accent underline-offset-2 hover:underline">
            Build it
          </Link>
          .
        </p>
      </div>
    );
  }

  // ---- a single topic ----
  if (topic && current) {
    return (
      <div>
        <nav className="text-faint mb-6 text-[12px]">
          <Link href={`/my?track=${trackId}`} className="hover:text-accent no-underline">
            {track.syllabus.subject}
          </Link>
          <span> · {current.level}</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-ink m-0 text-[28px] leading-tight sm:text-[32px]">
            {current.topic.title}
          </h1>
          <p className="text-mid mt-3 mb-0 text-[15px] leading-relaxed">{current.topic.hook}</p>
        </header>

        {busy && (
          <div className="card px-5 py-5">
            <p className="text-mid m-0 text-[14px]">Writing this lesson…</p>
          </div>
        )}
        {error && !busy && (
          <div className="card px-5 py-5">
            <p className="text-bad m-0 text-[14px]">{error}</p>
          </div>
        )}
        {lesson && <LessonView lesson={lesson} />}
      </div>
    );
  }

  // ---- the whole track ----
  return (
    <div>
      <nav className="text-faint mb-6 text-[12px]">
        <Link href="/create" className="hover:text-accent no-underline">
          your subjects
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-ink m-0 text-[30px] leading-tight sm:text-[36px]">
          {track.syllabus.subject}
        </h1>
        <p className="text-mid mt-3 mb-0 max-w-2xl text-[14.5px] leading-relaxed">
          {track.syllabus.summary}
        </p>
      </header>

      <div className="space-y-9">
        {track.syllabus.levels.map((level, rung) => (
          <section key={level.name}>
            <div className="mb-4 flex items-center gap-3">
              <span className="from-accent to-accent2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-bold text-[#0a0a12]">
                {rung + 1}
              </span>
              <h2 className="text-ink m-0 text-[21px]">{level.name}</h2>
            </div>
            <ul className="m-0 list-none space-y-2 p-0">
              {level.topics.map((t: SyllabusTopic) => {
                const id = topicId(level.name, t.title);
                const written = typeof window !== 'undefined' && Boolean(readLesson(trackId, id));
                return (
                  <li key={id}>
                    <Link
                      href={`/my?track=${trackId}&topic=${id}`}
                      className="card card-hover flex items-center gap-4 px-4 py-3.5 no-underline"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="text-ink block text-[14px] font-semibold">{t.title}</span>
                        <span className="text-mid mt-0.5 block text-[12.5px] leading-snug">
                          {t.hook}
                        </span>
                      </span>
                      {written && (
                        <span className="bg-tealwash text-teal shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium">
                          written
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
