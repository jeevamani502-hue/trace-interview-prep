'use client';

import { useUI } from '@/components/ui/Text';
import type { Lesson } from '@/lib/lesson/types';
import { Code } from './Code';

/**
 * A topic, read top to bottom.
 *
 * No controls, no modes, nothing to press. Numbered steps, a short code
 * example where one helps, then the points to remember and the answers to say
 * out loud. Everything interactive on this page is optional and lives below.
 */
export function LessonView({ lesson, prompts }: { lesson: Lesson; prompts?: string[] }) {
  const t = useUI();

  return (
    <div>
      {lesson.oneLine && (
        <div className="border-accent bg-accentwash mb-8 rounded-xl border-l-[3px] px-5 py-4">
          <p className="text-accent m-0 mb-1 text-[11px] font-semibold tracking-wide uppercase">
            {t('lessonInOneLine')}
          </p>
          <p className="text-ink m-0 text-[15.5px] leading-relaxed">{lesson.oneLine}</p>
        </div>
      )}

      <h2 className="text-ink mt-0 mb-5 text-[21px]">
        {t('lessonStepsTitle', { count: lesson.steps.length })}
      </h2>

      <ol className="m-0 list-none space-y-5 p-0">
        {lesson.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span className="border-accent text-accent mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-ink mt-0 mb-1.5 text-[17px] leading-snug">{step.title}</h3>
              <p className="text-mid m-0 text-[14.5px] leading-relaxed">{step.body}</p>
              {step.code && <Code>{step.code}</Code>}
              {step.note && (
                <p className="border-linesoft text-faint mt-2.5 mb-0 border-l-2 pl-3 text-[13px] leading-relaxed">
                  {step.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {lesson.remember.length > 0 && (
        <section className="mt-10">
          <h2 className="text-ink mt-0 mb-1 text-[21px]">{t('lessonRemember')}</h2>
          <p className="text-faint mt-0 mb-4 text-[13px]">{t('lessonRememberLead')}</p>
          <ol className="m-0 list-none space-y-2.5 p-0">
            {lesson.remember.map((line, i) => (
              <li
                key={line}
                className="border-teal bg-tealwash text-ink flex gap-3 rounded-r-xl border-l-2 px-4 py-3 text-[14.5px] leading-relaxed"
              >
                <span className="text-teal shrink-0 font-semibold">{i + 1}</span>
                {line}
              </li>
            ))}
          </ol>
        </section>
      )}

      {lesson.qa && lesson.qa.length > 0 && (
        <section className="mt-10">
          <h2 className="text-ink mt-0 mb-4 text-[21px]">{t('lessonQaTitle')}</h2>
          <div className="space-y-4">
            {lesson.qa.map((item) => (
              <div key={item.q} className="card px-5 py-4">
                <p className="text-accent m-0 mb-2 text-[14.5px] font-semibold">Q. {item.q}</p>
                <p className="text-mid m-0 text-[14.5px] leading-relaxed">
                  <span className="text-teal font-semibold">A. </span>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Only shown for derived lessons, where the questions are unanswered
          prompts rather than paired Q&A. */}
      {(!lesson.qa || lesson.qa.length === 0) && prompts && prompts.length > 0 && (
        <section className="mt-10">
          <h2 className="text-ink mt-0 mb-4 text-[21px]">{t('lessonQaTitle')}</h2>
          <ul className="m-0 list-none space-y-2 p-0">
            {prompts.map((p, i) => (
              <li key={p} className="card flex items-start gap-3 px-4 py-3">
                <span className="text-accent mt-0.5 text-[12px] font-semibold">{i + 1}</span>
                <span className="text-ink text-[14px] leading-snug">{p}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
