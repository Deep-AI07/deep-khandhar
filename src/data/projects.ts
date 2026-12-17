import { PORTFOLIO_ASSETS } from '../types';

export type ProjectFilter =
  | 'all'
  | 'full-stack'
  | 'e-commerce'
  | 'web-apps'
  | 'mobile';

export interface ProjectItem {
  id: string;
  number: string;
  categoryLabel: string;
  year: string;
  stackLabel: string;
  title: string;
  subtitle: string;
  overview: string;
  highlights: string[];
  techTags: string[];
  categories: ProjectFilter[];
  image?: string;
  imageAlt: string;
  previewBadge?: string;
  previewAccent?: 'teal' | 'gold' | 'emerald';
  isInternalCaseStudy: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'luxefurnish',
    number: '01',
    categoryLabel: '01 / FULL-STACK E-COMMERCE',
    year: '2025',
    stackLabel: 'PHP · MySQL · Bootstrap',
    title: 'Luxefurnish',
    subtitle: 'Online Furniture E-Commerce Platform',
    overview:
      'Independently engineered furniture e-commerce platform uniting a responsive customer storefront, normalized MySQL schema with foreign-key constraints, cart and order workflows, admin dashboard, and parameterized queries.',
    highlights: [
      'Normalized MySQL relational database with explicit foreign-key integrity',
      'Customer authentication, persistent shopping cart, and order tracking',
      'Admin control panel for product inventory and incoming orders',
      'Parameterized SQL queries and server-side validation for input security',
    ],
    techTags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    categories: ['all', 'full-stack', 'e-commerce', 'web-apps'],
    image: PORTFOLIO_ASSETS.luxefurnishHero,
    imageAlt: 'Luxefurnish online furniture e-commerce platform',
    isInternalCaseStudy: true,
  },
  {
    id: 'akshar-mandir',
    number: '02',
    categoryLabel: '02 / FULL-STACK E-COMMERCE',
    year: '2026',
    stackLabel: 'React · Node.js · Express',
    title: 'Akshar Mandir',
    subtitle: 'Home Mandir E-Commerce Platform',
    overview:
      'Full-stack e-commerce platform for handcrafted home mandirs featuring a product catalog, user authentication, cart, wishlist, and order management, plus an admin dashboard and UPI, QR, card, and COD checkout flows.',
    highlights: [
      'React.js storefront with product catalog, wishlist, and cart',
      'User authentication and complete end-to-end order lifecycle',
      'Admin dashboard for managing products, categories, and order statuses',
      'Multi-mode checkout supporting UPI, QR code, card, and Cash on Delivery',
    ],
    techTags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'SQLite'],
    categories: ['all', 'full-stack', 'e-commerce', 'web-apps'],
    image: PORTFOLIO_ASSETS.aksharMandirHero,
    imageAlt: 'Akshar Mandir handcrafted teakwood home mandir e-commerce platform',
    isInternalCaseStudy: false,
    githubUrl: 'https://github.com/Deep-AI07/AksharMandir',
    liveUrl: 'https://akshar-mandir.vercel.app/',
  },
  {
    id: 'resume-forge',
    number: '03',
    categoryLabel: '03 / WEB APPLICATION',
    year: '2026',
    stackLabel: 'React · JavaScript · Tailwind',
    title: 'ResumeForge',
    subtitle: 'Interactive Resume Builder',
    overview:
      'Modern web-based resume builder that helps users compose structured, clean resumes with real-time layout updates and instant preview before exporting.',
    highlights: [
      'Structured form sections for experience, education, skills, and projects',
      'Live preview updates as content is edited in real time',
      'Clean, recruiter-friendly typography and export-ready layout',
      'Deployed live on Vercel for instant browser access',
    ],
    techTags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite'],
    categories: ['all', 'web-apps'],
    image: PORTFOLIO_ASSETS.resumeForgeHero,
    imageAlt: 'ResumeForge interactive web-based resume builder interface',
    isInternalCaseStudy: false,
    githubUrl: 'https://github.com/Deep-AI07/ResumeForge',
    liveUrl: 'https://resume-forge-teal-one.vercel.app/',
  },
  {
    id: 'gym-android',
    number: '04',
    categoryLabel: '04 / ANDROID MOBILE APP',
    year: '2026',
    stackLabel: 'Kotlin · Android SDK',
    title: 'Gym Fitness Tracker',
    subtitle: 'Android Workout & Fitness Manager',
    overview:
      'Modern Android fitness application written in Kotlin to help users organize daily workouts, browse exercises, track fitness plans, and manage gym routines seamlessly.',
    highlights: [
      'Structured workout routines and exercise catalog organization',
      'Fitness plan tracking tailored for daily gym sessions',
      'Native Kotlin Android architecture with clean mobile navigation',
    ],
    techTags: ['Kotlin', 'Android', 'Mobile UI'],
    categories: ['all', 'mobile'],
    image: PORTFOLIO_ASSETS.gymFitnessHero,
    imageAlt: 'Gym Android fitness management application in Kotlin',
    isInternalCaseStudy: false,
    githubUrl: 'https://github.com/Deep-AI07/Gym',
  },
  {
    id: 'vedic-services-portal',
    number: '05',
    categoryLabel: '05 / SERVICE BOOKING PORTAL',
    year: '2026',
    stackLabel: 'C# · Web Platform · SQL',
    title: 'Vedic Services Portal',
    subtitle: 'Online Pooja & Ritual Booking Platform',
    overview:
      'Web-based booking portal built with C# for exploring and scheduling Vedic pooja and religious services online, streamlining ceremony discovery and booking workflows.',
    highlights: [
      'Service catalog for browsing Vedic pooja and ceremony offerings',
      'Online booking flow for scheduling dates and service details',
      'Structured C# backend architecture for managing requests and records',
    ],
    techTags: ['C#', '.NET', 'SQL', 'Web Portal'],
    categories: ['all', 'full-stack', 'web-apps'],
    image: PORTFOLIO_ASSETS.vedicServicesHero,
    imageAlt: 'Vedic Services Portal online booking web platform',
    isInternalCaseStudy: false,
    githubUrl: 'https://github.com/Deep-AI07/VedicServicesPortal',
  },
];
