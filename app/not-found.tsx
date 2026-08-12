import Link from 'next/link';
import { UIText } from '@/components/ui/Text';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-20 sm:px-6">
      <p className="grad-text text-[52px] font-bold">404</p>
      <UIText k="notFoundTitle" as="h1" className="text-ink mt-2 mb-3 text-[28px]" />
      <UIText k="notFoundBody" as="p" className="text-mid m-0 text-[14.5px] leading-relaxed" />
      <div className="mt-7 flex flex-wrap gap-3 text-[13px]">
        <Link href="/" className="btn-primary rounded-full px-5 py-2.5 no-underline">
          <UIText k="notFoundHome" />
        </Link>
        <Link href="/track/csharp" className="btn-ghost rounded-full px-4 py-2.5 no-underline">
          <UIText k="notFoundLadder" />
        </Link>
      </div>
    </main>
  );
}
