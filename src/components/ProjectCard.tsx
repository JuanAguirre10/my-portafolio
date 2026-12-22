'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { useLanguage } from '@/components/LanguageProvider';

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { t } = useLanguage();
  const translated = t.projectTranslations[project.slug];
  const title = translated?.title ?? project.title;
  const description = translated?.description ?? project.description;

  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="group bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 rounded-lg shadow overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={project.image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            loading={priority ? 'eager' : 'lazy'}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-2 py-1 rounded text-sm"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-gray-700 dark:text-gray-300 text-sm">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
