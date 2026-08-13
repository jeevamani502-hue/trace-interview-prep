'use client';

import Link from 'next/link';
import { useState } from 'react';
import { generateSyllabus } from '@/lib/generate/generate';
import { readTracks, saveTrack, type GeneratedTrack } from '@/lib/generate/store';
import { ApiKeyGate } from './ApiKeyGate';

const SUGGESTIONS = [
  'Angular',
  'React',
  'Node.js',
  'SQL Server',
  'Azure',
  'Docker & Kubernetes',
  'System Design',
  'Java Spring Boot',
];

/**
 * Type a subject, get the whole syllabus.
 *
 * The generated track is stored in the browser and behaves like the built-in
 * ones from then on: levels, topics, lessons, and the same interview practice.
 */
export function Generator() {
  const [apiKey, setApiKey] = useState('');
  const [subject, setSubject] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [tracks, setTracks] = useState<GeneratedTrack[]>([]);
  const [loaded, setLoaded] = useState(false);

  if (!loaded && typeof window !== 'undefined') {
    setTracks(readTracks());
    setLoaded(true);
  }

  async function build(name: string) {
    const wanted = name.trim();
    if (!wanted || !apiKey) return;
    setBusy(true);
    setError('');
    try {
      const syllabus = await generateSyllabus(apiKey, wanted);
      saveTrack(syllabus);
      setTracks(readTracks());
      setSubject('');
    } catch (e) {
      setError(
        e instanceof Error ? `Could not build that: ${e.message}` : 'Could not build that.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <ApiKeyGate onReady={setApiKey} />

      <div className={apiKey ? '' : 'pointer-events-none opacity-40'}>
        <div className="flex flex-wrap gap-2">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && build(subject)}
            placeholder="Angular, React, Node.js, System Design…"
            className="border-line bg-surface text-ink placeholder:text-faint min-w-0 flex-1 rounded-full border px-5 py-3 text-[15px] outline-none focus:border-accent"
          />
          <button
            type="button"
            onClick={() => build(subject)}
            disabled={!subject.trim() || busy}
            className="btn-primary cursor-pointer rounded-full px-6 py-3 text-[14px] disabled:cursor-not-allowed"
          >
            {busy ? 'Building…' : 'Build the syllabus'}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => build(s)}
              disabled={busy}
              className="border-line text-mid hover:border-accent hover:text-accent cursor-pointer rounded-full border px-3 py-1.5 text-[12.5px] transition-colors disabled:cursor-not-allowed"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {busy && (
        <p className="text-faint m-0 text-[13px]">
          Working out the levels and topics — this takes half a minute or so.
        </p>
      )}
      {error && <p className="text-bad m-0 text-[13.5px]">{error}</p>}

      {tracks.length > 0 && (
        <section className="mt-8">
          <h2 className="text-ink mt-0 mb-3 text-[19px]">Subjects you have built</h2>
          <ul className="m-0 list-none space-y-2 p-0">
            {tracks.map((t) => {
              const count = t.syllabus.levels.reduce((n, l) => n + l.topics.length, 0);
              return (
                <li key={t.id}>
                  <Link
                    href={`/my?track=${encodeURIComponent(t.id)}`}
                    className="card card-hover flex items-center gap-4 px-4 py-3.5 no-underline"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="text-ink block text-[15px] font-semibold">
                        {t.syllabus.subject}
                      </span>
                      <span className="text-mid mt-0.5 block text-[12.5px] leading-snug">
                        {t.syllabus.summary}
                      </span>
                    </span>
                    <span className="text-faint shrink-0 text-[12px]">{count} topics</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
