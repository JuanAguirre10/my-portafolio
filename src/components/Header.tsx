'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-none dark:border-b dark:border-gray-800 sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white">
            JA.
          </Link>
          <div className="flex items-center gap-6">
            <ul className="flex gap-6">
              <li>
                <Link
                  href="/"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  {t.nav.about}
                </Link>
              </li>
            </ul>
            <div
              className="flex items-center gap-1 border-l border-gray-200 dark:border-gray-700 pl-4 text-sm"
              role="group"
              aria-label={t.nav.langToggleAria}
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-1.5 py-0.5 rounded transition cursor-pointer ${
                  lang === 'en'
                    ? 'font-bold text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                EN
              </button>
              <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
                className={`px-1.5 py-0.5 rounded transition cursor-pointer ${
                  lang === 'es'
                    ? 'font-bold text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
