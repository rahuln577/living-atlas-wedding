import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useApp } from '@/context/AppContext';

/**
 * 1. Ambient Candlelight (Deepa) Cursor Aura
 * Glides smoothly behind the pointer on desktop to illuminate smoked-sandalwood cards.
 */
export function CandlelightCursorAura() {
  const { reducedMotion } = useApp();
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 240);
      rawY.set(e.clientY - 240);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion, rawX, rawY]);

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, willChange: 'transform' }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[480px] w-[480px] rounded-full opacity-40 mix-blend-multiply lg:block"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(163,104,79,0.12) 0%, rgba(31,78,61,0.05) 38%, rgba(237,234,228,0) 70%)',
        }}
      />
    </motion.div>
  );
}

/**
 * 2. Golden Zari Thread Scroll-Progress Spine
 * Fixed vertical golden thread on wide displays showing reading progression.
 */
export function GoldenThreadSpine() {
  const { reducedMotion } = useApp();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
  });
  const scaleY = reducedMotion ? scrollYProgress : smoothProgress;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden h-56 w-5 -translate-y-1/2 flex-col items-center justify-between xl:flex"
    >
      <span className="h-2 w-2 rotate-45 border border-[#D4AF6A] bg-[#0E0B09]" />
      <div className="relative my-2 h-full w-[2px] overflow-hidden rounded-full bg-[#D4AF6A]/20">
        <motion.div
          style={{ scaleY, transformOrigin: 'top', willChange: 'transform' }}
          className="h-full w-full bg-gradient-to-b from-[#F2D89B] via-[#D4AF6A] to-[#8E291F]"
        />
      </div>
      <span className="h-2 w-2 rotate-45 border border-[#D4AF6A] bg-[#D4AF6A]/40" />
    </div>
  );
}

/**
 * 3. 3D Magnetic Perspective Tilt Card
 * Adds subtle tactile 3D tilt + specular gold border response on hover.
 */
export function MagneticTiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { reducedMotion } = useApp();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        willChange: 'transform',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 4. Interactive Panchadeepa (5 Sacred Brass Lamps) Blessing Ritual
 * Guests tap individual brass oil lamps to ignite golden flames & illuminate the sanctuary.
 */
export function InteractiveDeepaRitual() {
  const { locale, ringBrassBell } = useApp();
  const [litLamps, setLitLamps] = useState<boolean[]>([
    true,
    false,
    true,
    false,
    false,
  ]);

  const litCount = litLamps.filter(Boolean).length;
  const allLit = litCount === 5;

  const toggleLamp = (index: number) => {
    setLitLamps((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
    ringBrassBell();
  };

  return (
    <div className="mt-7 rounded-2xl border border-[#D4AF6A]/30 bg-[#140F0C]/90 p-5 text-center shadow-inner">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
        {locale === 'kn'
          ? 'ಪಂಚದೀಪ ಬೆಳಗಿಸಿ · ಶುಭ ಹಾರೈಕೆ'
          : 'Interactive Ritual · Light the Five Brass Deepas'}
      </p>
      <p className="mt-1 text-xs text-[#C4B39B]">
        {allLit
          ? locale === 'kn'
            ? 'ಮಂಗಳಮಯ! ಐದೂ ದೀಪಗಳು ಬೆಳಗಿವೆ — ನಿಮ್ಮ ಆಶೀರ್ವಾದಕ್ಕೆ ಧನ್ಯವಾದಗಳು.'
            : 'Mangalam! All five lamps are lit — thank you for illuminating Ananya & Karthik’s celebration.'
          : locale === 'kn'
            ? `ದೀಪದ ಮೇಲೆ ಒತ್ತಿ ಬೆಳಗಿಸಿ (${litCount}/5 ಬೆಳಗಿದೆ)`
            : `Tap any brass lamp below to ignite a blessing flame (${litCount}/5 lit)`}
      </p>

      <div className="mt-4 flex items-center justify-center gap-3 sm:gap-5">
        {litLamps.map((isLit, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleLamp(idx)}
            aria-pressed={isLit}
            aria-label={`Brass oil lamp ${idx + 1}: ${isLit ? 'lit' : 'unlit'}`}
            className={`group relative flex h-14 w-14 flex-col items-center justify-center rounded-2xl border transition-all sm:h-16 sm:w-16 ${
              isLit
                ? 'border-[#F2D89B]/70 bg-[#2A1D12] shadow-[0_0_28px_rgba(242,216,155,0.28)]'
                : 'border-[#D4AF6A]/20 bg-[#19130F] hover:border-[#D4AF6A]/55'
            }`}
          >
            {/* Flame */}
            <svg viewBox="0 0 40 44" className="h-10 w-10">
              {isLit && (
                <>
                  <circle
                    cx="20"
                    cy="15"
                    r="11"
                    fill="#F2B84B"
                    fillOpacity="0.28"
                  />
                  <path
                    d="M20 4 C24 11 25 16 20 21 C15 16 16 11 20 4 Z"
                    fill="#FFF2B8"
                    className="animate-flame origin-bottom"
                  />
                </>
              )}
              {/* Brass Lamp Base */}
              <path
                d="M8 26 Q20 35 32 26 L28 33 L12 33 Z"
                fill={isLit ? '#D4AF6A' : '#6A5437'}
              />
              <rect
                x="15"
                y="33"
                width="10"
                height="4"
                rx="1.5"
                fill={isLit ? '#F2D89B' : '#53412B'}
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * 5. Silk Curtain Wax-Seal Transition Overlay
 * Parts twin espresso-silk & kasavu-gold curtains when the user breaks the wax seal.
 */
export function SilkCurtainTransition({
  triggerCount,
}: {
  triggerCount: number;
}) {
  const { reducedMotion } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerCount === 0 || reducedMotion) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(t);
  }, [triggerCount, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden"
        >
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '-100%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="h-full w-1/2 border-r-2 border-[#D4AF6A] bg-gradient-to-r from-[#0B0806] via-[#1B130E] to-[#261B13]"
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '100%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="h-full w-1/2 border-l-2 border-[#D4AF6A] bg-gradient-to-l from-[#0B0806] via-[#1B130E] to-[#261B13]"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
