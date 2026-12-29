import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  FOLIO_LEAVES,
  useApp,
  type FolioLeafId,
} from '@/context/AppContext';
import {
  FilmScheduleLeaf,
  RsvpLeaf,
  VenueStayLeaf,
  WelcomeLeaf,
} from '@/components/FolioLeaves';

export const LEAF_META: Record<
  FolioLeafId,
  { roman: string; en: string; kn: string }
> = {
  welcome: { roman: 'I', en: 'Invitation', kn: 'ಆಮಂತ್ರಣ' },
  'film-schedule': { roman: 'II', en: 'Film & Schedule', kn: 'ಚಿತ್ರ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ' },
  'venue-stay': { roman: 'III', en: 'Estate & Stay', kn: 'ಸ್ಥಳ ಮತ್ತು ವಸತಿ' },
  rsvp: { roman: 'IV', en: 'RSVP', kn: 'ಹಾಜರಾತಿ' },
};

const LEAF_COMPONENTS: Record<FolioLeafId, React.ComponentType> = {
  welcome: WelcomeLeaf,
  'film-schedule': FilmScheduleLeaf,
  'venue-stay': VenueStayLeaf,
  rsvp: RsvpLeaf,
};

/**
 * Traditional South Indian Lagna Patrika Vertical 3D Unfold Engine.
 * Each panel unfolds crease-by-crease vertically in 3D (rotateX) on tap,
 * vertical scroll, vertical swipe, or Up/Down arrow keys—while fitting
 * 100% inside a single screen (100dvh) with zero overflow.
 */
