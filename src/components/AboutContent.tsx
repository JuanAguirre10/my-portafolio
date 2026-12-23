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
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-tech-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-hero-glow"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <header className="mb-12">
          <p className="font-mono text-xs tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-3">
            {`// ${t.about.eyebrow}`}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {t.about.heading}
          </h1>
        </header>

        <div className="grid md:grid-cols-[260px_1fr] gap-8 sm:gap-10 mb-14 items-start">
          <div className="relative aspect-[4/5] w-full max-w-[260px] rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/[0.1] bg-zinc-100 dark:bg-[#111114] shadow-xl shadow-zinc-950/10 dark:shadow-black/40">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 768px) 260px, 260px"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-6 sm:p-8 space-y-4">
              {t.about.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {t.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] p-4 sm:p-5 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 transition-colors"
                >
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section>
          <p className="font-mono text-xs tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-2">
            02 // STACK
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-6">
            {t.about.stackHeading}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {skills.map((block, index) => (
              <div
                key={block.category}
                className={`rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111114] overflow-hidden hover:border-indigo-500/35 dark:hover:border-indigo-400/35 transition-colors ${
                  index === skills.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-zinc-100 dark:border-white/[0.06]">
                  <span className="text-base">{block.icon}</span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {block.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 px-5 py-4">
                  {block.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/[0.08] rounded-md px-3 py-1.5 text-zinc-700 dark:text-zinc-200"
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
