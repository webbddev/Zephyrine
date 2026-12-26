'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { ZephyrineHeroCanvas } from '@/components/ZephyrineHeroCanvas';

interface ZephyrineParallaxHeroProps {
  onNavigate: (href: string) => void;
}

export function ZephyrineParallaxHero({
  onNavigate,
}: ZephyrineParallaxHeroProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [revealInteractive, setRevealInteractive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Track when the Stage 2 editorial buttons should receive pointer events
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const active = latest >= 0.56;
    setRevealInteractive((prev) => (prev === active ? prev : active));
  });

  // Layer 1 (Back/Scene): pushes upward gently and softens with a slow zoom on scroll
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  // Layer 2 (Mid Massive Title): emerges softly as you scroll, drifts downward, and dissolves
  const titleY = useTransform(scrollYProgress, [0.04, 0.56], ['-20px', '84px']);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.28, 0.52],
    [0, 0.92, 0.95, 0]
  );
  const titleScale = useTransform(scrollYProgress, [0.04, 0.54], [0.96, 1.04]);

  // Layer 3 (Front Frost Veil): pulls gently downward for opposite-direction depth parallax
  const frostY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const frostOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.72, 1],
    [0, 0.14, 0.62, 0.72]
  );

  // Initial chrome fades out smoothly once scrolling begins
  const arrivalChromeOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const arrivalChromeY = useTransform(scrollYProgress, [0, 0.18], [0, 14]);

  // Stage 2 Editorial Reveal (after the massive title dissolves)
  const revealOpacity = useTransform(scrollYProgress, [0.50, 0.76], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.50, 0.76], [42, 0]);

  if (prefersReduced) {
    return (
      <section
        aria-label="Zephyrine Winter Garden Hero"
        className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#cfd4d8]"
      >
        <h1 className="sr-only">
          Zephyrine — Winter Garden Couture with gently swaying blossoms and blush tulle cape dress
        </h1>
        <ZephyrineHeroCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#e4e7ea]/35 via-[#e4e7ea]/10 to-transparent"
        />
        <button
          type="button"
          onClick={() => onNavigate('#shop')}
          className="absolute bottom-7 left-6 z-20 inline-flex h-11 min-w-[144px] items-center justify-center rounded-full border border-white/80 bg-[#f2e8e5]/90 px-8 text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] shadow-[0_6px_22px_rgba(31,31,31,0.08)] backdrop-blur-md md:bottom-11 md:left-14 md:min-w-[158px]"
        >
          Discover
        </button>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      data-hero-scroll=""
      aria-label="Zephyrine Winter Garden Hero"
      className="relative h-[220svh] w-full bg-[#cfd4d8]"
    >
      <h1 className="sr-only">
        Zephyrine — Winter Garden Couture with gently swaying blossoms and blush tulle cape dress
      </h1>

      {/* Pinned sticky viewport stage (Bali-inspired 3-layer scroll-scrubbed parallax) */}
      <div className="sticky top-0 h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#cfd4d8]">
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
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[15%] bg-gradient-to-b from-[#e4e7ea]/42 via-[#e4e7ea]/12 to-transparent"
        />

        {/* Layer 2: Massive editorial display title gliding downward and dissolving on scroll */}
        <motion.div
          aria-hidden="true"
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center px-4 md:top-[12%] will-change-transform"
        >
          <span className="select-none text-center font-serif text-[clamp(3.2rem,12.5vw,11rem)] font-normal leading-none tracking-[0.06em] text-white/95 drop-shadow-[0_12px_36px_rgba(31,31,31,0.18)]">
            Zephyrine
          </span>
        </motion.div>

        {/* Layer 3: Front frosted mist layer pulling downward for opposite depth motion */}
        <motion.div
          aria-hidden="true"
          style={{ y: frostY, opacity: frostOpacity }}
          className="pointer-events-none absolute inset-[-8%] z-20 bg-gradient-to-b from-[#eef1f3]/75 via-[#f4f1f0]/72 to-[#f4f5f6]/95 backdrop-blur-[2px] will-change-transform"
        />

        {/* Arrival Controls: bottom-left frosted blush pill + quiet scroll prompt */}
        <motion.button
          type="button"
          style={{ opacity: arrivalChromeOpacity, y: arrivalChromeY }}
          onClick={() => onNavigate('#shop')}
          className="absolute bottom-7 left-6 z-30 inline-flex h-11 min-w-[144px] items-center justify-center rounded-full border border-white/80 bg-[#f2e8e5]/88 px-8 text-[15px] font-normal tracking-[0.01em] text-[#1f1f1f] shadow-[0_6px_22px_rgba(31,31,31,0.08)] backdrop-blur-md transition-colors duration-200 hover:bg-[#f7f0ee] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f] md:bottom-11 md:left-14 md:min-w-[158px]"
        >
          Discover
        </motion.button>

        <motion.button
          type="button"
          style={{ opacity: arrivalChromeOpacity, y: arrivalChromeY }}
          onClick={() =>
            window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })
          }
          aria-label="Scroll to reveal hero story"
          className="absolute bottom-8 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#1f1f1f]/75 transition-opacity hover:text-[#1f1f1f] md:inline-flex"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.6} />
        </motion.button>

        {/* Stage 2 Content Reveal (appears once the massive Zephyrine title dissolves) */}
        <motion.div
          style={{
            opacity: revealOpacity,
            y: revealY,
            pointerEvents: revealInteractive ? 'auto' : 'none',
          }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <p className="text-xs font-medium tracking-[0.12em] text-[#52575c]">
            Winter Collection
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-serif text-[clamp(2.35rem,5.4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#1f1f1f]">
            Winter Garden Couture
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#474c51] md:text-[15px]">
            Blush velvet, pleated silk tulle, and pale butter organza crafted
            to drift softly through quiet winter air.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('#shop')}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#1f1f1f] px-8 text-sm font-medium text-white transition-colors hover:bg-[#343638] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f]"
            >
              Explore Collection
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#lookbook')}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#1f1f1f]/35 bg-white/75 px-8 text-sm font-medium text-[#1f1f1f] backdrop-blur-md transition-colors hover:border-[#1f1f1f] hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f1f1f]"
            >
              View Lookbook
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
