import type { Metadata } from 'next';
import Link from 'next/link';
import { PROFILE } from '@/data/profile';
import './globals.css';

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: PROFILE.headline,
  openGraph: {
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.headline,
    type: 'website',
    locale: 'ja_JP',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                TT
              </span>
              <span>{PROFILE.name}</span>
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
              <a href="#projects" className="transition hover:text-blue-600">
                開発実績
              </a>
              <a href="#philosophy" className="transition hover:text-blue-600">
                開発スタンス
              </a>
              <a href="#writing" className="transition hover:text-blue-600">
                Qiita記事
              </a>
              <a href="#skills" className="transition hover:text-blue-600">
                スキル・資格
              </a>
              <a href="#workstyle" className="transition hover:text-blue-600">
                働き方
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6">
            <p>© {new Date().getFullYear()} {PROFILE.name} ({PROFILE.nameJa})</p>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-800"
              >
                GitHub
              </a>
              <a
                href={PROFILE.links.qiita}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-800"
              >
                Qiita
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
