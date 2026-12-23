'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import { ArrowUpRightIcon } from '@/components/Icons';

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-glow"
        aria-hidden="true"
      />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 py-28 sm:py-36 text-center">
        <p className="font-mono text-7xl sm:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-zinc-950 to-zinc-400 dark:from-white dark:to-zinc-600 mb-4">
          404
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
          {t.notFound.title}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-md mx-auto mb-9">
          {t.notFound.description}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-6 py-3 text-sm font-semibold hover:bg-indigo-600 dark:hover:bg-indigo-300 transition-colors"
          >
            {t.notFound.backHome}
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/[0.14] bg-white/80 dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 px-6 py-3 text-sm font-medium hover:border-indigo-500/50 dark:hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
          >
            {t.notFound.viewProjects}
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
