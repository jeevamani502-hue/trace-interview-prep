'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { clampStep, snapshotAt } from './reducer';
import type { TraceDoc, TraceSnapshot, TraceStep } from './types';

export interface TracePlayer {
  index: number;
  step: TraceStep;
  snapshot: TraceSnapshot;
  total: number;
  playing: boolean;
  atEnd: boolean;
  next: () => void;
  prev: () => void;
  reset: () => void;
  goTo: (i: number) => void;
  toggle: () => void;
  /** Spread onto the container element to get arrow-key scrubbing. */
  keyHandlers: { tabIndex: number; onKeyDown: (e: React.KeyboardEvent) => void };
}

export interface TracePlayerOptions {
  /** Milliseconds per step during playback. Ignored when motion is reduced. */
  speedMs?: number;
  /** Sync the current step to ?step= so a frame can be linked and shared. */
  syncUrl?: boolean;
  initialStep?: number;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function useTracePlayer(doc: TraceDoc, options: TracePlayerOptions = {}): TracePlayer {
  const { speedMs = 1600, syncUrl = false, initialStep = 0 } = options;
  const [index, setIndex] = useState(() => clampStep(doc, initialStep));
  const [playing, setPlaying] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const docRef = useRef(doc);

  // Switching documents (e.g. the await/.Result scenario toggle) restarts cleanly.
  useEffect(() => {
    if (docRef.current !== doc) {
      docRef.current = doc;
      setIndex(0);
      setPlaying(false);
    }
  }, [doc]);

  const total = doc.steps.length;
  const atEnd = index >= total - 1;

  const goTo = useCallback((i: number) => setIndex(clampStep(docRef.current, i)), []);
  const next = useCallback(() => setIndex((i) => clampStep(docRef.current, i + 1)), []);
  const prev = useCallback(() => setIndex((i) => clampStep(docRef.current, i - 1)), []);
  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);
  const toggle = useCallback(() => setPlaying((p) => !p), []);

  // Playback. Stops at the end rather than looping: an explanation has an ending.
  useEffect(() => {
    if (!playing) return;
    if (atEnd) {
      setPlaying(false);
      return;
    }
    const delay = reducedMotion ? Math.max(speedMs, 2400) : speedMs;
    const t = window.setTimeout(() => setIndex((i) => clampStep(docRef.current, i + 1)), delay);
    return () => window.clearTimeout(t);
  }, [playing, index, atEnd, speedMs, reducedMotion]);

  // Deep-linkable frames. replaceState keeps the back button usable.
  useEffect(() => {
    if (!syncUrl) return;
    const url = new URL(window.location.href);
    if (index === 0) url.searchParams.delete('step');
    else url.searchParams.set('step', String(index + 1));
    window.history.replaceState(null, '', url);
  }, [index, syncUrl]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'l':
          e.preventDefault();
          next();
          break;
        case 'ArrowLeft':
        case 'h':
          e.preventDefault();
          prev();
          break;
        case ' ':
          e.preventDefault();
          toggle();
          break;
        case 'Home':
          e.preventDefault();
          reset();
          break;
        case 'End':
          e.preventDefault();
          goTo(total - 1);
          break;
        default:
          break;
      }
    },
    [next, prev, toggle, reset, goTo, total],
  );

  const snapshot = useMemo(() => snapshotAt(doc, index), [doc, index]);

  return {
    index,
    step: doc.steps[clampStep(doc, index)],
    snapshot,
    total,
    playing,
    atEnd,
    next,
    prev,
    reset,
    goTo,
    toggle,
    keyHandlers: { tabIndex: 0, onKeyDown },
  };
}