export function FolioBook() {
  const {
    locale,
    reducedMotion,
    sealOpened,
    closeSeal,
    activeLeaf,
    leafDirection,
    nextLeaf,
    prevLeaf,
  } = useApp();

  const wheelLockRef = useRef<number>(0);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);

  const currentIdx = FOLIO_LEAVES.indexOf(activeLeaf);
  const prevLeafId = currentIdx > 0 ? FOLIO_LEAVES[currentIdx - 1] : null;
  const nextLeafId =
    currentIdx < FOLIO_LEAVES.length - 1 ? FOLIO_LEAVES[currentIdx + 1] : null;

  const ActiveLeafComponent = LEAF_COMPONENTS[activeLeaf];

  // Keyboard Up/Down (and Left/Right) support for unfolding panels
  useEffect(() => {
    if (!sealOpened) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        nextLeaf();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentIdx === 0) closeSeal();
        else prevLeaf();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sealOpened, nextLeaf, prevLeaf, currentIdx, closeSeal]);

  // Reset inner card scroll to top whenever panel changes
  useEffect(() => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0;
    }
  }, [activeLeaf]);

  // Natural vertical scroll unfolds only when inner card is already at top/bottom edge
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 36) return;
    const scroller = contentScrollRef.current;
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
      const atTop = scroller.scrollTop <= 2;
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (e.deltaY > 0 && !atBottom) return;
      if (e.deltaY < 0 && !atTop) return;
    }
    const now = Date.now();
    if (now - wheelLockRef.current < 720) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0 && nextLeafId) {
      nextLeaf();
    } else if (e.deltaY < 0) {
      if (prevLeafId) prevLeaf();
      else closeSeal();
    }
  };

  // Vertical swipe unfolds only when inner card is not actively scrolling
  const handlePanEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    const verticalEnough =
      Math.abs(info.offset.y) > 65 &&
      Math.abs(info.offset.y) > Math.abs(info.offset.x) * 1.2;
    if (!verticalEnough) return;

    const scroller = contentScrollRef.current;
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
      const atTop = scroller.scrollTop <= 2;
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (info.offset.y < 0 && !atBottom) return;
      if (info.offset.y > 0 && !atTop) return;
    }

    if (info.offset.y < 0 && nextLeafId) {
      nextLeaf();
    } else if (info.offset.y > 0) {
      if (prevLeafId) prevLeaf();
      else closeSeal();
    }
  };

  // 3D Vertical Lagna Patrika Unfold Variants (hinged along the horizontal paper crease)
  const foldVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateX: dir > 0 ? -62 : 62,
            y: dir > 0 ? 36 : -36,
            scale: 0.96,
          },
    center: {
      opacity: 1,
      rotateX: 0,
      y: 0,
      scale: 1,
    },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateX: dir > 0 ? 58 : -58,
            y: dir > 0 ? -36 : 36,
            scale: 0.96,
          },
  };

  return (
    <div
      onWheel={handleWheel}
      className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-3 pb-2.5 pt-14 sm:px-8 sm:py-4"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #1E1610 0%, #0E0B09 58%, #070504 100%)',
      }}
    >
      {/* Vertical Lagna Patrika Folded Card Stage */}
      <div
        className="relative flex h-full w-full max-w-[780px] flex-col sm:max-h-[760px]"
        style={{ perspective: '2200px' }}
      >
        {/* TOP FOLDED CREASE LIP (Fold back to previous panel or re-seal cover) */}
        <button
          type="button"
          onClick={() => {
            if (prevLeafId) prevLeaf();
            else closeSeal();
          }}
          aria-label={
            prevLeafId
              ? `Fold back to ${LEAF_META[prevLeafId][locale]}`
              : 'Fold back to physical wedding cover'
          }
          className="group relative z-30 mx-4 flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-t-2xl border-x border-t border-[#D4AF6A]/35 bg-gradient-to-b from-[#1F1711] to-[#130E0B] px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C4B39B] transition-colors hover:border-[#F2D89B]/70 hover:text-[#F2D89B] sm:mx-8"
        >
          <ChevronUp
            className="h-3.5 w-3.5 text-[#D4AF6A] transition-transform group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span className="truncate">
            {prevLeafId
              ? `${LEAF_META[prevLeafId].roman} · ${LEAF_META[prevLeafId][locale]}`
              : locale === 'kn'
                ? 'ಆಮಂತ್ರಣ ಕವರ್ ಮುಚ್ಚಿ'
                : 'Close Wax-Sealed Cover'}
          </span>
          {/* Horizontal Crease Shadow Line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF6A]/55 to-transparent"
          />
        </button>

        {/* ACTIVE UNFOLDED LAGNA PATRIKA PANEL */}
        <div className="relative min-h-0 flex-1" style={{ transformStyle: 'preserve-3d' }}>
          <AnimatePresence mode="wait" custom={leafDirection}>
            <motion.article
              key={activeLeaf}
              custom={leafDirection}
              variants={foldVariants}
              initial="enter"
              animate="center"
              exit="exit"
              onPanEnd={handlePanEnd}
              transition={
                reducedMotion
                  ? { duration: 0.16 }
                  : { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                transformOrigin: leafDirection > 0 ? 'top center' : 'bottom center',
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
              className="relative z-20 flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#D4AF6A]/45 bg-[#110D0A] shadow-[0_28px_80px_rgba(0,0,0,0.92)]"
            >
              {/* Embossed Inner Gold Foil Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 z-20 rounded-xl border border-[#D4AF6A]/20"
              />
              {/* Top & Bottom Horizontal Paper Crease Depth Shading */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 bg-gradient-to-b from-black/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-gradient-to-t from-black/45 to-transparent"
              />

              {/* Centered Panel Content with Safe Internal Scroll on Short Mobile Screens */}
              <div
                ref={contentScrollRef}
                data-leaf-content
                className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
              >
                <ActiveLeafComponent />
              </div>

              {/* Subtle Debossed Panel Numeral */}
              <div className="pointer-events-none relative z-20 flex h-8 shrink-0 items-center justify-center px-6 text-center">
                <p className="font-display text-[11px] font-semibold tracking-[0.34em] text-[#D4AF6A]/80">
                  — {LEAF_META[activeLeaf].roman} / IV · {LEAF_META[activeLeaf][locale]} —
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* BOTTOM FOLDED CREASE LIP (Tap or scroll down to unfold next Lagna Patrika panel) */}
        {nextLeafId ? (
          <button
            type="button"
            onClick={nextLeaf}
            aria-label={`Unfold next panel: ${LEAF_META[nextLeafId][locale]}`}
            className="group relative z-30 mx-4 flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-b-2xl border-x border-b border-[#D4AF6A]/45 bg-gradient-to-t from-[#241A13] via-[#1A130E] to-[#120D0A] px-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2D89B] shadow-[0_14px_32px_rgba(0,0,0,0.7)] transition-colors hover:border-[#F2D89B] hover:from-[#2F2217] sm:mx-8"
          >
            {/* Horizontal Gold Crease Highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F2D89B]/65 to-transparent"
            />
            <span className="truncate">
              {locale === 'kn' ? 'ತೆರೆಯಿರಿ · ' : 'Unfold · '}
              {LEAF_META[nextLeafId].roman} · {LEAF_META[nextLeafId][locale]}
            </span>
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#F2D89B]" />
            </motion.span>
          </button>
        ) : (
          /* Folded Bottom Edge on Final Panel (IV · RSVP) */
          <div
            aria-hidden="true"
            className="mx-8 h-3 shrink-0 rounded-b-2xl border-x border-b border-[#D4AF6A]/25 bg-[#15100C]"
          />
        )}
      </div>
    </div>
  );
}
