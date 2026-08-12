'use client';

import { useLocale } from '@/lib/i18n/core';
import { ui, type UIKey } from '@/lib/i18n/ui';

/**
 * Leaf components so a server page can stay a server page.
 *
 * Language is client state, but only the words depend on it — everything around
 * them is still prerendered. Rendering the text through these keeps the page
 * shells static while the strings swap the instant you change language.
 */

type Tag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div' | 'li';

/** A fixed interface string, from the UI dictionary. */
export function UIText({
  k,
  vars,
  as: Tag = 'span',
  className,
}: {
  k: UIKey;
  vars?: Record<string, string | number>;
  as?: Tag;
  className?: string;
}) {
  const locale = useLocale();
  return <Tag className={className}>{ui(locale, k, vars)}</Tag>;
}

/** A piece of content that has its own translation, e.g. a concept title. */
export function CText({
  en,
  ta,
  as: Tag = 'span',
  className,
}: {
  en: string;
  ta?: string;
  as?: Tag;
  className?: string;
}) {
  const locale = useLocale();
  return <Tag className={className}>{locale === 'ta' && ta ? ta : en}</Tag>;
}

/** Plain-string version for attributes and interpolation. */
export function useUI() {
  const locale = useLocale();
  return (k: UIKey, vars?: Record<string, string | number>) => ui(locale, k, vars);
}
