'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <p className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-4">404</p>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {t.notFound.title}
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto mb-8">
        {t.notFound.description}
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {t.notFound.backHome}
        </Link>
        <Link
          href="/projects"
          className="bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700 px-6 py-3 rounded-lg transition"
        >
          {t.notFound.viewProjects}
        </Link>
      </div>
    </div>
  );
}
