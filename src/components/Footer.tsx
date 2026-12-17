import { Mail } from 'lucide-react';
import { NavigateOptions, RouteId, SOCIAL_LINKS } from '../types';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-outline-variant bg-surface/50 backdrop-blur-sm">
      <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-headline text-headline-md text-on-surface">
            Deep Khandhar
          </span>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
            <span>{SOCIAL_LINKS.email}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Contact
          </button>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
