import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import {
  NavigateOptions,
  RouteId,
  SOCIAL_LINKS,
} from '../types';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FloatingNavProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

export function FloatingNav({ currentRoute, onNavigate }: FloatingNavProps) {
  const navContainerRef = useRef<HTMLDivElement>(null);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY >= 60;
      setIsScrolledDown(scrolled);
      if (scrolled) {
        setIsFocusedWithin(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDownOutside = (e: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleScrollClose = () => {
      setMobileMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScrollClose, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScrollClose);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setIsFocusedWithin(false);
  }, [currentRoute]);

  const isExpanded = !isScrolledDown || isHovered || isFocusedWithin;
  const isWorkActive =
    currentRoute === 'work' || currentRoute === 'case-study-luxefurnish';

  const handleRouteClick = (route: RouteId) => {
    setMobileMenuOpen(false);
    setIsFocusedWithin(false);
    setIsHovered(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    onNavigate(route);
  };

  const navLinkClass = (active: boolean) =>
    `relative pb-0.5 font-body text-label-lg whitespace-nowrap shrink-0 bg-left-bottom bg-no-repeat transition-[background-size,color] duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
      active
        ? 'text-inverse-on-surface bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px]'
        : 'text-inverse-on-surface/75 hover:text-inverse-on-surface bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] hover:bg-[length:100%_1px]'
    }`;

  return (
    <div
      ref={navContainerRef}
      onFocus={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) {
          setIsFocusedWithin(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedWithin(false);
        }
      }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-2rem)]"
    >
      <header
        id="floating-nav"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bg-inverse-surface/95 backdrop-blur-md text-inverse-on-surface border rounded-full py-2 flex items-center will-change-transform transition-[padding,gap,transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isHovered
            ? 'px-4 gap-3.5 scale-[1.02] border-outline/60 shadow-[0_14px_34px_rgba(0,0,0,0.48)]'
            : isScrolledDown
              ? 'px-3 gap-2.5 scale-100 border-outline/45 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
              : 'px-3 gap-3 scale-100 border-outline/40 shadow-none'
        }`}
      >
        <button
          type="button"
          onClick={() => handleRouteClick('home')}
          className="flex items-center gap-3 shrink-0 pr-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
        >
          <span className="relative w-9 h-9 rounded-full bg-gradient-to-br from-primary/20 via-surface-container to-secondary/20 border border-primary/45 inline-flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(94,234,212,0.16)]">
            <span className="font-headline italic font-semibold text-[15px] tracking-tight text-primary leading-none">
              DK
            </span>
          </span>
          <span className="font-body text-title-md text-inverse-on-surface whitespace-nowrap">
            Deep Khandhar
          </span>
        </button>

        <div
          id="nav-expanded"
          aria-hidden={!isExpanded}
          className={`hidden md:grid transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isExpanded
              ? 'grid-cols-[1fr] opacity-100'
              : 'grid-cols-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="min-w-0 overflow-hidden">
            <div
              className={`flex items-center gap-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isExpanded ? 'translate-x-0' : '-translate-x-2'
              }`}
            >
              <nav
                aria-label="Primary Navigation"
                className="flex items-center gap-5 pl-3"
              >
                <button
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={() => handleRouteClick('home')}
                  aria-current={currentRoute === 'home' ? 'page' : undefined}
                  className={navLinkClass(currentRoute === 'home')}
                >
                  Home
                </button>
                <button
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={() => handleRouteClick('work')}
                  aria-current={isWorkActive ? 'page' : undefined}
                  className={navLinkClass(isWorkActive)}
                >
                  Work
                </button>
                <button
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={() => handleRouteClick('about')}
                  aria-current={currentRoute === 'about' ? 'page' : undefined}
                  className={navLinkClass(currentRoute === 'about')}
                >
                  About
                </button>
                <button
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={() => handleRouteClick('contact')}
                  aria-current={currentRoute === 'contact' ? 'page' : undefined}
                  className={`inline-flex items-center gap-1 ${navLinkClass(
                    currentRoute === 'contact'
                  )}`}
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </nav>

              <span
                className="h-4 w-px bg-outline/40 shrink-0"
                aria-hidden="true"
              />

              <div className="flex items-center gap-2 pr-1 shrink-0">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isExpanded ? 0 : -1}
                  aria-label="GitHub"
                  className="w-8 h-8 rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center border border-outline/30 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isExpanded ? 0 : -1}
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-secondary text-on-secondary inline-flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  tabIndex={isExpanded ? 0 : -1}
                  aria-label="Email Deep Khandhar"
                  className="w-8 h-8 rounded-full bg-surface-container text-on-surface inline-flex items-center justify-center border border-outline/30 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          id="nav-dots"
          aria-hidden="true"
          className={`hidden md:grid transition-[grid-template-columns,opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isExpanded
              ? 'grid-cols-[0fr] opacity-0 scale-75'
              : 'grid-cols-[1fr] opacity-100 scale-100'
          }`}
        >
          <div className="min-w-0 overflow-hidden">
            <div className="flex items-center gap-1.5 pl-1 pr-1">
              <span className="w-1.5 h-1.5 rounded-full bg-status-online" />
              <span className="w-1.5 h-1.5 rounded-full bg-status-online/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-status-online/30" />
            </div>
          </div>
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline/40 text-inverse-on-surface transition-colors duration-200 hover:bg-surface-container"
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </header>

      <nav
        id="mobile-nav"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden mt-2 bg-surface-container-low/98 backdrop-blur-xl text-inverse-on-surface border border-outline/45 rounded-2xl px-5 flex flex-col gap-3 overflow-hidden transition-[max-height,opacity,padding,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          mobileMenuOpen
            ? 'max-h-64 opacity-100 py-4 translate-y-0 pointer-events-auto shadow-[0_16px_40px_rgba(0,0,0,0.6)]'
            : 'max-h-0 opacity-0 py-0 -translate-y-2 pointer-events-none border-transparent'
        }`}
      >
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => handleRouteClick('home')}
          aria-current={currentRoute === 'home' ? 'page' : undefined}
          className={`text-left font-body text-title-md py-1 transition-colors ${
            currentRoute === 'home'
              ? 'text-inverse-on-surface'
              : 'text-inverse-on-surface/75 hover:text-inverse-on-surface'
          }`}
        >
          Home
        </button>
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => handleRouteClick('work')}
          aria-current={isWorkActive ? 'page' : undefined}
          className={`text-left font-body text-title-md py-1 transition-colors ${
            isWorkActive
              ? 'text-inverse-on-surface'
              : 'text-inverse-on-surface/75 hover:text-inverse-on-surface'
          }`}
        >
          Work
        </button>
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => handleRouteClick('about')}
          aria-current={currentRoute === 'about' ? 'page' : undefined}
          className={`text-left font-body text-title-md py-1 transition-colors ${
            currentRoute === 'about'
              ? 'text-inverse-on-surface'
              : 'text-inverse-on-surface/75 hover:text-inverse-on-surface'
          }`}
        >
          About
        </button>
        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => handleRouteClick('contact')}
          aria-current={currentRoute === 'contact' ? 'page' : undefined}
          className={`text-left font-body text-title-md py-1 transition-colors ${
            currentRoute === 'contact'
              ? 'text-inverse-on-surface'
              : 'text-inverse-on-surface/75 hover:text-inverse-on-surface'
          }`}
        >
          Contact
        </button>
      </nav>
    </div>
  );
}
