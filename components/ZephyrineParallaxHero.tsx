'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useTranslations } from 'next-intl';
import { ArrowDown } from 'lucide-react';
import { ZephyrineHeroCanvas } from '@/components/ZephyrineHeroCanvas';

interface ZephyrineParallaxHeroProps {
  onNavigate: (href: string) => void;
}

export function ZephyrineParallaxHero({
  onNavigate,
}: ZephyrineParallaxHeroProps) {
  const t = useTranslations('hero');
  const wrapperRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [revealInteractive, setRevealInteractive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Enable pointer events as soon as the editorial block becomes clearly readable
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const active = latest >= 0.36;
    setRevealInteractive((prev) => (prev === active ? prev : active));
  });

  // Layer 1 (Back/Scene): pushes upward gently and softens with a slow zoom on scroll
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  // Layer 2 (Mid Massive Title): emerges softly, drifts downward, and clears out early
  const titleY = useTransform(scrollYProgress, [0.02, 0.38], ['-18px', '72px']);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.20, 0.34],
    [0, 0.92, 0.95, 0]
  );
  const titleScale = useTransform(scrollYProgress, [0.02, 0.36], [0.96, 1.04]);

  // Layer 3 (Front Frost Veil): locks crisp contrast early for the settled editorial block
  const frostY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const frostOpacity = useTransform(
    scrollYProgress,
    [0, 0.24, 0.46, 1],
    [0, 0.14, 0.64, 0.72]
  );

  // Initial chrome fades out smoothly once scrolling begins
  const arrivalChromeOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const arrivalChromeY = useTransform(scrollYProgress, [0, 0.12], [0, 14]);

  // Stage 2 Editorial Reveal: enters briskly at 0.32–0.46 and holds steady at opacity 1 through unpin
  const revealOpacity = useTransform(
    scrollYProgress,
    [0.32, 0.46, 1],
    [0, 1, 1]
  );
  const revealY = useTransform(scrollYProgress, [0.32, 0.46, 1], [36, 0, 0]);

  if (prefersReduced) {
    return (
      <section
        aria-label={t('sectionAria')}
        className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#cfd4d8] dark:bg-[#221914]"
      >
        <h1 className="sr-only">{t('srTitle')}</h1>
        <ZephyrineHeroCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#e4e7ea]/35 via-[#e4e7ea]/10 to-transparent dark:from-[#241a13]/60 dark:via-[#241a13]/22"
        />
        <button
          type="button"
          onClick={() => onNavigate('#shop')}
          className="absolute bottom-7 left-6 z-20 inline-flex h-11 min-w-[144px] items-center justify-center rounded-full border border-white/80 bg-[#f2e8e5]/90 px-8 text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] shadow-[0_6px_22px_rgba(31,31,31,0.08)] backdrop-blur-md dark:border-[#e6c5a3]/28 dark:bg-[#2d2018]/82 dark:text-[#f6ece1] md:bottom-11 md:left-14 md:min-w-[158px]"
        >
          {t('discover')}
        </button>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      data-hero-scroll=""
      aria-label={t('sectionAria')}
      className="relative h-[280svh] w-full bg-[#cfd4d8] dark:bg-[#221914]"
    >
      <h1 className="sr-only">{t('srTitle')}</h1>

      {/* Pinned sticky viewport stage (3-layer scroll-scrubbed parallax) */}
      <div className="sticky top-0 h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#cfd4d8] dark:bg-[#221914]">
        {/* Layer 1: Live animated WebGL garden + girl scene moving upward with gentle zoom */}
        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          className="absolute inset-[-4%] will-change-transform"
        >
          <ZephyrineHeroCanvas />
        </motion.div>

        {/* Top atmospheric mist feather beneath frosted header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[15%] bg-gradient-to-b from-[#e4e7ea]/42 via-[#e4e7ea]/12 to-transparent dark:from-[#241a13]/62 dark:via-[#2a1d14]/24"
        />

        {/* Layer 2: Massive editorial display title gliding downward and dissolving on scroll */}
        <motion.div
          aria-hidden="true"
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center px-4 md:top-[12%] will-change-transform"
        >
          <span className="select-none text-center font-didone text-[clamp(3.2rem,12.5vw,11rem)] font-normal leading-none tracking-[0.06em] text-white/95 drop-shadow-[0_12px_36px_rgba(31,31,31,0.18)] dark:text-[#faf1e6]/95 dark:drop-shadow-[0_14px_42px_rgba(26,16,9,0.5)]">
            Zephyrine
          </span>
        </motion.div>

        {/* Layer 3: Front frosted mist layer pulling downward for opposite depth motion */}
        <motion.div
          aria-hidden="true"
          style={{ y: frostY, opacity: frostOpacity }}
          className="pointer-events-none absolute inset-[-8%] z-20 bg-gradient-to-b from-[#eef1f3]/75 via-[#f4f1f0]/72 to-[#f4f5f6]/95 backdrop-blur-[2px] dark:from-[#2c2017]/78 dark:via-[#36261b]/76 dark:to-[#221914]/95 will-change-transform"
        />

        {/* Arrival Controls: bottom-left frosted blush pill + quiet scroll prompt */}
        <motion.button
          type="button"
          style={{ opacity: arrivalChromeOpacity, y: arrivalChromeY }}
          onClick={() => onNavigate('#shop')}
          className="absolute bottom-7 left-6 z-30 inline-flex h-11 min-w-[144px] items-center justify-center rounded-full border border-white/80 bg-[#f2e8e5]/88 px-8 text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] shadow-[0_6px_22px_rgba(31,31,31,0.08)] backdrop-blur-md transition-colors duration-200 hover:bg-[#f7f0ee] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] dark:border-[#e6c5a3]/30 dark:bg-[#2d2018]/82 dark:text-[#f6ece1] dark:hover:bg-[#3a291e] dark:focus-visible:outline-[#f0dec8] md:bottom-11 md:left-14 md:min-w-[158px]"
        >
          {t('discover')}
        </motion.button>

        <motion.button
          type="button"
          style={{ opacity: arrivalChromeOpacity, y: arrivalChromeY }}
          onClick={() =>
            window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })
          }
          aria-label={t('scrollAria')}
          className="absolute bottom-8 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#1f1f1f]/75 transition-opacity hover:text-[#1f1f1f] dark:text-[#f6ece1]/85 dark:hover:text-[#faf2e8] md:inline-flex"
        >
          <span>{t('scroll')}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.6} />
        </motion.button>

        {/* Stage 2 Content Reveal (appears once the massive Zephyrine title dissolves) */}
        <motion.div
          style={{
            opacity: revealOpacity,
            y: revealY,
            pointerEvents: revealInteractive ? 'auto' : 'none',
          }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.62)_0%,rgba(255,255,255,0.28)_44%,rgba(255,255,255,0)_74%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(45,31,21,0.74)_0%,rgba(66,44,28,0.42)_46%,rgba(34,25,20,0)_76%)] px-6 text-center will-change-transform md:px-12"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#2f3337] drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)] dark:text-[#e6cdb2] dark:drop-shadow-[0_2px_12px_rgba(24,14,7,0.65)] sm:text-sm md:text-base lg:text-lg">
            {t('eyebrow')}
          </p>
          <h2 className="mt-3 max-w-4xl text-balance font-didone text-[clamp(2.5rem,7.2vw,6.75rem)] font-normal leading-[1.02] tracking-[0.03em] text-[#141414] drop-shadow-[0_4px_24px_rgba(255,255,255,0.85)] dark:text-[#fbf2e6] dark:drop-shadow-[0_8px_28px_rgba(24,14,7,0.58)] md:mt-4 lg:max-w-5xl">
            {t('headline')}
          </h2>
          <p className="mt-5 max-w-xl text-balance text-[15px] font-normal leading-relaxed text-[#2b2f33] drop-shadow-[0_2px_12px_rgba(255,255,255,0.85)] dark:text-[#e5d5c3] dark:drop-shadow-[0_4px_18px_rgba(24,14,7,0.58)] sm:text-base md:mt-6 md:text-lg lg:max-w-2xl lg:text-[21px]">
            {t('description')}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 md:mt-10 md:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('#shop')}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#141414] px-8 text-sm font-medium text-white shadow-[0_10px_30px_rgba(20,20,20,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2c2e30] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] dark:bg-[#f0dec8] dark:text-[#221914] dark:shadow-[0_10px_30px_rgba(20,12,6,0.32)] dark:hover:bg-[#f7e9d8] dark:focus-visible:outline-[#f0dec8] sm:h-12 md:h-14 md:px-10 md:text-base lg:text-[17px]"
            >
              {t('exploreCollection')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#lookbook')}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#1f1f1f]/55 bg-white/88 px-8 text-sm font-medium text-[#141414] shadow-[0_8px_24px_rgba(20,20,20,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141414] hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] dark:border-[#e6c5a3]/42 dark:bg-[#2b1f17]/76 dark:text-[#f6ece1] dark:hover:border-[#f0dec8]/75 dark:hover:bg-[#38281d] dark:focus-visible:outline-[#f0dec8] sm:h-12 md:h-14 md:px-10 md:text-base lg:text-[17px]"
            >
              {t('viewLookbook')}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
