'use client';

import { personalInfo } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from '@/components/Icons';

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { href: personalInfo.github, label: 'GitHub', Icon: GitHubIcon, external: true },
    { href: personalInfo.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, external: true },
    { href: personalInfo.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, external: true },
    { href: `mailto:${personalInfo.email}`, label: 'Email', Icon: MailIcon, external: false },
  ];

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#09090B] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 text-center sm:text-left">
          © {new Date().getFullYear()} Juan Alexis Aguirre Saavedra · {t.footer.tagline}
        </p>
        <div className="flex items-center gap-2">
          {links.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.02] text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
