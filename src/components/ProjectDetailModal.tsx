import { useEffect } from 'react';
import { CheckCircle2, Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../data/projects';
import { GitHubIcon } from './BrandIcons';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface-container-low border border-outline-variant rounded-2xl max-w-2xl w-full overflow-hidden max-h-[88vh] flex flex-col shadow-2xl"
          >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-secondary">
              {project.categoryLabel}
            </span>
            <h2
              id="project-modal-title"
              className="font-headline text-headline-lg text-on-surface"
            >
              {project.title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {project.subtitle} · {project.year}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-high transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-outline-variant bg-surface-container group">
            <ProjectThumbnail project={project} />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-on-surface">Overview</h3>
            <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Key Highlights
            </h3>
            <ul className="flex flex-col gap-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-primary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-title-md text-on-surface">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-outline-variant bg-surface px-3.5 py-1 font-label text-label-md text-on-surface"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-outline-variant bg-surface flex flex-wrap items-center justify-end gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-body text-label-lg text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub Repo</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-label-lg hover:bg-primary-container transition-colors"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
