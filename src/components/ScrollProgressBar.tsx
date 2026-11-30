import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  calculateScrollProgress,
  formatScrollPercentage,
} from '../utils/scrollProgress';

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const syncProgress = () => {
      const progress = calculateScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      setPercent(formatScrollPercentage(progress));
    };

    syncProgress();
    window.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncProgress);
      window.removeEventListener('resize', syncProgress);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      data-testid="scroll-progress-bar"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-[#E4E4E7]/50 dark:bg-white/10"
    >
      <motion.div
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
        }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#A53DFF] via-[#C026D3] to-[#7C3AED] dark:from-[#A855F7] dark:via-[#C084FC] dark:to-[#E879F9] will-change-transform"
      />
    </div>
  );
}
