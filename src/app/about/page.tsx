import { Metadata } from 'next';
import AboutContent from '@/components/AboutContent';
import { personalInfo } from '@/lib/data';
import { en } from '@/locales/en';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${personalInfo.name}, ${en.hero.title}`,
};

export default function AboutPage() {
  return <AboutContent />;
}
