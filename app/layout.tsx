import type { Metadata } from 'next';
import './globals.css';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Trace — interview prep you can picture',
  description:
    'Interview preparation for C#/.NET, Angular, React, SQL, Python and Agentic AI. Pick fresher or experienced, then step through each concept as a real-world cartoon before you see the code.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="border-line border-b">
          <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3">
            <Link
              href="/"
              className="font-mono text-accent text-sm tracking-[0.14em] uppercase no-underline"
            >
              Trace
            </Link>
            <nav className="font-mono text-mid flex gap-4 text-xs">
              <Link href="/track/csharp" className="hover:text-ink no-underline">
                c#
              </Link>
              <Link href="/path/fresher" className="hover:text-ink no-underline">
                fresher
              </Link>
              <Link href="/path/experienced" className="hover:text-ink no-underline">
                experienced
              </Link>
            </nav>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
