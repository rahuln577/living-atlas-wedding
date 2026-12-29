import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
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
 * Realistic SVG Folded Paper-Peel Corner.
 * Draws the revealed underlying next page, the cast shadow behind the crease,
 * and a curved Bezier folded-back cotton-gold paper flap that breathes and peels open on hover.
 */
function PaperPeelCorner({
  side,
  hovered,
  reducedMotion,
}: {
  side: 'left' | 'right';
  hovered: boolean;
  reducedMotion: boolean;
}) {
  const isRight = side === 'right';
  const gradId = isRight ? 'peelFlapR' : 'peelFlapL';
  const underId = isRight ? 'peelUnderR' : 'peelUnderL';

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={`pointer-events-none absolute bottom-0 h-16 w-16 sm:h-20 sm:w-20 ${
        isRight ? 'right-0' : 'left-0'
      }`}
      style={{
        transformOrigin: isRight ? '100% 100%' : '0% 100%',
      }}
      animate={
        reducedMotion
          ? undefined
          : hovered
            ? { scale: 1.32 }
            : isRight
              ? { scale: [1, 1.14, 1] }
              : { scale: [1, 1.07, 1] }
      }
      transition={
        hovered
          ? { type: 'spring', stiffness: 250, damping: 20 }
          : {
              duration: isRight ? 3.0 : 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: isRight ? 0 : 1.1,
            }
      }
    >
      <defs>
        {/* Revealed dark next-page underside */}
        <linearGradient id={underId} x1="20%" y1="20%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#090705" />
          <stop offset="55%" stopColor="#221710" />
          <stop offset="100%" stopColor="#46321F" />
        </linearGradient>
        {/* Folded paper underside (warm parchment-gold) */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE7B2" />
          <stop offset="38%" stopColor="#D4AF6A" />
          <stop offset="78%" stopColor="#7C5920" />
          <stop offset="100%" stopColor="#352414" />
        </linearGradient>
      </defs>

      <g transform={isRight ? undefined : 'translate(100, 0) scale(-1, 1)'}>
        {/* 1. Revealed underlying page triangle at the corner */}
        <path d="M100 18 L100 100 L18 100 Z" fill={`url(#${underId})`} />

        {/* 2. Soft cast shadow falling onto the current page behind the lifted flap */}
        <path
          d="M100 18 C72 24 38 40 28 32 C38 44 24 74 18 100 L100 18 Z"
          fill="#000000"
          fillOpacity="0.45"
          transform="translate(-4, -4)"
        />

        {/* 3. Folded-back curved paper flap (organic Bezier curl) */}
        <path
          d="M100 18 Q62 28 34 34 Q28 62 18 100 Z"
          fill={`url(#${gradId})`}
          stroke="#FCE7B2"
          strokeWidth="0.9"
          strokeOpacity="0.8"
        />

        {/* 4. Subtle bright specular highlight along the folded paper crease */}
        <path
          d="M98 20 Q60 58 20 98"
          fill="none"
          stroke="#FFF7DC"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
      </g>
    </motion.svg>
  );
}

