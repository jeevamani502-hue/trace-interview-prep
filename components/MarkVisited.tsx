'use client';

import { useEffect } from 'react';
import { markVisited } from '@/lib/progress';

/** Records that this concept was opened, so the path can tick it off. */
export function MarkVisited({ conceptId }: { conceptId: string }) {
  useEffect(() => markVisited(conceptId), [conceptId]);
  return null;
}
