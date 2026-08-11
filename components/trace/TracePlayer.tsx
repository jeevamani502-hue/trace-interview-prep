'use client';

import { useTracePlayer } from '@/lib/trace/useTracePlayer';
import { sourceLines } from '@/lib/trace/reducer';
import type { TraceDoc, Tone } from '@/lib/trace/types';
import { ThreadsRenderer } from './ThreadsRenderer';

const TONE: Record<Tone, string> = {
  neutral: 'text-ink',
  good: 'text-teal',
  warn: 'text-accent',
  bad: 'text-bad',
};

/** How many log lines stay on screen; older ones scroll out of the tail. */
const LOG_TAIL = 4;

/** Renderer registry. Adding a lane is additive; the shell never changes. */
const RENDERERS = {
  threads: ThreadsRenderer,
  // tree, heap, marbles, rows, graph land here as each track is built out.
} as const;

export interface TracePlayerProps {
  doc: TraceDoc;
  /** Rendered top-right of the toolbar — used for the scenario switcher. */
  toolbar?: React.ReactNode;
  syncUrl?: boolean;
  initialStep?: number;
}

export function TracePlayer({ doc, toolbar, syncUrl = false, initialStep = 0 }: TracePlayerProps) {
  const player = useTracePlayer(doc, { syncUrl, initialStep });
  const { snapshot, step, index, total } = player;
  const Renderer = RENDERERS[doc.renderer as keyof typeof RENDERERS] ?? ThreadsRenderer;
  const lines = sourceLines(doc);
  const highlighted = new Set(snapshot.highlight);

  return (
    <section
      {...player.keyHandlers}
      aria-label={`${doc.title}. Use left and right arrow keys to step through.`}
      className="border-line bg-surface overflow-hidden rounded-md border"
    >
      <div className="border-line bg-surface2 flex flex-wrap items-center gap-3 border-b px-4 py-2.5 font-mono text-[11.5px]">
        <span className="text-ink font-semibold">{doc.id}</span>
        <span className="text-faint">← → to step · space to play</span>
        {toolbar ? <div className="ml-auto">{toolbar}</div> : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
        <div className="border-linesoft min-w-0 border-b p-4 md:border-r md:border-b-0">
          <p className="text-faint mb-2 flex justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
            <span>Source</span>
            <span>{doc.language}</span>
          </p>
          <div className="overflow-x-auto">
            {lines.map((line) => (
              <div
                key={line.n}
                className={`border-l-2 py-px pr-2 pl-1.5 font-mono text-[12px] leading-[1.7] whitespace-pre transition-colors duration-200 ${
                  highlighted.has(line.n)
                    ? 'border-accent bg-sel text-ink'
                    : 'text-mid border-transparent'
                }`}
              >
                <span className="text-faint inline-block w-5 select-none">{line.n}</span>
                {line.text}
              </div>
            ))}
          </div>
        </div>

        <Renderer snapshot={snapshot} />
      </div>

      {snapshot.metricOrder.length > 0 && (
        <div className="bg-linesoft border-line grid grid-cols-2 gap-px border-y sm:grid-cols-3">
          {snapshot.metricOrder.map((key) => {
            const m = snapshot.metrics[key];
            return (
              <div key={key} className="bg-surface px-3.5 py-2">
                <div className="text-faint font-mono text-[9.5px] tracking-[0.1em] uppercase">
                  {key}
                </div>
                <div
                  className={`font-mono text-[15px] font-semibold tabular-nums ${TONE[m.tone]}`}
                >
                  {m.value}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="border-linesoft border-t p-4">
        <p className="text-accent mb-1.5 font-mono text-xs font-semibold">
          {index + 1}. {step.title}
        </p>
        <p aria-live="polite" className="text-ink m-0 font-sans text-[13.5px] leading-relaxed">
          {step.narration}
        </p>
        {step.misconception && (
          <p className="border-bad bg-badwash text-ink mt-2.5 border-l-2 py-2 pr-3 pl-3 font-sans text-[12.6px] leading-snug">
            <span className="text-bad font-mono text-[10px] tracking-wider uppercase">
              Kills the idea that
            </span>
            <br />
            {step.misconception}
          </p>
        )}
      </div>

      {snapshot.log.length > 0 && (
        <div className="border-linesoft bg-code border-t px-4 py-2.5">
          <p className="text-faint mb-1 font-mono text-[10px] tracking-[0.12em] uppercase">
            Runtime log
          </p>
          <ol className="m-0 list-none p-0">
            {snapshot.log.slice(-LOG_TAIL).map((line, i, shown) => (
              <li
                key={`${index}-${i}-${line}`}
                className={`font-mono text-[11px] leading-[1.55] whitespace-pre-wrap ${
                  i === shown.length - 1 ? 'text-ink' : 'text-faint'
                }`}
              >
                <span className="select-none opacity-50">{'> '}</span>
                {line}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="border-line bg-surface2 flex items-center gap-2 border-t px-4 py-2.5">
        <Btn onClick={player.prev} label="Previous step" disabled={index === 0}>
          ◀
        </Btn>
        <Btn onClick={player.toggle} label={player.playing ? 'Pause' : 'Play'}>
          {player.playing ? '❚❚ pause' : '▶ play'}
        </Btn>
        <Btn onClick={player.next} label="Next step" disabled={player.atEnd}>
          ▶
        </Btn>
        <Btn onClick={player.reset} label="Restart">
          ↺
        </Btn>
        <input
          type="range"
          min={0}
          max={total - 1}
          value={index}
          onChange={(e) => player.goTo(Number(e.target.value))}
          aria-label="Step"
          className="accent-accent min-w-20 flex-1"
        />
        <span className="text-mid font-mono text-[11px] tabular-nums">
          {index + 1} / {total}
        </span>
      </div>
    </section>
  );
}

function Btn({
  children,
  onClick,
  label,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="border-line bg-surface text-ink hover:border-accent hover:text-accent cursor-pointer rounded-sm border px-2.5 py-1 font-mono text-[11.5px] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink"
    >
      {children}
    </button>
  );
}
