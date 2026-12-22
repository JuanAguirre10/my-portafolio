'use client';

import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';

export default function ProjectsContent() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {t.projectsPage.title}
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
        {t.projectsPage.subtitle}
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
