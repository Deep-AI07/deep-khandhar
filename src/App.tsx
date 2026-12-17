import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FloatingNav } from './components/FloatingNav';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LuxefurnishCaseStudyPage } from './pages/LuxefurnishCaseStudyPage';
import { WorkPage } from './pages/WorkPage';
import { NavigateOptions, RouteId } from './types';

const ROUTE_PATHS: Record<RouteId, string> = {
  home: '/',
  work: '/work',
  'case-study-luxefurnish': '/work/luxefurnish',
  about: '/about',
  contact: '/contact',
};

const ROUTE_TITLES: Record<RouteId, string> = {
  home: 'Deep Khandhar — Software Developer Portfolio',
  work: 'Selected Work — Deep Khandhar',
  'case-study-luxefurnish': 'Project: Luxefurnish — Deep Khandhar',
  about: 'About — Deep Khandhar',
  contact: 'Contact — Deep Khandhar',
};

function parseRouteFromLocation(): RouteId {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/work') return 'work';
  if (pathname === '/work/luxefurnish') return 'case-study-luxefurnish';
  if (pathname === '/about') return 'about';
  if (pathname === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(() =>
    parseRouteFromLocation()
  );
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (route: RouteId, options?: NavigateOptions) => {
      const targetPath = ROUTE_PATHS[route];
      const nextUrl = options?.anchor
        ? `${targetPath}#${options.anchor}`
        : targetPath;

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setCurrentRoute(route);

      if (options?.anchor) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(options.anchor!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased relative">
        <AmbientBackdrop />
        <div className="grain" aria-hidden="true" />
        <FloatingNav currentRoute={currentRoute} onNavigate={navigate} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex-1 flex flex-col"
          >
            {currentRoute === 'home' && (
              <HomePage
                onNavigate={navigate}
                onOpenResume={() => setResumeModalOpen(true)}
              />
            )}
            {currentRoute === 'work' && <WorkPage onNavigate={navigate} />}
            {currentRoute === 'case-study-luxefurnish' && (
              <LuxefurnishCaseStudyPage onNavigate={navigate} />
            )}
            {currentRoute === 'about' && <AboutPage />}
            {currentRoute === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>

        <Footer onNavigate={navigate} />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          onNavigate={navigate}
        />
      </div>
    </MotionConfig>
  );
}
