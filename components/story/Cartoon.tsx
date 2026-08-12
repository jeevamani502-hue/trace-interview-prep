'use client';

import type { CharacterRole, Mood } from '@/lib/story/types';

/**
 * Drawn cartoon people, not emoji.
 *
 * Each character is one inline SVG so it inherits the theme, scales cleanly and
 * needs no assets. The parts that sell it as alive are small: eyes that blink on
 * their own timer, a mouth that actually moves while the character is speaking,
 * and a body that breathes.
 */

interface Palette {
  skin: string;
  hair: string;
  top: string;
  topDark: string;
  accent?: string;
  hat?: 'toque' | 'none';
  hairStyle: 'short' | 'long' | 'bun';
}

const PALETTES: Record<CharacterRole, Palette> = {
  narrator: { skin: '#f0c19a', hair: '#3a2a22', top: '#8b7cff', topDark: '#6a5cd8', hairStyle: 'short' },
  waiter: { skin: '#eab98e', hair: '#2b2018', top: '#2f3346', topDark: '#232735', accent: '#e0554f', hairStyle: 'short' },
  waitress: { skin: '#f2c6a0', hair: '#4a2e20', top: '#2f3346', topDark: '#232735', accent: '#e0554f', hairStyle: 'bun' },
  chef: { skin: '#e8b489', hair: '#33261c', top: '#f2f2f7', topDark: '#d8d8e4', hat: 'toque', hairStyle: 'short' },
  customer: { skin: '#d9a273', hair: '#221a14', top: '#35d5ee', topDark: '#26b0c6', hairStyle: 'short' },
  customer2: { skin: '#f3cfae', hair: '#5c3a26', top: '#3ddba8', topDark: '#2eb489', hairStyle: 'long' },
  customer3: { skin: '#c98a5f', hair: '#1b1410', top: '#ffb057', topDark: '#e0913a', hairStyle: 'bun' },
  clerk: { skin: '#ecbc93', hair: '#2e2118', top: '#5b6bb5', topDark: '#47549b', hairStyle: 'short' },
  cook: { skin: '#e5ad81', hair: '#3d2a1e', top: '#f7f7fb', topDark: '#dcdce8', hat: 'toque', hairStyle: 'long' },
  guest: { skin: '#f0c19a', hair: '#43301f', top: '#ff7a8f', topDark: '#e05f75', hairStyle: 'long' },
};

