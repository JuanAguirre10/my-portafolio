'use client';

import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';
import { ArrowUpRightIcon } from '@/components/Icons';

export default function HomeContent() {
  const { t } = useLanguage();
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="relative overflow-hidden">
      {/* Subtle tech grid + radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-tech-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hero-glow"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-24 sm:pt-24 sm:pb-28">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center mb-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 backdrop-blur-sm mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t.hero.available}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-zinc-950 dark:text-white mb-4">
              {personalInfo.name}
            </h1>

            <p className="font-mono text-sm sm:text-base font-medium text-indigo-600 dark:text-indigo-400 mb-6">
              {`> ${t.hero.title}`}
            </p>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed mb-9">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-6 py-3 text-sm font-semibold hover:bg-indigo-600 dark:hover:bg-indigo-300 transition-colors"
              >
                {t.hero.viewProjects}
                <ArrowUpRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/[0.14] bg-white/80 dark:bg-white/[0.03] text-zinc-900 dark:text-zinc-100 px-6 py-3 text-sm font-medium hover:border-indigo-500/50 dark:hover:border-indigo-400/50 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                {t.hero.aboutMe}
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px]">
              <div
                className="absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/35 via-transparent to-zinc-500/20 blur-[1px]"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/[0.1] bg-zinc-100 dark:bg-[#111114] shadow-2xl shadow-zinc-950/10 dark:shadow-black/50">
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 320px, 340px"
                />
              </div>

              <div className="absolute -bottom-3 -left-3 sm:-left-6 font-mono text-[11px] font-medium px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/[0.12] bg-white/95 dark:bg-[#111114]/95 text-zinc-800 dark:text-zinc-200 shadow-lg backdrop-blur-md">
                {t.hero.chipRepos}
              </div>
              <div className="absolute -top-3 -right-3 sm:-right-5 font-mono text-[11px] font-medium px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/[0.12] bg-white/95 dark:bg-[#111114]/95 text-indigo-600 dark:text-indigo-300 shadow-lg backdrop-blur-md">
                {t.hero.chipTecsup}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                {`01 // ${t.hero.selectedWorkEyebrow}`}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t.hero.featuredProjects}
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
            >
              {t.hero.viewAllProjects}
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
