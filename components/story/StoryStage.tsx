'use client';

import { useId } from 'react';
import type { SceneActor, SceneLink, Zone } from '@/lib/story/types';

const ZONE_TONE = {
  neutral: 'zone-neutral',
  warm: 'zone-warm',
  cool: 'zone-cool',
} as const;

const LINK_COLOR = {
  neutral: 'var(--c-mid)',
  good: 'var(--c-teal)',
  bad: 'var(--c-bad)',
} as const;

/**
 * The cartoon. Actors are absolutely positioned in percent, so moving one
 * between steps is a CSS transition of `left`/`top` — the waiter visibly walks
 * to the kitchen rather than teleporting. Reduced motion is handled globally
 * (globals.css collapses every duration), so this stays a plain diagram for
 * anyone who asked for that.
 */
export function StoryStage({
  zones,
  actors,
  links = [],
}: {
  zones: Zone[];
  actors: SceneActor[];
  links?: SceneLink[];
}) {
  const uid = useId().replace(/:/g, '');
  const at = new Map(actors.map((a) => [a.id, a] as const));
  const drawn = links
    .map((l) => ({ link: l, from: at.get(l.from), to: at.get(l.to) }))
    .filter((d): d is { link: SceneLink; from: SceneActor; to: SceneActor } =>
      Boolean(d.from && d.to),
    );

  return (
    <div className="border-line bg-code stage relative aspect-[16/10] max-h-[520px] min-h-[300px] w-full overflow-hidden rounded-md border">
      {zones.map((z) => (
        <div
          key={z.id}
          className={`absolute rounded-lg border border-dashed ${ZONE_TONE[z.tone ?? 'neutral']}`}
          style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
        >
          <span className="text-faint absolute top-1.5 left-2.5 font-mono text-[10px] tracking-[0.1em] uppercase">
            {z.label}
          </span>
        </div>
      ))}

      {/* Arrows sit under the sprites so an arrowhead never hides a face. */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          {(['neutral', 'good', 'bad'] as const).map((tone) => (
            <marker
              key={tone}
              id={`${uid}-${tone}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill={LINK_COLOR[tone]} />
            </marker>
          ))}
        </defs>
        {drawn.map(({ link, from, to }) => {
          const tone = link.tone ?? 'neutral';
          return (
            <line
              key={`${link.from}-${link.to}`}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              className={link.dashed ? 'link-ref' : 'link-flow'}
              style={{ stroke: LINK_COLOR[tone] }}
              strokeWidth={1.5}
              markerEnd={`url(#${uid}-${tone})`}
            />
          );
        })}
      </svg>

      {drawn
        .filter(({ link }) => link.label)
        .map(({ link, from, to }) => (
          <span
            key={`label-${link.from}-${link.to}`}
            className="border-line bg-surface text-mid absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border px-1.5 py-0.5 font-mono text-[9.5px] whitespace-nowrap"
            style={{ left: `${(from.x + to.x) / 2}%`, top: `${(from.y + to.y) / 2}%` }}
          >
            {link.label}
          </span>
        ))}

      {actors.map((a) => (
        <div
          key={a.id}
          className={`actor actor-${a.mood ?? 'idle'} ${a.focus ? 'actor-focus' : ''} absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-[left,top] duration-700 ease-in-out`}
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
        >
          {a.says && (
            <span className="bubble border-line bg-surface text-ink absolute bottom-full mb-1.5 max-w-[150px] rounded-md border px-2 py-1 text-center font-sans text-[11.5px] leading-tight">
              {a.says}
            </span>
          )}
          <span
            role="img"
            aria-label={a.label ?? a.emoji}
            className={`sprite leading-none ${a.big ? 'text-[38px] sm:text-[52px]' : 'text-[27px] sm:text-[36px]'}`}
          >
            {a.emoji}
          </span>
          {a.label && (
            <span className="text-faint mt-0.5 max-w-[112px] text-center font-mono text-[9.5px] leading-tight">
              {a.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
