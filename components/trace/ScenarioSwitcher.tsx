'use client';

import { useEffect, useState } from 'react';
import type { Scenario } from '@/content/registry';
import { TracePlayer } from './TracePlayer';

/**
 * Holds which scenario is on screen and keeps it in the URL, so a link can
 * carry both the comparison branch and the frame: ?scenario=result&step=4.
 *
 * Switching documents resets the player to step 1 (see useTracePlayer), which
 * is the right behaviour for a comparison: you re-watch it from the top.
 */
export function ScenarioSwitcher({ scenarios }: { scenarios: Scenario[] }) {
  const [activeKey, setActiveKey] = useState(scenarios[0].key);
  const [initialStep, setInitialStep] = useState(0);
  const active = scenarios.find((s) => s.key === activeKey) ?? scenarios[0];

  // Static page: the deep link is applied on arrival rather than at render.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get('scenario');
    if (s && scenarios.some((x) => x.key === s)) setActiveKey(s);
    const step = Number(p.get('step'));
    if (Number.isFinite(step) && step > 1) setInitialStep(step - 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function select(key: string) {
    if (key === activeKey) return;
    setActiveKey(key);
    setInitialStep(0);
    const url = new URL(window.location.href);
    // The player owns ?step= and will clear it as the index resets to 0.
    if (key === scenarios[0].key) url.searchParams.delete('scenario');
    else url.searchParams.set('scenario', key);
    window.history.replaceState(null, '', url);
  }

  return (
    <TracePlayer
      // initialStep is only read when the player mounts, so remount when the
      // deep link resolves or the scenario changes.
      key={`${active.key}-${initialStep}`}
      doc={active.doc}
      syncUrl
      initialStep={initialStep}
      toolbar={
        scenarios.length > 1 ? (
          <div
            role="group"
            aria-label="Scenario"
            className="border-line flex overflow-hidden rounded-sm border"
          >
            {scenarios.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => select(s.key)}
                aria-pressed={s.key === activeKey}
                className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  s.key === activeKey
                    ? 'bg-accent text-ground font-semibold'
                    : 'bg-surface text-mid hover:text-accent'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        ) : null
      }
    />
  );
}
