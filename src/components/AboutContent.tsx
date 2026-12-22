'use client';

import Image from 'next/image';
import { personalInfo } from '@/lib/data';
import { useLanguage } from '@/components/LanguageProvider';

export default function AboutContent() {
  const { t } = useLanguage();

  const skills = [
    {
      category: t.about.skillCategories.backend,
      icon: '⚙️',
      items: ['Python', 'FastAPI', 'PHP', 'Laravel', 'Node.js', 'Django'],
    },
    {
      category: t.about.skillCategories.frontend,
      icon: '🎨',
      items: ['React', 'TypeScript', 'Next.js', 'HTML / CSS', 'Tailwind CSS', 'Kotlin Android'],
    },
    {
      category: t.about.skillCategories.databases,
      icon: '🗄️',
      items: ['PostgreSQL', 'MySQL', 'Oracle SQL', 'Supabase', 'MongoDB'],
    },
    {
      category: t.about.skillCategories.cloudDevOps,
      icon: '☁️',
      items: ['Vercel', 'AWS', 'Render', 'Docker', 'CI/CD'],
    },
    {
      category: t.about.skillCategories.toolsAi,
      icon: '🛠️',
      items: ['Git / GitHub', 'Claude AI API', 'REST APIs', 'Postman', 'VS Code'],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
          {t.about.heading}
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src={personalInfo.avatar}
                alt={personalInfo.name}
                fill
                className="object-cover object-top"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            {t.about.bio.map((paragraph, index) => (
              <p
                key={index}
                className={`text-gray-700 dark:text-gray-300 ${
                  index === t.about.bio.length - 1 ? 'mb-6' : 'mb-4'
                }`}
              >
                {paragraph}
              </p>
            ))}

            <div className="flex gap-8 pt-6 border-t border-gray-200 dark:border-gray-800">
              {t.about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            {t.about.stackHeading}
          </h2>
          <div className="flex flex-col gap-4">
            {skills.map((block) => (
              <div
                key={block.category}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm"
              >
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-lg">{block.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                    {block.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 px-5 py-4">
                  {block.items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
