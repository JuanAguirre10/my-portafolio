export const en: Dictionary = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    langToggleAria: 'Select language',
    themeToggleToLight: 'Switch to light mode',
    themeToggleToDark: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    available: 'Available for opportunities',
    title: 'Full Stack Developer',
    description:
      'I build digital solutions where logic meets design. Software Design and Development student at Tecsup, with real projects in production.',
    viewProjects: 'View Projects',
    aboutMe: 'About Me',
    selectedWorkEyebrow: 'SELECTED WORK',
    featuredProjects: 'Featured Projects',
    viewAllProjects: 'View all',
    chipRepos: '56+ repos',
    chipTecsup: '5th · Tecsup',
  },
  projectsPage: {
    eyebrow: 'ARCHIVE',
    title: 'My Projects',
    subtitle: 'A collection of projects I have worked on',
    filterAll: 'All',
    backToProjects: 'Back to Projects',
    technologiesUsed: 'Technologies Used',
    detailsHeading: 'Project Details',
    viewDemo: 'View Demo',
    viewCode: 'View Code',
    notFoundTitle: 'Project not found',
  },
  projectTranslations: {
    'zentrix-grupo-estudios': {
      title: 'Zentrix Grupo de Estudios',
      description:
        'Virtual classes platform in real production. 4-step schedule booking, admin panel, and backend powered by Vercel Serverless + Supabase.',
    },
    emotiva: {
      title: 'Emotiva',
      description:
        'Emotional wellness and mental health application. Platform for tracking emotional state and managing psychological sessions.',
    },
    'legendary-class': {
      title: 'LegendaryClass',
      description:
        'Gamified LMS platform for interactive learning. Course management system with game mechanics to increase student engagement.',
    },
    tecminer: {
      title: 'Tecminer',
      description:
        'Technical data analysis and mining tool. Extraction and processing of structured information to support decision-making.',
    },
    'sistema-documental-supervan': {
      title: 'SUPERVAN Document System',
      description:
        'Full-stack document management with intelligent OCR via the Claude Vision API. Automatically extracts data from invoices and purchase orders.',
    },
    prediccup: {
      title: 'PredicCup',
      description:
        'Football prediction app for tournaments and cups. Users make match forecasts and compete in real-time rankings.',
    },
    'consultorio-psicologia': {
      title: 'Psychology Clinic API',
      description:
        'Complete REST API for managing a psychology clinic. Patients, appointments, and sessions built with Django REST Framework and MySQL.',
    },
    'event-planner': {
      title: 'EventPlanner',
      description:
        'Android mobile app for event planning. Final project for the Advanced Mobile Development course at Tecsup.',
    },
  },
  about: {
    eyebrow: 'PROFILE',
    heading: 'Who am I?',
    bio: [
      'I am Juan Alexis Aguirre Saavedra, a 5th-semester student in Software Design and Development at Tecsup, Lima.',
      'I am passionate about building software that solves real problems — from educational platforms to enterprise systems with AI. I work with modern technologies across both backend and frontend.',
      'With more than 56 repositories on GitHub, each project represents a new challenge and an opportunity to learn something new.',
    ],
    stats: [
      { value: '56+', label: 'Repositories' },
      { value: '5th', label: 'Semester at Tecsup' },
      { value: '6+', label: 'Real projects' },
    ],
    stackHeading: 'Tech stack',
    skillCategories: {
      backend: 'Backend',
      frontend: 'Frontend',
      databases: 'Databases',
      cloudDevOps: 'Cloud & DevOps',
      toolsAi: 'Tools & AI',
    },
  },
  footer: {
    tagline: 'Built with clean code',
  },
  notFound: {
    title: 'Page not found',
    description: 'The route you are looking for does not exist or has been moved.',
    backHome: 'Back to Home',
    viewProjects: 'View Projects',
  },
};

export type Dictionary = {
  nav: {
    home: string;
    projects: string;
    about: string;
    langToggleAria: string;
    themeToggleToLight: string;
    themeToggleToDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    available: string;
    title: string;
    description: string;
    viewProjects: string;
    aboutMe: string;
    selectedWorkEyebrow: string;
    featuredProjects: string;
    viewAllProjects: string;
    chipRepos: string;
    chipTecsup: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    backToProjects: string;
    technologiesUsed: string;
    detailsHeading: string;
    viewDemo: string;
    viewCode: string;
    notFoundTitle: string;
  };
  projectTranslations: Record<string, { title: string; description: string }>;
  about: {
    eyebrow: string;
    heading: string;
    bio: string[];
    stats: { value: string; label: string }[];
    stackHeading: string;
    skillCategories: {
      backend: string;
      frontend: string;
      databases: string;
      cloudDevOps: string;
      toolsAi: string;
    };
  };
  footer: {
    tagline: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
    viewProjects: string;
  };
};
