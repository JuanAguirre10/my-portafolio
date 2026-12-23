'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { useLanguage } from '@/components/LanguageProvider';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from '@/components/Icons';

export default function ProjectDetailContent({ project }: { project: Project }) {
  const { t } = useLanguage();
  const translated = t.projectTranslations[project.slug];
  const title = translated?.title ?? project.title;
  const description = translated?.description ?? project.description;

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-tech-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-hero-glow"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors mb-8"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          {t.projectsPage.backToProjects}
        </Link>

        <article>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mb-8">
            {title}
          </h1>

          <div className="relative aspect-[16/9] w-full mb-10 rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/[0.1] bg-zinc-100 dark:bg-[#111114] shadow-2xl shadow-zinc-950/10 dark:shadow-black/40">
            <Image
              src={project.image}
              alt={title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1024px"
            />
          </div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
            <div className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 sm:p-8">
              <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {description}
              </p>
            </div>

            <aside className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
                {t.projectsPage.detailsHeading}
              </p>

              <div className="mb-6">
                <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-3">
                  {t.projectsPage.technologiesUsed}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-5 border-t border-zinc-100 dark:border-white/[0.06]">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-5 py-2.5 text-sm font-semibold hover:bg-indigo-600 dark:hover:bg-indigo-300 transition-colors"
                  >
                    {t.projectsPage.viewDemo}
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-white/[0.14] bg-transparent text-zinc-900 dark:text-zinc-100 px-5 py-2.5 text-sm font-medium hover:border-indigo-500/50 dark:hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    {t.projectsPage.viewCode}
                  </a>
                )}
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
