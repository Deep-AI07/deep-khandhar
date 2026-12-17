import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  // High stiffness + low mass keeps the circular light tightly locked to cursor movement
  const smoothX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.1 });
  const smoothY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.1 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsFinePointer(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!cursorVisible) {
        setCursorVisible(true);
      }
    };

    const handlePointerLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener(
        'mouseleave',
        handlePointerLeave
      );
    };
  }, [cursorVisible, isFinePointer, mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Unified Architectural Grid Across Every Page */}
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.028)_1px,transparent_1px)] [background-size:64px_64px]" />

      {/* Unified Ambient Drifting Glow Orbs (Shared Across All Pages) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 85, -45, 0],
                y: [0, -55, 45, 0],
                scale: [1, 1.1, 0.94, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-24 left-[10%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.11)_0%,rgba(94,234,212,0.035)_45%,transparent_72%)] blur-2xl"
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -75, 50, 0],
                y: [0, 60, -45, 0],
                scale: [1, 0.93, 1.09, 1],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-28 right-[8%] w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(230,194,128,0.095)_0%,rgba(230,194,128,0.028)_45%,transparent_72%)] blur-2xl"
      />

      {/* Responsive Cursor-Following Circular Light */}
      {isFinePointer && !prefersReducedMotion && (
        <motion.div
          style={{
            left: smoothX,
            top: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{ opacity: cursorVisible ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="fixed w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.15)_0%,rgba(230,194,128,0.06)_36%,transparent_70%)]"
        />
      )}
    </div>
  );
}
