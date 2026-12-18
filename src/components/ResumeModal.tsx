import { useEffect } from 'react';
import { Download, Mail, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NavigateOptions, PORTFOLIO_ASSETS, RouteId, SOCIAL_LINKS } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

export function ResumeModal({
  isOpen,
  onClose,
  onNavigate,
}: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="resume-modal"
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
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface border border-outline-variant rounded-2xl max-w-2xl w-full p-6 md:p-8 flex flex-col gap-6 max-h-[85vh] overflow-y-auto shadow-2xl"
          >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="font-label text-label-md uppercase text-secondary">
              Curriculum Vitae
            </span>
            <h2
              id="resume-modal-title"
              className="font-headline text-headline-lg text-on-surface"
            >
              Deep Khandhar
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Software Developer (Fresher) · Rajkot, Gujarat
            </p>
          </div>
          <button
            id="close-resume-modal"
            type="button"
            aria-label="Close resume preview"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <span className="sr-only">Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 font-body text-body-md text-on-surface-variant">
          <p>
            <strong className="text-on-surface">Education:</strong> MCA (Pursuing
            2025–2027, CGPA 8.30) at Atmiya University; BCA (2022–2025, CGPA 7.47)
            at National Computer College.
          </p>
          <p>
            <strong className="text-on-surface">Projects:</strong> Luxefurnish
            (PHP, MySQL, Bootstrap) &amp; Akshar Mandir (React.js, Node.js,
            Express.js, SQLite).
          </p>
          <p>
            <strong className="text-on-surface">Training:</strong> Web Design
            &amp; Development at eMatrix Infotech Pvt. Ltd. (May 2025, Cert:
            ematrix/2024/071).
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <strong className="text-on-surface">Contact:</strong>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{SOCIAL_LINKS.email}</span>
            </a>
            <span>·</span>
            <a
              href={SOCIAL_LINKS.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4 text-secondary" aria-hidden="true" />
              <span>{SOCIAL_LINKS.phone}</span>
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('about');
            }}
            className="rounded-full border border-outline px-5 py-2.5 font-body text-label-lg text-on-surface hover:bg-surface-container-high transition-colors"
          >
            View Full About Page
          </button>
          <a
            href={PORTFOLIO_ASSETS.resumePdf}
            download="Deep_Khandhar_Resume.pdf"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-label-lg font-semibold hover:bg-primary-container transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Resume PDF</span>
          </a>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
