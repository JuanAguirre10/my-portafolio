import { Metadata } from 'next';
import ProjectsContent from '@/components/ProjectsContent';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore my collection of web development and software projects',
  openGraph: {
    title: 'Projects - Portfolio',
    description: 'Explore my collection of web development projects',
    images: ['/og-projects.jpg'],
  },
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
