import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface HeroStudioWindowProps {
  onExploreWork: () => void;
}

const PIPELINE_STEPS = [
  {
    label: 'Architect',
    hint: 'Structuring schemas & component flow...',
    icon: Compass,
  },
  {
    label: 'Develop',
    hint: 'Writing clean APIs & responsive UI...',
    icon: Cpu,
  },
  {
    label: 'Deploy',
    hint: 'Shipping tested web & mobile builds...',
    icon: Rocket,
  },
];

const STATUS_MESSAGES = [
  'Building responsive web & mobile interfaces...',
  'Designing normalized SQL schemas & APIs...',
  'Refining animations, speed & usability...',
];

export function HeroStudioWindow({ onExploreWork }: HeroStudioWindowProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [statusIndex, setStatusIndex] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const spotX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotY = useTransform(smoothY, (v) => `${v * 100}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${spotX} ${spotY}, rgba(94, 234, 212, 0.14), rgba(230, 194, 128, 0.05) 45%, transparent 75%)`;

  useEffect(() => {
    if (prefersReducedMotion || hoveredStep || hoveredCard) return;
    const timer = window.setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [hoveredCard, hoveredStep, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    pointerX.set(Math.min(1, Math.max(0, x)));
    pointerY.set(Math.min(1, Math.max(0, y)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const activeStatus = hoveredCard
    ? hoveredCard
    : hoveredStep
      ? PIPELINE_STEPS.find((s) => s.label === hoveredStep)?.hint ??
        STATUS_MESSAGES[statusIndex]
      : STATUS_MESSAGES[statusIndex];

  return (
    <div className="relative w-full [perspective:1100px]">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative rounded-2xl border border-outline-variant bg-surface-container-low/75 backdrop-blur-md p-5 sm:p-6 shadow-2xl overflow-hidden flex flex-col gap-5 will-change-transform"
      >
        {/* Interactive Hover Spotlight Sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}

        {/* Top Bar with Animated Signal Bars */}
        <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 border-b border-outline-variant/80">
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="font-label text-[11px] uppercase tracking-widest text-on-surface">
              Interactive Craft
            </span>
          </div>

          <div className="flex items-end gap-1 h-4" aria-hidden="true">
            {[0.45, 0.9, 0.6, 1, 0.55].map((height, idx) => (
              <motion.span
                key={idx}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scaleY: [height, 1, height * 0.5, height],
                      }
                }
                transition={{
                  duration: 1.4,
                  delay: idx * 0.16,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ originY: 1 }}
                className={`w-1 h-3.5 rounded-full ${
                  idx % 2 === 0 ? 'bg-primary' : 'bg-secondary'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 2x2 Visual Interactive Craft Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Card 1: Frontend UI Wireframe */}
          <motion.div
            onMouseEnter={() =>
              setHoveredCard('Crafting responsive UIs with React & JavaScript')
            }
            onMouseLeave={() => setHoveredCard(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="group rounded-xl border border-primary/25 bg-gradient-to-br from-primary/10 via-surface/90 to-surface-container-low/90 p-3.5 flex flex-col justify-between gap-3 hover:border-primary/65 hover:shadow-[0_0_22px_rgba(94,234,212,0.16)] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-title text-[12px] font-semibold text-on-surface">
                <Layers className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>Frontend UI</span>
              </span>
              <Globe className="w-3.5 h-3.5 text-primary/70" aria-hidden="true" />
            </div>

            {/* Animated Mini UI Bars */}
            <div className="rounded-lg border border-outline-variant/60 bg-surface-dim/75 p-2.5 flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary/80" />
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { width: ['55%', '82%', '55%'] }
                  }
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1.5 rounded-full bg-primary/35"
                />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <span className="h-5 rounded bg-surface-container-high/80 border border-outline-variant/40" />
                <span className="h-5 rounded bg-primary/15 border border-primary/25" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['React', 'JavaScript', 'CSS3'].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-surface-container-high/80 px-2 py-0.5 font-label text-[10px] text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Backend & APIs */}
          <motion.div
            onMouseEnter={() =>
              setHoveredCard('Building APIs with Node.js, Express, PHP & Laravel')
            }
            onMouseLeave={() => setHoveredCard(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="group rounded-xl border border-tertiary/25 bg-gradient-to-br from-tertiary/10 via-surface/90 to-surface-container-low/90 p-3.5 flex flex-col justify-between gap-3 hover:border-tertiary/65 hover:shadow-[0_0_22px_rgba(52,211,153,0.16)] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-title text-[12px] font-semibold text-on-surface">
                <Server className="w-3.5 h-3.5 text-tertiary" aria-hidden="true" />
                <span>Backend &amp; APIs</span>
              </span>
              <span className="font-label text-[10px] text-tertiary">200 OK</span>
            </div>

            {/* Animated Endpoint Pulse Rows */}
            <div className="rounded-lg border border-outline-variant/60 bg-surface-dim/75 p-2.5 flex flex-col gap-1.5 font-label text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-tertiary">GET /api/products</span>
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">POST /api/orders</span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['Node.js', 'PHP', 'Laravel'].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-surface-container-high/80 px-2 py-0.5 font-label text-[10px] text-tertiary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Relational Databases */}
          <motion.div
            onMouseEnter={() =>
              setHoveredCard('Structuring normalized schemas in MySQL & SQLite')
            }
            onMouseLeave={() => setHoveredCard(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="group rounded-xl border border-secondary/30 bg-gradient-to-br from-secondary/10 via-surface/90 to-surface-container-low/90 p-3.5 flex flex-col justify-between gap-3 hover:border-secondary/70 hover:shadow-[0_0_22px_rgba(230,194,128,0.16)] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-title text-[12px] font-semibold text-on-surface">
                <Database
                  className="w-3.5 h-3.5 text-secondary"
                  aria-hidden="true"
                />
                <span>Databases</span>
              </span>
              <span className="font-label text-[10px] text-secondary">FK</span>
            </div>

            {/* Relational Link Visual */}
            <div className="rounded-lg border border-outline-variant/60 bg-surface-dim/75 p-2.5 flex items-center justify-between gap-2 font-label text-[10px]">
              <span className="rounded border border-secondary/35 bg-secondary/10 px-2 py-1 text-secondary">
                users
              </span>
              <span className="flex-1 h-px bg-gradient-to-r from-secondary/60 via-primary/60 to-secondary/60" />
              <span className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 text-on-surface">
                orders
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['MySQL', 'SQLite', 'SQL'].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-surface-container-high/80 px-2 py-0.5 font-label text-[10px] text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Mobile & Languages */}
          <motion.div
            onMouseEnter={() =>
              setHoveredCard('Developing Android & cross-language apps in Kotlin & C#')
            }
            onMouseLeave={() => setHoveredCard(null)}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="group rounded-xl border border-[#a78bfa]/25 bg-gradient-to-br from-[#a78bfa]/10 via-surface/90 to-surface-container-low/90 p-3.5 flex flex-col justify-between gap-3 hover:border-[#a78bfa]/65 hover:shadow-[0_0_22px_rgba(167,139,250,0.16)] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-title text-[12px] font-semibold text-on-surface">
                <Smartphone
                  className="w-3.5 h-3.5 text-[#a78bfa]"
                  aria-hidden="true"
                />
                <span>Mobile &amp; Core</span>
              </span>
              <span className="font-label text-[10px] text-[#a78bfa]">SDK</span>
            </div>

            {/* Animated Progress Wave */}
            <div className="rounded-lg border border-outline-variant/60 bg-surface-dim/75 p-2.5 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg border border-[#a78bfa]/40 bg-[#a78bfa]/15 inline-flex items-center justify-center shrink-0">
                <Smartphone
                  className="w-3.5 h-3.5 text-[#a78bfa]"
                  aria-hidden="true"
                />
              </span>
              <div className="flex-1 flex flex-col gap-1.5">
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { width: ['45%', '90%', '45%'] }
                  }
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1.5 rounded-full bg-[#a78bfa]/60"
                />
                <span className="h-1.5 w-3/5 rounded-full bg-surface-container-high" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['Kotlin', 'Java', 'Python', 'C#'].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-surface-container-high/80 px-2 py-0.5 font-label text-[10px] text-[#c4b5fd]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Interactive 3-Step Workflow Track: Architect -> Develop -> Deploy */}
        <div className="relative z-10 rounded-xl border border-outline-variant/70 bg-surface/65 p-3.5">
          <div className="relative grid grid-cols-3 gap-2 items-center">
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ left: ['8%', '86%', '8%'] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-10 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px]"
              />
            )}

            {PIPELINE_STEPS.map((step) => {
              const Icon = step.icon;
              const isHovered = hoveredStep === step.label;
              return (
                <button
                  key={step.label}
                  type="button"
                  onMouseEnter={() => setHoveredStep(step.label)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(step.label)}
                  onBlur={() => setHoveredStep(null)}
                  className={`relative flex items-center justify-center gap-2 rounded-lg border py-2 px-2.5 transition-all duration-200 ${
                    isHovered
                      ? 'border-primary/60 bg-primary/15 text-on-surface shadow-[0_0_16px_rgba(94,234,212,0.18)]'
                      : 'border-outline-variant/60 bg-surface-container-low/80 text-on-surface hover:border-primary/40'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isHovered ? 'text-primary' : 'text-secondary'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-label text-[11px]">{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Status Ticker + CTA */}
        <div className="relative z-10 pt-1 flex items-center justify-between gap-4">
          <div className="min-w-0 flex items-center gap-2 overflow-hidden">
            <span
              className="w-2 h-2 rounded-full bg-status-online shrink-0 animate-pulse"
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={activeStatus}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="font-label text-[11px] text-on-surface-variant truncate"
              >
                {activeStatus}
              </motion.span>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-wider text-primary hover:underline shrink-0"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
