import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <p className="text-accent font-mono text-[11px] tracking-[0.16em] uppercase">404</p>
      <h1 className="text-ink mt-3 mb-3 font-serif text-[28px] font-normal">
        There is nothing at this address.
      </h1>
      <p className="text-mid m-0 font-sans text-[14px] leading-relaxed">
        The concept you were looking for may not have been written yet — the catalogue lists what is
        planned alongside what is ready.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 font-sans text-[13px]">
        <Link
          href="/"
          className="border-accent bg-accent text-ground rounded-sm border px-3 py-1.5 font-semibold no-underline hover:opacity-90"
        >
          Start over
        </Link>
        <Link
          href="/track/csharp"
          className="border-line text-mid hover:border-accent hover:text-accent rounded-sm border px-3 py-1.5 no-underline"
        >
          The C# ladder
        </Link>
      </div>
    </main>
  );
}
