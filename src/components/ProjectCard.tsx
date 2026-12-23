'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { useLanguage } from '@/components/LanguageProvider';
import { ArrowUpRightIcon } from '@/components/Icons';

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const { t } = useLanguage();
  const translated = t.projectTranslations[project.slug];
  const title = translated?.title ?? project.title;
  const description = translated?.description ?? project.description;

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <div className="group h-full flex flex-col rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:shadow-xl hover:shadow-zinc-950/5 dark:hover:shadow-indigo-950/25">
        <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={project.image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading={priority ? 'eager' : 'lazy'}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
            aria-hidden="true"
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
              {title}
            </h3>
            <ArrowUpRightIcon className="w-4 h-4 shrink-0 mt-1 text-zinc-400 dark:text-zinc-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed line-clamp-2 flex-1">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 mt-5 pt-4 border-t border-zinc-100 dark:border-white/[0.06]">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 px-2.5 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500 px-1">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
