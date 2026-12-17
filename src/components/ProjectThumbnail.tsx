import { Code2, FileText, Globe, Smartphone, Sparkles } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { MediaImage } from './MediaImage';

interface ProjectThumbnailProps {
  project: ProjectItem;
  className?: string;
}

const ACCENT_STYLES = {
  teal: {
    glow: 'from-primary/20 via-primary/5 to-transparent',
    badge: 'border-primary/40 bg-primary/10 text-primary',
    ring: 'border-primary/25',
  },
  gold: {
    glow: 'from-secondary/20 via-secondary/5 to-transparent',
    badge: 'border-secondary/40 bg-secondary/10 text-secondary',
    ring: 'border-secondary/25',
  },
  emerald: {
    glow: 'from-tertiary/20 via-tertiary/5 to-transparent',
    badge: 'border-tertiary/40 bg-tertiary/10 text-tertiary',
    ring: 'border-tertiary/25',
  },
};

function getProjectIcon(projectId: string) {
  if (projectId === 'resume-forge') return <FileText className="w-6 h-6 text-primary" />;
  if (projectId === 'gym-android') return <Smartphone className="w-6 h-6 text-tertiary" />;
  if (projectId === 'vedic-services-portal') return <Sparkles className="w-6 h-6 text-secondary" />;
  return <Code2 className="w-6 h-6 text-primary" />;
}

export function ProjectThumbnail({ project, className = '' }: ProjectThumbnailProps) {
  if (project.image) {
    return (
      <MediaImage
        src={project.image}
        alt={project.imageAlt}
        fallbackTitle={project.title}
        className={`w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105 ${className}`}
      />
    );
  }

  const accent = ACCENT_STYLES[project.previewAccent ?? 'teal'];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-surface-container flex flex-col justify-between p-6 md:p-7 select-none ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow}`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:18px_18px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-label text-[11px] uppercase tracking-wider ${accent.badge}`}
        >
          {project.liveUrl && <Globe className="w-3 h-3" aria-hidden="true" />}
          <span>{project.previewBadge ?? project.stackLabel}</span>
        </span>

        <span className="font-label text-label-md text-on-surface-variant tabular-nums">
          {project.number}
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div
          className={`rounded-xl border ${accent.ring} bg-surface-container-low/90 backdrop-blur-sm p-4 md:p-5 shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-1`}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg border border-outline-variant bg-surface-container-high flex items-center justify-center shrink-0">
              {getProjectIcon(project.id)}
            </div>
            <div className="min-w-0">
              <p className="font-headline text-headline-sm text-on-surface truncate">
                {project.title}
              </p>
              <p className="font-label text-[11px] text-on-surface-variant truncate">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.techTags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-outline-variant bg-surface px-2.5 py-0.5 font-label text-[11px] text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-on-surface-variant font-label text-[11px]">
        <span>github.com/Deep-AI07</span>
        <span>{project.year}</span>
      </div>
    </div>
  );
}
