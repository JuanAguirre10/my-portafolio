'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { useLanguage } from '@/components/LanguageProvider';

export default function ProjectDetailContent({ project }: { project: Project }) {
  const { t } = useLanguage();
  const translated = t.projectTranslations[project.slug];
  const title = translated?.title ?? project.title;
  const description = translated?.description ?? project.description;

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href="/projects"
        className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-block mb-6"
      >
        {t.projectsPage.backToProjects}
      </Link>

      <article>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3">
          {title}
        </h1>

        <div className="relative w-full h-96 mb-6 rounded-lg overflow-hidden">
          <Image
            src={project.image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
          />
        </div>

        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">{description}</p>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            {t.projectsPage.technologiesUsed}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {t.projectsPage.viewDemo}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 dark:bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-900 dark:hover:bg-gray-600 transition"
            >
              {t.projectsPage.viewCode}
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
