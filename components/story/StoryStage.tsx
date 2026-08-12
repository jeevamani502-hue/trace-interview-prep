'use client';

import { useId } from 'react';
import type { SceneActor, SceneLink, Zone } from '@/lib/story/types';
import { Cartoon } from './Cartoon';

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
 * The animation itself.
 *
 * Actors are absolutely positioned in percent, so moving one between steps is a
 * transition of left/top with a slight overshoot — the sprite walks rather than
 * cuts. Everything else on the stage is deliberately quiet: soft zone cards,
 * thin arrows, one accent ring at most, so the eye goes to what moved.
 */
export function StoryStage({
  zones,
  actors,
  links = [],
  speaker,
}: {
  zones: Zone[];
  actors: SceneActor[];
  links?: SceneLink[];
  /** Actor id currently speaking — their mouth moves. */
  speaker?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const at = new Map(actors.map((a) => [a.id, a] as const));
  const drawn = links
    .map((l) => ({ link: l, from: at.get(l.from), to: at.get(l.to) }))
    .filter((d): d is { link: SceneLink; from: SceneActor; to: SceneActor } =>
      Boolean(d.from && d.to),
    );

  return (
    <div className="stage border-line relative aspect-[16/10] max-h-[540px] min-h-[320px] w-full overflow-hidden rounded-2xl border">
      {zones.map((z) => (
        <div
          key={z.id}
          className={`zone ${ZONE_TONE[z.tone ?? 'neutral']} absolute`}
          style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
        >
          <span className="text-faint bg-surface/70 absolute top-2 left-3 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide">
            {z.label}
          </span>
        </div>
      ))}

      {/* Arrows sit under the sprites so an arrowhead never covers a face. */}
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
              style={{ stroke: LINK_COLOR[tone], opacity: 0.85 }}
              strokeWidth={1.75}
              strokeLinecap="round"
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
            className="border-line bg-surface text-mid absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-sm"
            style={{ left: `${(from.x + to.x) / 2}%`, top: `${(from.y + to.y) / 2}%` }}
          >
            {link.label}
          </span>
        ))}

      {actors.map((a) => (
        <div
          key={a.id}
          className={`actor actor-${a.mood ?? 'idle'} ${a.focus ? 'actor-focus' : ''} absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center`}
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
        >
          {a.says && (
            <span className="bubble border-line bg-surface text-ink absolute bottom-full mb-2 max-w-[160px] rounded-2xl rounded-bl-sm border px-2.5 py-1.5 text-center text-[12px] leading-tight shadow-md">
              {a.says}
            </span>
          )}
          {a.character ? (
            <span className="sprite block" role="img" aria-label={a.label ?? a.character}>
              <Cartoon
                role={a.character}
                mood={a.mood}
                talking={speaker === a.id}
                size={a.big ? 92 : 74}
              />
            </span>
          ) : (
            <span
              role="img"
              aria-label={a.label ?? a.emoji}
              className={`sprite leading-none ${a.big ? 'text-[42px] sm:text-[58px]' : 'text-[30px] sm:text-[40px]'}`}
            >
              {a.emoji}
            </span>
          )}
          {a.label && (
            <span className="text-mid bg-surface/75 mt-1 max-w-[128px] rounded-full px-2 py-0.5 text-center text-[10px] leading-tight font-medium backdrop-blur-sm">
              {a.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
