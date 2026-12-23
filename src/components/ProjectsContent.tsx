'use client';

import { useMemo, useState } from 'react';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';

export default function ProjectsContent() {
  const { t } = useLanguage();
  const [selectedTech, setSelectedTech] = useState<string>('ALL');

  const technologies = useMemo(() => {
    const unique = new Set<string>();
    projects.forEach((project) => {
      project.technologies.forEach((tech) => unique.add(tech));
    });
    return Array.from(unique);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'ALL') return projects;
    return projects.filter((project) => project.technologies.includes(selectedTech));
  }, [selectedTech]);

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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <header className="mb-10">
          <p className="font-mono text-xs tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-3">
            {`// ${t.projectsPage.eyebrow}`}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white mb-4">
            {t.projectsPage.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            {t.projectsPage.subtitle}
          </p>
        </header>

        {/* Technology filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setSelectedTech('ALL')}
            className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
              selectedTech === 'ALL'
                ? 'border-zinc-950 bg-zinc-950 text-white dark:border-indigo-400/60 dark:bg-indigo-500/20 dark:text-indigo-200'
                : 'border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            {t.projectsPage.filterAll}
          </button>
          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setSelectedTech(tech)}
              className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                selectedTech === tech
                  ? 'border-zinc-950 bg-zinc-950 text-white dark:border-indigo-400/60 dark:bg-indigo-500/20 dark:text-indigo-200'
                  : 'border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </div>
    </div>
  );
}
