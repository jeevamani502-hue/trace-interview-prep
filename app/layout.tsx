import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { LangToggle } from '@/components/LangToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { UIText } from '@/components/ui/Text';
import { LangProvider } from '@/lib/i18n/core';

export const metadata: Metadata = {
  title: 'Trace — interview prep you can picture',
  description:
    'Interview preparation for C#/.NET, Angular, React, SQL, Python and Agentic AI, in English and Tamil. Pick fresher or experienced, then step through each concept as a real-world animation before you see the code.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <LangProvider>
          <header className="border-linesoft bg-ground/80 sticky top-0 z-50 border-b backdrop-blur-xl">
            <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-3 sm:gap-5 sm:px-6">
              <Link href="/" className="flex items-center gap-2 no-underline">
                <span className="from-accent to-accent2 flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-[13px] font-bold text-[#0a0a12]">
                  T
                </span>
                <span className="text-ink hidden text-[15px] font-semibold tracking-tight sm:inline">
                  Trace
                </span>
              </Link>

              <nav className="text-mid flex items-center gap-1 text-[13px]">
                <Link
                  href="/track/csharp"
                  className="hover:text-ink hover:bg-surface2 rounded-full px-2.5 py-1.5 no-underline transition-colors"
                >
                  <UIText k="navCsharp" />
                </Link>
                <Link
                  href="/path/fresher"
                  className="hover:text-ink hover:bg-surface2 rounded-full px-2.5 py-1.5 no-underline transition-colors"
                >
                  <UIText k="navFresher" />
                </Link>
                <Link
                  href="/practice"
                  className="hover:text-ink hover:bg-surface2 rounded-full px-2.5 py-1.5 no-underline transition-colors"
                >
                  <UIText k="navPractice" />
                </Link>
                <Link
                  href="/create"
                  className="hover:text-ink hover:bg-surface2 hidden rounded-full px-2.5 py-1.5 no-underline transition-colors sm:inline"
                >
                  <UIText k="navAdd" />
                </Link>
              </nav>

              <div className="ml-auto flex items-center gap-2">
                <LangToggle />
                <ThemeToggle />
              </div>
            </div>
          </header>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
