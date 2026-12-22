import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailContent from '@/components/ProjectDetailContent';
import { projects } from '@/lib/data';
import { en } from '@/locales/en';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: en.projectsPage.notFoundTitle,
    };
  }

  const translated = en.projectTranslations[project.slug];
  const title = translated?.title ?? project.title;
  const description = translated?.description ?? project.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [project.image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}
