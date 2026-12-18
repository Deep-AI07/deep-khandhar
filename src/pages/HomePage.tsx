import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Download,
  Globe,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { HeroStudioWindow } from '../components/HeroStudioWindow';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { Reveal } from '../components/Reveal';
import { SkillsSection } from '../components/SkillsSection';
import { PORTFOLIO_PROJECTS, ProjectItem } from '../data/projects';
import {
  NavigateOptions,
  PORTFOLIO_ASSETS,
  RouteId,
  SOCIAL_LINKS,
} from '../types';

interface HomePageProps {
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

interface MarqueeTechItem {
  name: string;
  badgeText: string;
  badgeClass: string;
}

const MARQUEE_SKILLS: MarqueeTechItem[] = [
  {
    name: 'HTML5',
    badgeText: '5',
    badgeClass:
      'bg-[#e9572b] text-white [clip-path:polygon(10%_0,90%_0,80%_88%,50%_100%,20%_88%)]',
  },
  {
    name: 'CSS3',
    badgeText: '3',
    badgeClass:
      'bg-[#2879dc] text-white [clip-path:polygon(10%_0,90%_0,80%_88%,50%_100%,20%_88%)]',
  },
  {
    name: 'Bootstrap',
    badgeText: 'B',
    badgeClass: 'bg-[#713acb] text-white text-[12px]',
  },
  {
    name: 'JavaScript',
    badgeText: 'JS',
    badgeClass: 'bg-[#e8c83e] text-[#171717]',
  },
  {
    name: 'React.js',
    badgeText: '⚛',
    badgeClass: 'bg-[#102f36] text-[#61dafb] text-[13px]',
  },
  {
    name: 'Node.js',
    badgeText: 'JS',
    badgeClass: 'bg-[#2f6f3e] text-[#d8f8df]',
  },
  {
    name: 'Express.js',
    badgeText: 'ex',
    badgeClass: 'bg-[#1b2928] text-[#f3f5f8]',
  },
  {
    name: 'PHP',
    badgeText: 'PHP',
    badgeClass: 'bg-[#596b9a] text-white w-[30px] rounded-full text-[9px]',
  },
  {
    name: 'Laravel',
    badgeText: 'L',
    badgeClass: 'bg-[#c9342a] text-white',
  },
  {
    name: 'Kotlin',
    badgeText: 'KT',
    badgeClass: 'bg-[#7f52ff] text-white text-[9px]',
  },
  {
    name: 'C#',
    badgeText: 'C#',
    badgeClass: 'bg-[#512bd4] text-white text-[9px]',
  },
  {
    name: 'MySQL',
    badgeText: 'MY',
    badgeClass: 'bg-[#16799b] text-white text-[9px]',
  },
  {
    name: 'SQLite',
    badgeText: 'SQ',
    badgeClass: 'bg-[#194a69] text-[#a5e1ff] text-[9px]',
  },
  {
    name: 'Python',
    badgeText: 'PY',
    badgeClass: 'bg-[#2b5b84] text-[#ffd343] text-[9px]',
  },
  {
    name: 'Java',
    badgeText: 'JV',
    badgeClass: 'bg-[#9e3f21] text-white text-[9px]',
  },
  {
    name: 'Git',
    badgeText: 'git',
    badgeClass: 'bg-[#d94d34] text-white text-[9px]',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleViewProject = (project: ProjectItem) => {
    if (project.isInternalCaseStudy) {
      onNavigate('case-study-luxefurnish');
    } else {
      setActiveProject(project);
    }
  };

  return (
    <main className="flex-1 pt-20 relative overflow-x-clip">
      {/* Hero Section */}
      <section className="relative max-w-[1320px] mx-auto px-6 md:px-page-margin pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Humble Craft Headline + Bio + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <h1 className="font-headline text-[2.6rem] sm:text-[3.4rem] md:text-[4.1rem] leading-[1.05] tracking-tight text-on-surface text-balance">
              Where{' '}
              <span className="italic text-primary">Curiosity</span>
              <br />
              Meets <span className="italic text-primary">Clean</span> Code
              <span className="text-primary">.</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-xl leading-relaxed text-pretty">
              I&apos;m Deep Khandhar — a full-stack software developer learning
              every day and building dependable web and mobile applications
              across React, JavaScript, Node.js, PHP, Kotlin, and SQL.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-label-lg font-semibold transition-all duration-state-change ease-state-change hover:bg-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                id="download-resume-btn"
                href={PORTFOLIO_ASSETS.resumePdf}
                download="Deep_Khandhar_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-low text-on-surface px-6 py-3 font-body text-label-lg font-medium transition-all duration-state-change ease-state-change hover:bg-surface-container-high hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-secondary" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links Strip */}
            <div className="pt-5 border-t border-outline-variant flex flex-wrap items-center gap-6">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-on-surface" />
                <span>GitHub / Deep-AI07</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-secondary" />
                <span>LinkedIn / deep-khandhar</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>{SOCIAL_LINKS.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Single-Panel Dev Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroStudioWindow onExploreWork={() => onNavigate('work')} />
          </motion.div>
        </div>
      </section>

      {/* Technologies I Work With Marquee Strip */}
      <section
        aria-label="Technologies I work with"
        className="relative py-2.5 md:py-3 overflow-hidden px-6 md:px-page-margin bg-gradient-to-r from-surface-container-low/80 via-surface-container/75 to-surface-container-low/80 backdrop-blur-md border-y border-outline-variant"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary/35 to-transparent"
        />
        <div className="max-w-[1320px] mx-auto h-full grid grid-cols-[150px_minmax(0,1fr)] md:grid-cols-[245px_minmax(0,1fr)] items-center gap-3 md:gap-6">
          <span className="flex items-center gap-2.5 md:gap-3 font-label text-[10px] md:text-[12px] font-medium uppercase tracking-[0.065em] text-on-surface-variant leading-tight md:whitespace-nowrap">
            <span
              className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(230,194,128,0.55)] shrink-0"
              aria-hidden="true"
            />
            <span>Technologies I work with</span>
          </span>

          <div className="min-w-0 py-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_3%,#000_97%,transparent)]">
            <div className="animate-marquee">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? 'true' : undefined}
                  className="flex items-center gap-4 md:gap-6 pr-4 md:pr-6 whitespace-nowrap"
                >
                  {MARQUEE_SKILLS.map((tech) => (
                    <span
                      key={`m${dupIndex}-${tech.name}`}
                      className="inline-flex items-center gap-4 md:gap-6"
                    >
                      <span className="inline-flex items-center gap-2.5 h-[35px] md:h-[40px] px-3 md:px-4 rounded-full border border-outline-variant/80 bg-gradient-to-br from-surface-container-high/75 via-surface-container-low/90 to-surface/90 text-on-surface font-body text-[11px] md:text-[12px] font-medium whitespace-nowrap cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/55 hover:bg-surface-container-high hover:shadow-[0_0_18px_rgba(94,234,212,0.16)]">
                        <span
                          className={`grid place-items-center w-[19px] h-[19px] md:w-[22px] md:h-[22px] rounded-[5px] font-body text-[10px] md:text-[11px] font-bold tracking-tight shrink-0 ${tech.badgeClass}`}
                          aria-hidden="true"
                        >
                          {tech.badgeText}
                        </span>
                        <span>{tech.name}</span>
                      </span>
                      <span
                        className="text-primary font-semibold text-base md:text-lg leading-none"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Builds Section (2 Featured Projects on Home) */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-outline-variant">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-secondary">
                Featured Work
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface">
                Selected <span className="italic text-primary">Builds</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 font-body text-label-lg text-primary hover:underline self-start md:self-auto"
            >
              <span>Explore All {PORTFOLIO_PROJECTS.length} Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="flex flex-col divide-y divide-outline-variant">
          {PORTFOLIO_PROJECTS.slice(0, 2).map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <Reveal key={project.id} delay={index * 0.06}>
                <article className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <button
                    type="button"
                    onClick={() => handleViewProject(project)}
                    aria-label={`View ${project.title} details`}
                    className={`lg:col-span-7 group block overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low text-left ${
                      isEven ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <ProjectThumbnail project={project} />
                    </div>
                  </button>

                  <div
                    className={`lg:col-span-5 flex flex-col gap-5 ${
                      isEven ? 'order-2 lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                      <span className="font-label text-label-md text-secondary tabular-nums">
                        {project.categoryLabel}
                      </span>
                      <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      {project.title}
                    </h3>

                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techTags.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-label text-label-md text-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleViewProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-label-lg font-semibold transition-colors duration-state-change hover:bg-primary-container whitespace-nowrap shrink-0"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container-low text-on-surface px-4 py-2.5 font-body text-label-lg font-medium transition-colors duration-state-change hover:bg-surface-container-high hover:border-primary/50 whitespace-nowrap shrink-0"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-secondary/60 bg-secondary/10 text-secondary px-4 py-2.5 font-body text-label-lg font-medium transition-colors duration-state-change hover:bg-secondary/20 whitespace-nowrap shrink-0"
                        >
                          <Globe className="w-4 h-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Education & Training Snapshot */}
      <Reveal>
        <section className="border-t border-outline-variant bg-surface-container-low/40 backdrop-blur-[2px] py-16 md:py-24">
          <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase text-secondary">
                Academic &amp; Training
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Grounded in fundamentals, built for{' '}
                <span className="italic text-primary">real users.</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
                My path started with a BCA at National Computer College in
                Jamnagar and deepened through a 3-month Web Design &amp;
                Development training at eMatrix Infotech Pvt. Ltd. Now pursuing
                my MCA at Atmiya University, I focus on maintainable backend
                logic, normalized SQL schemas, and responsive interfaces.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 font-body text-label-lg text-primary hover:underline"
                >
                  <span>Read Full About &amp; Credentials</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Education Card */}
              <article className="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 font-label text-[11px] uppercase text-secondary tabular-nums">
                    2025 – 2027 · Pursuing
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 text-primary inline-flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Master of Computer Applications (MCA)
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Atmiya University, Rajkot
                  </p>
                </div>

                <div className="border-t border-outline-variant/70 pt-4 flex flex-wrap gap-2">
                  <span className="rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1 font-label text-[11px] text-primary tabular-nums">
                    CGPA 8.30
                  </span>
                  <span className="rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-[11px] text-on-surface-variant tabular-nums">
                    Sem I: 8.13
                  </span>
                  <span className="rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-[11px] text-on-surface-variant tabular-nums">
                    Sem II: 8.48
                  </span>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  Focused on full-stack engineering, database systems, and
                  active participation in the Code Crafters Competition (Nov
                  2025).
                </p>
              </article>

              {/* Training Card */}
              <article className="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 transition-colors hover:border-secondary/40">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 font-label text-[11px] uppercase text-secondary tabular-nums">
                    May 2025 · 3 Months
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-secondary/10 border border-secondary/25 text-secondary inline-flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Web Design &amp; Web Development
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    eMatrix Infotech Pvt. Ltd., Jamnagar
                  </p>
                </div>

                <div className="border-t border-outline-variant/70 pt-4 flex flex-wrap gap-2">
                  <span className="rounded-lg border border-secondary/30 bg-secondary/10 px-2.5 py-1 font-label text-[11px] text-secondary">
                    Cert: ematrix/2024/071
                  </span>
                  <span className="rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-[11px] text-on-surface-variant">
                    PHP &amp; MySQL
                  </span>
                  <span className="rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-[11px] text-on-surface-variant">
                    UI Design
                  </span>
                </div>

                <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                  Hands-on dynamic web development and relational database
                  architecture—applied directly to build Luxefurnish.
                </p>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Skills — Technologies I Work With */}
      <Reveal>
        <SkillsSection />
      </Reveal>

      {/* Contact CTA Band */}
      <Reveal>
        <section className="border-t border-outline-variant bg-surface-container/40 backdrop-blur-[2px] py-16 md:py-24">
          <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-2xl">
              <span className="font-label text-label-md uppercase text-secondary">
                Get In Touch
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Open to Software Developer opportunities and collaborations.
              </h2>
              <div className="flex flex-wrap items-center gap-5 font-body text-body-md text-on-surface-variant">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{SOCIAL_LINKS.email}</span>
                </a>
                <a
                  href={SOCIAL_LINKS.phoneHref}
                  className="inline-flex items-center gap-2 text-on-surface hover:text-primary transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-secondary" aria-hidden="true" />
                  <span>{SOCIAL_LINKS.phone}</span>
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-body text-label-lg font-semibold transition-colors duration-state-change hover:bg-primary-container shrink-0 whitespace-nowrap"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </Reveal>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </main>
  );
}