/**
 * Zero-Scroll, Viewport-Locked Physical 4-Leaf Wedding Card Artifact.
 * Fits cleanly across mobile, tablet, laptop, and desktop viewports with
 * natural paper-peel corners, dynamic stacked page edges, and swipe/drag traversal.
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

  const [rightCornerHover, setRightCornerHover] = useState(false);
  const [leftCornerHover, setLeftCornerHover] = useState(false);
  const wheelLockRef = useRef<number>(0);

  const currentIdx = FOLIO_LEAVES.indexOf(activeLeaf);
  const leftStackCount = currentIdx;
  const rightStackCount = FOLIO_LEAVES.length - 1 - currentIdx;
  const prevLeafId = currentIdx > 0 ? FOLIO_LEAVES[currentIdx - 1] : null;
  const nextLeafId =
    currentIdx < FOLIO_LEAVES.length - 1 ? FOLIO_LEAVES[currentIdx + 1] : null;

  const ActiveLeafComponent = LEAF_COMPONENTS[activeLeaf];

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
      if (e.key === 'ArrowRight') {
        nextLeaf();
      } else if (e.key === 'ArrowLeft') {
        if (currentIdx === 0) closeSeal();
        else prevLeaf();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sealOpened, nextLeaf, prevLeaf, currentIdx, closeSeal]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const primaryDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(primaryDelta) < 42) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 700) return;
    wheelLockRef.current = now;
    if (primaryDelta > 0 && nextLeafId) {
      nextLeaf();
    } else if (primaryDelta < 0) {
      if (prevLeafId) prevLeaf();
      else closeSeal();
    }
  };

  const handlePanEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    const horizontalEnough =
      Math.abs(info.offset.x) > 70 &&
      Math.abs(info.offset.x) > Math.abs(info.offset.y) * 1.2;
    if (!horizontalEnough) return;

    if (info.offset.x < 0 && nextLeafId) {
      nextLeaf();
    } else if (info.offset.x > 0) {
      if (prevLeafId) prevLeaf();
      else closeSeal();
    }
  };

  const pageVariants = {
    enter: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? 44 : -44,
            scale: 0.96,
          },
    center: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
    },
    exit: (dir: number) =>
      reducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? -50 : 50,
            scale: 0.96,
          },
  };

  return (
    <div
      onWheel={handleWheel}
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden px-3 py-2.5 sm:px-8 sm:py-4 lg:px-12"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #1E1610 0%, #0E0B09 58%, #070504 100%)',
      }}
    >
      {/* Viewport-Locked Physical Folio Card */}
      <div
        className="relative h-full max-h-[760px] w-full max-w-[1140px]"
        style={{ perspective: '2400px' }}
      >
        {/* LEFT STACKED PAGES EDGE */}
        {leftStackCount > 0 && (
          <button
            type="button"
            onClick={prevLeaf}
            aria-label={`Turn back to ${prevLeafId ? LEAF_META[prevLeafId][locale] : 'previous page'}`}
            style={{ width: `${10 + leftStackCount * 4}px` }}
            className="absolute right-full inset-y-6 z-30 hidden cursor-pointer rounded-l-xl border-y border-l border-[#D4AF6A]/45 bg-gradient-to-r from-[#241A13] via-[#1B130E] to-[#120D0A] transition-all hover:w-7 hover:border-[#F2D89B] sm:block"
          >
            <span
              aria-hidden="true"
              className="block h-full w-full opacity-55"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(212,175,106,0.35) 0px, rgba(212,175,106,0.35) 1px, transparent 1px, transparent 3px)',
              }}
            />
          </button>
        )}

        {/* RIGHT STACKED PAGES EDGE */}
        {rightStackCount > 0 && (
          <button
            type="button"
            onClick={nextLeaf}
            aria-label={`Turn forward to ${nextLeafId ? LEAF_META[nextLeafId][locale] : 'next page'}`}
            style={{ width: `${10 + rightStackCount * 4}px` }}
            className="absolute left-full inset-y-6 z-30 hidden cursor-pointer rounded-r-xl border-y border-r border-[#D4AF6A]/50 bg-gradient-to-l from-[#2A1E16] via-[#1C140F] to-[#120D0A] transition-all hover:w-7 hover:border-[#F2D89B] sm:block"
          >
            <span
              aria-hidden="true"
              className="block h-full w-full opacity-65"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(212,175,106,0.42) 0px, rgba(212,175,106,0.42) 1px, transparent 1px, transparent 3px)',
              }}
            />
          </button>
        )}

        {/* Subtle Bottom Cotton-Paper Stack Rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 inset-x-6 h-6 rounded-b-[1.8rem] border-b border-x border-[#D4AF6A]/22 bg-[#16100C]"
        />

        {/* ACTIVE PHYSICAL LEAF */}
        <AnimatePresence mode="wait" custom={leafDirection}>
          <motion.article
            key={activeLeaf}
            custom={leafDirection}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            onPanEnd={handlePanEnd}
            transition={
              reducedMotion
                ? { duration: 0.16 }
                : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
            }
            style={{
              transformOrigin: leafDirection > 0 ? 'left center' : 'right center',
              transformStyle: 'preserve-3d',
              willChange: 'transform, opacity',
            }}
            className="relative z-20 flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-[#D4AF6A]/42 bg-[#110D0A] shadow-[0_36px_96px_rgba(0,0,0,0.92)]"
          >
            {/* Gold-Leaf Inner Foil Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 z-20 rounded-[1.5rem] border border-[#D4AF6A]/18"
            />
            {/* Book Spine Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 bg-gradient-to-r from-black/55 via-[#D4AF6A]/6 to-transparent"
            />

            {/* Symmetrical Single-Screen Content Area (zero scroll on md+; fits within screen) */}
            <div
              data-leaf-content
              className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <ActiveLeafComponent />
            </div>

            {/* Dedicated Bottom Roman Folio Margin */}
            <div className="pointer-events-none relative z-20 flex h-9 shrink-0 items-center justify-center px-20 text-center">
              <p className="truncate font-display text-xs font-semibold tracking-[0.32em] text-[#D4AF6A]/85">
                — {LEAF_META[activeLeaf].roman} · {LEAF_META[activeLeaf][locale]} —
              </p>
            </div>

            {/* REALISTIC FOLDED BOTTOM-LEFT PAPER PEEL */}
            <button
              type="button"
              onClick={() => {
                if (prevLeafId) prevLeaf();
                else closeSeal();
              }}
              onMouseEnter={() => setLeftCornerHover(true)}
              onMouseLeave={() => setLeftCornerHover(false)}
              aria-label={
                prevLeafId
                  ? `Peel left corner to return to ${LEAF_META[prevLeafId][locale]}`
                  : 'Peel left corner to close physical wedding cover'
              }
              className="group absolute bottom-0 left-0 z-30 h-20 w-20 cursor-pointer overflow-visible rounded-bl-[2rem] focus-visible:outline-2 sm:h-24 sm:w-24"
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: leftCornerHover ? 1 : 0,
                  x: leftCornerHover ? 0 : -6,
                }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute bottom-4 left-20 hidden whitespace-nowrap rounded-full border border-[#D4AF6A]/45 bg-[#140F0C]/92 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#F2D89B] shadow-lg backdrop-blur-sm sm:inline-block"
              >
                ←{' '}
                {prevLeafId
                  ? LEAF_META[prevLeafId][locale]
                  : locale === 'kn'
                    ? 'ಕವರ್ ಮುಚ್ಚಿ'
                    : 'Close Cover'}
              </motion.span>
              <PaperPeelCorner
                side="left"
                hovered={leftCornerHover}
                reducedMotion={reducedMotion}
              />
            </button>

            {/* REALISTIC FOLDED BOTTOM-RIGHT PAPER PEEL */}
            {nextLeafId && (
              <button
                type="button"
                onClick={nextLeaf}
                onMouseEnter={() => setRightCornerHover(true)}
                onMouseLeave={() => setRightCornerHover(false)}
                aria-label={`Peel right corner to turn to ${LEAF_META[nextLeafId][locale]}`}
                className="group absolute bottom-0 right-0 z-30 h-20 w-20 cursor-pointer overflow-visible rounded-br-[2rem] focus-visible:outline-2 sm:h-24 sm:w-24"
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    opacity: rightCornerHover ? 1 : 0.78,
                    x: rightCornerHover ? -2 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute bottom-4 right-20 hidden whitespace-nowrap rounded-full border border-[#D4AF6A]/45 bg-[#140F0C]/92 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#F2D89B] shadow-lg backdrop-blur-sm sm:inline-block"
                >
                  {LEAF_META[nextLeafId][locale]} →
                </motion.span>
                <PaperPeelCorner
                  side="right"
                  hovered={rightCornerHover}
                  reducedMotion={reducedMotion}
                />
              </button>
            )}
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
