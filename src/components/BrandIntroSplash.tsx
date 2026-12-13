import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, SHOWROOM_INFO } from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface BrandIntroSplashProps {
  visible: boolean;
  lang: Language;
  onFinish: () => void;
}

export function BrandIntroSplash({
  visible,
  lang,
  onFinish,
}: BrandIntroSplashProps) {
  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onFinish();
      return;
    }

    const timer = window.setTimeout(() => {
      onFinish();
    }, 2050);

    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onFinish}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090B0E] text-white overflow-hidden cursor-pointer select-none px-6"
        >
          {/* Subtle atmospheric architectural spotlight behind emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-radial from-[#9E1B24]/25 via-[#9E1B24]/6 to-transparent blur-2xl"
          />

          {/* Horizontal hairline accent */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
          />

          {/* Center Emblem + Precision Sweeping Ring */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36">
              {/* Precision circular sweep SVG ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 144 144"
                className="absolute inset-0 w-full h-full -rotate-90"
              >
                <circle
                  cx="72"
                  cy="72"
                  r="66"
                  fill="none"
                  stroke="rgba(255,255,255,0.10)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="72"
                  cy="72"
                  r="66"
                  fill="none"
                  stroke="#9E1B24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 66}
                  initial={{ strokeDashoffset: 2 * Math.PI * 66 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <BrandLogo size="xl" ring="dark" className="shadow-2xl shadow-black/60" />
              </motion.div>
            </div>

            {/* Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7"
            >
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.06em] text-white">
                {SHOWROOM_INFO.brandName}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-neutral-400 tracking-wide">
                {lang === 'bn'
                  ? 'আফতাবনগর, ঢাকা · ভেরিফায়েড জাপানি ও লাক্সারি গাড়ি'
                  : 'Aftabnagar, Dhaka · Curated Japanese & Luxury Automobiles'}
              </p>
            </motion.div>

            {/* Precision Loading Progress Line */}
            <div className="mt-8 w-40 sm:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.85, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full bg-[#9E1B24]"
              />
            </div>
          </div>

          {/* Discreet Skip Action */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            onClick={(e) => {
              e.stopPropagation();
              onFinish();
            }}
            className="absolute bottom-8 min-h-[44px] px-4 py-2 text-xs font-medium text-neutral-400 hover:text-white tracking-wide transition-colors"
          >
            {lang === 'bn' ? 'প্রবেশ করুন' : 'Enter Showroom'}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
