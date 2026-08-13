'use client';

import { useEffect, useState } from 'react';
import { verifyKey } from '@/lib/generate/generate';
import { readApiKey, writeApiKey } from '@/lib/generate/store';

/**
 * The key gate.
 *
 * The site is static — there is no server to hold a shared key, so generating
 * a subject uses the reader's own Anthropic key. Being explicit about where it
 * is stored and where it goes matters more than making the step feel small.
 */
export function ApiKeyGate({ onReady }: { onReady: (key: string) => void }) {
  const [key, setKey] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = readApiKey();
    if (existing) {
      setKey(existing);
      setSaved(true);
      onReady(existing);
    }
    // Read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function check() {
    setChecking(true);
    setError('');
    try {
      await verifyKey(key.trim());
      writeApiKey(key.trim());
      setSaved(true);
      onReady(key.trim());
    } catch (e) {
      setError(
        e instanceof Error
          ? `That key did not work: ${e.message}`
          : 'That key did not work.',
      );
    } finally {
      setChecking(false);
    }
  }

  function forget() {
    writeApiKey('');
    setKey('');
    setSaved(false);
    onReady('');
  }

  if (saved) {
    return (
      <div className="card flex flex-wrap items-center gap-3 px-5 py-4">
        <span className="text-teal text-[13.5px] font-medium">✓ Key saved in this browser</span>
        <button
          type="button"
          onClick={forget}
          className="text-faint hover:text-accent ml-auto cursor-pointer text-[12.5px] underline-offset-2 hover:underline"
        >
          Remove it
        </button>
      </div>
    );
  }

  return (
    <div className="card px-5 py-5">
      <h2 className="text-ink mt-0 mb-2 text-[18px]">One-time setup: your Anthropic API key</h2>
      <p className="text-mid mt-0 mb-4 text-[13.5px] leading-relaxed">
        This site is just files — there is no server behind it, so generating a new subject uses
        your own key. It is stored only in this browser and is sent only to Anthropic, never to me
        or to GitHub. Get one at{' '}
        <a
          href="https://console.anthropic.com/settings/keys"
          target="_blank"
          rel="noreferrer"
          className="text-accent underline-offset-2 hover:underline"
        >
          console.anthropic.com
        </a>
        .
      </p>
      <div className="flex flex-wrap gap-2">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-ant-..."
          spellCheck={false}
          className="border-line bg-surface2 text-ink placeholder:text-faint min-w-0 flex-1 rounded-full border px-4 py-2.5 font-mono text-[13px] outline-none focus:border-accent"
        />
        <button
          type="button"
          onClick={check}
          disabled={!key.trim() || checking}
          className="btn-primary cursor-pointer rounded-full px-5 py-2.5 text-[13.5px] disabled:cursor-not-allowed"
        >
          {checking ? 'Checking…' : 'Save'}
        </button>
      </div>
      {error && <p className="text-bad mt-3 mb-0 text-[13px]">{error}</p>}
    </div>
  );
}
