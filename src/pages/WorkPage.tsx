import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { ProjectThumbnail } from '../components/ProjectThumbnail';
import { Reveal } from '../components/Reveal';
import { PORTFOLIO_PROJECTS, ProjectItem } from '../data/projects';
import { NavigateOptions, RouteId } from '../types';

interface WorkPageProps {
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleViewProject = (project: ProjectItem) => {
    if (project.isInternalCaseStudy) {
      onNavigate('case-study-luxefurnish');
    } else {
      setActiveProject(project);
    }
  };

  return (
    <main className="flex-1 pt-28 md:pt-32">
      {/* Editorial Header */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin pt-4 pb-12 border-b border-outline-variant">
        <div className="flex flex-col items-center text-center gap-5">
          <div className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-wider text-secondary">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-outline">
              /
            </span>
            <span>Selected Work</span>
          </div>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface max-w-3xl text-balance">
            Projects Built with{' '}
            <span className="italic text-primary">Care &amp; Craft</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Full-stack web applications, interactive tools, and Android builds
            crafted with React, JavaScript, Node.js, PHP, Kotlin, C#, and SQL.
          </p>
        </div>
      </section>

      {/* Project Grid */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="project-card group bg-surface-container-low/85 border border-outline-variant rounded-2xl p-5 flex flex-col justify-between gap-5 scroll-mt-24 transition-colors hover:border-primary/40"
            >
              <div className="flex flex-col gap-5">
                <button
                  type="button"
                  onClick={() => handleViewProject(project)}
                  aria-label={`View ${project.title}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-outline-variant bg-surface-container text-left"
                >
                  <ProjectThumbnail project={project} />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-inverse-surface/95 text-inverse-on-surface border border-outline/40 px-4 py-2 font-body text-label-md opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-label-md uppercase text-secondary">
                      {project.categoryLabel}
                    </span>
                    <span className="font-label text-label-md text-on-surface-variant">
                      {project.stackLabel}
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface group-hover:text-primary transition-colors">
                    <button
                      type="button"
                      onClick={() => handleViewProject(project)}
                      className="text-left"
                    >
                      {project.title}
                    </button>
                  </h2>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-outline-variant bg-surface px-3 py-1 font-label text-[11px] text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons: View Project + GitHub (if available) + Live Demo (if live) */}
              <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center gap-3">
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
                    className="inline-flex items-center gap-2 rounded-full border border-outline bg-surface text-on-surface px-4 py-2.5 font-body text-label-lg font-medium transition-colors duration-state-change hover:bg-surface-container-high hover:border-primary/50 whitespace-nowrap shrink-0"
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
            </article>
          ))}
        </div>

        {/* Training Foundation Strip */}
        <Reveal>
          <div className="mt-16 bg-surface-container-low border border-outline-variant rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-secondary">
                Industry Training · May 2025
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Web Design &amp; Web Development — eMatrix Infotech Pvt. Ltd.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                3-Month Professional Training Program in Jamnagar (Cert No.
                ematrix/2024/071) covering core PHP, MySQL integration, dynamic
                web application development, and UI design principles—applied
                directly to build Luxefurnish.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('case-study-luxefurnish')}
                className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-body text-label-lg text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Luxefurnish Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Closing Project Inquiry Band */}
      <section className="border-t border-outline-variant bg-surface-container/40 backdrop-blur-[2px] py-14 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md uppercase text-secondary">
              Collaborations &amp; Roles
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Let&apos;s build your next web application.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Available for Software Developer roles, internships, and
              full-stack builds using PHP, MySQL, React.js, Node.js, and
              Express.js.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-body text-label-lg font-semibold transition-colors duration-state-change hover:bg-primary-container shrink-0 whitespace-nowrap"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </main>
  );
}
