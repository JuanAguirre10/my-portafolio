import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skills = [
    { category: 'Backend', icon: '⚙️', items: ['Python', 'FastAPI', 'PHP', 'Laravel', 'Node.js', 'Django'] },
    { category: 'Frontend', icon: '🎨', items: ['React', 'TypeScript', 'Next.js', 'HTML / CSS', 'Tailwind CSS', 'Kotlin Android'] },
    { category: 'Bases de datos', icon: '🗄️', items: ['PostgreSQL', 'MySQL', 'Oracle SQL', 'Supabase', 'MongoDB'] },
    { category: 'Cloud & DevOps', icon: '☁️', items: ['Vercel', 'AWS', 'Render', 'Docker', 'CI/CD'] },
    { category: 'Herramientas & IA', icon: '🛠️', items: ['Git / GitHub', 'Claude AI API', 'REST APIs', 'Postman', 'VS Code'] },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">¿Quién soy?</h1>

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
            <p className="text-gray-700 mb-4">
              Soy Juan Alexis Aguirre Saavedra, estudiante de V ciclo en Diseño y Desarrollo de Software en Tecsup, Lima.
            </p>
            <p className="text-gray-700 mb-4">
              Me apasiona construir software que resuelve problemas reales — desde plataformas educativas hasta sistemas empresariales con IA. Trabajo con tecnologías modernas tanto en backend como en frontend.
            </p>
            <p className="text-gray-700 mb-6">
              Con más de 56 repositorios en GitHub, cada proyecto representa un nuevo reto y una oportunidad de aprender algo nuevo.
            </p>

            <div className="flex gap-8 pt-6 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-blue-600">56+</p>
                <p className="text-sm text-gray-500 mt-1">Repositorios</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">V</p>
                <p className="text-sm text-gray-500 mt-1">Ciclo Tecsup</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">6+</p>
                <p className="text-sm text-gray-500 mt-1">Proyectos reales</p>
              </div>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Stack técnico</h2>
          <div className="flex flex-col gap-4">
            {skills.map((block) => (
              <div key={block.category} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100">
                  <span className="text-lg">{block.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{block.category}</span>
                </div>
                <div className="flex flex-wrap gap-2 px-5 py-4">
                  {block.items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-100 border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-gray-700"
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
