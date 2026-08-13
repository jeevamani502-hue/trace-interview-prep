import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MyTrack } from '@/components/generate/MyTrack';

export const metadata: Metadata = {
  title: 'Your subject — Trace',
};

/**
 * One page for every generated subject.
 *
 * A subject that did not exist at build time has no route to prerender, so the
 * track and topic ride in the query string and the whole view renders in the
 * browser from what is stored there.
 */
export default function MyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 sm:px-6 sm:py-14">
      <Suspense fallback={null}>
        <MyTrack />
      </Suspense>
    </main>
  );
}
