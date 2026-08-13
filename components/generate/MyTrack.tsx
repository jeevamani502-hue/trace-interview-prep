'use client';

import { useSearchParams } from 'next/navigation';
import { TrackViewer } from './TrackViewer';

/** Reads which subject and topic to show. Split out so the page can Suspend it. */
export function MyTrack() {
  const params = useSearchParams();
  const track = params.get('track');
  const topic = params.get('topic') ?? undefined;

  if (!track) return null;
  return <TrackViewer trackId={track} topic={topic} />;
}