export function Cartoon({
  role,
  talking = false,
  mood = 'idle',
  size = 96,
  flip = false,
}: {
  role: CharacterRole;
  talking?: boolean;
  mood?: Mood;
  size?: number;
  flip?: boolean;
}) {
  const p = PALETTES[role] ?? PALETTES.narrator;
  const sad = mood === 'sad';
  const happy = mood === 'happy';
  const sleepy = mood === 'waiting';

  return (
    <svg
      viewBox="0 0 100 150"
      width={size}
      height={(size * 150) / 100}
      className={`cartoon cartoon-${mood} ${talking ? 'is-talking' : ''}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined, overflow: 'visible' }}
      aria-hidden="true"
    >
      {/* ground shadow keeps the character standing on something */}
      <ellipse cx="50" cy="145" rx="26" ry="4.5" fill="rgb(0 0 0 / 0.22)" />

      <g className="cartoon-body">
        {/* legs */}
        <rect x="38" y="112" width="10" height="30" rx="5" fill={p.topDark} />
        <rect x="52" y="112" width="10" height="30" rx="5" fill={p.topDark} />

        {/* torso */}
        <path d="M28 76 Q28 64 50 64 Q72 64 72 76 L76 118 Q50 126 24 118 Z" fill={p.top} />
        {p.accent && <path d="M46 66 L50 76 L54 66 Z" fill={p.accent} />}
        {/* collar */}
        <path d="M42 64 L50 74 L58 64" fill="none" stroke={p.topDark} strokeWidth="2.5" strokeLinecap="round" />

        {/* arms */}
        <g className="cartoon-arm-l">
          <rect x="18" y="76" width="9" height="34" rx="4.5" fill={p.top} />
          <circle cx="22.5" cy="112" r="6" fill={p.skin} />
        </g>
        <g className="cartoon-arm-r">
          <rect x="73" y="76" width="9" height="34" rx="4.5" fill={p.top} />
          <circle cx="77.5" cy="112" r="6" fill={p.skin} />
        </g>

        {/* neck + head */}
        <rect x="45" y="54" width="10" height="12" rx="4" fill={p.skin} />
        <g className="cartoon-head">
          <circle cx="50" cy="36" r="22" fill={p.skin} />

          {/* hair */}
          {p.hairStyle === 'short' && (
            <path d="M28 32 Q30 12 50 12 Q70 12 72 32 Q66 22 50 22 Q34 22 28 32 Z" fill={p.hair} />
          )}
          {p.hairStyle === 'long' && (
            <>
              <path d="M27 34 Q28 11 50 11 Q72 11 73 34 Q66 21 50 21 Q34 21 27 34 Z" fill={p.hair} />
              <path d="M27 32 Q22 48 26 60 L33 58 Q29 45 31 34 Z" fill={p.hair} />
              <path d="M73 32 Q78 48 74 60 L67 58 Q71 45 69 34 Z" fill={p.hair} />
            </>
          )}
          {p.hairStyle === 'bun' && (
            <>
              <path d="M28 32 Q30 12 50 12 Q70 12 72 32 Q66 22 50 22 Q34 22 28 32 Z" fill={p.hair} />
              <circle cx="50" cy="9" r="8" fill={p.hair} />
            </>
          )}

          {p.hat === 'toque' && (
            <g>
              <rect x="31" y="14" width="38" height="8" rx="3" fill="#ffffff" />
              <path
                d="M33 15 Q29 2 40 4 Q44 -3 50 3 Q56 -3 60 4 Q71 2 67 15 Z"
                fill="#ffffff"
                stroke="#e2e2ee"
                strokeWidth="1"
              />
            </g>
          )}

          {/* eyes — the blink is a scaleY animation in globals.css */}
          <g className="cartoon-eyes">
            <ellipse cx="42" cy="36" rx="3" ry="3.6" fill="#1a1a26" />
            <ellipse cx="58" cy="36" rx="3" ry="3.6" fill="#1a1a26" />
          </g>
          {sleepy && (
            <g stroke="#1a1a26" strokeWidth="2" strokeLinecap="round">
              <line x1="38" y1="35" x2="46" y2="35" />
              <line x1="54" y1="35" x2="62" y2="35" />
            </g>
          )}

          {/* brows carry most of the mood */}
          <g stroke={p.hair} strokeWidth="2.2" strokeLinecap="round" fill="none">
            {sad ? (
              <>
                <path d="M37 28 L47 31" />
                <path d="M63 28 L53 31" />
              </>
            ) : happy ? (
              <>
                <path d="M37 29 Q42 26 47 29" />
                <path d="M53 29 Q58 26 63 29" />
              </>
            ) : (
              <>
                <path d="M37 29 L46 28.5" />
                <path d="M63 29 L54 28.5" />
              </>
            )}
          </g>

          {/* mouth — open/close while talking, otherwise a smile or a frown */}
          {talking ? (
            <ellipse className="cartoon-mouth" cx="50" cy="46" rx="5.5" ry="4.5" fill="#7a2a34" />
          ) : sad ? (
            <path d="M44 49 Q50 44 56 49" fill="none" stroke="#7a2a34" strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <path
              d={happy ? 'M42 44 Q50 53 58 44' : 'M45 45 Q50 49 55 45'}
              fill="none"
              stroke="#7a2a34"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}

          {happy && (
            <>
              <circle cx="35" cy="43" r="3.4" fill="#ff8fa3" opacity="0.5" />
              <circle cx="65" cy="43" r="3.4" fill="#ff8fa3" opacity="0.5" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}
