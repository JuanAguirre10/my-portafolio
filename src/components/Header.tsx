'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/components/LanguageProvider';
import { useTheme } from '@/components/ThemeProvider';
import {
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from '@/components/Icons';

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/projects', label: t.nav.projects },
    { href: '/about', label: t.nav.about },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#09090B]/75 backdrop-blur-xl transition-colors duration-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white justify-self-start"
        >
          JA<span className="text-indigo-600 dark:text-indigo-400">.</span>
        </Link>

        {/* Center Navigation Pill (Desktop) */}
        <ul className="hidden md:flex items-center gap-1 rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? 'bg-zinc-950 text-white dark:bg-white/10 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls Capsule (Language + Theme) */}
        <div className="flex items-center gap-2 justify-self-end">
          <div className="flex items-center rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] p-1 shadow-xs">
            <div
              className="flex items-center gap-0.5 pl-1.5 pr-1"
              role="group"
              aria-label={t.nav.langToggleAria}
            >
              <GlobeIcon className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 rounded-full font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-indigo-600 text-white dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
                className={`px-2 py-1 rounded-full font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  lang === 'es'
                    ? 'bg-indigo-600 text-white dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                ES
              </button>
            </div>

            <span
              className="h-4 w-px bg-zinc-200 dark:bg-white/[0.1] mx-0.5"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? t.nav.themeToggleToLight : t.nav.themeToggleToDark
              }
              title={
                theme === 'dark' ? t.nav.themeToggleToLight : t.nav.themeToggleToDark
              }
              className="p-1.5 rounded-full text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <SunIcon className="w-3.5 h-3.5" />
              ) : (
                <MoonIcon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-full border border-zinc-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-200 cursor-pointer"
          >
            {menuOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/95 dark:bg-[#09090B]/95 backdrop-blur-xl px-4 py-3">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-zinc-950 text-white dark:bg-white/10 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
